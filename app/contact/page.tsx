"use client";

import React, { useState } from "react";
import StarfieldCanvas from "@/components/StarfieldCanvas";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import confetti from "canvas-confetti";
import {
  Send,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Copy,
  Check,
  MessageSquare,
  Clock,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);

    setTimeout(() => {
      setIsSending(false);
      setSent(true);

      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#d97706", "#f59e0b", "#000000", "#ffffff"],
      });
    }, 1000);
  };

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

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
      <Navbar onOpenContact={() => {}} />

      <div className="relative z-10 pt-32 pb-16 px-6 sm:px-12 md:px-24 max-w-6xl mx-auto w-full">
        {/* Page Title & Breadcrumb */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-black/5 pb-8">
          <div>
            <span className="text-amber-600 font-mono text-[10px] uppercase tracking-[0.25em] block mb-2 font-bold">
              06 // CONNECT & GET IN TOUCH
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground uppercase">
              CONTACT ME
            </h1>
            <p className="text-xs sm:text-sm font-sans font-bold text-amber-700 uppercase tracking-widest mt-2">
              Backend Software Engineer • Noida, UP, India
            </p>
          </div>
          <p className="text-slate-600 font-mono text-[11px] max-w-sm mt-4 md:mt-0 uppercase tracking-widest leading-relaxed">
            Reach out directly for software engineering roles, backend architecture consulting, or technology collaborations.
          </p>
        </div>

        {/* Main Grid: Direct Contact Info + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Direct Contact Details (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Email Card */}
            <div className="neumorphic-card p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    DIRECT EMAIL
                  </span>
                  <span className="text-sm font-bold text-black block">Send an Inquiry</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-black/5 font-mono text-xs text-slate-800">
                <span className="truncate mr-2">muhammadsaifk00@gmail.com</span>
                <button
                  onClick={() => copyToClipboard("muhammadsaifk00@gmail.com", "email")}
                  className="p-1.5 rounded-lg bg-white border border-black/10 hover:bg-amber-500/10 text-slate-600 transition cursor-pointer"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="neumorphic-card p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    PHONE & WHATSAPP
                  </span>
                  <span className="text-sm font-bold text-black block">Call / Instant Message</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-black/5 font-mono text-xs text-slate-800">
                <span>+91 7905693918</span>
                <button
                  onClick={() => copyToClipboard("+917905693918", "phone")}
                  className="p-1.5 rounded-lg bg-white border border-black/10 hover:bg-amber-500/10 text-slate-600 transition cursor-pointer"
                  title="Copy phone"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Location Card */}
            <div className="neumorphic-card p-6 flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                  BASE LOCATION
                </span>
                <span className="text-sm font-bold text-black">Noida, Uttar Pradesh, India</span>
              </div>
            </div>

            {/* Availability & Socials Card */}
            <div className="neumorphic-card p-6 space-y-4 font-sans text-xs">
              <div className="flex justify-between items-center py-2 border-b border-black/5">
                <span className="text-slate-500 font-medium flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-amber-600" /> Availability
                </span>
                <span className="font-bold text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  Full-Time
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-black/5">
                <span className="text-slate-500 font-medium flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-600" /> Response Time
                </span>
                <span className="font-bold text-black font-mono">Within 24 Hours</span>
              </div>

              {/* Social Channels */}
              <div className="pt-2 flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                  SOCIAL PROFILES
                </span>
                <div className="flex items-center space-x-2">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-slate-50 border border-black/10 text-slate-700 hover:text-black hover:bg-amber-500/10 transition"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-slate-50 border border-black/10 text-slate-700 hover:text-black hover:bg-amber-500/10 transition"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Direct Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="neumorphic-card p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-black/5 pb-4 mb-6">
                <div className="flex items-center space-x-2 font-sans text-xs text-amber-700 font-bold">
                  <MessageSquare className="w-4 h-4" />
                  <span>DIRECT MESSAGE FORM</span>
                </div>
                <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
                  ONLINE & ACTIVE
                </span>
              </div>

              {sent ? (
                <div className="p-8 text-center space-y-4 rounded-2xl bg-amber-500/5 border border-amber-500/20">
                  <div className="w-14 h-14 rounded-full bg-amber-500/20 text-amber-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 animate-bounce" />
                  </div>
                  <h3 className="text-xl font-bold font-sans text-black">
                    MESSAGE TRANSMITTED
                  </h3>
                  <p className="text-xs font-sans text-slate-600 max-w-md mx-auto leading-relaxed font-medium">
                    Thank you! Your message has been sent to Muhammad Saif. A response will be sent to{" "}
                    <span className="text-amber-700 font-bold font-mono">{formData.email}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false);
                      setFormData({ name: "", email: "", message: "" });
                    }}
                    className="px-6 py-2.5 rounded-full bg-black text-white text-xs font-sans font-bold tracking-wide cursor-pointer hover:bg-amber-600 hover:text-black transition"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 font-sans">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-black/10 text-black text-sm font-sans focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Your Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-black/10 text-black text-sm font-sans focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Your Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Hi Saif, I would like to discuss a backend engineering opportunity or project collaboration..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-black/10 text-black text-sm font-sans focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-3.5 rounded-full bg-black hover:bg-amber-600 hover:text-black text-white font-sans text-xs font-bold tracking-wide transition-all duration-300 shadow-md flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSending ? (
                      <span>TRANSMITTING MESSAGE...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>SEND MESSAGE NOW</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Quick Links Card */}
        <div className="neumorphic-card p-8 text-center flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-white to-amber-500/5 mb-12">
          <h3 className="text-2xl font-semibold text-black uppercase tracking-tight">
            Explore Portfolio Engineering Highlights
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed font-medium">
            Review my technical skills, production applications, and career trajectory across software companies.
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
              href="/experience"
              className="flex items-center gap-1.5 px-6 py-3 rounded-full bg-white border border-black/10 text-slate-800 font-sans text-xs font-bold tracking-wide shadow-sm hover:bg-slate-50 transition"
            >
              <span>View Experience</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Shared Footer */}
      <Footer />
    </main>
  );
}
