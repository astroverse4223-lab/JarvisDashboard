# J.A.R.V.I.S. - AI Command Dashboard

A high-end, cinematic AI command dashboard that feels like a real futuristic operating system. Built with React, TypeScript, Three.js, Framer Motion, and Tailwind CSS.

![J.A.R.V.I.S. Dashboard](https://img.shields.io/badge/Status-Online-00d9ff?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-100%25-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge)

## ✨ Features

### 🎨 **Cinematic Visual Design**
- **Dark Sci-Fi Aesthetic**: Inspired by Iron Man's interface
- **Glassmorphism**: Blurred glass panels with subtle noise and glow effects
- **Neon Accents**: Cyan, blue, and white color scheme
- **Animated Background**: Three.js particle system with rotating grid and rings
- **Grid Overlay**: Subtle animated grid pattern
- **Scanlines**: Retro-futuristic CRT-style effects

### 🧩 **Modular Dashboard Panels**

#### **AI Status Core**
- System name and online status
- Animated core pulse with rotating energy ring
- Real-time waveform visualization
- Dynamic glow effects

#### **Command Console**
- Interactive command input
- Real-time command execution feedback
- Command history with timestamps
- Status indicators (pending, executing, success, error)
- Keyboard shortcut support (Ctrl+K to focus)

#### **Memory/Logs Panel**
- System event logging
- Color-coded log types (info, warning, error, success)
- Expandable entries with details
- Auto-scrolling latest logs

#### **System Metrics**
- Real-time performance monitoring
- Circular progress indicators for:
  - CPU usage
  - Memory usage
  - Network activity
  - GPU usage
- Smooth animated transitions
- Color-coded metrics with glow effects

#### **Data Visualizers**
- Live line chart for network activity
- Radial progress indicators for system health
- Real-time data updates
- SVG-based animations

### 🎬 **Boot Sequence**
- Cinematic startup animation
- Progressive loading messages
- Animated progress bar
- Smooth transition to dashboard

### 🎯 **Interactive Features**
- Hover-reactive panels
- Smooth Framer Motion animations
- 60fps performance
- Responsive design
- Custom scrollbars
- Floating HUD elements
- Real-time clock display

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js
- **State Management**: Zustand
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd jarvisdashboard
   ```

2. **Install dependencies** (if not already installed)
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
jarvisdashboard/
├── src/
│   ├── components/
│   │   ├── ThreeBackground.tsx      # Animated 3D background
│   │   ├── BootSequence.tsx         # Startup animation
│   │   ├── AIStatusCore.tsx         # Main status display
│   │   ├── CommandConsole.tsx       # Command input/output
│   │   ├── MemoryLogsPanel.tsx      # System logs
│   │   ├── SystemMetrics.tsx        # Performance metrics
│   │   └── DataVisualizers.tsx      # Charts and graphs
│   ├── store/
│   │   └── dashboardStore.ts        # Zustand state management
│   ├── types/
│   │   └── index.ts                 # TypeScript definitions
│   ├── App.tsx                      # Main application
│   ├── main.tsx                     # Entry point
│   └── index.css                    # Global styles & utilities
├── tailwind.config.js               # Tailwind configuration
├── postcss.config.js                # PostCSS configuration
└── package.json                     # Dependencies
```

## ⌨️ Keyboard Shortcuts

- **Ctrl+K** / **Cmd+K**: Focus command console input

## 🎨 Customization

### Theme Colors
Edit `tailwind.config.js` to customize colors:

```javascript
colors: {
  jarvis: {
    cyan: '#00d9ff',      // Primary accent
    blue: '#0066ff',      // Secondary accent
    dark: '#0a0e27',      // Background
    darker: '#050814',    // Darker background
  }
}
```

### Animation Speeds
Adjust animation durations in component files or `tailwind.config.js`:

```javascript
animation: {
  'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
}
```

## 🔧 Configuration

### Three.js Performance
Edit `ThreeBackground.tsx` to adjust particle count and effects:

```typescript
const particlesCount = 1500; // Reduce for better performance
```

### Metrics Update Frequency
Edit `dashboardStore.ts`:

```typescript
setInterval(() => {
  useDashboardStore.getState().updateMetrics();
}, 3000); // Update every 3 seconds
```

## 🎯 Features Roadmap

- [ ] Drag-and-drop panel rearrangement
- [ ] Theme presets (Stealth, Neon, Arc Reactor)
- [ ] Voice input UI
- [ ] Fullscreen mode
- [ ] URL-based layout persistence
- [ ] Custom command API integration
- [ ] Multi-language support
- [ ] Mobile-optimized layout

## 📄 License

MIT License - feel free to use this for your projects!

## 🙏 Acknowledgments

Inspired by:
- Iron Man's J.A.R.V.I.S. interface
- Sci-fi UI/UX design patterns
- Cyberpunk aesthetics

## 💡 Tips for Best Experience

1. **Use a modern browser** (Chrome, Firefox, Edge)
2. **Enable hardware acceleration** for smooth animations
3. **Use a large screen** for the full experience (1920x1080+)
4. **Dark room** enhances the neon glow effects

---

**Made with ⚡ by Stark Industries**

*"Sometimes you gotta run before you can walk."* - Tony Stark

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
