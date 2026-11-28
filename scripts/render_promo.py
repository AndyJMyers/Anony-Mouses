"""Render the 28-second Anony-Mouses launch teaser.

The edit uses the checked-in campaign stills, generated title overlays and an
original soundtrack. Install imageio-ffmpeg, or set FFMPEG_BINARY to ffmpeg.
"""

from __future__ import annotations

import os
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
WORK = ROOT / ".test-temp" / "promo-render"
OUTPUT = ASSETS / "anony-mouses-promo.mp4"
POSTER = ASSETS / "anony-mouses-promo-poster.jpg"
WIDTH, HEIGHT, FPS = 1920, 1080, 30
SAMPLE_RATE = 44_100
MAGENTA = (239, 73, 161, 255)
CREAM = (247, 237, 226, 255)


def font_path(*names: str) -> Path:
    font_dir = Path(os.environ.get("WINDIR", "C:/Windows")) / "Fonts"
    for name in names:
        candidate = font_dir / name
        if candidate.exists():
            return candidate
    raise FileNotFoundError(f"Could not find any of these fonts: {names}")


SERIF = font_path("georgia.ttf", "times.ttf")
SERIF_BOLD = font_path("georgiab.ttf", "timesbd.ttf")
SANS = font_path("segoeui.ttf", "arial.ttf")
SANS_BOLD = font_path("segoeuib.ttf", "arialbd.ttf")


def load_font(path: Path, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(path), size=size)


def text_width(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont) -> int:
    box = draw.textbbox((0, 0), text, font=font)
    return box[2] - box[0]


def make_overlay(
    name: str,
    eyebrow: str,
    headline: str,
    subline: str,
    *,
    align: str = "left",
    shade: float = 0.24,
    footer: str = "FICTIONAL AI COMPANIONS · ADULTS ONLY",
) -> Path:
    image = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    if shade:
        draw.rectangle((0, 0, WIDTH, HEIGHT), fill=(5, 4, 12, int(255 * shade)))

    eyebrow_font = load_font(SANS_BOLD, 28)
    headline_font = load_font(SERIF_BOLD, 76)
    subline_font = load_font(SANS, 34)
    footer_font = load_font(SANS_BOLD, 18)

    x = 150 if align == "left" else WIDTH - 150
    anchor = "la" if align == "left" else "ra"
    y = 670
    draw.text((x, y), eyebrow.upper(), font=eyebrow_font, fill=MAGENTA, anchor=anchor)
    draw.text(
        (x + 3, y + 52),
        headline,
        font=headline_font,
        fill=(0, 0, 0, 150),
        stroke_width=8,
        stroke_fill=(0, 0, 0, 120),
        anchor=anchor,
    )
    draw.text((x, y + 52), headline, font=headline_font, fill=CREAM, anchor=anchor)
    draw.text(
        (x, y + 148), subline, font=subline_font, fill=(237, 224, 232, 245), anchor=anchor
    )
    draw.text((150, 1020), footer, font=footer_font, fill=(220, 205, 215, 205), anchor="ls")
    path = WORK / f"overlay-{name}.png"
    image.save(path)
    return path


