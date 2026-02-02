import { motion } from 'framer-motion';
import { Terminal, Send } from 'lucide-react';
import { useDashboardStore } from '../store/dashboardStore';
import { useState, useRef, useEffect } from 'react';

/**
 * Command Console - Interactive command input and execution
 * Displays command history with animated feedback
 */
export const CommandConsole = () => {
  const { commands, addCommand } = useDashboardStore();
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const consoleRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new commands arrive
  useEffect(() => {
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [commands]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      addCommand(input.trim());
      setInput('');
    }
  };

  // Focus input with keyboard shortcut (Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const statusIcons = {
    pending: '⏳',
    executing: '⚡',
    success: '✓',
    error: '✗',
  };

  const statusColors = {
    pending: 'text-yellow-400',
    executing: 'text-jarvis-cyan animate-pulse',
    success: 'text-green-400',
    error: 'text-red-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="glass-panel p-6 flex flex-col h-full noise"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Terminal className="w-5 h-5 text-jarvis-cyan" />
          <h2 className="text-lg font-semibold">Command Console</h2>
        </div>
        <span className="text-xs text-gray-400 font-mono">CTRL+K to focus</span>
      </div>

      {/* Command History */}
      <div
        ref={consoleRef}
        className="flex-1 overflow-y-auto mb-4 space-y-3 pr-2 scrollbar-thin scrollbar-thumb-jarvis-cyan/30 scrollbar-track-transparent"
      >
        {commands.length === 0 ? (
          <p className="text-gray-500 text-sm font-mono">Awaiting input...</p>
        ) : (
          commands.map((cmd) => (
            <motion.div
              key={cmd.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="border-l-2 border-jarvis-cyan/50 pl-3"
            >
              <div className="flex items-start justify-between">
                <p className="text-sm font-mono text-jarvis-cyan flex items-center space-x-2">
                  <span className={statusColors[cmd.status]}>
                    {statusIcons[cmd.status]}
                  </span>
                  <span>&gt; {cmd.text}</span>
                </p>
                <span className="text-xs text-gray-500">
                  {cmd.timestamp.toLocaleTimeString()}
                </span>
              </div>
              {cmd.response && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs text-gray-300 mt-1 ml-6 font-mono"
                >
                  {cmd.response}
                </motion.p>
              )}
            </motion.div>
          ))
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex items-center space-x-2">
        <div
          className={`flex-1 flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
            isFocused
              ? 'bg-jarvis-cyan/10 border border-jarvis-cyan glow-cyan'
              : 'bg-black/30 border border-jarvis-cyan/30'
          }`}
        >
          <span className="text-jarvis-cyan font-mono">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Enter command..."
            className="flex-1 bg-transparent outline-none text-sm font-mono placeholder-gray-600"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="p-2 rounded-lg bg-jarvis-cyan/20 border border-jarvis-cyan hover:bg-jarvis-cyan/30 transition-colors"
        >
          <Send className="w-5 h-5 text-jarvis-cyan" />
        </motion.button>
      </form>
    </motion.div>
  );
};
