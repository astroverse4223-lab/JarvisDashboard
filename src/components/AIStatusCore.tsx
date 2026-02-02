import { motion } from 'framer-motion';
import { Activity, Zap } from 'lucide-react';
import { useDashboardStore } from '../store/dashboardStore';
import { useEffect, useState } from 'react';

/**
 * AI Status Core - The heart of the dashboard
 * Shows system name, status, and animated core pulse
 */
export const AIStatusCore = () => {
  const { systemName, status } = useDashboardStore();
  const [pulseIntensity, setPulseIntensity] = useState(0.5);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseIntensity(Math.random() * 0.5 + 0.5);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const statusColors = {
    online: 'text-green-400',
    processing: 'text-jarvis-cyan',
    offline: 'text-gray-500',
    standby: 'text-yellow-400',
  };

  const statusLabels = {
    online: 'ONLINE',
    processing: 'PROCESSING',
    offline: 'OFFLINE',
    standby: 'STANDBY',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass-panel p-6 glow-cyan noise scanline"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-3xl font-bold text-glow">{systemName}</h1>
          <p className={`text-sm mt-1 font-mono ${statusColors[status]}`}>
            STATUS: {statusLabels[status]}
          </p>
        </div>
        <Activity className="w-8 h-8 text-jarvis-cyan animate-pulse-glow" />
      </div>

      {/* Core Pulse Visualization */}
      <div className="relative h-32 mt-4 flex items-center justify-center">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, pulseIntensity, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute w-20 h-20 rounded-full bg-jarvis-cyan blur-xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="relative w-16 h-16 rounded-full border-4 border-jarvis-cyan flex items-center justify-center"
        >
          <Zap className="w-6 h-6 text-jarvis-cyan" />
        </motion.div>
      </div>

      {/* Waveform */}
      <div className="mt-4 flex items-center justify-center space-x-1 h-12">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              height: [
                Math.random() * 30 + 10,
                Math.random() * 40 + 20,
                Math.random() * 30 + 10,
              ],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.1,
              ease: 'easeInOut',
            }}
            className="w-1 bg-jarvis-cyan rounded-full"
          />
        ))}
      </div>
    </motion.div>
  );
};
