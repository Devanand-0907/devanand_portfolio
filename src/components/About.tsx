"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Globe, BookOpen, BrainCircuit } from "lucide-react";

export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: custom * 0.15, ease: "easeOut" as const },
    }),
  };

  return (
    <section id="about" className="relative py-24 bg-gradient-to-b from-[#030014] to-[#080718]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-display text-xs uppercase tracking-widest text-primary-cyan font-bold mb-2">
            Professional Profile
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            About Me
          </h3>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-primary-blue to-primary-cyan"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Summary Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col gap-6 text-gray-300 leading-relaxed font-sans"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-2">
              {/* Profile Image Frame */}
              <div className="relative h-28 w-28 sm:h-32 sm:w-32 flex-shrink-0 rounded-2xl overflow-hidden bg-gradient-to-br from-primary-blue via-primary-purple to-primary-cyan p-[1.5px] shadow-[0_0_25px_rgba(6,182,212,0.15)] group">
                <div className="h-full w-full rounded-2xl overflow-hidden bg-[#0b0825] relative">
                  <img
                    src="/profile.jpeg"
                    alt="Devanand N"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/50 to-transparent opacity-60" />
                </div>
              </div>
              
              <div className="text-center sm:text-left">
                <h4 className="text-xl font-bold font-display text-white flex items-center justify-center sm:justify-start gap-2">
                  <BrainCircuit className="text-primary-cyan h-6 w-6" />
                  ECE Student & Engineering Innovator
                </h4>
                <p className="mt-3 text-sm text-gray-300">
                  I am a final-year Electronics and Communication Engineering student at{" "}
                  <strong className="text-white">Dr. N.G.P Institute of Technology</strong>. My academic pathway is fueled by a deep-rooted passion for technology, hands-on experimentation, and developing next-generation hardware and system designs.
                </p>
              </div>
            </div>

            <p>
              My primary core interests lie in <strong className="text-white">RF Engineering, Antenna Design, IoT, automation, and AI-driven applications</strong>. Throughout my studies, I have focused on translating academic knowledge into practical applications, collaborating on multi-disciplinary engineering designs, and conducting technical conceptual research.
            </p>

            <p>
              As a quick learner with strong leadership, communication, and problem-solving skills, I have had the privilege to lead departmental activities, coordinate large events, and work on academic patents. I am actively seeking challenging opportunities in top engineering and technology domains where I can contribute to cutting-edge designs and grow professionally.
            </p>

            {/* Quick bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-blue/10 text-primary-blue">
                  <BookOpen className="h-4.5 w-4.5" />
                </div>
                <span className="text-sm font-semibold text-gray-200">Patent-driven Innovator</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-purple/10 text-primary-purple">
                  <GraduationCap className="h-4.5 w-4.5" />
                </div>
                <span className="text-sm font-semibold text-gray-200">RF & Electromagnetics Focus</span>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Key Statistics Grids */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            
            {/* CGPA Card */}
            <motion.div
              custom={0}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card glass-card-hover p-6 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 h-16 w-16 bg-primary-blue/5 rounded-bl-full group-hover:bg-primary-blue/10 transition-colors" />
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-blue/15 text-primary-blue">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="font-mono text-3xl font-extrabold text-white tracking-tight">7.89</span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-gray-500 font-bold">Cumulative CGPA</span>
              <span className="mt-2 text-xs text-gray-400">Dr. N.G.P. Institute of Tech</span>
            </motion.div>

            {/* Location Card */}
            <motion.div
              custom={1}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card glass-card-hover p-6 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 h-16 w-16 bg-primary-cyan/5 rounded-bl-full group-hover:bg-primary-cyan/10 transition-colors" />
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-cyan/15 text-primary-cyan">
                <MapPin className="h-6 w-6" />
              </div>
              <span className="font-display text-lg font-bold text-white tracking-tight">Coimbatore</span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-gray-500 font-bold">Location</span>
              <span className="mt-2 text-xs text-gray-400">Tamil Nadu, India</span>
            </motion.div>

            {/* Languages Card */}
            <motion.div
              custom={2}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card glass-card-hover p-6 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 h-16 w-16 bg-primary-purple/5 rounded-bl-full group-hover:bg-primary-purple/10 transition-colors" />
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-purple/15 text-primary-purple">
                <Globe className="h-6 w-6" />
              </div>
              <span className="font-display text-lg font-bold text-white tracking-tight">Tamil, English</span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-gray-500 font-bold">Languages Known</span>
              <span className="mt-2 text-xs text-gray-400">Tamil (Native) | English</span>
            </motion.div>

            {/* Education Timeline Brief */}
            <motion.div
              custom={3}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card glass-card-hover p-6 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 h-16 w-16 bg-primary-blue/5 rounded-bl-full group-hover:bg-primary-blue/10 transition-colors" />
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-blue/15 text-primary-cyan">
                <BookOpen className="h-6 w-6" />
              </div>
              <span className="font-mono text-lg font-bold text-white tracking-tight">2023 - 2027</span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-gray-500 font-bold">Academic Cycle</span>
              <span className="mt-2 text-xs text-gray-400">B.E. (Final-Year Student)</span>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
