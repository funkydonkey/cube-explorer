# CPM Data Cube Explorer

Interactive 3D visualization explaining how multidimensional finance systems (like OneStream, Hyperion, Anaplan) store data. Designed for non-technical finance professionals.

## Overview

This educational tool renders a rotating 3D data cube that demonstrates the concept of multidimensional data storage used in Corporate Performance Management (CPM) systems. Users can explore how dimensions (Account, Entity, Time, Scenario) intersect to create unique data cells.

## Features

- **3D Interactive Cube**: Rotate, zoom, and explore a realistic finance data cube
- **Click to Explore**: Select any cell to see its value, address, and explanation
- **Scenario Toggle**: Switch between Actual and Budget data to see the fourth dimension
- **Slicing**: Filter the cube to show only one time period at a time
- **Cross-Highlighting**: Hover over cells to see which dimensions they belong to
- **Guided Tour**: 8-step walkthrough for first-time users
- **Educational Content**: Plain-English explanations and concept cards

## Tech Stack

- **React 18** + **TypeScript** - UI framework
- **Vite** - Build tool and dev server
- **React Three Fiber** - Declarative 3D with Three.js
- **@react-spring/three** - Smooth 3D animations
- **Zustand** - Lightweight state management
- **Tailwind CSS** - Styling
- **react-joyride** - Guided tour

## Data Model

The cube contains **96 sample cells** representing:
- **4 Accounts**: Revenue, COGS, OpEx, Net Income
- **3 Entities**: North America, Europe, APAC
- **4 Time Periods**: Q1-Q4 2025
- **2 Scenarios**: Actual, Budget

Each cell has a unique address (e.g., `Revenue | North America | Q1 2025 | Actual`) and a formatted value with explanation.

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

The build output goes to `dist/` and can be deployed as a static site.

## Usage

1. **Rotate**: Click and drag on the cube
2. **Zoom**: Scroll to zoom in/out
3. **Select a cell**: Click any cube to see details in the right panel
4. **Switch scenario**: Use the Actual/Budget toggle at the bottom
5. **Slice the cube**: Click a quarter (Q1-Q4) to isolate that time period
6. **Start the tour**: Click "Start Tour" in the header for a guided walkthrough

## Project Structure

```
cube-explorer/
├── src/
│   ├── components/
│   │   ├── scene/          # 3D components
│   │   │   ├── CubeScene.tsx      # Canvas, lights, camera
│   │   │   ├── DataCube.tsx       # Main cube group
│   │   │   ├── CubeCell.tsx       # Individual cell
│   │   │   ├── AxisLabels.tsx     # Dimension labels
│   │   │   └── SlicePlane.tsx     # Visual slice indicator
│   │   ├── ui/             # 2D UI components
│   │   │   ├── Header.tsx
│   │   │   ├── InfoPanel.tsx
│   │   │   ├── Controls.tsx
│   │   │   └── GuidedTour.tsx
│   │   └── educational/    # (Reserved for future concept cards)
│   ├── models/
│   │   ├── cube.ts         # TypeScript types
│   │   └── sample-data.ts  # Hardcoded finance data
│   ├── store/
│   │   └── cube-store.ts   # Zustand state
│   ├── hooks/
│   │   ├── useSlice.ts     # Cell filtering logic
│   │   └── useCellLookup.ts
│   ├── App.tsx             # Main layout
│   └── main.tsx            # Entry point
├── public/
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── README.md
```

## Educational Goals

After using this tool, non-technical users should understand:
- What a multidimensional data cube is
- How dimensions create unique cell addresses
- Why cubes are better than spreadsheets for complex finance data
- What "slicing" and "dicing" mean in the context of OLAP
- How CPM systems like OneStream store and retrieve data

## Deployment

This is a static site with no backend. Deploy to:
- **Render**: Connect GitHub repo, set build command to `npm run build`
- **Vercel**: `vercel deploy`
- **Netlify**: Drag `dist/` folder to Netlify
- **GitHub Pages**: Push `dist/` to `gh-pages` branch

## Future Enhancements

- [ ] Additional dimensions (Version, Department)
- [ ] Drill-down (expand aggregates into children)
- [ ] Exploded view (spread cells apart)
- [ ] Import custom data via CSV
- [ ] Mobile/tablet touch optimization
- [ ] WebGL fallback with static diagram

## License

MIT
