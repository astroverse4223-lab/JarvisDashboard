import { motion } from 'framer-motion';
import { Gauge } from 'lucide-react';
import { useDashboardStore } from '../store/dashboardStore';

/**
 * System Metrics - Real-time system performance indicators
 * Shows CPU, Memory, Network, GPU usage with circular progress
 */
export const SystemMetrics = () => {
  const { metrics } = useDashboardStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="glass-panel p-6 noise"
    >
      <div className="flex items-center space-x-2 mb-6">
        <Gauge className="w-5 h-5 text-jarvis-cyan" />
        <h2 className="text-lg font-semibold">System Metrics</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const percentage = (metric.value / metric.max) * 100;
          const circumference = 2 * Math.PI * 40;
          const strokeDashoffset = circumference - (percentage / 100) * circumference;

          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              className="flex flex-col items-center"
            >
              <div className="relative w-24 h-24">
                <svg className="transform -rotate-90 w-24 h-24">
                  {/* Background circle */}
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="6"
                    fill="none"
                    className="text-gray-800"
                  />
                  {/* Progress circle */}
                  <motion.circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke={metric.color}
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    style={{
                      strokeDasharray: circumference,
                      filter: `drop-shadow(0 0 8px ${metric.color})`,
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold" style={{ color: metric.color }}>
                    {metric.value.toFixed(metric.unit === '%' ? 0 : 1)}
                  </span>
                  <span className="text-xs text-gray-400">{metric.unit}</span>
                </div>
              </div>
              <p className="text-sm font-mono mt-2 text-gray-300">{metric.label}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
