# Geometry Generator

A web app for drawing regular polygons with configurable “skip” patterns—lines that connect vertices by stepping around the polygon (e.g. every 2nd vertex). You can use multiple skip values with different colors and export the result as a PNG image.

## Features

- **Sides** — Regular polygon with 3–24 sides. Vertices are placed in order clockwise starting from the top (12 o’clock).
- **Skips** — One or more “skip” rules. Each skip draws lines from vertex `i` to vertex `(i + skip) % sides`. For example, skip 2 on a pentagon gives a classic 5-point star; skip 1 would trace the polygon outline.
- **Colors** — Each skip has its own color (default palette or custom via color picker).
- **Export** — Download the canvas as PNG. Optionally include a solid background and choose its color.

## Getting started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Other scripts

| Command       | Description                    |
|---------------|--------------------------------|
| `npm run dev` | Start dev server with HMR      |
| `npm run build` | Type-check and production build |
| `npm run preview` | Serve the production build   |
| `npm run lint` | Run ESLint                     |

## Project structure

```
src/
├── App.tsx              # App state, export handler, layout
├── components/
│   ├── Controls.tsx     # Sides slider, skip list, export options
│   └── GeometryCanvas.tsx  # Canvas resize, polygon + skip drawing
├── constants.ts         # Default skip colors, color helper
├── types.ts             # SkipConfig, Point
└── utils/
    └── geometry.ts      # getPolygonVertices, getSkipEdges
```

## Tech stack

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) 7 with [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react)

## License

Private project; see repository for terms.
