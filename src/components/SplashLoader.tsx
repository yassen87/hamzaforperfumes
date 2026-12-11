"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface SplashLoaderProps {
  onComplete: () => void;
}

export default function SplashLoader({ onComplete }: SplashLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "flying" | "done">("loading");

  useEffect(() => {
    // Progress counter 0 to 100% over 1.8 seconds
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // progressive increment
        const next = prev + (prev < 60 ? 3 : 5);
        return next > 100 ? 100 : next;
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Small pause at 100% then trigger flying to header
      const flyTimer = setTimeout(() => {
        setPhase("flying");
      }, 250);

      // Complete and unmount after fly transition
      const finishTimer = setTimeout(() => {
        setPhase("done");
        onComplete();
      }, 1050);

      return () => {
        clearTimeout(flyTimer);
        clearTimeout(finishTimer);
      };
    }
  }, [progress, onComplete]);

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === "flying" ? 0 : 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="fixed inset-0 z-[9999] pointer-events-none flex items-center justify-center bg-[#0D0B0A]"
      >
        {/* Soft Golden Ambient Light */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{
              scale: [1, 1.25, 1],
              opacity: [0.15, 0.35, 0.15],
            }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className="w-80 sm:w-[450px] h-80 sm:h-[450px] bg-[#C5A880]/20 rounded-full blur-[120px]"
          />
        </div>

        {/* Center Loading Stage & Logo Flying Animation */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 w-full h-full">
          
          {/* Logo with Smooth Flight to Header when phase === 'flying' */}
          <motion.div
            initial={{ scale: 0.75, opacity: 0, y: 15 }}
            animate={
              phase === "loading"
                ? {
                    scale: 1,
                    opacity: 1,
                    y: 0,
                    x: 0,
                  }
                : {
                    // Flies right into the navbar brand position at top right in RTL!
                    scale: 0.28,
                    x: "calc(50vw - 42px)", // glide to navbar right corner
                    y: "calc(-50vh + 36px)", // glide to navbar top
                    opacity: 0.9,
                  }
            }
            transition={{
              duration: 0.75,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative"
          >
            {/* Golden Halo Ring around logo */}
            {phase === "loading" && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                className="absolute -inset-4 sm:-inset-6 rounded-full border border-[#C5A880]/30 border-dashed pointer-events-none"
              />
            )}

            <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-3xl p-3 bg-gradient-to-b from-[#1C1713] to-[#0E0C0A] border border-[#C5A880]/40 shadow-[0_10px_40px_rgba(197,168,128,0.25)] flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="حمزه للعطور"
                width={160}
                height={160}
                priority
                className="w-full h-full object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
              />
            </div>
          </motion.div>

          {/* Texts & Progress Bar (Fade out immediately when logo flies) */}
          <AnimatePresence>
            {phase === "loading" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15, transition: { duration: 0.25 } }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-8 space-y-4 flex flex-col items-center"
              >
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-cairo text-white tracking-wide">
                    حمزه للعطور
                  </h2>
                  <span className="text-[11px] sm:text-xs text-[#C5A880] tracking-[0.25em] uppercase font-mono block mt-1">
                    HAMZA FOR PERFUMES
                  </span>
                </div>

                {/* Minimalist Golden Progress Line */}
                <div className="w-48 sm:w-64 space-y-2 pt-2">
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#8C6D46] via-[#C5A880] to-white rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#A89E8E]">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#C5A880] animate-spin" style={{ animationDuration: "3s" }} />
                      <span>جاري تحضير العطور...</span>
                    </span>
                    <span className="font-mono text-white font-bold">{progress}%</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
