"use client";

import React, { useState } from "react";
import StarfieldCanvas from "@/components/StarfieldCanvas";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BentoSection from "@/components/BentoSection";
import ProjectsSection from "@/components/ProjectsSection";
import TrajectorySection from "@/components/TrajectorySection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  const handleInspectSystems = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen bg-transparent text-[#0e0e11] selection:bg-amber-500/20 selection:text-amber-950">
      {/* Background Cloud Orbs matching bunme.top */}
      <div className="cloud-bg" aria-hidden="true">
        <div className="cloud-orb-1" />
        <div className="cloud-orb-2" />
        <div className="cloud-orb-3" />
      </div>

      {/* Subtle particle background */}
      <StarfieldCanvas />

      {/* Floating Centered Pill Navbar */}
      <Navbar
        onOpenContact={() => {
          const el = document.getElementById("contact");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Page Sections */}
      <div className="relative z-10">
        <HeroSection
          onInspectSystems={handleInspectSystems}
        />

        <BentoSection />

        <SkillsSection />

        <TrajectorySection />

        <ProjectsSection />

        <ContactSection />
      </div>
    </main>
  );
}
