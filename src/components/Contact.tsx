"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle } from "lucide-react";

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

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormState({ name: "", email: "", subject: "", message: "" });
      
      // Reset success tag after 4 seconds
      setTimeout(() => setSubmitted(false), 4000);
    }, 1200);
  };

  const contactDetails = [
    {
      label: "Email Address",
      value: "deva49074@gmail.com",
      link: "mailto:deva49074@gmail.com",
      icon: <Mail className="h-5 w-5 text-primary-cyan" />,
    },
    {
      label: "LinkedIn Profile",
      value: "linkedin.com/in/devanandn09",
      link: "https://www.linkedin.com/in/devanandn09",
      icon: <LinkedinIcon className="h-5 w-5 text-primary-blue" />,
    },
    {
      label: "GitHub Handle",
      value: "github.com (Devanand)",
      link: "https://github.com",
      icon: <GithubIcon className="h-5 w-5 text-primary-purple" />,
    },
    {
      label: "Current Base",
      value: "Coimbatore, Tamil Nadu",
      icon: <MapPin className="h-5 w-5 text-rose-400" />,
    },
  ];

  return (
    <section id="contact" className="relative py-24 bg-gradient-to-b from-[#080718] to-[#030014]">
      {/* Background glow */}
      <div className="absolute top-[20%] right-[10%] w-[450px] h-[450px] rounded-full radial-glow-purple opacity-20 blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-display text-xs uppercase tracking-widest text-primary-cyan font-bold mb-2">
            Get In Touch
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Contact Me
          </h3>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-primary-cyan to-primary-blue"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Details + Map */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <h4 className="font-display text-xl font-bold text-white tracking-wide">
              Connection Interface
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed font-sans">
              Feel free to reach out for research discussions, project collaborations, or job opportunities in Electronics and Communication Engineering.
            </p>

            {/* Info Cards */}
            <div className="flex flex-col gap-4">
              {contactDetails.map((detail) => (
                <div
                  key={detail.label}
                  className="glass-card p-4 rounded-xl flex items-center gap-4 border border-white/5 bg-white/2 hover:border-white/10"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5">
                    {detail.icon}
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] font-bold uppercase tracking-wider text-gray-500">
                      {detail.label}
                    </span>
                    {detail.link ? (
                      <a
                        href={detail.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-white hover:text-primary-cyan transition-colors"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className="text-sm font-semibold text-white">{detail.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Embedded Google Maps (Coimbatore, Tamil Nadu) */}
            <div className="h-[200px] w-full rounded-2xl overflow-hidden border border-white/5 relative bg-white/2">
              <iframe
                title="Coimbatore Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d15665.487994017646!2d76.96163234999999!3d11.01684455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f973001%3A0x50df99d05f111140!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.1)" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary-blue via-primary-purple to-primary-cyan opacity-40" />
              
              <h4 className="font-display text-lg font-bold text-white mb-6">
                Send a Message
              </h4>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                {/* Name & Email Group */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-mono text-[10px] uppercase tracking-wider text-gray-400 font-bold">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      id="name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full bg-black/40 border border-white/8 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-cyan focus:ring-1 focus:ring-primary-cyan transition-all"
                    />
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-wider text-gray-400 font-bold">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      id="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="jane@example.com"
                      className="w-full bg-black/40 border border-white/8 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-cyan focus:ring-1 focus:ring-primary-cyan transition-all"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="font-mono text-[10px] uppercase tracking-wider text-gray-400 font-bold">
                    Subject
                  </label>
                  <input
                    required
                    type="text"
                    id="subject"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    placeholder="Inquiry regarding RF Projects"
                    className="w-full bg-black/40 border border-white/8 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-cyan focus:ring-1 focus:ring-primary-cyan transition-all"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-mono text-[10px] uppercase tracking-wider text-gray-400 font-bold">
                    Message Body
                  </label>
                  <textarea
                    required
                    id="message"
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full bg-black/40 border border-white/8 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-cyan focus:ring-1 focus:ring-primary-cyan transition-all resize-none"
                  />
                </div>

                {/* Submit Action */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                  
                  {/* Status Note */}
                  <div className="min-h-[24px]">
                    {submitted && (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-emerald-400 text-sm font-semibold"
                      >
                        <CheckCircle className="h-4.5 w-4.5" />
                        <span>Thank you! Your message was sent successfully.</span>
                      </motion.div>
                    )}
                  </div>

                  <button
                    disabled={loading}
                    type="submit"
                    className="cursor-pointer flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-blue via-primary-purple to-primary-cyan px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-primary-blue/20 hover:scale-[1.02] disabled:opacity-50 transition-all w-full sm:w-auto justify-center"
                  >
                    {loading ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Transmit Message</span>
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
