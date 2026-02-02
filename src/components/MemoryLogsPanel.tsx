import { motion } from 'framer-motion';
import { ScrollText, ChevronDown } from 'lucide-react';
import { useDashboardStore } from '../store/dashboardStore';
import { useState } from 'react';

/**
 * Memory/Logs Panel - Shows system events and messages
 * Expandable entries with timestamps
 */
export const MemoryLogsPanel = () => {
  const { logs } = useDashboardStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const typeIcons = {
    info: 'ℹ',
    warning: '⚠',
    error: '✗',
    success: '✓',
  };

  const typeColors = {
    info: 'text-blue-400 border-blue-400/30',
    warning: 'text-yellow-400 border-yellow-400/30',
    error: 'text-red-400 border-red-400/30',
    success: 'text-green-400 border-green-400/30',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="glass-panel p-6 flex flex-col h-full noise"
    >
      <div className="flex items-center space-x-2 mb-4">
        <ScrollText className="w-5 h-5 text-jarvis-cyan" />
        <h2 className="text-lg font-semibold">System Logs</h2>
        <span className="text-xs text-gray-500 font-mono">({logs.length})</span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-thin scrollbar-thumb-jarvis-cyan/30 scrollbar-track-transparent">
        {logs.length === 0 ? (
          <p className="text-gray-500 text-sm font-mono">No logs yet...</p>
        ) : (
          logs.map((log) => {
            const isExpanded = expandedId === log.id;
            return (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`p-3 rounded-lg border ${typeColors[log.type]} bg-black/20 cursor-pointer hover:bg-black/40 transition-colors`}
                onClick={() => setExpandedId(isExpanded ? null : log.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-2 flex-1">
                    <span className="text-lg">{typeIcons[log.type]}</span>
                    <div className="flex-1">
                      <p className="text-sm font-mono">{log.message}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {log.timestamp.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  {log.details && (
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </motion.div>
                  )}
                </div>
                {log.details && isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-2 pt-2 border-t border-gray-700"
                  >
                    <p className="text-xs text-gray-400 font-mono">{log.details}</p>
                  </motion.div>
                )}
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
};
