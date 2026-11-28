# Promo video — 28 November 2026

The first Anony-Mouses teaser is a 28-second, 16:9 brand film assembled from the campaign artwork. It deliberately feels like a remembered evening rather than a software demonstration: rain, an invitation, a neon spark and a long warm comedown.

## Edit

| Time | Picture | Copy |
| --- | --- | --- |
| 0–5.5s | Rainy-room slow push; movement freezes for the invitation | “Long day? Come in. Tell me everything.” |
| 4.9–10.4s | Velvet cyber-mouse, slow lateral drift | “Tell me who you want. We’ll make her. Or him.” |
| 9.8–15.3s | Neon boyfriend, slow push and held look | “No menus. No canned patter. A relationship.” |
| 14.7–21.2s | Firelit afterglow, deliberately unhurried freeze | “Stay. The world can wait.” |
| 20.6–28s | Darkened hero and restrained brand close | “Never be lonely again.” and the address only |

The two visible freeze frames are intentional: the first lets the invitation land; the second makes the afterglow feel close rather than hurried. The film intentionally contains no price, allowance or sales card; those details belong on the landing page after the mood has done its work. All companions shown are fictional adults.

## Sound

The soundtrack is original: an 82-BPM cyber-noir pulse with clipped percussion, low distorted bass, a minor-ninth pad and a restrained neon motif. “Door Gunner” informs the weight and forward motion, while earlier creative conversations supply the louche jazz, analogue warmth and 1980s film atmosphere. No commercial recording, sample or melody is used.

## Files and regeneration

- `assets/anony-mouses-promo.mp4` — finished H.264/AAC video.
- `assets/anony-mouses-promo-poster.jpg` — campaign poster/fallback frame.
- `scripts/render_promo.py` — editable render source, including soundtrack synthesis and copy.

To regenerate, install `Pillow`, `numpy` and `imageio-ffmpeg`, then run:

```powershell
python scripts/render_promo.py
```

Alternatively set `FFMPEG_BINARY` to an existing FFmpeg executable. Generated working files stay under `.test-temp/promo-render`.
