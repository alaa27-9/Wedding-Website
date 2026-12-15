# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Run the project

Install dependencies with `npm install`, then start all three services in one terminal.

```sh
npm run dev
```

Open the Vite URL printed in the terminal. Press Ctrl+C to stop the services started by this command.

| Service | Default port | Individual command | Data |
| --- | --- | --- | --- |
| Vite | 5173 | `npm run dev:web` | |
| Dashboard | 3000 | `npm run server:dashboard` | `dashboard-db.json` |
| Planning | 3001 | `npm run server:planning` | `planning-db.json` |

If you previously started services separately, stop those copies before switching to the combined command.
