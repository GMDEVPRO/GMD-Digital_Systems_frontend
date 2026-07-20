# PWA Icons

Generate these icons from your logo before deploying:

- pwa-96.png   — 96x96px
- pwa-192.png  — 192x192px  (required)
- pwa-512.png  — 512x512px  (required, also used as maskable)

## Quick generation (requires ImageMagick):
```bash
convert favicon.svg -resize 96x96   public/icons/pwa-96.png
convert favicon.svg -resize 192x192 public/icons/pwa-192.png
convert favicon.svg -resize 512x512 public/icons/pwa-512.png
```

## Or use: https://maskable.app/editor
For maskable icons, add 10% safe zone around the logo.
