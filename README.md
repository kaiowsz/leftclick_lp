# Leftclick - Cinematic Landing Page

[![Leftclick Landing Page Preview](./frontend_preview.png)](https://leftclick-lp.vercel.app)

> **🌍 Live Demo:** [leftclick-lp.vercel.app](https://leftclick-lp.vercel.app)

A landing page engineered for **Leftclick**, a B2B agency that uses algorithmic personalization and hyper-optimized CAC to scale revenue.

The project is built with a focus on immersive aesthetics and smooth GSAP animations simulating functional AI processes.

## Features

- **Midnight Luxe Aesthetic:** Immersive dark design pattern with Obsidian background.
- **Interactive Functional Artifacts:**
  - *Data Shuffler:* Cycling B2B metric cards.
  - *AI Typewriter:* Natively simulated terminal feed for outbound sequence generation.
  - *Scheduler Cursor:* SVG animation plotting an autonomous execution protocol.
- **Cinematic Protocol Stacking:** Layered cards utilizing GSAP.
- **Micro-Interactions:** Custom SVG filtering for noise rendering and CSS based magnetic cursors.

## Tech Stack

- [React 19](https://react.dev/) via [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [GSAP 3](https://gsap.com/) + ScrollTrigger
- [Lucide React](https://lucide.dev/) (Icons)

## Getting Started

1. Clone this repository to your local machine:
   ```bash
   git clone <https://github.com/kaiowsz/leftclick_lp>
   ```

2. Navigate into the project directory and install the dependencies:
   ```bash
   cd leftclick
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser.

## Architecture

- `src/App.jsx`: Global assembly of components and SVG noise filter insertion.
- `src/components/`: Modular React components (`Hero`, `Navbar`, `Features`, `Philosophy`, `Protocol`, `Pricing`, `Footer`).
- `tailwind.config.js`: Hardcoded design tokens (colors, radii, layout constraints).
