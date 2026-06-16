"use client";

import { motion } from "framer-motion";

interface EventItem {
  title: string;
  host: string;
  type: "Workshop" | "Technical Event" | "Paper Presentation";
  date?: string;
  description?: string;
}

export default function Workshops() {
  const events: EventItem[] = [
    {
      title: "Technical Paper Presentation",
      host: "National Level Technical Symposium, Bannari Amman Institute of Technology (BIT)",
      type: "Paper Presentation",
      date: "2025",
      description: "Successfully prepared, structured, and presented a technical research paper on core electronics subjects.",
    },
    {
      title: "Paper Presentation - INFERIX 24",
      host: "National Level Technical Symposium, Bannari Amman Institute of Technology (BIT)",
      type: "Paper Presentation",
      date: "2024",
      description: "Presented research concepts during the national-level symposium to a panel of academic judges.",
    },
    {
      title: "Real time Applications Using LABVIEW With Arduino",
      host: "National Level Workshop, PSG iTech",
      type: "Workshop",
      date: "Dec 2023",
      description: "Hands-on engineering workshop detailing sensor data collection and hardware controls using LABVIEW.",
    },
    {
      title: "Cross Platform Mobile Application using Flutter",
      host: "KPR Institute of Technology",
      type: "Workshop",
      description: "Learned mobile app architecture, Dart programming, and building cross-platform layouts in Flutter.",
    },
    {
      title: "Circuit Voyage",
      host: "Sri Krishna College of Technology (SKCT)",
      type: "Technical Event",
      description: "Participated in a fast-paced circuit design, simulation, and troubleshooting competition.",
    },
    {
      title: "AVANTA",
      host: "Sri Krishna College of Technology (SKCT)",
      type: "Technical Event",
      description: "Collegiate event highlighting emerging designs, systems, and technical problem solving.",
    },
  ];

  return (
    <section id="workshops" className="relative py-24 bg-gradient-to-b from-[#030014] to-[#080718]">
      {/* Glow elements */}
      <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] rounded-full radial-glow-cyan opacity-15 blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-5xl px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-display text-xs uppercase tracking-widest text-primary-cyan font-bold mb-2">
            Collegiate Activities
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Workshops & Technical Events
          </h3>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-primary-cyan to-primary-blue"></div>
        </div>

        {/* Timeline representation */}
        <div className="relative border-l border-white/5 ml-4 md:ml-8 pl-8 md:pl-12 py-2 flex flex-col gap-8">
          
          {events.map((event, idx) => (
            <motion.div
              key={event.title + idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
              className="relative"
            >
              {/* Timeline dot locator */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#030014] border border-white/10 group-hover:border-primary-cyan transition-colors">
                <div className={`h-2.5 w-2.5 rounded-full ${
                  event.type === "Paper Presentation" 
                    ? "bg-primary-cyan" 
                    : event.type === "Workshop" 
                    ? "bg-primary-purple" 
                    : "bg-primary-blue"
                }`} />
              </div>

              {/* Event block */}
              <div className="glass-card p-5 rounded-2xl hover:border-white/10 relative overflow-hidden group">
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-2">
                  {/* Badge */}
                  <span className={`font-mono text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${
                    event.type === "Paper Presentation"
                      ? "bg-primary-cyan/10 border-primary-cyan/20 text-primary-cyan"
                      : event.type === "Workshop"
                      ? "bg-primary-purple/10 border-primary-purple/20 text-primary-purple"
                      : "bg-primary-blue/10 border-primary-blue/20 text-primary-blue"
                  }`}>
                    {event.type}
                  </span>

                  {/* Date tag */}
                  {event.date && (
                    <span className="font-mono text-[9px] text-gray-500 font-medium">
                      {event.date}
                    </span>
                  )}
                </div>

                <h4 className="font-display text-sm sm:text-base font-bold text-white group-hover:text-primary-cyan transition-colors leading-snug">
                  {event.title}
                </h4>

                <span className="block mt-1 text-xs text-gray-400 font-medium">
                  {event.host}
                </span>

                {event.description && (
                  <p className="mt-2.5 text-xs text-gray-500 font-sans leading-relaxed">
                    {event.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
          
        </div>

      </div>
    </section>
  );
}
