# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.


## Production Build Sizes (Task 2)

Measured from `npm run build` (`vite v8.4.2`):

- `dist/index.html`: `0.45 kB` (gzip: `0.29 kB`)
- `dist/assets/index-C5T-nHZV.css`: `6.70 kB` (gzip: `1.91 kB`)
- `dist/assets/AgentPanel-GNh78DLx.js` (lazy-loaded chunk): `0.62 kB` (gzip: `0.32 kB`)
- `dist/assets/index-Cn7eYcPN.js` (main bundle): `271.93 kB` (gzip: `86.00 kB`)

> **Note on Baseline:** No pre-lazy-loading build measurement was recorded before `AgentPanel` was split with `React.lazy()`. Therefore, a direct before/after bundle size delta is not available; however, `AgentPanel-GNh78DLx.js` is emitted as a separate chunk and excluded from the initial `index-Cn7eYcPN.js` load.
