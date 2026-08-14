import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ShieldCheck, Cpu } from 'lucide-react';

const WelcomeModal = ({ isOpen, userName }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-2xl overflow-hidden"
      >
        {/* Ambient 3D Glowing Background Light Orbs */}
        <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[120px] -top-24 -left-24 animate-pulse pointer-events-none" />
        <div className="absolute w-[500px] h-[500px] bg-purple-600/25 rounded-full blur-[120px] -bottom-24 -right-24 animate-pulse pointer-events-none" />
        <div className="absolute w-[400px] h-[400px] bg-amber-500/15 rounded-full blur-[100px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        {/* 3D Perspective Container */}
        <motion.div 
          initial={{ scale: 0.7, rotateX: 30, rotateY: -20, opacity: 0 }}
          animate={{ 
            scale: [0.7, 1.05, 1],
            rotateX: [30, -5, 0],
            rotateY: [-20, 5, 0],
            opacity: 1
          }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{ perspective: 1200 }}
          className="relative max-w-md w-full glass-panel p-8 rounded-3xl border border-cyan-500/30 text-center shadow-[0_0_80px_rgba(0,242,254,0.25)]"
        >
          {/* Animated Glowing 3D Badge */}
          <motion.div 
            animate={{ 
              rotateY: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              rotateY: { duration: 6, repeat: Infinity, ease: 'linear' },
              scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
            }}
            className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 p-0.5 shadow-[0_0_40px_rgba(0,242,254,0.6)] flex items-center justify-center"
          >
            <div className="w-full h-full bg-slate-950/90 rounded-[22px] flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-cyan-300 animate-pulse" />
            </div>
          </motion.div>

          {/* User Welcome Text */}
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg font-semibold text-slate-300 mb-2 flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5 text-emerald-400" /> Welcome Back, {userName || 'Student'}!
          </motion.h2>

          {/* 3D "Made by Utkarsh" Highlighted Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
            className="my-6 py-4 px-6 rounded-2xl bg-gradient-to-r from-slate-900/90 via-indigo-950/90 to-slate-900/90 border border-cyan-500/40 shadow-[0_0_30px_rgba(0,242,254,0.3)] relative overflow-hidden"
          >
            {/* Shimmer Light Bar */}
            <motion.div 
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent skew-x-12"
            />
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-1 flex items-center justify-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" /> AI System Powered By
            </p>
            <h1 className="text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-amber-300 drop-shadow-[0_0_20px_rgba(0,242,254,0.7)]">
              Made by Utkarsh
            </h1>
          </motion.div>

          {/* Loading status */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-center justify-center gap-2 text-xs font-medium text-slate-400"
          >
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            Initializing your personalized dashboard...
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default WelcomeModal;
