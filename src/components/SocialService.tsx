"use client";

import { motion } from "framer-motion";
import { Users, Heart, CheckCircle2 } from "lucide-react";

export default function SocialService() {
  const activities = [
    {
      title: "NSS Volunteer",
      subtitle: "National Service Scheme",
      icon: <Heart className="h-6 w-6" />,
      color: "border-rose-500/30 text-rose-400 bg-rose-500/5",
      points: [
        "Participated in active community service initiatives and cleanliness drives.",
        "Organized and spoke at social awareness programs targeting local community welfare.",
        "Fostered deep leadership, empathy, and collaborative teamwork values.",
      ],
    },
    {
      title: "Event Coordinator",
      subtitle: "Dr. N.G.P Institute of Technology Events",
      icon: <Users className="h-6 w-6" />,
      color: "border-primary-cyan/30 text-primary-cyan bg-primary-cyan/5",
      points: [
        "Coordinator for key intercultural and college festivals: KANAM, HENOSIS, and Pongal Fest.",
        "Managed end-to-end planning, stage logistics, scheduling, and multi-college participant tracking.",
        "Ensured smooth communication across college teams, maintaining execution precision under pressure.",
      ],
    },
  ];

  return (
    <section id="socialservice" className="relative py-24 bg-gradient-to-b from-[#030014] to-[#080718]">
      {/* Background ambient radial highlight */}
      <div className="absolute top-[30%] right-[15%] w-[400px] h-[400px] rounded-full radial-glow-blue opacity-15 blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-display text-xs uppercase tracking-widest text-primary-cyan font-bold mb-2">
            Community & Culture
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Social Service & Coordination
          </h3>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-primary-cyan to-primary-blue"></div>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {activities.map((act, idx) => (
            <motion.div
              key={act.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2, ease: "easeOut" }}
              className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-white/10"
            >
              {/* Top border decoration */}
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-primary-cyan to-primary-blue" />
              
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${act.color} transition-transform duration-300 group-hover:scale-105`}>
                  {act.icon}
                </div>
                <div>
                  <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-gray-500">
                    {act.subtitle}
                  </span>
                  <h4 className="font-display text-lg font-bold text-white leading-snug group-hover:text-primary-cyan transition-colors">
                    {act.title}
                  </h4>
                </div>
              </div>

              {/* List */}
              <ul className="flex flex-col gap-3 text-sm text-gray-300 leading-relaxed font-sans">
                {act.points.map((pt, ptIdx) => (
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
