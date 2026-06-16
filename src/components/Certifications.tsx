"use client";

import { motion } from "framer-motion";
import { Award, Library, Cloud, Code, Database, Compass, BookOpen } from "lucide-react";

interface CertificationItem {
  title: string;
  provider: string;
  date: string;
  icon: React.ReactNode;
  color: string;
}

export default function Certifications() {
  const certifications: CertificationItem[] = [
    {
      title: "Introduction to Industry 4.0 and Industrial Internet of Things",
      provider: "NPTEL",
      date: "Jan - Apr 2024",
      icon: <Database className="h-5 w-5" />,
      color: "border-primary-blue/30 text-primary-blue bg-primary-blue/5",
    },
    {
      title: "Water Quality - An Approach to People's Water Data",
      provider: "NPTEL (Hybrid Course)",
      date: "Jan - May 2025",
      icon: <Compass className="h-5 w-5" />,
      color: "border-primary-cyan/30 text-primary-cyan bg-primary-cyan/5",
    },
    {
      title: "Analog Electronics",
      provider: "Udemy",
      date: "Sep 2024",
      icon: <Library className="h-5 w-5" />,
      color: "border-primary-purple/30 text-primary-purple bg-primary-purple/5",
    },
    {
      title: "The Complete SQL Bootcamp",
      provider: "Udemy",
      date: "Ongoing",
      icon: <BookOpen className="h-5 w-5" />,
      color: "border-pink-500/30 text-pink-400 bg-pink-500/5",
    },
  ];

  const onlineVendors = [
    { name: "Google Cloud", icon: <Cloud className="h-4 w-4" /> },
    { name: "Microsoft", icon: <Award className="h-4 w-4" /> },
    { name: "MATLAB", icon: <Code className="h-4 w-4" /> },
    { name: "MongoDB", icon: <Database className="h-4 w-4" /> },
    { name: "Bentley Systems", icon: <Compass className="h-4 w-4" /> },
    { name: "Great Learning", icon: <Award className="h-4 w-4" /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="certifications" className="relative py-24 bg-gradient-to-b from-[#080718] to-[#030014]">
      {/* Background Glow */}
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full radial-glow-purple opacity-20 blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-display text-xs uppercase tracking-widest text-primary-purple font-bold mb-2">
            Verification & Learning
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Professional Certifications
          </h3>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-primary-purple to-primary-blue"></div>
        </div>

        {/* Detailed Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert.title}
              variants={itemVariants}
              className="glass-card p-6 rounded-2xl flex items-start gap-5 relative group"
            >
              {/* Left Side Icon */}
              <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border ${cert.color} transition-all duration-300 group-hover:scale-105`}>
                {cert.icon}
              </div>

              {/* Text details */}
              <div className="flex-grow">
                <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-gray-500">
                  {cert.provider}
                </span>
                
                <h4 className="mt-1 font-display text-sm sm:text-base font-bold text-white leading-snug group-hover:text-primary-cyan transition-colors">
                  {cert.title}
                </h4>

                <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] text-primary-cyan font-semibold bg-primary-cyan/5 border border-primary-cyan/10 rounded-md px-2 py-0.5">
                  {cert.date}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Badge Row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-6.5 rounded-2xl border border-white/5 bg-white/2 max-w-4xl mx-auto"
        >
          <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest text-center text-gray-500 mb-6">
            Additional Credential Issuers & Online Badges
          </h4>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {onlineVendors.map((vendor) => (
              <div
                key={vendor.name}
                className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/3 px-4 py-2 font-display text-xs font-semibold text-gray-300 hover:text-white hover:border-primary-cyan/30 hover:bg-primary-cyan/5 transition-all duration-300"
              >
                <span className="text-primary-cyan">{vendor.icon}</span>
                <span>{vendor.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
