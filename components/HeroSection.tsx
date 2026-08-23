"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText, Download } from "lucide-react";

interface HeroSectionProps {
  onOpenResume?: () => void;
  onInspectSystems: () => void;
}

export default function HeroSection({
  onOpenResume,
  onInspectSystems,
}: HeroSectionProps) {
  const highlights = [
    "E-Commerce Gift Card & Workflow Architecture",
    "Multi-Channel E-Commerce & Payment Integrations",
    "PrestaShop & Custom Marketplace Plugins",
    "Modular Microservices & Dockerized Deployments",
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-6 sm:px-12 md:px-24 py-24 overflow-hidden bg-[#fcfbf9]"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-[48%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-r from-amber-200/40 via-orange-100/30 to-transparent rounded-full blur-3xl pointer-events-none z-0" />

      {/* Desktop Grid Layout */}
      <div className="hidden lg:grid max-w-6xl w-full grid-cols-12 gap-8 items-center relative z-10 mt-8 h-[600px]">
        {/* Background Watermark Serif Text */}
        <div className="absolute top-[14%] left-0 w-full flex justify-between items-center px-8 select-none pointer-events-none z-0">
          <span className="font-serif-elegant italic text-8xl xl:text-[145px] text-black/85 leading-none">
            Hey,
          </span>
          <span className="font-serif-elegant italic text-8xl xl:text-[145px] text-black/85 leading-none">
            there
          </span>
        </div>

        {/* Left Column */}
        <div className="col-span-5 flex flex-col justify-between h-full py-6 z-20">
          {/* Top Pill Badge */}
          <div className="flex items-start">
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-black/5 bg-white shadow-xs text-black text-[11px] font-sans font-medium tracking-wide">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
              </span>
              <span>
                Backend  Software Engineer. I don&apos;t stop when I am tired. I stop when I am done.
              </span>
            </div>
          </div>

          {/* Bottom Title & Action Buttons */}
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="font-sans text-[62px] xl:text-[72px] font-bold tracking-tight leading-[0.88] text-black select-text">
                I AM<br />MUHAMMAD SAIF
              </h1>
              <p className="font-sans text-xs text-amber-700 font-semibold uppercase tracking-wider mt-2">
                Backend Software Engineer • E-Commerce Specialist (3+ Yrs)
              </p>
            </div>

            {/* Desktop Hero Action Buttons */}
            <div className="flex items-center gap-3 z-30">

              <a
                href="/Muhammad_Saif_Resume.pdf"
                download="Muhammad_Saif_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-white border border-black/15 text-slate-800 hover:border-black/30 font-sans text-xs font-semibold tracking-wide shadow-xs hover:bg-slate-50 transition-all duration-300 cursor-pointer"
              >
                <Download className="w-4 h-4 text-amber-600" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>

        {/* Center Accent Area */}
        <div className="col-span-2 flex justify-center items-center h-full relative z-10 pointer-events-none select-none">
          {/* Leave empty for maintaining layout spaces */}
        </div>

        {/* Right Column */}
        <div className="col-span-5 flex flex-col justify-between items-end h-full py-6 z-20 text-right">
          {/* Top Summary */}
          <div className="max-w-[270px] text-right flex flex-col items-end gap-4">
            <p className="font-sans text-[12px] text-slate-600 leading-relaxed font-medium">
              Building high-throughput E-Commerce platforms, enterprise marketplace plugins, custom store extensions, and resilient microservices infrastructure for seamless digital commerce performance.
            </p>
          </div>

          {/* Bottom Contributions List */}
          <div className="flex flex-col items-end text-right">
            <h2 className="font-sans text-lg xl:text-xl font-semibold text-black leading-none uppercase tracking-tight mb-3">
              Contributions & Innovations
            </h2>

            <div className="flex flex-col gap-2.5 items-end text-right">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 justify-end">
                  <span className="font-sans text-[11px] font-medium text-slate-600 uppercase tracking-wide">
                    {item}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden flex flex-col items-center w-full max-w-xl gap-6 mt-6 text-center z-10">
        <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border border-black/5 bg-white shadow-xs text-black text-[11px] font-sans font-medium tracking-wide">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
          </span>
          <span className="text-left">
            Backend  Software Engineer. I don&apos;t stop when I am tired. I stop when I am done.
          </span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="font-serif-elegant italic text-6xl sm:text-7xl text-black">
            Hey, there
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight leading-none text-black mt-2">
            I AM MUHAMMAD SAIF
          </h1>
          <h2 className="font-sans text-xs sm:text-sm font-semibold tracking-wider text-amber-600 uppercase mt-2">
            Backend  Software Engineer • E-Commerce Specialist
          </h2>
        </div>

        <p className="font-sans text-xs text-slate-600 leading-relaxed font-medium max-w-sm px-4">
          Building high-throughput E-Commerce platforms, enterprise marketplace plugins, and resilient microservices infrastructure.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
          <a
            href="/Muhammad_Saif_Resume.pdf"
            download="Muhammad_Saif_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-white border border-black/10 text-slate-800 font-sans text-xs font-semibold tracking-wide shadow-xs hover:bg-slate-50 transition"
          >
            <Download className="w-4 h-4 text-amber-600" />
            <span>Download Resume</span>
          </a>
        </div>

        <div className="flex flex-col items-center w-full px-4 border-t border-black/5 pt-6 mt-2">
          <h2 className="font-sans text-base font-semibold text-black leading-none uppercase tracking-tight mb-4">
            Contributions & Innovations
          </h2>
          <div className="flex flex-col gap-2.5 max-w-sm text-left font-sans text-[11px] font-medium text-slate-600">
            {highlights.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        className="mt-12 flex flex-col items-center gap-2 cursor-pointer z-20 text-slate-400 hover:text-black transition-colors duration-300"
      >
        <span className="text-[10px] font-sans uppercase tracking-[0.25em] font-medium">
          SCROLL TO EXPLORE ARCHITECTURE
        </span>
        <ArrowDown className="w-4 h-4 text-amber-600 animate-bounce" />
      </a>
    </section>
  );
}
