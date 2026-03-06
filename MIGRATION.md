# Migration Guide: CRA to Vite

This document outlines the changes made when migrating from Create React App (CRA) to Vite.

## Overview

The frontend has been migrated from `react-scripts` (CRA 5.0.1) to Vite 6.x for improved development experience and faster build times.

## Breaking Changes

### 1. Environment Variables

**Before (CRA):**
```javascript
const apiUrl = process.env.REACT_APP_API_URL;
```

**After (Vite):**
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

**Action Required:**
- Rename all `REACT_APP_` prefixed variables to `VITE_`
- Update `.env` files accordingly
- Replace `process.env` with `import.meta.env` in code

| Old Variable | New Variable |
|--------------|--------------|
| `REACT_APP_API_URL` | `VITE_API_URL` |
| `REACT_APP_SOME_VAR` | `VITE_SOME_VAR` |

### 2. Entry Point File

**Before:** `src/index.js`
**After:** `src/main.jsx`

The entry point has been renamed to follow Vite conventions. If you have any scripts referencing `index.js`, update them to `main.jsx`.

### 3. index.html Location

**Before:** `public/index.html`
**After:** `index.html` (in frontend root)

The HTML file is now at the root of the frontend directory. Vite automatically processes this file.

**Key Changes in index.html:**
- Removed `%PUBLIC_URL%` references (use absolute paths from `/`)
- Added script tag: `<script type="module" src="/src/main.jsx"></script>`

### 4. Package Scripts

**Before (CRA):**
```json
{
  "start": "react-scripts start",
  "build": "react-scripts build",
  "test": "react-scripts test"
}
```

**After (Vite):**
```json
{
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "test": "vitest"
}
```

### 5. Build Output

**Before:** `build/` directory
**After:** `dist/` directory

If you have any deployment scripts referencing the `build/` folder, update them to use `dist/`.

### 6. Public Assets

Static files in `public/` are now served from root `/` in production.

**Before:** `%PUBLIC_URL%/favicon.ico`
**After:** `/favicon.ico`

### 7. Testing

**Before:** Jest (via react-scripts)
**After:** Vitest

The testing framework has changed from Jest to Vitest. Test files should continue to work, but you may need to:

1. Update `src/setupTests.js` for Vitest
2. Replace `jest` commands with `vitest`

### 8. Path Aliases

Path aliases are now properly configured in both `vite.config.js` and `jsconfig.json`:

```javascript
// Now works in both VS Code and runtime
import Button from '@lib/components/Button';
```

### 9. JSX File Extensions

**Important:** Vite requires JSX files to use the `.jsx` or `.tsx` extension. Files containing JSX with `.js` extension will cause errors.

**Action Required:**
- Rename any `.js` files containing JSX to `.jsx`
- Example: `src/App.js` → `src/App.jsx`

The `vite.config.js` has been configured to handle `.js` files with JSX for backward compatibility, but it's recommended to use `.jsx` for new code.

## New Files Added

- `frontend/vite.config.js` - Vite configuration
- `frontend/index.html` - Root HTML entry point
- `MIGRATION.md` - This file

## Files Modified

- `frontend/package.json` - Updated dependencies and scripts
- `frontend/jsconfig.json` - Updated path aliases
- `frontend/src/config/config.js` - Updated env variable usage
- `frontend/src/index.js` → `frontend/src/main.jsx` - Renamed entry point
- `frontend/src/App.js` → `frontend/src/App.jsx` - Renamed for JSX support
- `frontend/vite.config.js` - Configured to handle `.js` files with JSX

## Files Deleted

- `frontend/public/index.html` - Moved to root

## Docker Changes

### Dockerfile.FE
Now uses a multi-stage build optimized for Vite:
1. Build stage: Installs dependencies and runs `npm run build`
2. Production stage: Serves static files with nginx

### nginx.conf
New configuration for serving Vite's `dist/` folder with SPA routing support.

### docker-compose.yml
Updated service configuration for the new build process.

## Benefits of Vite

1. **Faster Development Server** - Vite uses native ES modules, no bundling during dev
2. **Instant HMR** - Hot Module Replacement regardless of project size
3. **Faster Builds** - Uses Rollup for optimized production builds
4. **Better CSS Support** - CSS modules, preprocessors, and hot updates out of the box
5. **Modern Tooling** - Active development and regular updates

## Rollback Instructions

If you need to revert to CRA:

1. Restore `frontend/package.json` from version control
2. Move `frontend/index.html` back to `frontend/public/`
3. Rename `frontend/src/main.jsx` to `frontend/src/index.js`
4. Delete `frontend/vite.config.js`
5. Restore `frontend/src/config/config.js` to use `process.env`
6. Run `npm install`

## Additional Resources

- [Vite Documentation](https://vitejs.dev/)
- [React with Vite Guide](https://vitejs.dev/guide/features.html#react)
- [Migration from CRA](https://vitejs.dev/guide/migration.html)
