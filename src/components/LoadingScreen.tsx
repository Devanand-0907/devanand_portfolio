"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const logs = [
  "Initializing engineering workbench...",
  "Loading RF Simulation Tools...",
  "Calibrating microstrip patch models (2 GHz)...",
  "Parsing fractal antenna parameters (2.4 THz)...",
  "Checking patent databases for SURFACEGUARD & RELIEVO...",
  "Establishing secure connection to Dr. N.G.P. iTech...",
  "System operational. Welcome to Devanand's Portfolio."
];

export default function LoadingScreen({ finishLoading }: { finishLoading: () => void }) {
  const [percent, setPercent] = useState(0);
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    // Percentage counter
    const counterInterval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(counterInterval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 2; // Random increment
      });
    }, 45);

    // Logging text cycling
    const logInterval = setInterval(() => {
      setLogIndex((prev) => {
        if (prev < logs.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 300);

    return () => {
      clearInterval(counterInterval);
      clearInterval(logInterval);
    };
  }, []);

  useEffect(() => {
    if (percent >= 100) {
      const timeout = setTimeout(() => {
        finishLoading();
      }, 600);
      return () => clearTimeout(timeout);
    }
  }, [percent, finishLoading]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030014] text-[#f3f4f6]">
      {/* Background neon glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary-blue/10 blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-primary-purple/10 blur-3xl animate-pulse-slow"></div>

      <div className="relative z-10 w-full max-w-md px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          {/* Logo Symbol */}
          <div className="relative mb-8 flex h-20 w-20 items-center justify-center rounded-xl bg-gradient-to-br from-primary-blue via-primary-purple to-primary-cyan p-[1px] shadow-[0_0_30px_rgba(139,92,246,0.3)]">
            <div className="flex h-full w-full items-center justify-center rounded-xl bg-[#0b0825] font-display text-2xl font-bold tracking-wider text-white">
              DN
            </div>
            <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-primary-blue to-primary-cyan opacity-20 blur-md animate-pulse"></div>
          </div>

          {/* Heading */}
          <h2 className="mb-2 font-display text-xl font-bold tracking-widest uppercase text-white">
            DEVANAND N
          </h2>
          <p className="mb-8 font-mono text-xs tracking-wider text-gray-500 uppercase">
            ECE Engineering Student
          </p>

          {/* Progress bar */}
          <div className="relative mb-4 h-[2px] w-full bg-gray-900 rounded-full overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary-blue via-primary-purple to-primary-cyan"
              style={{ width: `${percent}%` }}
              transition={{ ease: "easeInOut" }}
            />
          </div>

          {/* Statistics and Details */}
          <div className="flex w-full items-center justify-between font-mono text-xs text-gray-400">
            <span className="text-primary-cyan">SYSTEM STATUS: BOOTING</span>
            <span className="font-bold text-white">{percent}%</span>
          </div>

          {/* Log terminal */}
          <div className="mt-6 w-full rounded-lg bg-black/40 border border-white/5 p-3 font-mono text-[10px] text-gray-400 min-h-[50px] flex items-center justify-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={logIndex}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 5 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2"
              >
                <span className="text-primary-purple">&gt;</span>
                <span>{logs[logIndex]}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
