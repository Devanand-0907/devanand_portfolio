"use client";

import { motion } from "framer-motion";
import { Mail, ArrowDown, Download, Briefcase, MessageSquare } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden pt-28 pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Text Area */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 text-left flex flex-col justify-center"
        >
          {/* Welcome Tag */}
          <motion.div variants={itemVariants} className="mb-4 inline-flex items-center self-start gap-2 rounded-full border border-primary-blue/30 bg-primary-blue/5 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-cyan opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-cyan"></span>
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary-cyan">
              Available for Opportunities
            </span>
          </motion.div>

          {/* Name Header */}
          <motion.h1 variants={itemVariants} className="mb-2 font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white">
            DEVANAND N
          </motion.h1>

          {/* ECE Title Tag */}
          <motion.h2 variants={itemVariants} className="mb-6 font-display text-lg sm:text-xl font-semibold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-primary-blue via-primary-purple to-primary-cyan">
            Electronics & Communication Engineering Student | RF & Antenna Enthusiast | Innovator
          </motion.h2>

          {/* Career Statement */}
          <motion.p variants={itemVariants} className="mb-8 max-w-2xl text-base leading-relaxed text-gray-400 font-sans">
            Passionate Electronics and Communication Engineering student with interests in RF Engineering, Antenna Design, IoT, Robotics, AI-driven solutions, and emerging technologies. Dedicated to building innovative engineering solutions through continuous learning and practical project development.
          </motion.p>

          {/* Action Call buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-8">
            <a
              href="/DEVANAND N Resume.pdf"
              download="DEVANAND_N_Resume.pdf"
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-blue via-primary-purple to-primary-cyan px-6 py-3.5 font-display text-sm font-semibold tracking-wide text-white hover:opacity-90 transition-all shadow-lg shadow-primary-blue/20 hover:scale-[1.02] cursor-pointer"
            >
              <Download className="h-4.5 w-4.5" />
              Download Resume
            </a>
            
            <button
              onClick={() => scrollTo("projects")}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 font-display text-sm font-semibold tracking-wide text-white hover:bg-white/10 hover:border-white/20 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <Briefcase className="h-4.5 w-4.5 text-primary-purple" />
              View Projects
            </button>

            <button
              onClick={() => scrollTo("contact")}
              className="flex items-center gap-2 rounded-xl border border-primary-cyan/20 bg-primary-cyan/5 px-6 py-3.5 font-display text-sm font-semibold tracking-wide text-primary-cyan hover:bg-primary-cyan/10 hover:border-primary-cyan/35 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <MessageSquare className="h-4.5 w-4.5" />
              Contact Me
            </button>
          </motion.div>

          {/* Social Icons list */}
          <motion.div variants={itemVariants} className="flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-gray-600">Connect:</span>
            
            <a
              href="https://www.linkedin.com/in/devanandn09"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-10 w-10 items-center justify-center rounded-lg border border-white/5 bg-white/3 hover:border-primary-blue/50 hover:bg-primary-blue/5 transition-all"
            >
              <LinkedinIcon className="h-5 w-5 text-gray-400 group-hover:text-primary-blue transition-colors" />
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-10 w-10 items-center justify-center rounded-lg border border-white/5 bg-white/3 hover:border-primary-purple/50 hover:bg-primary-purple/5 transition-all"
            >
              <GithubIcon className="h-5 w-5 text-gray-400 group-hover:text-primary-purple transition-colors" />
            </a>

            <a
              href="mailto:deva49074@gmail.com"
              className="group flex h-10 w-10 items-center justify-center rounded-lg border border-white/5 bg-white/3 hover:border-primary-cyan/50 hover:bg-primary-cyan/5 transition-all"
            >
              <Mail className="h-5 w-5 text-gray-400 group-hover:text-primary-cyan transition-colors" />
            </a>
          </motion.div>
        </motion.div>

        {/* Visual Vector Artwork representing Electromagnetics */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          <div className="w-full max-w-[420px] aspect-square relative flex items-center justify-center">
            {/* Glowing radial backdrop */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-blue/10 via-primary-purple/10 to-primary-cyan/10 rounded-full blur-3xl scale-90 animate-pulse-slow"></div>
            
            {/* Main Interactive SVG */}
            <svg
              viewBox="0 0 400 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full relative z-10 animate-float"
            >
              {/* Outer electromagnetic wave circles */}
              <circle cx="200" cy="200" r="180" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 8" className="opacity-20 animate-spin" style={{ animationDuration: "120s" }} />
              <circle cx="200" cy="200" r="150" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="6 12" className="opacity-30 animate-spin" style={{ animationDuration: "90s", animationDirection: "reverse" }} />
              <circle cx="200" cy="200" r="120" stroke="#06b6d4" strokeWidth="1.2" strokeDasharray="3 6" className="opacity-40 animate-spin" style={{ animationDuration: "60s" }} />

              {/* Antenna ground plane design */}
              <rect x="110" y="320" width="180" height="10" rx="3" fill="#8b5cf6" fillOpacity="0.1" stroke="#8b5cf6" strokeWidth="1" className="opacity-40" />
              <line x1="200" y1="200" x2="200" y2="320" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="4 4" className="opacity-50" />

              {/* Center Radiation Pattern lobes */}
              <path d="M200 200 C250 120 300 200 200 200 Z" fill="url(#blue_glow)" stroke="#3b82f6" strokeWidth="1.5" className="opacity-60" />
              <path d="M200 200 C150 120 100 200 200 200 Z" fill="url(#cyan_glow)" stroke="#06b6d4" strokeWidth="1.5" className="opacity-60" />
              <path d="M200 200 C200 100 200 100 200 200 Z" stroke="#8b5cf6" strokeWidth="3" strokeLinecap="round" />

              {/* Concentric dipole waves (propagating signals) */}
              <path d="M160 160 A 56.5 56.5 0 0 1 240 160" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" className="opacity-70 animate-pulse" />
              <path d="M140 140 A 84.8 84.8 0 0 1 260 140" stroke="#8b5cf6" strokeWidth="2.5" strokeLinecap="round" className="opacity-55 animate-pulse" style={{ animationDelay: "0.2s" }} />
              <path d="M120 120 A 113.1 113.1 0 0 1 280 120" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" className="opacity-40 animate-pulse" style={{ animationDelay: "0.4s" }} />

              {/* Core active transmitter nodes */}
              <circle cx="200" cy="200" r="8" fill="#8b5cf6" className="shadow-[0_0_20px_rgba(139,92,246,0.8)]" />
              <circle cx="200" cy="200" r="3" fill="#ffffff" />
              
              {/* Polar plot angle lines */}
              <line x1="200" y1="20" x2="200" y2="380" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.15" />
              <line x1="20" y1="200" x2="380" y2="200" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.15" />
              <line x1="72" y1="72" x2="328" y2="328" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.1" />
              <line x1="72" y1="328" x2="328" y2="72" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.1" />

              {/* Definitions for gradients */}
              <defs>
                <radialGradient id="blue_glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="cyan_glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Floating scroll down prompt */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity">
        <span className="font-mono text-[10px] tracking-widest uppercase text-gray-500">
          Scroll Down
        </span>
        <button
          onClick={() => scrollTo("about")}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 cursor-pointer animate-bounce"
        >
          <ArrowDown className="h-4 w-4 text-white" />
        </button>
      </div>
    </section>
  );
}
