import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { useDashboardStore } from './store/dashboardStore';
import { ThreeBackground } from './components/ThreeBackground';
import { BootSequence } from './components/BootSequence';
import { AIStatusCore } from './components/AIStatusCore';
import { CommandConsole } from './components/CommandConsole';
import { MemoryLogsPanel } from './components/MemoryLogsPanel';
import { SystemMetrics } from './components/SystemMetrics';
import { DataVisualizers } from './components/DataVisualizers';
import { SystemMonitor } from './components/SystemMonitor';

/**
 * Main Jarvis Dashboard Application
 * High-end AI Command Dashboard with REAL functionality
 */
function App() {
  const { isBootComplete, addLog, setStatus } = useDashboardStore();

  // Add keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // F11 - Fullscreen toggle
      if (e.key === 'F11') {
        e.preventDefault();
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen();
          addLog({
            type: 'info',
            message: 'Entered fullscreen mode',
          });
        } else {
          document.exitFullscreen();
          addLog({
            type: 'info',
            message: 'Exited fullscreen mode',
          });
        }
      }

      // Ctrl+Shift+R - Reload dashboard
      if (e.ctrlKey && e.shiftKey && e.key === 'R') {
        e.preventDefault();
        addLog({
          type: 'info',
          message: 'Dashboard reloading...',
        });
        setTimeout(() => window.location.reload(), 500);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [addLog]);

  // Monitor online status
  useEffect(() => {
    const handleOnline = () => {
      setStatus('online');
      addLog({
        type: 'success',
        message: 'Network connection restored',
      });
    };

    const handleOffline = () => {
      setStatus('offline');
      addLog({
        type: 'warning',
        message: 'Network connection lost',
      });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [setStatus, addLog]);

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Three.js Animated Background */}
      <ThreeBackground />

      {/* Boot Sequence */}
      <AnimatePresence>
        {!isBootComplete && <BootSequence />}
      </AnimatePresence>

      {/* Main Dashboard */}
      {isBootComplete && (
        <div className="relative z-10 p-6 min-h-screen">
          {/* Grid Pattern Overlay */}
          <div className="fixed inset-0 grid-pattern opacity-30 pointer-events-none" />

          {/* Dashboard Layout */}
          <div className="relative max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Top Row */}
            <div className="lg:col-span-12">
              <AIStatusCore />
            </div>

            {/* Middle Row */}
            <div className="lg:col-span-6 h-[500px]">
              <CommandConsole />
            </div>
            <div className="lg:col-span-6 h-[500px]">
              <MemoryLogsPanel />
            </div>

            {/* Bottom Row */}
            <div className="lg:col-span-12">
              <SystemMetrics />
            </div>

            <div className="lg:col-span-12">
              <DataVisualizers />
            </div>
          </div>

          {/* Real-time System Monitor */}
          <SystemMonitor />

          {/* Bottom Info Bar */}
          <div className="fixed bottom-0 left-0 right-0 glass-panel py-2 px-6 border-t border-jarvis-cyan/20 backdrop-blur-xl">
            <div className="max-w-[1920px] mx-auto flex items-center justify-between text-xs font-mono">
              <div className="flex items-center space-x-6">
                <span className="text-gray-400">
                  VERSION: <span className="text-jarvis-cyan">v3.14.159</span>
                </span>
                <span className="text-gray-400">
                  MODE: <span className="text-jarvis-cyan">ADVANCED</span>
                </span>
                <span className="text-gray-400">
                  SECURITY: <span className="text-green-400">ENCRYPTED</span>
                </span>
                <span className="text-gray-400">
                  SHORTCUTS: <span className="text-jarvis-cyan">Ctrl+K (Console) • F11 (Fullscreen)</span>
                </span>
              </div>
              <div className="text-gray-500">
                © 2026 Stark Industries • Functional AI System
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
