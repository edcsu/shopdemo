# shopdemo

Vue 3 app built with Vite, Tailwind CSS and Storefront UI.

Needs Node 22.12+ or 24.

## Project setup
```
npm ci
```

## Commands
```
npm run dev        # dev server with live reload
npm run build      # production build into dist/
npm run preview    # serve the production build locally
npm run test:unit  # unit tests
npm run lint       # lint and format check
```

## Security
- The production build adds a Content Security Policy (see `vite.config.js`). If you load scripts, styles, fonts or APIs from another domain, add it there.
- Clickjacking protection can't be set from the page. Set this header on your host: `Content-Security-Policy: frame-ancestors 'none'`
- Dependabot checks for package updates every week.
- `overrides` in `package.json` forces patched versions of a few sub-packages. Remove them once the parent packages catch up.
