import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading');

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setPhase('done'), 300);
          setTimeout(() => onComplete?.(), 1000);
          return 100;
        }
        return prev + Math.random() * 8 + 2;
      });
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
          style={{ background: '#02020a' }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          {/* Background orbs */}
          <div className="orb orb-primary w-96 h-96 top-1/4 left-1/4 opacity-30" />
          <div className="orb orb-accent w-64 h-64 bottom-1/4 right-1/4 opacity-20" />

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <div className="w-20 h-20 mx-auto mb-6 relative">
              <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="78" height="78" rx="16" stroke="url(#grad)" strokeWidth="1.5" />
                <text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle" fill="url(#grad)" fontSize="32" fontFamily="Syne" fontWeight="700">A</text>
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6366f1" />
                    <stop offset="1" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </svg>
              <motion.div
                className="absolute inset-0 rounded-2xl"
                style={{ boxShadow: '0 0 40px rgba(99,102,241,0.5)' }}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <h1 className="font-display text-2xl font-bold text-white tracking-widest uppercase">
              Kishor Gharti
            </h1>
            <p className="font-mono text-xs text-primary-400 mt-2 tracking-[0.2em]">
              FULL STACK DEVELOPER
            </p>
          </motion.div>

          {/* Progress bar */}
          <div className="w-64">
            <div className="h-px bg-dark-600 rounded-full overflow-hidden mb-3 relative">
              <div className="loader-bar absolute inset-0" />
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, #6366f1, #a855f7)' }}
                initial={{ width: '0%' }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>
            <div className="flex justify-between">
              <span className="font-mono text-xs text-slate-600">INITIALIZING</span>
              <span className="font-mono text-xs text-primary-400">
                {Math.min(Math.floor(progress), 100)}%
              </span>
            </div>
          </div>

          {/* Dots */}
          <div className="flex gap-2 mt-8">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-primary-500"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
