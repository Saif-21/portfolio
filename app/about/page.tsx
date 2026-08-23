"use client";

import React, { useState } from "react";
import StarfieldCanvas from "@/components/StarfieldCanvas";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Award,
  Calendar,
  MapPin,
  FileText,
  ArrowUpRight,
  CheckCircle2,
  Shield,
  Cpu,
  Terminal,
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {

  const timelineNodes = [
    {
      company: "UrsTech Solutions",
      role: "Software Engineer",
      period: "Nov 2025 – Present",
      location: "Noida, India",
      status: "CURRENT POSITION",
      highlights: [
        "Engineered production e-commerce platforms end-to-end from SDLC planning to production deployment.",
        "Refactored backend codebase into modular microservices layers and containerized with Docker.",
        "Slashed API latency by 50% through Redis query caching and MongoDB indexing optimization.",
        "Integrated multi-gateway payment checkout pipelines (Stripe, Razorpay, PayPal) with automated payment verification and error handling.",
      ],
      metrics: [
        { label: "API Speed Boost", val: "50% Faster" },
        { label: "Architecture", val: "Microservices" },
        { label: "Deployment", val: "Dockerized" },
      ],
    },
    {
      company: "Webkul Software Pvt. Ltd.",
      role: "Software Engineer",
      period: "Feb 2023 – Oct 2025",
      location: "Noida, India",
      status: "PREVIOUS POSITION (2Y 8M)",
      highlights: [
        "Overhauled legacy Gift Card workflow logic across e-commerce modules, generating a direct 50% increase in module sales.",
        "Integrated Twilio SMS and WhatsApp API authentication pipelines for instant multi-channel OTP alerts.",
        "Migrated legacy PrestaShop modules to modern RESTful endpoints, cutting ongoing maintenance overhead by 20%.",
        "Collaborated in cross-functional agile teams to deliver low-latency e-commerce plugins for enterprise clients.",
      ],
      metrics: [
        { label: "Module Sales", val: "+50% Growth" },
        { label: "Maintenance Overhead", val: "20% Reduced" },
        { label: "Messaging Services", val: "Twilio & WhatsApp" },
      ],
    },
  ];

  const corePrinciples = [
    {
      num: "01",
      title: "E-Commerce Conversion & Speed",
      desc: "Optimizing database queries, implementing aggressive Redis caching, and structuring lightweight API payloads for sub-second checkout speeds.",
    },
    {
      num: "02",
      title: "Marketplace & Plugin Security",
      desc: "Integrating multi-gateway payments (Stripe, Razorpay, PayPal) with automated payment verification and error handling.",
    },
    {
      num: "03",
      title: "Modular Microservices",
      desc: "Containerizing services with Docker and decoupling monoliths into scalable microservice architectures.",
    },
    {
      num: "04",
      title: "Data Protection & Auth",
      desc: "Implementing client-side AES-256 payload encryption, dual-token JWT rotation, and multi-factor OTP verification.",
    },
  ];

  const highlights = [
    {
      icon: Shield,
      title: "Marketplace & Plugin Security",
      desc: "Architecting secure PrestaShop marketplace extensions, payment integrations, and encrypted authentication tokens.",
    },
    {
      icon: Cpu,
      title: "Performance & Caching",
      desc: "Slashing latency by up to 50% using Redis caching strategies and optimized database indexes.",
    },
    {
      icon: Terminal,
      title: "Full-Stack System Architecture",
      desc: "Designing resilient REST API routes, state management flows, and responsive web user interfaces.",
    },
  ];

  return (
    <main className="relative min-h-screen bg-transparent text-[#0e0e11] selection:bg-amber-500/20 selection:text-amber-950">
      {/* Background Cloud Orbs matching bunme.top */}
      <div className="cloud-bg" aria-hidden="true">
        <div className="cloud-orb-1" />
        <div className="cloud-orb-2" />
        <div className="cloud-orb-3" />
      </div>

      {/* Subtle particle canvas */}
      <StarfieldCanvas />

      {/* Header Navbar */}
      <Navbar />

      {/* Page Content */}
      <div className="relative z-10 pt-44 pb-24 px-6 sm:px-12 md:px-24">
        <div className="max-w-6xl mx-auto">
          {/* Header Banner */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-black/5 pb-8">
            <div>
              <span className="text-amber-600 font-mono text-[10px] uppercase tracking-[0.25em] block mb-3 font-bold">
                01 // BACKGROUND & INTELLIGENCE
              </span>
              <h1 className="text-4xl sm:text-6xl font-bold text-black tracking-tight uppercase leading-none">
                About Saif
              </h1>
              <p className="text-xs sm:text-sm font-sans font-bold text-amber-700 uppercase tracking-widest mt-2">
                Backend Software Engineer • E-Commerce Specialist (3+ Yrs)
              </p>
            </div>
            <p className="text-slate-600 font-mono text-[11px] max-w-sm mt-4 md:mt-0 uppercase tracking-widest leading-relaxed">
              Passionate engineer focused on high-throughput digital commerce, scalable microservice architectures, and robust web applications.
            </p>
          </div>

          {/* Main Story & Intelligence Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20">
            {/* Left Story Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="neumorphic-card p-8 relative overflow-hidden select-text">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-amber-200/20 via-orange-100/10 to-transparent blur-2xl pointer-events-none" />

                <span className="text-amber-600 font-mono text-[10px] uppercase tracking-[0.25em] block mb-3 font-bold">
                  BIOGRAPHY // BACKGROUND
                </span>
                <h2 className="text-2xl font-semibold text-black tracking-tight uppercase mb-4">
                  Engineering Enterprise E-Commerce Systems
                </h2>
                <p className="text-slate-700 text-sm leading-relaxed mb-4 font-medium">
                  I am a Backend  Software Engineer based in Noida, India, with over 3 years of hands-on experience engineering high-performance backend microservices, RESTful APIs, enterprise e-commerce platforms, marketplace plugins, and payment checkout pipelines.
                </p>
                <p className="text-slate-700 text-sm leading-relaxed mb-4 font-medium">
                  My career has been centered around building scalable digital commerce systems—from engineering full-stack e-commerce platforms end-to-end at UrsTech Solutions to overhauling e-commerce gift card workflows and marketplace modules at Webkul Software.
                </p>
                <p className="text-slate-700 text-sm leading-relaxed font-medium">
                  I specialize in Next.js, Node.js, Express.js, PHP, PrestaShop, TypeScript, React Native, MongoDB, Docker, and multi-gateway payment checkout integrations (Stripe, Razorpay, PayPal).
                </p>
              </div>

              {/* Accolade Card */}
              <div className="neumorphic-card p-6 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-amber-600 uppercase tracking-widest block">
                      NATIONAL ACHIEVEMENT
                    </span>
                    <h3 className="text-base font-bold text-black">
                      Smart India Hackathon — Runner-up
                    </h3>
                  </div>
                </div>
                <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 font-mono text-[10px] font-bold">
                  NATIONAL HONOR
                </span>
              </div>
            </div>

            {/* Right Meta Column (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="neumorphic-card p-8">
                <span className="text-amber-600 font-mono text-[10px] uppercase tracking-[0.25em] block mb-4 font-bold">
                  QUICK TELEMETRY // OVERVIEW
                </span>

                <div className="space-y-4 font-sans text-xs">
                  <div className="flex justify-between items-center py-2.5 border-b border-black/5">
                    <span className="text-slate-500 font-medium">Full Name</span>
                    <span className="font-bold text-black">Muhammad Saif</span>
                  </div>
                  <div className="flex justify-between items-center py-2.5 border-b border-black/5">
                    <span className="text-slate-500 font-medium">Primary Focus</span>
                    <span className="font-bold text-amber-700">Backend </span>
                  </div>
                  <div className="flex justify-between items-center py-2.5 border-b border-black/5">
                    <span className="text-slate-500 font-medium">Years Experience</span>
                    <span className="font-bold font-mono text-black">3+ Years</span>
                  </div>
                  <div className="flex justify-between items-center py-2.5 border-b border-black/5">
                    <span className="text-slate-500 font-medium">Location</span>
                    <span className="font-bold text-black">Noida, Uttar Pradesh, India</span>
                  </div>
                  <div className="flex justify-between items-center py-2.5 border-b border-black/5">
                    <span className="text-slate-500 font-medium">Availability</span>
                    <span className="font-bold text-emerald-700">Full-Time</span>
                  </div>
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-slate-500 font-medium">Email</span>
                    <span className="font-bold font-mono text-black">muhammadsaifk00@gmail.com</span>
                  </div>
                </div>
              </div>

              <div className="neumorphic-card p-6 grid grid-cols-2 gap-4 text-center font-sans">
                <div className="p-3 rounded-xl bg-slate-50 border border-black/5">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">EXPERIENCE</span>
                  <span className="text-xl font-bold text-black font-mono">3+ Years</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-black/5">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">API SPEED</span>
                  <span className="text-xl font-bold text-amber-600 font-mono">50% Faster</span>
                </div>
              </div>
            </div>
          </div>

          {/* Core Engineering Principles */}
          <div className="mb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-black/5 pb-6">
              <div>
                <span className="text-amber-600 font-mono text-[9px] uppercase tracking-[0.25em] block mb-2 font-bold">
                  03 // ENGINEERING PHILOSOPHY
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground uppercase">
                  CORE PRINCIPLES
                </h2>
              </div>
              <p className="text-slate-600 font-mono text-[10px] max-w-sm mt-4 md:mt-0 uppercase tracking-widest leading-relaxed">
                Foundational standards governing code quality, e-commerce performance, and security.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {corePrinciples.map((item) => (
                <div key={item.num} className="neumorphic-card p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-2xl font-bold font-mono text-amber-600 block mb-2">
                      {item.num}
                    </span>
                    <h3 className="text-lg font-bold text-black mb-2">{item.title}</h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Career Journey Timeline */}
          <div className="mb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-black/5 pb-6">
              <div>
                <span className="text-amber-600 font-mono text-[9px] uppercase tracking-[0.25em] block mb-2 font-bold">
                  04 // CAREER JOURNEY
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground uppercase">
                  WORK EXPERIENCE
                </h2>
              </div>
            </div>

            <div className="space-y-6">
              {timelineNodes.map((node, index) => (
                <div key={index} className="neumorphic-card p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 text-[10px] font-sans font-bold uppercase tracking-wider w-fit">
                      {node.status}
                    </span>
                    <div className="flex items-center space-x-4 text-slate-500 text-xs font-mono">
                      <span className="flex items-center gap-1 text-slate-700 font-semibold">
                        <Calendar className="w-3.5 h-3.5 text-amber-600" /> {node.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" /> {node.location}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-black mb-1 uppercase tracking-tight">
                    {node.role} — <span className="text-amber-600">{node.company}</span>
                  </h3>

                  <div className="mt-4 pt-4 border-t border-black/5 space-y-2 text-xs sm:text-sm text-slate-700 font-sans">
                    {node.highlights.map((item, hIdx) => (
                      <div key={hIdx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action Banner */}
          <div className="neumorphic-card p-8 text-center flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-white to-amber-500/5">
            <h3 className="text-2xl font-semibold text-black uppercase tracking-tight">
              Ready to build high-performance e-commerce systems?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed font-medium">
              Explore my featured project implementations or reach out directly for full-stack engineering roles.
            </p>
            <div className="flex flex-wrap gap-4 justify-center mt-2">
              <Link
                href="/projects"
                className="flex items-center gap-1.5 px-6 py-3 rounded-full bg-black text-white font-sans text-xs font-bold tracking-wide hover:bg-amber-600 hover:text-black transition"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="flex items-center gap-1.5 px-6 py-3 rounded-full bg-white border border-black/10 text-slate-800 font-sans text-xs font-bold tracking-wide shadow-sm hover:bg-slate-50 transition"
              >
                <span>Contact Me</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Shared Footer matching Home page */}
      <Footer />
    </main>
  );
}
