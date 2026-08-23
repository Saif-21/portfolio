"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, FileText, ShieldCheck, Briefcase, Award } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl glass-panel border border-cyan-500/40 p-6 sm:p-8 shadow-[0_0_50px_rgba(6,182,212,0.25)] z-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold font-sans text-white flex items-center gap-2">
                  Software Enginner
                </h3>
                <p className="text-xs text-slate-400 font-sans">
                  Muhammad Saif • Backend  Software Engineer (3+ Years Experience)
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-cyan-500/40 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Resume Body */}
          <div className="space-y-6 text-slate-300 text-sm">
            {/* Header info card */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 flex flex-col sm:flex-row justify-between gap-4">
              <div>
                <h4 className="text-lg font-semibold text-cyan-300">Muhammad Saif</h4>
                <p className="text-xs text-slate-400 font-mono">Noida, India • muhammadsaifk00@gmail.com • +91 7905693918</p>
              </div>
              <div className="flex items-center space-x-3">
                <a
                  href="mailto:muhammadsaifk00@gmail.com"
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-sans hover:bg-cyan-500/30 transition"
                >
                  Send Email
                </a>
              </div>
            </div>

            {/* Experience */}
            <div>
              <h4 className="text-xs font-sans font-semibold uppercase tracking-wider text-cyan-400 mb-3 flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Work Experience
              </h4>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-950/40 border border-white/10">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h5 className="font-semibold text-white">Software Engineer</h5>
                      <p className="text-xs text-violet-400">UrsTech Solutions</p>
                    </div>
                    <span className="text-xs font-mono text-slate-400">Nov 2025 – Present</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                    <li>Engineered multi-channel payment applications from SDLC planning to production deployment.</li>
                    <li>Refactored backend codebase into modular microservices and containerized infrastructure with Docker, reducing API response times by <strong>50%</strong>.</li>
                    <li>Integrated Stripe, Razorpay, and PayPal multi-gateway pipelines with automated payment verification and error handling.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/40 border border-white/10">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h5 className="font-semibold text-white">Software Engineer</h5>
                      <p className="text-xs text-violet-400">Webkul Software Pvt. Ltd.</p>
                    </div>
                    <span className="text-xs font-mono text-slate-400">Feb 2023 – Oct 2025</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                    <li>Overhauled legacy Gift Card module workflows, triggering a <strong>50% increase in module sales</strong>.</li>
                    <li>Integrated Twilio SMS and WhatsApp API authentication pipelines for instant multi-channel OTP alerts.</li>
                    <li>Migrated legacy PHP/PrestaShop plugins to modern REST endpoints, cutting maintenance overhead by <strong>20%</strong>.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tech Stack Grid */}
            <div>
              <h4 className="text-xs font-sans font-semibold uppercase tracking-wider text-cyan-400 mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Technical Skills Matrix
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-sans text-xs">
                <div className="p-3 rounded-xl bg-slate-900/60 border border-white/10">
                  <span className="text-cyan-300 font-bold block mb-1">Frontend</span>
                  <p className="text-slate-400 text-[11px]">Next.js, React Native, TypeScript, JavaScript, Redux Toolkit, Tailwind CSS</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 border border-white/10">
                  <span className="text-violet-300 font-bold block mb-1">Backend</span>
                  <p className="text-slate-400 text-[11px]">Node.js, Express.js, PHP, RESTful APIs, JWT Auth, MongoDB, MySQL</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 border border-white/10">
                  <span className="text-emerald-300 font-bold block mb-1">Tools & Cloud</span>
                  <p className="text-slate-400 text-[11px]">Docker, Stripe, Razorpay, PayPal, REST APIs, Twilio API, Firebase, Git</p>
                </div>
              </div>
            </div>

            {/* Accolades */}
            <div>
              <h4 className="text-xs font-sans font-semibold uppercase tracking-wider text-cyan-400 mb-2 flex items-center gap-2">
                <Award className="w-4 h-4" /> Honors & Awards
              </h4>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-sans text-xs flex items-center justify-between">
                <span>Smart India Hackathon — Runner-up Achievement</span>
                <span className="text-emerald-400 font-mono text-[10px]">NATIONAL LEVEL</span>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="mt-8 pt-4 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-xs font-sans text-slate-400">
              BACKEND  ENGINEER • NOIDA, INDIA
            </span>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-500/40 text-xs font-sans text-slate-300 hover:text-white transition cursor-pointer"
              >
                Print Document
              </button>
              <a
                href="mailto:muhammadsaifk00@gmail.com?subject=Resume%20Request"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-xs font-sans font-semibold text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" /> Request PDF Resume
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
