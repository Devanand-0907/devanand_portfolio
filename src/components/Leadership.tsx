"use client";

import { motion } from "framer-motion";
import { UserCheck, Landmark, CheckCircle2 } from "lucide-react";

export default function Leadership() {
  const roles = [
    {
      title: "Class Representative",
      subtitle: "Elected Leadership Role",
      icon: <UserCheck className="h-6 w-6" />,
      color: "border-primary-blue/30 text-primary-blue bg-primary-blue/5",
      points: [
        "Acting as a core liaison between faculty members and the student body.",
        "Managing academic schedules, syllabus progress tracks, and exam coordinations.",
        "Facilitating smooth student-faculty communication during administrative changes.",
      ],
    },
    {
      title: "Department Joint Treasurer",
      subtitle: "Electronics & Communication Department",
      icon: <Landmark className="h-6 w-6" />,
      color: "border-primary-purple/30 text-primary-purple bg-primary-purple/5",
      points: [
        "Responsible for assisting in departmental financial planning and budgeting.",
        "Maintaining meticulous expense records and resource allocations for symposiums.",
        "Supporting the execution and vendor management for departmental technical events.",
      ],
    },
  ];

  return (
    <section id="leadership" className="relative py-24 bg-gradient-to-b from-[#080718] to-[#030014]">
      {/* Background radial highlight */}
      <div className="absolute top-[30%] left-[20%] w-[400px] h-[400px] rounded-full radial-glow-purple opacity-20 blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-display text-xs uppercase tracking-widest text-primary-purple font-bold mb-2">
            Roles & Responsibility
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Leadership Profiles
          </h3>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-primary-purple to-primary-blue"></div>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {roles.map((role, idx) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2, ease: "easeOut" }}
              className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-white/10"
            >
              {/* Top border decoration */}
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-primary-blue to-primary-purple" />
              
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${role.color} transition-transform duration-300 group-hover:scale-105`}>
                  {role.icon}
                </div>
                <div>
                  <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-gray-500">
                    {role.subtitle}
                  </span>
                  <h4 className="font-display text-lg font-bold text-white leading-snug group-hover:text-primary-cyan transition-colors">
                    {role.title}
                  </h4>
                </div>
              </div>

              {/* List */}
              <ul className="flex flex-col gap-3 text-sm text-gray-300 leading-relaxed font-sans">
                {role.points.map((pt, ptIdx) => (
                  <li key={ptIdx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4.5 w-4.5 text-primary-cyan mt-0.5 flex-shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
