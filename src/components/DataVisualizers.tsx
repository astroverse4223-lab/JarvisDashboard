import { motion } from 'framer-motion';
import { TrendingUp, BarChart3 } from 'lucide-react';
import { useEffect, useState } from 'react';

interface DataPoint {
  time: number;
  value: number;
}

/**
 * Data Visualizers - Line charts and radial progress indicators
 * Real-time animated data visualization
 */
export const DataVisualizers = () => {
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([]);
  const maxPoints = 50;

  useEffect(() => {
    const interval = setInterval(() => {
      setDataPoints((prev) => {
        const newPoint = {
          time: Date.now(),
          value: Math.random() * 100,
        };
        const updated = [...prev, newPoint].slice(-maxPoints);
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Calculate path for line chart
  const width = 300;
  const height = 100;
  const padding = 10;

  const pathData =
    dataPoints.length > 1
      ? dataPoints
          .map((point, index) => {
            const x = (index / (maxPoints - 1)) * (width - 2 * padding) + padding;
            const y = height - (point.value / 100) * (height - 2 * padding) - padding;
            return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
          })
          .join(' ')
      : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="glass-panel p-6 noise"
    >
      <div className="flex items-center space-x-2 mb-6">
        <TrendingUp className="w-5 h-5 text-jarvis-cyan" />
        <h2 className="text-lg font-semibold">Data Analytics</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Line Chart */}
        <div>
          <h3 className="text-sm text-gray-400 font-mono mb-3 flex items-center space-x-2">
            <BarChart3 className="w-4 h-4" />
            <span>Network Activity</span>
          </h3>
          <div className="bg-black/30 rounded-lg p-4 border border-jarvis-cyan/20">
            <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
              {/* Grid lines */}
              {Array.from({ length: 5 }).map((_, i) => (
                <line
                  key={i}
                  x1={padding}
                  y1={padding + (i * (height - 2 * padding)) / 4}
                  x2={width - padding}
                  y2={padding + (i * (height - 2 * padding)) / 4}
                  stroke="rgba(0, 217, 255, 0.1)"
                  strokeWidth="1"
                />
              ))}
              {/* Data line */}
              {pathData && (
                <motion.path
                  d={pathData}
                  fill="none"
                  stroke="#00d9ff"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    filter: 'drop-shadow(0 0 4px #00d9ff)',
                  }}
                />
              )}
              {/* Data points */}
              {dataPoints.map((point, index) => {
                const x = (index / (maxPoints - 1)) * (width - 2 * padding) + padding;
                const y = height - (point.value / 100) * (height - 2 * padding) - padding;
                return (
                  <motion.circle
                    key={point.time}
                    cx={x}
                    cy={y}
                    r="2"
                    fill="#00d9ff"
                    initial={{ scale: 0 }}
                    animate={{ scale: index === dataPoints.length - 1 ? [0, 1.5, 1] : 1 }}
                    transition={{ duration: 0.3 }}
                  />
                );
              })}
            </svg>
            <div className="flex justify-between mt-2 text-xs text-gray-500 font-mono">
              <span>-50s</span>
              <span>0s</span>
            </div>
          </div>
        </div>

        {/* Radial Progress Indicators */}
        <div>
          <h3 className="text-sm text-gray-400 font-mono mb-3">System Health</h3>
          <div className="grid grid-cols-2 gap-4">
            {['Power', 'Cooling', 'Security', 'Uptime'].map((label, index) => {
              const value = 75 + Math.random() * 20;
              const radius = 30;
              const circumference = 2 * Math.PI * radius;
              const strokeDashoffset = circumference - (value / 100) * circumference;

              return (
                <div key={label} className="flex flex-col items-center">
                  <svg className="transform -rotate-90 w-20 h-20">
                    <circle
                      cx="40"
                      cy="40"
                      r={radius}
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                      className="text-gray-800"
                    />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r={radius}
                      stroke="#00ff88"
                      strokeWidth="4"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ strokeDashoffset: circumference }}
                      animate={{ strokeDashoffset }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      style={{
                        strokeDasharray: circumference,
                        filter: 'drop-shadow(0 0 6px #00ff88)',
                      }}
                    />
                  </svg>
                  <p className="text-xs font-mono mt-1 text-gray-300">{label}</p>
                  <p className="text-xs text-green-400 font-mono">{value.toFixed(0)}%</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
