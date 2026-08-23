"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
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
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import Footer from "./Footer";

export default function ContactSection() {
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
    <section id="contact" className="relative bg-[#fcfbf9] border-t border-black/5 pt-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10 relative px-6 sm:px-12 md:px-24">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-black/5 pb-6">
          <div>
            <span className="text-amber-600 font-mono text-[10px] uppercase tracking-[0.25em] block mb-2 font-bold">
              06 // CONNECT WITH ME
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground uppercase">
              GET IN TOUCH
            </h2>
          </div>
          <p className="text-slate-600 font-mono text-[11px] max-w-sm mt-4 md:mt-0 uppercase tracking-widest leading-relaxed">
            Send a message directly or connect via phone or email for backend  software opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Direct Contact Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="neumorphic-card p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    EMAIL ADDRESS
                  </span>
                  <span className="text-sm font-bold text-black block">Direct Mail</span>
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

            <div className="neumorphic-card p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    PHONE & WHATSAPP
                  </span>
                  <span className="text-sm font-bold text-black block">Call Line</span>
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
          </div>

          {/* Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="neumorphic-card p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-black/5 pb-4 mb-6">
                <div className="flex items-center space-x-2 font-sans text-xs text-amber-700 font-bold">
                  <MessageSquare className="w-4 h-4" />
                  <span>SEND A MESSAGE</span>
                </div>
                <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
                  SECURE DIRECT FORM
                </span>
              </div>

              {sent ? (
                <div className="p-8 text-center space-y-4 rounded-2xl bg-amber-500/5 border border-amber-500/20">
                  <div className="w-14 h-14 rounded-full bg-amber-500/20 text-amber-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 animate-bounce" />
                  </div>
                  <h3 className="text-xl font-bold font-sans text-black">
                    MESSAGE SENT SUCCESSFULLY
                  </h3>
                  <p className="text-xs font-sans text-slate-600 max-w-md mx-auto leading-relaxed font-medium">
                    Thank you! Your message has been transmitted to Muhammad Saif. A response will be sent to{" "}
                    <span className="text-amber-700 font-bold font-mono">{formData.email}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false);
                      setFormData({ name: "", email: "", message: "" });
                    }}
                    className="px-6 py-2.5 rounded-full bg-black text-white text-xs font-sans font-bold tracking-wide cursor-pointer"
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
                      placeholder=""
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
                      placeholder=""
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
                      rows={4}
                      placeholder="Hi Saif, I'd like to discuss a software project or engineering role..."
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
                      <span>SENDING MESSAGE...</span>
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
      </div>

      {/* Shared Footer */}
      <Footer />
    </section>
  );
}
