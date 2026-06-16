"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  title: string;
  subtitle?: string;
  status: string;
  category: "RF & Antenna" | "AI Projects" | "IoT Projects" | "Patent Projects";
  description: string[];
  svgVisual: React.ReactNode;
  tags: string[];
}

export default function Projects() {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "RF & Antenna", "AI Projects", "IoT Projects", "Patent Projects"];

  const projects: Project[] = [
    {
      title: "CPW Fed Fractal Antenna (2.4 THz)",
      status: "Ongoing",
      category: "RF & Antenna",
      tags: ["Ansys HFSS", "Fractal Geometry", "THz Band", "Electromagnetics"],
      description: [
        "Designing a highly compact fractal antenna aimed at size reduction and multiband performance.",
        "Performing electromagnetic simulations using Ansys HFSS to optimize structural parameters.",
        "Evaluating return loss, VSWR, and radiation patterns; prototype fabrication and validation is planned.",
      ],
      svgVisual: (
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full opacity-60">
          <circle cx="50" cy="50" r="45" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="2 2" />
          <path d="M50 5 L95 50 L50 95 L5 50 Z" stroke="#8b5cf6" strokeWidth="0.8" />
          <path d="M50 25 L75 50 L50 75 L25 50 Z" stroke="#06b6d4" strokeWidth="0.8" />
          <path d="M50 35 L65 50 L50 65 L35 50 Z" stroke="#3b82f6" strokeWidth="0.8" />
          <circle cx="50" cy="50" r="4" fill="#06b6d4" />
          <line x1="50" y1="5" x2="50" y2="95" stroke="#ffffff" strokeWidth="0.2" strokeOpacity="0.2" />
          <line x1="5" y1="50" x2="95" y2="50" stroke="#ffffff" strokeWidth="0.2" strokeOpacity="0.2" />
        </svg>
      ),
    },
    {
      title: "AVISHIELD – Intelligent Runway Safety System",
      subtitle: "Airport Authority of India, Coimbatore",
      status: "Approval Pending",
      category: "AI Projects",
      tags: ["AI Vision", "Real-time Monitoring", "Intrusion Detection", "Aviation Safety"],
      description: [
        "Proposed an intelligent runway safety concept integrating AI-based computer vision techniques.",
        "Features real-time monitoring and active intrusion detection to prevent runway incursions.",
        "Aimed at enhancing overall operational safety, especially during dense traffic and low-visibility conditions.",
      ],
      svgVisual: (
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full opacity-60">
          {/* Runway perspective */}
          <path d="M25 90 L45 30 L55 30 L75 90 Z" fill="#ffffff" fillOpacity="0.03" stroke="#8b5cf6" strokeWidth="0.8" />
          <line x1="50" y1="30" x2="50" y2="90" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4 4" />
          {/* Radar scan wave */}
          <path d="M10 30 A 45 45 0 0 1 90 30" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="1 3" />
          <path d="M25 20 A 30 30 0 0 1 75 20" stroke="#06b6d4" strokeWidth="0.5" />
          {/* Target marker */}
          <circle cx="48" cy="45" r="3" stroke="#ef4444" strokeWidth="0.8" />
          <line x1="40" y1="45" x2="56" y2="45" stroke="#ef4444" strokeWidth="0.4" />
          <line x1="48" y1="37" x2="48" y2="53" stroke="#ef4444" strokeWidth="0.4" />
        </svg>
      ),
    },
    {
      title: "SURFACEGUARD",
      subtitle: "Invenire, Coimbatore",
      status: "Patent Granted",
      category: "Patent Projects",
      tags: ["Surface Engineering", "Durability System", "Technical Claim Drafting", "IP Development"],
      description: [
        "Participated in the ideation and technical refinement of SURFACEGUARD, a novel system for surface protection and durability.",
        "Collaborated on designing mechanism workflows and drafting patent claims to protect physical implementation details.",
        "Refined technical performance benchmarks and prepared technical sheets for official intellectual property filing.",
      ],
      svgVisual: (
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full opacity-60">
          {/* Shield mesh */}
          <path d="M50 10 C65 10 80 15 80 30 C80 55 50 85 50 85 C50 85 20 55 20 30 C20 15 35 10 50 10 Z" stroke="#06b6d4" strokeWidth="1" />
          <path d="M50 20 C60 20 70 23 70 32 C70 50 50 72 50 72 C50 72 30 50 30 32 C30 23 40 20 50 20 Z" stroke="#8b5cf6" strokeWidth="0.6" strokeDasharray="3 3" />
          {/* Core node */}
          <circle cx="50" cy="40" r="5" fill="#3b82f6" />
          <path d="M40 40 L60 40" stroke="#ffffff" strokeWidth="0.5" />
          <path d="M50 30 L50 50" stroke="#ffffff" strokeWidth="0.5" />
        </svg>
      ),
    },
    {
      title: "RELIEVO",
      subtitle: "Invenire, Coimbatore",
      status: "Patent Granted",
      category: "Patent Projects",
      tags: ["Sustainability", "Mechanical Structuring", "Concept Formulation", "IP documentation"],
      description: [
        "Contributed to the development of RELIEVO, an innovative, sustainable engineering solution.",
        "Assisted in formulation of concepts, mechanical structuring, and designing technical diagrams.",
        "Participated actively in structuring patent documentation, technical descriptions, and claims.",
      ],
      svgVisual: (
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full opacity-60">
          {/* Eco sustainability leaf/cycle theme */}
          <circle cx="50" cy="50" r="35" stroke="#3b82f6" strokeWidth="0.6" strokeDasharray="4 2" />
          <path d="M50 15 C65 25 65 55 50 85 C35 55 35 25 50 15 Z" stroke="#06b6d4" strokeWidth="1" />
          <path d="M50 45 L65 30" stroke="#8b5cf6" strokeWidth="0.8" />
          <path d="M50 60 L35 45" stroke="#3b82f6" strokeWidth="0.8" />
          <circle cx="50" cy="50" r="3" fill="#8b5cf6" />
        </svg>
      ),
    },
    {
      title: "Microstrip Patch Antenna (2 GHz)",
      status: "Completed",
      category: "RF & Antenna",
      tags: ["RF Calculations", "Patch Antenna", "S-Parameters", "VSWR"],
      description: [
        "Designed and evaluated a compact microstrip patch antenna targeting 2 GHz frequency operation.",
        "Performed rigorous theoretical math calculations for ground, patch substrate height, and width.",
        "Conducted electromagnetic evaluation and performance analysis to assess S-parameters and gain.",
      ],
      svgVisual: (
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full opacity-60">
          {/* Ground board */}
          <rect x="15" y="25" width="70" height="50" rx="3" stroke="#8b5cf6" strokeWidth="1" fill="#8b5cf6" fillOpacity="0.02" />
          {/* Substrate layer */}
          <rect x="25" y="32" width="50" height="36" rx="2" stroke="#3b82f6" strokeWidth="0.8" />
          {/* Patch feedline */}
          <path d="M50 75 L50 53 M40 53 L60 53 L60 38 L40 38 Z" stroke="#06b6d4" strokeWidth="1.2" fill="#06b6d4" fillOpacity="0.1" />
          {/* Wave ripple */}
          <path d="M35 15 A 15 15 0 0 1 65 15" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="1 2" />
        </svg>
      ),
    },
    {
      title: "Smoke Detector System",
      status: "Completed",
      category: "IoT Projects",
      tags: ["Microcontrollers", "Sensors", "Automation", "Safety Alert"],
      description: [
        "Designed and built a sensor-based safety system capable of early fire and smoke detection.",
        "Integrated specialized gas sensors with an onboard microcontroller for real-time monitoring.",
        "Programmed automated threshold warnings and automatic buzzer/alarm relay triggers.",
      ],
      svgVisual: (
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full opacity-60">
          {/* Alarm system ring */}
          <circle cx="50" cy="50" r="30" stroke="#ef4444" strokeWidth="1" strokeDasharray="3 3" className="animate-pulse" />
          <rect x="35" y="35" width="30" height="30" rx="6" stroke="#3b82f6" strokeWidth="1" />
          {/* Sensor lines */}
          <path d="M50 25 L50 35 M50 65 L50 75 M25 50 L35 50 M65 50 L75 50" stroke="#06b6d4" strokeWidth="0.8" />
          {/* Core flame node */}
          <path d="M46 54 C46 54 48 44 50 44 C52 44 54 54 54 54 C54 57 52 58 50 58 C48 58 46 57 46 54 Z" fill="#ef4444" />
        </svg>
      ),
    },
  ];

  const filteredProjects = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 bg-gradient-to-b from-[#030014] to-[#080718]">
      {/* Visual background decorations */}
      <div className="absolute top-[20%] left-[10%] w-[450px] h-[450px] rounded-full radial-glow-blue opacity-15 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[5%] w-[400px] h-[400px] rounded-full radial-glow-cyan opacity-15 blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-12 text-center">
          <h2 className="font-display text-xs uppercase tracking-widest text-primary-cyan font-bold mb-2">
            Showcase of Works
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Academic & Patent Projects
          </h3>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-primary-blue to-primary-cyan"></div>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`cursor-pointer px-4.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                filter === cat
                  ? "bg-gradient-to-r from-primary-blue to-primary-cyan text-white border-transparent shadow-lg shadow-primary-blue/15"
                  : "bg-white/3 border-white/5 text-gray-400 hover:text-white hover:bg-white/8 hover:border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-card flex flex-col rounded-2xl overflow-hidden relative group hover:border-white/10"
              >
                {/* Visual Cover Layer */}
                <div className="h-44 w-full bg-black/60 flex items-center justify-center relative border-b border-white/5 overflow-hidden group-hover:bg-black/50 transition-colors">
                  {/* Glowing background inside cover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030014] to-transparent opacity-60 z-10" />
                  <div className="absolute h-24 w-24 rounded-full bg-primary-purple/10 blur-xl group-hover:bg-primary-purple/20 transition-all duration-300" />
                  
                  {/* Embedded SVG vector visual */}
                  <div className="h-32 w-32 relative z-20 transition-transform duration-500 group-hover:scale-105">
                    {project.svgVisual}
                  </div>
                  
                  {/* Category overlay */}
                  <span className="absolute top-4 left-4 z-20 font-mono text-[9px] font-bold uppercase tracking-widest text-gray-400 bg-white/5 border border-white/5 rounded-md px-2 py-0.5">
                    {project.category}
                  </span>

                  {/* Status Indicator */}
                  <span
                    className={`absolute top-4 right-4 z-20 font-mono text-[9px] font-bold uppercase tracking-widest rounded-md px-2 py-0.5 border ${
                      project.status.includes("Granted")
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                        : project.status.includes("Pending")
                        ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                        : project.status.includes("Ongoing")
                        ? "bg-primary-cyan/10 border-primary-cyan/30 text-primary-cyan"
                        : "bg-gray-500/10 border-gray-500/30 text-gray-300"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Details Area */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Subtitle/Institute if any */}
                  {project.subtitle && (
                    <span className="font-display text-[10px] uppercase tracking-wider text-primary-purple font-semibold mb-1">
                      {project.subtitle}
                    </span>
                  )}
                  
                  {/* Title */}
                  <h4 className="font-display text-base font-bold text-white mb-4 leading-snug group-hover:text-primary-cyan transition-colors">
                    {project.title}
                  </h4>

                  {/* Bullet points */}
                  <ul className="flex flex-col gap-2.5 text-xs text-gray-400 font-sans leading-relaxed mb-6 flex-grow">
                    {project.description.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary-blue mt-1.5 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.tags.map((tag) => (
                      <span key={tag} className="font-mono text-[9px] text-gray-500 bg-white/3 border border-white/5 px-2 py-0.5 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
