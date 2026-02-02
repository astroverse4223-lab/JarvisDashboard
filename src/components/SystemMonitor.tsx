import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Real-time System Monitor
 * Displays actual system time and performance data
 */
export const SystemMonitor = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setUptime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatUptime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed top-6 right-6 flex items-center space-x-4 text-xs font-mono z-20">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel px-4 py-2"
      >
        <span className="text-gray-400">SYSTEM TIME:</span>{' '}
        <span className="text-jarvis-cyan ml-2">
          {currentTime.toLocaleTimeString()}
        </span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-panel px-4 py-2"
      >
        <span className="text-gray-400">SESSION:</span>{' '}
        <span className="text-green-400 ml-2">{formatUptime(uptime)}</span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-panel px-4 py-2"
      >
        <span className="text-gray-400">STATUS:</span>{' '}
        <span className="text-green-400 ml-2 animate-pulse">● ONLINE</span>
      </motion.div>
    </div>
  );
};
