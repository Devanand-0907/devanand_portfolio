"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, CheckCircle2, Cpu } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Inplant Training - Robotics & Automation",
      company: "Robomiracle Technologies Pvt Ltd",
      location: "Coimbatore, Tamil Nadu",
      period: "June 2025",
      description: [
        "Gained valuable hands-on exposure to robotics, industrial automation, and microcontrollers.",
        "Developed and successfully tested mini-projects under direct industry mentorship.",
        "Acquired practical experience working with robotic design concepts and sensor interfacing (real-time data acquisition).",
        "Substantially improved collaborative teamwork and real-world engineering problem-solving abilities.",
      ],
    },
  ];

  return (
    <section id="experience" className="relative py-24 bg-gradient-to-b from-[#030014] to-[#080718]">
      {/* Background neon elements */}
      <div className="absolute top-[10%] right-[10%] w-[350px] h-[350px] rounded-full radial-glow-purple opacity-20 blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-5xl px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-display text-xs uppercase tracking-widest text-primary-purple font-bold mb-2">
            Industry Experience
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Practical History
          </h3>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-primary-purple to-primary-blue"></div>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l-2 border-dashed border-white/10 ml-4 md:ml-8 pl-8 md:pl-12 py-4 flex flex-col gap-12">
          
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.2, ease: "easeOut" }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#030014] border-2 border-primary-purple shadow-[0_0_15px_rgba(139,92,246,0.6)]">
                <Cpu className="h-3 w-3 text-primary-purple animate-pulse" />
              </div>

              {/* Experience Card Content */}
              <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden group">
                {/* Glowing subtle border */}
                <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-gradient-to-b from-primary-purple to-primary-blue" />
                
                {/* Headers */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <h4 className="font-display text-lg sm:text-xl font-bold text-white tracking-wide">
                      {exp.role}
                    </h4>
                    <span className="mt-1 font-display text-sm font-semibold text-primary-cyan flex items-center gap-1.5">
                      {exp.company}
                    </span>
                  </div>
                  
                  {/* Period & Location tags */}
                  <div className="flex flex-col gap-1.5 items-start sm:items-end font-mono text-xs text-gray-400">
                    <span className="flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 font-semibold text-white">
                      <Calendar className="h-3.5 w-3.5 text-primary-purple" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-gray-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="flex flex-col gap-3.5 text-sm sm:text-base text-gray-300 leading-relaxed font-sans">
                  {exp.description.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary-cyan mt-0.5 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
          
        </div>

      </div>
    </section>
  );
}
