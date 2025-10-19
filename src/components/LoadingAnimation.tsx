import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Loader2 } from 'lucide-react';
import { AnimatedBackground } from './AnimatedBackground';

const loadingMessages = [
  'Analyzing your startup idea...',
  'Crafting your unique value proposition...',
  'Generating compelling taglines...',
  'Building your elevator pitch...',
  'Identifying market opportunities...',
  'Designing your pitch structure...',
  'Adding the finishing touches...',
];

export function LoadingAnimation() {
  const [currentMessage, setCurrentMessage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % loadingMessages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
      <AnimatedBackground />
      
      <div className="fixed inset-0 bg-gradient-to-br from-black via-black to-yellow-900/20 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="inline-block mb-8"
        >
          <Sparkles className="w-20 h-20 text-primary gold-glow" />
        </motion.div>

        <h2 className="text-3xl font-bold text-white mb-4">
          AI is generating your pitch...
        </h2>

        <motion.div
          key={currentMessage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
          className="text-xl text-primary mb-8"
        >
          {loadingMessages[currentMessage]}
        </motion.div>

        <div className="flex items-center justify-center gap-2">
          <Loader2 className="w-6 h-6 text-accent animate-spin" />
          <span className="text-white/60">This may take a few moments</span>
        </div>

        <div className="mt-12 flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
              className="w-3 h-3 rounded-full bg-primary"
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
