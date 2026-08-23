"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Terminal,
} from "lucide-react";

export default function BentoSection() {
  return (
    <section id="about" className="relative min-h-screen py-24 px-6 sm:px-12 md:px-24 flex flex-col justify-center overflow-hidden border-t border-black/5 bg-[#fcfbf9]">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header matching bunme.top */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-black/5 pb-8">
          <div>
            <span className="text-amber-600 font-mono text-[10px] uppercase tracking-[0.25em] block mb-2 font-bold">
              02 // PROFESSIONAL STORY
            </span>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground uppercase leading-none">
              3+ Years Experience
            </h2>
            <div className="flex flex-wrap gap-2 font-mono text-[9px] font-bold tracking-widest uppercase mt-4">
              <span className="px-3 py-1 rounded bg-white border border-black/8 text-slate-700 shadow-xs">
                ENTERPRISE E-COMMERCE
              </span>
              <span className="px-3 py-1 rounded bg-white border border-black/8 text-slate-700 shadow-xs">
                DOCKER MICROSERVICES
              </span>
              <span className="px-3 py-1 rounded bg-white border border-black/8 text-slate-700 shadow-xs">
                REDIS CACHING
              </span>
            </div>
          </div>
          <p className="text-slate-600 font-mono text-[10px] sm:text-[11px] max-w-sm mt-6 md:mt-0 uppercase tracking-widest leading-relaxed">
            MAPPING A TIMELINE OF E-COMMERCE INNOVATION, MARKETPLACE PLUGINS, AND HIGH-CONCURRENCY DIGITAL COMMERCE SCALING.
          </p>
        </div>

        {/* Grid Layout matching bunme.top */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Architect Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="neumorphic-card p-6 sm:p-8 relative overflow-hidden select-text">
              <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-amber-200/20 via-orange-100/10 to-transparent blur-2xl pointer-events-none" />

              <span className="text-amber-600 font-mono text-[10px] uppercase tracking-[0.25em] block mb-3 font-bold">
                CORE INTELLIGENCE // ARCHITECT
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold text-black tracking-tight uppercase mb-4">
                MUHAMMAD SAIF
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                A high-throughput Backend  Software Engineer with over 3 years of hands-on experience engineering high-performance APIs, enterprise e-commerce platforms, gift card workflow engines, custom PrestaShop plugins, and multi-gateway checkout pipelines. Specializing in microservices, low-latency backends, and digital commerce architectures.
              </p>

              <div className="grid grid-cols-2 gap-4 border-t border-black/5 pt-6 font-sans">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mb-1">
                    FOCUS
                  </span>
                  <span className="text-xs font-bold text-black uppercase tracking-wide">
                    BACKEND
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mb-1">
                    LOCATION
                  </span>
                  <span className="text-xs font-bold text-black uppercase tracking-wide">
                    NOIDA, INDIA
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Metrics Card */}
            <div className="neumorphic-card p-6 grid grid-cols-2 gap-2 text-center font-sans">
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase block">EXPERIENCE</span>
                <span className="text-xl font-bold text-amber-600 font-mono">3+ Yrs</span>
              </div>
              <div className="border-l border-black/5">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">API SPEED</span>
                <span className="text-xl font-bold text-amber-600 font-mono">50% Faster</span>
              </div>
            </div>
          </div>

          {/* Right Work Experience Timeline Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Timeline Card 1: UrsTech Solutions */}
            <div className="neumorphic-card p-6 sm:p-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 border border-black/5 text-slate-700">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-black uppercase tracking-tight">
                      SOFTWARE ENGINEER
                    </h4>
                    <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-wider block">
                      URSTECH SOLUTIONS
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-black/5 text-slate-600 text-[10px] font-mono font-bold uppercase tracking-wider w-fit">
                  <Calendar className="w-3 h-3 text-amber-600" />
                  <span>NOV 2025 – PRESENT</span>
                </div>
              </div>

              <p className="text-slate-600 text-xs leading-relaxed font-medium">
                Engineering production e-commerce & digital payment platforms from SDLC to production deployment. Containerizing microservices with Docker, slashing API latency by 50% through Redis query caching, and integrating Stripe, Razorpay, & PayPal payment pipelines with automated transaction verification.
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2 font-mono">
                {["NEXT.JS", "NODE.JS", "EXPRESS", "MONGODB", "DOCKER", "STRIPE", "REDIS"].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded bg-black/[0.03] border border-black/5 text-[9px] font-bold text-slate-700 uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Timeline Card 2: Webkul Software */}
            <div className="neumorphic-card p-6 sm:p-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 border border-black/5 text-slate-700">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-black uppercase tracking-tight">
                      SOFTWARE ENGINEER
                    </h4>
                    <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-wider block">
                      WEBKUL SOFTWARE PVT. LTD.
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-black/5 text-slate-600 text-[10px] font-mono font-bold uppercase tracking-wider w-fit">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  <span>FEB 2023 – OCT 2025</span>
                </div>
              </div>

              <p className="text-slate-600 text-xs leading-relaxed font-medium">
                Overhauled legacy e-commerce Gift Card workflow logic across PrestaShop & marketplace modules, generating a direct 50% increase in module sales. Integrated Twilio SMS & WhatsApp API authentication pipelines for instant multi-channel OTP alerts and migrated legacy PrestaShop plugins to modern REST endpoints.
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2 font-mono">
                {["E-COMMERCE", "PHP", "JAVASCRIPT", "PRESTASHOP", "TWILIO", "WHATSAPP", "MYSQL"].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded bg-black/[0.03] border border-black/5 text-[9px] font-bold text-slate-700 uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
