"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { id: "home", name: "Home" },
  { id: "about", name: "About" },
  { id: "skills", name: "Skills" },
  { id: "experience", name: "Experience" },
  { id: "projects", name: "Projects" },
  { id: "certifications", name: "Certifications" },
  { id: "leadership", name: "Leadership" },
  { id: "contact", name: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      // Toggle sticky state
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check active section based on scroll position
      const scrollPosition = window.scrollY + 120;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/5 bg-[#030014]/65 backdrop-blur-md py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => scrollTo("home")}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary-blue via-primary-purple to-primary-cyan p-[1px]">
                <div className="flex h-full w-full items-center justify-center rounded-lg bg-[#0b0825] font-display text-sm font-bold text-white group-hover:text-primary-cyan transition-colors">
                  DN
                </div>
              </div>
              <span className="font-display font-bold tracking-widest text-white uppercase group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary-blue group-hover:to-primary-cyan transition-all">
                DEVANAND N
              </span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <ul className="flex items-center gap-6">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollTo(link.id)}
                      className={`relative font-sans text-xs uppercase tracking-widest cursor-pointer hover:text-white transition-colors py-1 ${
                        activeSection === link.id ? "text-white font-semibold" : "text-gray-400"
                      }`}
                    >
                      {link.name}
                      {activeSection === link.id && (
                        <motion.div
                          layoutId="activeNavLine"
                          className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-primary-blue to-primary-cyan"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Action Button */}
              <button
                onClick={() => scrollTo("contact")}
                className="cursor-pointer flex items-center gap-1.5 rounded-full border border-primary-purple/30 bg-primary-purple/10 px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider text-white hover:bg-primary-purple/20 hover:border-primary-purple/50 transition-all duration-300"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex md:hidden rounded-lg p-2 text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] z-30 border-b border-white/10 bg-[#030014]/95 backdrop-blur-xl md:hidden py-6 px-6 shadow-2xl"
          >
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className={`block w-full text-left font-sans text-sm font-medium uppercase tracking-wider py-2 transition-colors ${
                      activeSection === link.id ? "text-primary-cyan" : "text-gray-400"
                    }`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-white/5 pt-6">
              <button
                onClick={() => scrollTo("contact")}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-blue to-primary-purple py-3 text-center font-display text-sm font-semibold uppercase tracking-widest text-white shadow-lg shadow-primary-purple/20"
              >
                Contact Me
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
