"use client";

import { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import BackgroundParticles from "@/components/BackgroundParticles";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Workshops from "@/components/Workshops";
import Leadership from "@/components/Leadership";
import SocialService from "@/components/SocialService";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? (
        <LoadingScreen finishLoading={() => setLoading(false)} />
      ) : (
        <div className="relative min-h-screen bg-[#030014] text-[#f3f4f6] font-sans selection:bg-primary-purple/30 selection:text-white overflow-hidden">
          {/* Ambient particle/mesh grid background */}
          <BackgroundParticles />

          {/* Core navigation header */}
          <Navbar />

          {/* Main content grid */}
          <main className="relative z-10 flex flex-col w-full">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Certifications />
            <Workshops />
            <Leadership />
            <SocialService />
            <Achievements />
            <Contact />
          </main>

          {/* Footer details */}
          <Footer />
        </div>
      )}
    </>
  );
}
