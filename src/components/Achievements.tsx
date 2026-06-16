"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Award, Briefcase, FileText, CheckSquare, Zap } from "lucide-react";

interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  icon: React.ReactNode;
  color: string;
}

export default function Achievements() {
  const stats: StatItem[] = [
    {
      label: "Patent Contributions",
      value: 2,
      icon: <Award className="h-6 w-6" />,
      color: "from-pink-500 to-rose-500 text-rose-400 bg-rose-500/5",
    },
    {
      label: "Academic Projects",
      value: 6,
      icon: <Briefcase className="h-6 w-6" />,
      color: "from-primary-blue to-blue-600 text-primary-blue bg-primary-blue/5",
    },
    {
      label: "Professional Certifications",
      value: 10,
      suffix: "+",
      icon: <CheckSquare className="h-6 w-6" />,
      color: "from-primary-cyan to-cyan-600 text-primary-cyan bg-primary-cyan/5",
    },
    {
      label: "Technical Presentations",
      value: 2,
      icon: <FileText className="h-6 w-6" />,
      color: "from-amber-500 to-orange-500 text-amber-400 bg-amber-500/5",
    },
    {
      label: "Technical Workshops",
      value: 4,
      icon: <Zap className="h-6 w-6" />,
      color: "from-primary-purple to-purple-600 text-primary-purple bg-primary-purple/5",
    },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-b from-[#030014] to-[#080718]">
      {/* Background glow */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 w-[450px] h-[450px] rounded-full radial-glow-blue opacity-15 blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((stat, idx) => (
            <CounterCard key={stat.label} stat={stat} delay={idx * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CounterCard({ stat, delay }: { stat: StatItem; delay: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = stat.value;
    if (start === end) return;

    // Total duration of count animation
    const duration = 1500;
    const incrementTime = Math.max(Math.floor(duration / end), 30);

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [stat.value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden group hover:border-white/10"
    >
      <div className="absolute top-0 right-0 h-12 w-12 bg-white/2 rounded-bl-full group-hover:scale-105 transition-transform" />
      
      {/* Icon */}
      <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/5 ${stat.color} transition-all duration-300 group-hover:scale-110`}>
        {stat.icon}
      </div>

      {/* Number */}
      <span className="font-mono text-3xl font-extrabold text-white tracking-tight">
        {count}
        {stat.suffix && <span className="text-primary-cyan">{stat.suffix}</span>}
      </span>

      {/* Label */}
      <span className="mt-2 font-mono text-[9px] uppercase tracking-wider text-gray-500 font-bold leading-relaxed">
        {stat.label}
      </span>
    </motion.div>
  );
}
