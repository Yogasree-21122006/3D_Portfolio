import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Plane, Loader2 } from 'lucide-react';
import { useProgress } from '@react-three/drei';
import { ThreeOuterIslandCanvas } from './ThreeScene';

interface IntroLoaderProps {
  onComplete: () => void;
}

export const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete }) => {
  const { active, progress } = useProgress();
  const [isRotating, setIsRotating] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleEnter = () => {
    if (isExiting) return;
    setIsExiting(true);
    setTimeout(() => {
      onComplete();
    }, 500);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 w-full h-[100dvh] bg-gradient-to-b from-sky-200 via-pink-50 to-purple-100 overflow-hidden select-none"
      initial={{ opacity: 1 }}
      animate={{
        opacity: isExiting ? 0 : 1,
        scale: isExiting ? 1.06 : 1,
      }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Top Minimal Identity Header (Unobstructed view of the 3D Island) */}
      <div className="absolute top-4 sm:top-6 left-4 right-4 z-20 max-w-7xl mx-auto flex items-center justify-between gap-3 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/80 backdrop-blur-md border border-white shadow-sm">
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-purple-deep via-purple-vibrant to-pink-500 flex items-center justify-center text-white font-display font-extrabold text-xs">
            YS
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display font-extrabold text-xs sm:text-sm text-dark-text tracking-tight">
              YOGA SREE S
            </span>
            <span className="text-[10px] font-medium text-dark-muted hidden sm:block">
              AI &amp; Data Science Portfolio
            </span>
          </div>
        </div>

        <button
          onClick={handleEnter}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/85 hover:bg-white text-purple-deep border border-purple-light/60 shadow-sm text-xs font-bold transition-all hover:scale-105 active:scale-95"
        >
          <span>Skip</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Full-Screen Real GLB 3D Island + Biplane + Sky + Bird */}
      <div className="w-full h-full">
        <ThreeOuterIslandCanvas
          isRotating={isRotating}
          setIsRotating={setIsRotating}
          onEnterPortfolio={handleEnter}
          isMobile={isMobile}
        />
      </div>

      {/* Lightweight GLB Stream Progress Pill (Disappears automatically once models render) */}
      {active && progress < 100 && (
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/85 backdrop-blur-md border border-purple-light shadow-glass text-xs font-bold text-purple-deep">
            <Loader2 className="w-4 h-4 animate-spin text-pink-500" />
            <span>Loading 3D Island... {Math.round(progress)}%</span>
          </div>
        </div>
      )}

      {/* Bottom Clean Click-to-Explore Action Bar (No giant info-box clutter) */}
      <div className="absolute bottom-5 sm:bottom-8 left-4 right-4 z-20 flex flex-col items-center gap-2.5 pointer-events-none">
        <button
          onClick={handleEnter}
          className="pointer-events-auto inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-purple-deep via-purple-vibrant to-pink-500 shadow-purple-glow hover:scale-105 active:scale-95 transition-all group border border-white/40"
        >
          <Plane className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          <span>Explore Portfolio</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/75 backdrop-blur-md border border-white/80 text-[10px] sm:text-xs font-semibold text-dark-muted shadow-xs text-center max-w-full">
          <Compass className="w-3 h-3 text-purple-deep shrink-0" />
          <span className="sm:hidden">Swipe to fly &bull; Tap island to enter</span>
          <span className="hidden sm:inline">Drag or use ← → keys to fly &bull; Click island or button to enter</span>
        </div>
      </div>
    </motion.div>
  );
};
