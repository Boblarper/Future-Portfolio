# Brylle D — Portfolio

A black-and-gray student portfolio with an animated introduction, interactive particle hands, an empty book collection for future projects, beginner skill logos, swimming pixel koi, and email contact controls.

## Included

- `index.html`: complete portfolio and inline pixel typography.
- `style.css`: responsive layout, styling, and animation.
- `script.js`: all interactions and canvas animations, including koi.
- `hands-data.js`: artwork data for the particle hands.
- `icons/`: all five skill SVGs.
- `.github/workflows/pages.yml`: optional GitHub Pages deployment.
- `.nojekyll`: serves static files directly on GitHub Pages.
- `SHA256SUMS.txt`: integrity checks for the package contents.

There is no build step, npm dependency, backend, or runtime video. The reference images and videos were design references; the finished effects are rendered by the included code.

## Preview locally

With Python 3 installed, open a terminal in this folder and run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. On Windows, `py -m http.server 8000` also works. Use localhost or HTTPS so the copy-email button can access the clipboard.

## Deploy

Upload this folder's contents to a static web host. `index.html` must be at the site's document root. No build command is required; the publish directory is `.`.

For GitHub Pages, put these files in the repository root (including `.github`), select **GitHub Actions** in Settings → Pages, then run the included workflow. It also runs on pushes to `main`. Relative asset paths support repository subpaths.

The original host's owner-only access protection is provided by that host and is not included in these static files. Access settings depend on the destination host.

## Fonts and connectivity

The original Google Fonts import is preserved in `style.css`: DM Sans and Space Grotesk, weights 400–700. These font files could not be downloaded in the packaging environment and are NOT bundled. An internet connection to Google Fonts is required for those exact fonts; Arial/sans-serif fallbacks are configured. All other website assets and animation data are local.

The Send Email link opens the visitor's configured email application. No email delivery service is required.

## Editing

Update text, email, skill values, and future project pages in `index.html`. Update interactions in `script.js` and appearance in `style.css`. The project books are intentionally empty, and each listed skill is at 5% beginner progress.
