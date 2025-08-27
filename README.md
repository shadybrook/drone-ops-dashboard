# DroneOps Dashboard

A modern, responsive drone operations control and monitoring dashboard built with React, TypeScript, and Tailwind CSS.

## Features

- **Real-time Flight Control**: Monitor altitude, speed, battery, and position
- **Avionics Health Monitoring**: System health checks and firmware management
- **Communication Links**: Network performance and signal strength monitoring
- **Power Management**: Battery status and power consumption analysis
- **Fleet Management**: Multi-drone overview and control

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:3000`

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Deployment

### Netlify Deployment

1. **Connect your repository to Netlify**
2. **Configure build settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: `18`

3. **Deploy:** Netlify will automatically build and deploy your app

### Manual Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to your hosting service

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── ui/           # Reusable UI components
│   │   └── DroneOpsPanel.tsx  # Main dashboard component
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── netlify.toml          # Netlify configuration
├── vite.config.ts        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── package.json
```

## Technologies Used

- **React 18** - UI Framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool and dev server

## License

MIT License
