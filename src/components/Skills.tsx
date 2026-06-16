"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Wrench, ShieldCheck, Heart } from "lucide-react";

interface SkillItem {
  name: string;
  level: number; // percentage
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: SkillItem[];
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      title: "Programming",
      icon: <Code2 className="h-5 w-5" />,
      color: "from-primary-blue to-blue-600",
      skills: [
        { name: "C Programming", level: 85 },
        { name: "Java", level: 75 },
        { name: "SQL", level: 80 },
      ],
    },
    {
      title: "Engineering Tools",
      icon: <Cpu className="h-5 w-5" />,
      color: "from-primary-purple to-purple-600",
      skills: [
        { name: "Ansys HFSS (RF Simulation)", level: 85 },
        { name: "Fusion 360 (CAD Modeling)", level: 80 },
      ],
    },
    {
      title: "Design Tools",
      icon: <Wrench className="h-5 w-5" />,
      color: "from-primary-cyan to-cyan-600",
      skills: [
        { name: "Canva (Graphic Design)", level: 90 },
      ],
    },
    {
      title: "Professional Skills",
      icon: <Heart className="h-5 w-5" />,
      color: "from-pink-500 to-rose-500",
      skills: [
        { name: "Leadership & Teamwork", level: 95 },
        { name: "Problem Solving", level: 90 },
        { name: "Project Management", level: 85 },
        { name: "Analytical Thinking", level: 85 },
        { name: "Communication & Adaptability", level: 90 },
        { name: "Time Management", level: 85 },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <section id="skills" className="relative py-24 bg-gradient-to-b from-[#080718] to-[#030014]">
      {/* Background glow */}
      <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[500px] h-[500px] rounded-full radial-glow-cyan opacity-25 blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-display text-xs uppercase tracking-widest text-primary-cyan font-bold mb-2">
            Expertise & Core Competencies
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Skills Inventory
          </h3>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-primary-cyan to-primary-blue"></div>
        </div>

        {/* Skill Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:border-white/10"
            >
              {/* Glowing header line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary-blue via-primary-purple to-primary-cyan opacity-50" />
              
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-primary-cyan group-hover:text-white group-hover:bg-gradient-to-br group-hover:from-primary-blue group-hover:to-primary-cyan transition-all duration-300">
                  {category.icon}
                </div>
                <h4 className="font-display text-lg font-bold text-white tracking-wide">
                  {category.title}
                </h4>
              </div>

              {/* Skills List inside Category */}
              <div className="flex flex-col gap-5">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skill.name} className="flex flex-col gap-1.5">
                    
                    {/* Skill Name & Level value */}
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium text-gray-300">{skill.name}</span>
                      <span className="font-mono text-xs text-primary-cyan font-semibold">{skill.level}%</span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="h-2 w-full bg-black/40 border border-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.1 + skillIdx * 0.1, ease: "easeOut" }}
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ECE Organization Callout Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex justify-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/5 bg-white/2 px-6 py-2 backdrop-blur-md">
            <ShieldCheck className="h-4.5 w-4.5 text-primary-cyan" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-gray-400">
              Rigorous Engineering Standard • Simulation-Proven Knowledge
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
