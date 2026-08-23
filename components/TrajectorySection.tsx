"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Calendar,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  TrendingUp,
  Award,
  Zap,
} from "lucide-react";

export default function TrajectorySection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const timelineNodes = [
    {
      company: "URSTECH SOLUTIONS",
      role: "SOFTWARE ENGINEER",
      period: "NOV 2025 – PRESENT",
      location: "NOIDA, INDIA",
      status: "CURRENT POSITION",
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
        "ENTERPRISE E-COMMERCE SYSTEM ARCHITECTURE OPTIMIZER",
      ],
    },
    {
      company: "WEBKUL SOFTWARE PVT. LTD. (E-COMMERCE & MARKETPLACE)",
      role: "SOFTWARE ENGINEER",
      period: "FEB 2023 – OCT 2025",
      location: "NOIDA, INDIA",
      status: "PREVIOUS POSITION (2Y 8M)",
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
        "WEBKUL SHINING STAR AWARD",
      ],
    },
  ];

  return (
    <section id="experience" className="relative min-h-screen py-24 px-6 sm:px-12 md:px-24 flex flex-col justify-center border-t border-black/5 bg-[#fcfbf9] overflow-hidden">
      <div className="max-w-5xl mx-auto w-full z-10">
        {/* Section Header matching bunme.top screenshot */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-black/5 pb-8">
          <div>
            <span className="text-amber-600 font-mono text-[10px] uppercase tracking-[0.25em] block mb-2 font-bold">
              04 // CORPORATE TENURE
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground uppercase leading-none">
              WORK EXPERIENCE
            </h2>
          </div>
          <p className="text-slate-600 font-mono text-[10px] sm:text-[11px] max-w-sm mt-4 md:mt-0 uppercase tracking-widest leading-relaxed">
            EXPAND THE ACCORDION FOLDOUTS TO INSPECT PROFESSIONAL MILESTONES, CORPORATE IMPACTS, AND PERFORMANCE METRICS.
          </p>
        </div>

        {/* Accordion List matching bunme.top screenshot */}
        <div className="space-y-6">
          {timelineNodes.map((node, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <div
                key={index}
                className="bg-[#f5f0e6] border border-black/[0.08] hover:border-amber-600/30 rounded-3xl p-6 sm:p-8 transition-all duration-300 shadow-xs hover:shadow-md"
              >
                {/* Always Visible Accordion Header */}
                <div
                  className="flex items-center justify-between cursor-pointer select-none"
                  onClick={() => setExpandedIndex(isExpanded ? null : index)}
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-2xl bg-black/5 text-black">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-black uppercase tracking-tight leading-snug">
                        {node.company}
                      </h3>
                      <span className="font-mono text-[10px] sm:text-xs font-bold text-amber-700 uppercase tracking-wider block mt-0.5">
                        {node.role} • {node.period}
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
                          {node.accomplishments.map((item, aIdx) => (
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
                          {node.impacts.map((imp, iIdx) => (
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
                          {node.accolades.map((acc, cIdx) => (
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
      </div>
    </section>
  );
}
