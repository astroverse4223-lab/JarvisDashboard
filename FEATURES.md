# J.A.R.V.I.S. - Functional AI Command Dashboard ⚡

A **fully functional**, high-end AI command dashboard with real capabilities. Not just visuals – this system actually works.

![TypeScript](https://img.shields.io/badge/TypeScript-100%25-blue?style=flat-square)
![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat-square)
![Status](https://img.shields.io/badge/Status-Operational-00d9ff?style=flat-square)

## 🎯 What Makes This Different

**This isn't a mock dashboard.** Every feature is functional:

### ✨ Real Command Execution
Execute actual commands with real output:
- `system` - Display real browser & system information
- `calc 2+2*5` - Working calculator with math expressions
- `weather London` - Live weather data from wttr.in API
- `ip` - Your actual IP address and geolocation
- `crypto` - Real-time cryptocurrency prices
- `joke` / `quote` - Random jokes and inspirational quotes
- `base64 e "text"` - Encode/decode base64
- `hash sha256 "text"` - Generate real cryptographic hashes
- `uuid` - Generate unique IDs
- `ping google.com` - Actual network latency testing
- `time` - Detailed time information with timezones
- And more! Type `help` for full command list

### 📊 Real System Monitoring
- **Live Performance Metrics** using Browser Performance API
- **Actual Memory Usage** tracking (if available)
- **Real-time Network Status** monitoring
- **Live CPU approximation** based on performance data
- **Real-time Clock** with session uptime tracking

### 🌐 API Integrations
- **Weather API** - Live weather data for any city
- **IP Geolocation** - Real IP and location information  
- **Cryptocurrency Prices** - Live crypto market data
- **Jokes & Quotes** - Random content from real APIs

### ⌨️ Keyboard Shortcuts
- **Ctrl+K** - Focus command console
- **F11** - Toggle fullscreen mode
- **Ctrl+Shift+R** - Reload dashboard

### 💾 Data Persistence
- Command history saved to localStorage
- System logs persisted across sessions
- State management with Zustand

### 🔄 Real-time Features
- Live system clock
- Network status monitoring
- Automatic metric updates every 3 seconds
- Session uptime tracking

## 🚀 Getting Started

```bash
# Install dependencies (if not done)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Open http://localhost:5173 in your browser.

## 🎮 Try These Commands

Once the dashboard boots up, try these in the command console:

```bash
# Get help
help

# System information
system
time

# Math calculations
calc 15*24+100
calc (50+50)/2

# External APIs
weather Tokyo
ip
crypto

# Fun stuff
joke
quote

# Utilities
uuid
random 1000
base64 e "Hello World"
hash sha256 "secret"

# Clear console
clear
```

## 🏗️ Architecture

```
src/
├── components/
│   ├── ThreeBackground.tsx      # 3D animated background
│   ├── BootSequence.tsx         # System boot animation
│   ├── AIStatusCore.tsx         # Main status with live pulse
│   ├── CommandConsole.tsx       # Interactive command terminal
│   ├── MemoryLogsPanel.tsx      # System event logs
│   ├── SystemMetrics.tsx        # Real-time performance metrics
│   ├── DataVisualizers.tsx      # Live charts and graphs
│   └── SystemMonitor.tsx        # Real-time clock & uptime
├── store/
│   └── dashboardStore.ts        # State management with real metrics
├── utils/
│   └── commandProcessor.ts      # Command execution engine
├── types/
│   └── index.ts                 # TypeScript definitions
└── App.tsx                      # Main app with keyboard shortcuts
```

## 🎨 Visual Features

- **Three.js Background** - Animated particles, rotating grid, glowing rings
- **Glassmorphism** - Blurred glass panels with subtle noise
- **Neon Accents** - Cyan/blue color scheme with dynamic glows
- **Framer Motion** - 60fps smooth animations
- **Responsive Design** - Works on all screen sizes
- **Cinematic Boot** - System startup sequence with real checks

## 🔧 Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| TypeScript | Type Safety |
| Vite | Build Tool (Rolldown) |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations |
| Three.js | 3D Graphics |
| Zustand | State Management |
| Lucide React | Icons |

## 📡 API Services Used

- **wttr.in** - Weather data
- **ipapi.co** - IP geolocation  
- **CoinGecko** - Cryptocurrency prices
- **Official Joke API** - Random jokes
- **Quotable** - Inspirational quotes

## ⚡ Performance

- **60fps** animations using requestAnimationFrame
- **Optimized** Three.js particle system (1500 particles)
- **Lazy loading** for heavy visuals
- **Efficient** state management
- **Real-time** updates without blocking UI

## 🎯 Command Processor

The `CommandProcessor` class executes real commands:

```typescript
// Real calculator
calc 2+2*5  // → Result: 12

// Real system info
system  // → Shows actual browser, platform, memory, etc.

// Real API calls
weather Paris  // → Fetches live weather data
```

## 🔐 Security Notes

- Calculator uses safe expression evaluation (no eval)
- All API calls are client-side (CORS-enabled services)
- No sensitive data is stored
- All external APIs are public and free

## 🎨 Customization

### Change Theme Colors
Edit [src/index.css](src/index.css):
```css
@theme {
  --color-jarvis-cyan: #00d9ff;
  --color-jarvis-blue: #0066ff;
}
```

### Add New Commands
Edit [src/utils/commandProcessor.ts](src/utils/commandProcessor.ts):
```typescript
case 'mycommand':
  return { success: true, output: 'My result' };
```

### Adjust Metrics Update Rate
Edit [src/store/dashboardStore.ts](src/store/dashboardStore.ts):
```typescript
setInterval(() => {
  useDashboardStore.getState().updateMetrics();
}, 3000); // milliseconds
```

## 🌟 Features Showcase

### Working Calculator
```bash
> calc 15*24+100
Result: 460
```

### Live Weather
```bash
> weather London
🌤️  WEATHER FOR LONDON:
Temperature: 12°C / 54°F
Condition: Partly cloudy
Humidity: 76%
Wind: 18 km/h SW
```

### Crypto Prices
```bash
> crypto
💰 CRYPTOCURRENCY PRICES:
Bitcoin (BTC): $43,521 (+2.34%)
Ethereum (ETH): $2,289 (-1.12%)
```

### System Info
```bash
> system
💻 SYSTEM INFORMATION:
Browser: Mozilla/5.0...
Platform: Win32
Cores: 8
Memory: 245.32 MB used
Screen: 1920x1080
```

## 🐛 Troubleshooting

**Commands not working?**
- Check browser console for errors
- Ensure you have internet connection for API commands
- Some APIs may have rate limits

**Slow performance?**
- Reduce particle count in ThreeBackground.tsx
- Increase metrics update interval
- Disable Three.js background if needed

**Build errors?**
- Clear node_modules and reinstall
- Ensure Node.js 18+ is installed
- Check that all dependencies are installed

## 📄 License

MIT License - Use this however you want!

## 💡 Pro Tips

1. **Use fullscreen (F11)** for the ultimate experience
2. **Try weather for your city** - real data!
3. **Use the calculator** for actual math
4. **Check crypto prices** before trading
5. **Generate UUIDs** for development
6. **Hash sensitive data** for testing

## 🎬 What's Next?

Potential enhancements:
- Voice command integration
- More API integrations (stocks, news, etc.)
- Custom command aliases
- Command history search
- Export/import settings
- Multi-language support
- Mobile gesture controls

---

**Built with ⚡ by Stark Industries**

*"Sometimes you gotta run before you can walk."* - Tony Stark

**This is a REAL, FUNCTIONAL AI dashboard. Try the commands!**