def make_end_card() -> Path:
    image = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, WIDTH, HEIGHT), fill=(7, 5, 14, 190))
    title_font = load_font(SERIF_BOLD, 108)
    promise_font = load_font(SERIF, 46)
    small_font = load_font(SANS, 21)

    title = "ANONY-MOUSES"
    title_x = WIDTH // 2
    draw.text((title_x, 380), title, font=title_font, fill=CREAM, anchor="mm")
    line_width = min(920, text_width(draw, title, title_font))
    draw.rounded_rectangle(
        (title_x - line_width // 2, 455, title_x + line_width // 2, 462),
        radius=3,
        fill=MAGENTA,
    )
    draw.text(
        (title_x, 545),
        "Never be lonely again.",
        font=promise_font,
        fill=(244, 221, 235, 255),
        anchor="mm",
    )
    draw.text(
        (title_x, 986),
        "ANONYMOUSes.com  ·  FICTIONAL AI COMPANIONS  ·  ADULTS ONLY",
        font=small_font,
        fill=(216, 202, 215, 220),
        anchor="mm",
    )
    path = WORK / "overlay-end.png"
    image.save(path)
    return path


def percussion_burst(t: np.ndarray, start: float, frequency: float, decay: float) -> np.ndarray:
    age = t - start
    active = age >= 0
    return active * np.exp(-np.maximum(age, 0) * decay) * np.sin(
        2 * np.pi * frequency * np.maximum(age, 0)
    )


def make_soundtrack(path: Path, duration: float = 28.0) -> None:
    """Original 82-BPM cyber-noir pulse; no sampled or borrowed recording."""
    rng = np.random.default_rng(32)
    count = int(duration * SAMPLE_RATE)
    t = np.arange(count, dtype=np.float64) / SAMPLE_RATE
    beat = 60 / 82
    mono = np.zeros(count, dtype=np.float64)

    # D-minor bass figure: steady enough to propel, sparse enough to seduce.
    notes = (73.42, 87.31, 65.41, 55.00)
    for index, start in enumerate(np.arange(0, duration, beat)):
        freq = notes[(index // 2) % len(notes)]
        age = t - start
        envelope = (age >= 0) * np.exp(-np.maximum(age, 0) * 2.7)
        bass = np.sin(2 * np.pi * freq * np.maximum(age, 0))
        bass += 0.22 * np.sin(2 * np.pi * 2 * freq * np.maximum(age, 0))
        mono += 0.105 * envelope * bass
        mono += 0.22 * percussion_burst(t, start, 54, 16)

    # Clipped snare on two and four, plus soft eighth-note ticks.
    noise = rng.normal(0, 1, count)
    for index, start in enumerate(np.arange(0, duration, beat / 2)):
        age = t - start
        tick = (age >= 0) * np.exp(-np.maximum(age, 0) * 58) * noise
        mono += 0.013 * tick
        if index % 4 in (2,):
            mono += 0.055 * (age >= 0) * np.exp(-np.maximum(age, 0) * 20) * noise

    # Warm minor-ninth pad, breathing in rather than announcing itself.
    chord = (146.83, 174.61, 220.00, 261.63, 329.63)
    fade_in = np.clip(t / 4.0, 0, 1)
    fade_out = np.clip((duration - t) / 5.0, 0, 1)
    for i, freq in enumerate(chord):
        mono += 0.018 * np.sin(2 * np.pi * freq * t + i * 0.7) * fade_in * fade_out

    # A tiny descending neon motif, used as punctuation rather than a tune.
    motif = (587.33, 523.25, 440.00, 349.23)
    for phrase_start in (4.6, 10.1, 15.4, 21.0):
        for step, freq in enumerate(motif):
            start = phrase_start + step * beat / 2
            age = t - start
            env = (age >= 0) * np.exp(-np.maximum(age, 0) * 4.8)
            mono += 0.025 * env * np.sin(2 * np.pi * freq * np.maximum(age, 0))

    # Film grain/rain bed and a gentle final release.
    rain = np.convolve(noise, np.ones(80) / 80, mode="same")
    mono += 0.012 * rain
    mono *= np.clip((duration - t) / 1.4, 0, 1)
    mono = np.tanh(mono * 1.7)
    mono /= max(1.0, np.max(np.abs(mono)) / 0.88)

    drift = np.sin(2 * np.pi * 0.07 * t)
    left = mono * (0.94 + 0.04 * drift)
    right = mono * (0.94 - 0.04 * drift)
    stereo = np.column_stack((left, right))
    pcm = np.int16(np.clip(stereo, -1, 1) * 32767)
    with wave.open(str(path), "wb") as stream:
        stream.setnchannels(2)
        stream.setsampwidth(2)
        stream.setframerate(SAMPLE_RATE)
        stream.writeframes(pcm.tobytes())


def locate_ffmpeg() -> str:
    configured = os.environ.get("FFMPEG_BINARY")
    if configured:
        return configured
    local_package = ROOT / ".test-temp" / "promo-tools"
    if local_package.exists():
        sys.path.insert(0, str(local_package))
    try:
        import imageio_ffmpeg

        return imageio_ffmpeg.get_ffmpeg_exe()
    except ImportError as exc:
        raise RuntimeError(
            "Install imageio-ffmpeg or set FFMPEG_BINARY to an ffmpeg executable"
        ) from exc


def main() -> None:
    WORK.mkdir(parents=True, exist_ok=True)
    soundtrack = WORK / "soundtrack.wav"
    make_soundtrack(soundtrack)

    overlays = [
        make_overlay("arrival", "19:42 · She is waiting", "Long day?", "Come in. Tell me everything.", align="right"),
        make_overlay("brief", "Two honest notes", "Tell me who you want.", "We’ll make her. Or him."),
        make_overlay("relationship", "No menus. No canned patter.", "A relationship.", "Private, playful and built around you.", align="right"),
        make_overlay("afterglow", "Later", "Stay.", "The world can wait."),
        make_end_card(),
    ]
    sources = [
        ASSETS / "scene-arrival-rain.webp",
        ASSETS / "bio-cyber-mouse-hero.webp",
        ASSETS / "scene-spark-neon.webp",
        ASSETS / "scene-afterglow-fire.webp",
        ASSETS / "bio-cyber-mouse-hero.webp",
    ]
    durations = [5.5, 5.5, 5.5, 6.5, 7.4]
    overlap = 0.6

    command = [locate_ffmpeg(), "-y", "-hide_banner", "-loglevel", "warning"]
    for source, overlay in zip(sources, overlays):
        command += ["-loop", "1", "-i", str(source), "-loop", "1", "-i", str(overlay)]
    command += ["-i", str(soundtrack)]

    filters: list[str] = []
    for i, duration in enumerate(durations):
        frames = int(duration * FPS)
        moving_frames = int((duration - 1.05) * FPS)
        zoom = f"if(lte(on,{moving_frames}),1+0.00042*on,1+0.00042*{moving_frames})"
        if i % 2:
            x = "iw/2-(iw/zoom/2)+18*sin(on/95)"
        else:
            x = "iw/2-(iw/zoom/2)-18*sin(on/95)"
        filters.append(
            f"[{2*i}:v]scale=2400:-2,crop=2400:1350,"
            f"zoompan=z='{zoom}':x='{x}':y='ih/2-(ih/zoom/2)':"
            f"d={frames}:s={WIDTH}x{HEIGHT}:fps={FPS},format=yuv420p[base{i}]"
        )
        filters.append(
            f"[{2*i+1}:v]scale={WIDTH}:{HEIGHT},format=rgba,"
            f"fade=t=in:st=0:d=0.45:alpha=1,"
            f"fade=t=out:st={duration-0.65}:d=0.55:alpha=1[over{i}]"
        )
        filters.append(f"[base{i}][over{i}]overlay=shortest=1[clip{i}]")

    previous = "clip0"
    elapsed = durations[0]
    for i in range(1, len(durations)):
        offset = elapsed - overlap * i
        out = f"mix{i}"
        filters.append(
            f"[{previous}][clip{i}]xfade=transition=fade:duration={overlap}:offset={offset:.3f}[{out}]"
        )
        previous = out
        elapsed += durations[i]

    filters.append(
        f"[{previous}]eq=saturation=1.04:contrast=1.03,"
        "noise=alls=2.2:allf=t,fade=t=in:st=0:d=0.5,fade=t=out:st=27.25:d=0.75[video]"
    )
    command += [
        "-filter_complex",
        ";".join(filters),
        "-map",
        "[video]",
        "-map",
        f"{len(sources) * 2}:a",
        "-t",
        "28",
        "-c:v",
        "libx264",
        "-preset",
        "slow",
        "-crf",
        "18",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "192k",
        "-movflags",
        "+faststart",
        str(OUTPUT),
    ]
    subprocess.run(command, check=True)

    # The poster uses the final brand card with the campaign hero beneath it.
    hero = Image.open(sources[-1]).convert("RGB")
    hero_ratio = hero.width / hero.height
    frame_ratio = WIDTH / HEIGHT
    if hero_ratio > frame_ratio:
        crop_width = int(hero.height * frame_ratio)
        left = (hero.width - crop_width) // 2
        hero = hero.crop((left, 0, left + crop_width, hero.height))
    hero = hero.resize((WIDTH, HEIGHT), Image.Resampling.LANCZOS).convert("RGBA")
    hero.alpha_composite(Image.open(overlays[-1]).convert("RGBA"))
    hero.convert("RGB").save(POSTER, quality=91, optimize=True)
    print(f"Rendered {OUTPUT}")
    print(f"Rendered {POSTER}")


if __name__ == "__main__":
    main()
