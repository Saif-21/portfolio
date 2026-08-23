"use client";

import React, { useState } from "react";
import StarfieldCanvas from "@/components/StarfieldCanvas";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Calendar,
  MapPin,
  CheckCircle2,
  Award,
  TrendingUp,
  FileText,
  Download,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import Link from "next/link";

export default function ExperiencePage() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const roles = [
    {
      company: "URSTECH SOLUTIONS",
      role: "SOFTWARE ENGINEER",
      period: "NOV 2025 – PRESENT",
      location: "NOIDA, INDIA",
      status: "CURRENT POSITION",
      overview: "Engineering scalable backend microservices, RESTful APIs, multi-gateway payment checkout pipelines, and full-stack web applications.",
      accomplishments: [
        "Engineered production e-commerce platforms end-to-end from SDLC planning to production deployment.",
        "Refactored monolithic backend codebase into modular microservices layers, containerizing services with Docker.",
        "Slashed API response times by 50% through Redis query caching, MongoDB indexing optimization, and payload trimming.",
        "Integrated Stripe, Razorpay, and PayPal multi-gateway payment pipelines with automated verification and error handling.",
        "Programmed internal operational monitoring terminals using Next.js to aggregate live telemetry logs.",
      ],
      impacts: [
        {
          value: "50%",
          label: "API LATENCY REDUCTION",
          detail: "Achieved via Redis query caching & MongoDB indexing.",
        },
        {
          value: "100k+",
          label: "PAYMENT TRANSACTIONS",
          detail: "Processed 100k+ digital payment transactions with automated verification.",
        },
        {
          value: "99.99%",
          label: "SYSTEM UPTIME",
          detail: "Maintained via Dockerized containerized deployments.",
        },
      ],
      accolades: [
      ],
    },
    {
      company: "WEBKUL SOFTWARE PVT. LTD. (E-COMMERCE & MARKETPLACE)",
      role: "SOFTWARE ENGINEER",
      period: "FEB 2023 – OCT 2025",
      location: "NOIDA, INDIA",
      status: "PREVIOUS POSITION (2Y 8M)",
      overview: "Specialized in e-commerce plugin workflows, messaging gateway integrations, and legacy code modernization.",
      accomplishments: [
        "Overhauled legacy Gift Card workflow logic across PrestaShop & marketplace modules, generating a direct 50% increase in module sales.",
        "Integrated Twilio SMS and WhatsApp API authentication pipelines for instant multi-channel OTP alerts and order status updates.",
        "Migrated legacy PrestaShop PHP modules to modern RESTful endpoints, cutting ongoing maintenance overhead by 20%.",
        "Collaborated in cross-functional agile teams to deliver low-latency e-commerce plugins for enterprise clients globally.",
        "Resolved critical client-reported security vulnerabilities and optimized relational database MySQL queries.",
      ],
      impacts: [
        {
          value: "+50%",
          label: "E-COMMERCE SALES BOOST",
          detail: "Direct sales increase from Gift Card logic overhaul.",
        },
        {
          value: "-20%",
          label: "MAINTENANCE OVERHEAD",
          detail: "Reduced via modern REST API plugin migrations.",
        },
        {
          value: "2Y 8M",
          label: "ENTERPRISE TENURE",
          detail: "Delivering low-latency e-commerce modules for global clients.",
        },
      ],
      accolades: [
        "WEBKUL TOP E-COMMERCE MODULE CONTRIBUTOR AWARD",
        "PRESTASHOP INTEGRATION & SECURITY OPTIMIZATION LEAD",
      ],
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

      {/* Page Content with top padding */}
      <div className="relative z-10 pt-44 pb-24 px-6 sm:px-12 md:px-24">
        <div className="max-w-5xl mx-auto">
          {/* Header Banner */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-black/5 pb-8">
            <div>
              <span className="text-amber-600 font-mono text-[10px] uppercase tracking-[0.25em] block mb-3 font-bold">
                04 // CORPORATE TENURE
              </span>
              <h1 className="text-4xl sm:text-6xl font-bold text-black tracking-tight uppercase leading-none">
                Work Experience
              </h1>
              <p className="text-xs sm:text-sm font-sans font-bold text-amber-700 uppercase tracking-widest mt-2">
                3+ Years of Professional Engineering Career
              </p>
            </div>
            <div className="flex items-center gap-3 mt-6 md:mt-0">
              <a
                href="/Muhammad_Saif_Resume.pdf"
                download="Muhammad_Saif_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black text-white hover:bg-amber-600 hover:text-black font-sans text-xs font-bold tracking-wide transition-all duration-300 shadow-md cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Roles Accordion List */}
          <div className="space-y-6 mb-20">
            {roles.map((role, idx) => {
              const isExpanded = expandedIndex === idx;

              return (
                <div
                  key={idx}
                  className="bg-[#f5f0e6] border border-black/[0.08] hover:border-amber-600/30 rounded-3xl p-6 sm:p-8 transition-all duration-300 shadow-xs hover:shadow-md"
                >
                  {/* Always Visible Header */}
                  <div
                    className="flex items-center justify-between cursor-pointer select-none"
                    onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="p-3 rounded-2xl bg-black/5 text-black">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <div>
                        <h2 className="text-lg sm:text-xl font-semibold text-black uppercase tracking-tight leading-snug">
                          {role.company}
                        </h2>
                        <span className="font-mono text-[10px] sm:text-xs font-bold text-amber-700 uppercase tracking-wider block mt-0.5">
                          {role.role} • {role.period}
                        </span>
                      </div>
                    </div>

                    <button className="p-2.5 rounded-full bg-black/5 hover:bg-black/10 text-slate-800 transition cursor-pointer shrink-0 ml-4">
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-amber-700" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  {/* Expanded Foldout Content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-6 pt-6 border-t border-black/[0.08] space-y-8 overflow-hidden"
                      >
                        {/* Section 1: Accomplishments */}
                        <div>
                          <span className="font-mono text-[10px] font-bold text-amber-700 uppercase tracking-widest block mb-4 flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5" /> KEY ACCOMPLISHMENTS & RESPONSIBILITIES:
                          </span>
                          <div className="space-y-3 font-sans">
                            {role.accomplishments.map((item, aIdx) => (
                              <div key={aIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0 mt-2" />
                                <span className="leading-relaxed">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Section 2: Quantifiable Production Impact Grid */}
                        <div>
                          <span className="font-mono text-[10px] font-bold text-amber-700 uppercase tracking-widest block mb-4 flex items-center gap-1.5">
                            <TrendingUp className="w-3.5 h-3.5" /> QUANTIFIABLE PRODUCTION IMPACT:
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-sans">
                            {role.impacts.map((imp, iIdx) => (
                              <div
                                key={iIdx}
                                className="bg-white rounded-2xl border border-black/5 p-4 shadow-xs flex flex-col justify-between"
                              >
                                <div>
                                  <span className="text-2xl font-bold font-mono text-black block mb-1">
                                    {imp.value}
                                  </span>
                                  <span className="text-[10px] font-mono font-bold text-amber-700 uppercase tracking-wider block mb-1">
                                    {imp.label}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-500 font-medium leading-normal">
                                  {imp.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Section 3: Corporate Accolades */}
                        <div>
                          <span className="font-mono text-[10px] font-bold text-amber-700 uppercase tracking-widest block mb-3 flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5" /> CORPORATE ACCOLADES:
                          </span>
                          <div className="space-y-2 font-mono text-xs text-slate-800 font-bold">
                            {role.accolades.map((acc, cIdx) => (
                              <div key={cIdx} className="flex items-center space-x-2">
                                <span className="text-amber-600">★</span>
                                <span>{acc}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* CTA Banner */}
          <div className="neumorphic-card p-8 text-center flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-white to-amber-500/5">
            <h3 className="text-2xl font-semibold text-black uppercase tracking-tight">
              Interested in backend  collaboration?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed font-medium">
              Explore my production applications or contact me directly for backend software engineering roles.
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

      {/* Shared Footer */}
      <Footer />
    </main>
  );
}
