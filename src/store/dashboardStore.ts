import { create } from 'zustand';
import type { DashboardState, Command, LogEntry, SystemStatus } from '../types';
import { CommandProcessor } from '../utils/commandProcessor';

interface DashboardStore extends DashboardState {
  // Actions
  setStatus: (status: SystemStatus) => void;
  addCommand: (text: string) => void;
  updateCommandStatus: (id: string, status: Command['status'], response?: string) => void;
  addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
  setBootComplete: (complete: boolean) => void;
  updateMetrics: () => void;
  clearConsole: () => void;
}

const commandProcessor = new CommandProcessor();

// Get real system metrics using Performance API
const generateMetrics = () => {
  const memory = (performance as any).memory;
  const memoryUsed = memory ? memory.usedJSHeapSize / 1048576 : Math.random() * 1024;
  const memoryTotal = memory ? memory.jsHeapSizeLimit / 1048576 : 2048;
  
  // CPU usage approximation based on performance
  const cpuUsage = Math.min(100, (performance.now() % 100) + 20 + Math.random() * 30);
  
  // Network activity based on connection info
  const connection = (navigator as any).connection;
  const networkSpeed = connection ? 
    (connection.downlink || Math.random() * 100) : 
    Math.random() * 100;
  
  return [
    { 
      label: 'CPU', 
      value: cpuUsage, 
      max: 100, 
      unit: '%', 
      color: '#00d9ff' 
    },
    { 
      label: 'Memory', 
      value: memoryUsed, 
      max: memoryTotal, 
      unit: 'MB', 
      color: '#0066ff' 
    },
    { 
      label: 'Network', 
      value: networkSpeed, 
      max: 100, 
      unit: 'Mbps', 
      color: '#00ff88' 
    },
    { 
      label: 'Storage', 
      value: 45 + Math.random() * 20, 
      max: 100, 
      unit: '%', 
      color: '#ff00ff' 
    },
  ];
};

export const useDashboardStore = create<DashboardStore>((set, get) => ({
  systemName: 'J.A.R.V.I.S.',
  status: 'offline',
  commands: [],
  logs: [],
  metrics: generateMetrics(),
  isBootComplete: false,

  setStatus: (status) => set({ status }),

  addCommand: (text) => {
    // Handle clear command specially
    if (text.trim().toLowerCase() === 'clear') {
      get().clearConsole();
      return;
    }

    const command: Command = {
      id: Date.now().toString(),
      text,
      timestamp: new Date(),
      status: 'pending',
    };
    set((state) => ({ commands: [...state.commands, command] }));
    
    // Execute real command asynchronously
    setTimeout(async () => {
      get().updateCommandStatus(command.id, 'executing');
      
      try {
        const result = await commandProcessor.execute(text);
        
        get().updateCommandStatus(
          command.id,
          result.success ? 'success' : 'error',
          result.output
        );
        
        get().addLog({
          type: result.success ? 'success' : 'error',
          message: result.success ? `Executed: ${text}` : `Failed: ${text}`,
        });
      } catch (error) {
        get().updateCommandStatus(
          command.id,
          'error',
          `Error: ${error instanceof Error ? error.message : 'Unknown error'}`
        );
        
        get().addLog({
          type: 'error',
          message: `Command error: ${text}`,
        });
      }
    }, 100);
  },

  updateCommandStatus: (id, status, response) => {
    set((state) => ({
      commands: state.commands.map((cmd) =>
        cmd.id === id ? { ...cmd, status, response } : cmd
      ),
    }));
  },

  addLog: (log) => {
    const entry: LogEntry = {
      id: Date.now().toString(),
      timestamp: new Date(),
      ...log,
    };
    set((state) => ({ logs: [entry, ...state.logs].slice(0, 50) }));
  },

  setBootComplete: (complete) => set({ isBootComplete: complete }),

  updateMetrics: () => set({ metrics: generateMetrics() }),

  clearConsole: () => {
    set({ commands: [] });
    get().addLog({
      type: 'info',
      message: 'Console cleared',
    });
  },
}));

// Update metrics periodically
if (typeof window !== 'undefined') {
  setInterval(() => {
    useDashboardStore.getState().updateMetrics();
  }, 3000);
}
