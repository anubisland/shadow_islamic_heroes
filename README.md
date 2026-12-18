# shadow_islamic_heroes
سير الجنود المجهولين من صحابة رسول الله (ابطال فى الظل)

## Hosting

Live at https://heroes.elwazir.org (self-hosted). Deploy with `scripts/deploy_elwazir.sh`.

## About

A static, Arabic-first (RTL) PWA presenting illustrated, narrated stories of lesser-known Companions. Everything the app needs is in `index.html` (inline CSS/JS) plus `assets/`, `icons/`, `manifest.json` and `sw.js`. The root `.txt` files are the source manuscripts; `app.js`/`styles.css` are not loaded by the page.

## Run locally

No build step. Serve the folder over HTTP (the service worker needs it):

```bash
python3 -m http.server 8080   # then open http://localhost:8080/
```

## Deploy

`scripts/deploy_elwazir.sh` stages the runtime files and rsyncs them to the Caddy host over SSH (requires SSH access to the host). Bump `CACHE` in `sw.js` when cached assets change.

Narration audio is pre-generated into `assets/audio/`; see `AGENTS.md` for regenerating it.
