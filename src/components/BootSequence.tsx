import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useDashboardStore } from '../store/dashboardStore';

/**
 * Cinematic boot-up sequence
 * Shows loading animation and system initialization messages
 */
export const BootSequence = () => {
  const { setStatus, addLog, setBootComplete } = useDashboardStore();
  const [messages, setMessages] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  const bootMessages = [
    'Initializing core systems...',
    `Loading neural network modules...`,
    `Establishing secure connections...`,
    `Browser: ${navigator.userAgent.split(' ')[0]}`,
    `Platform: ${navigator.platform}`,
    `Screen: ${window.screen.width}x${window.screen.height}`,
    `Memory: ${(performance as any).memory ? 
      `${((performance as any).memory.jsHeapSizeLimit / 1048576).toFixed(0)}MB available` : 
      'Available'}`,
    `Network: ${navigator.onLine ? 'Connected' : 'Offline'}`,
    'Calibrating sensors...',
    'Running diagnostics...',
    'Activating AI protocols...',
    'All systems operational. Welcome back.',
  ];

  useEffect(() => {
    let messageIndex = 0;
    let progressValue = 0;

    const messageInterval = setInterval(() => {
      if (messageIndex < bootMessages.length) {
        setMessages((prev) => [...prev, bootMessages[messageIndex]]);
        addLog({
          type: 'info',
          message: bootMessages[messageIndex],
        });
        messageIndex++;
      }
    }, 500);

    const progressInterval = setInterval(() => {
      progressValue += 2;
      setProgress(progressValue);
      if (progressValue >= 100) {
        clearInterval(progressInterval);
        clearInterval(messageInterval);
        setTimeout(() => {
          setStatus('online');
          setBootComplete(true);
          addLog({
            type: 'success',
            message: 'All systems operational',
          });
        }, 500);
      }
    }, 60);

    return () => {
      clearInterval(messageInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-jarvis-darker z-50 flex items-center justify-center">
      <div className="max-w-2xl w-full px-8">
        {/* Logo/Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl font-bold text-glow mb-4">J.A.R.V.I.S.</h1>
          <p className="text-jarvis-cyan font-mono text-sm">
            Just A Rather Very Intelligent System
          </p>
        </motion.div>

        {/* Boot Messages */}
        <div className="mb-8 h-48 overflow-hidden">
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-jarvis-cyan font-mono text-sm mb-2 flex items-center space-x-2"
              >
                <span className="text-green-400">{'>'}</span>
                <span>{message}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Progress Bar */}
        <div className="relative">
          <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
              className="h-full bg-gradient-to-r from-jarvis-blue to-jarvis-cyan"
              style={{
                boxShadow: '0 0 10px rgba(0, 217, 255, 0.8)',
              }}
            />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-jarvis-cyan font-mono text-sm mt-4"
          >
            {progress}%
          </motion.p>
        </div>

        {/* Animated Core */}
        <div className="flex justify-center mt-12">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-32 h-32 rounded-full border-4 border-jarvis-cyan"
            style={{
              boxShadow: '0 0 40px rgba(0, 217, 255, 0.6)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
