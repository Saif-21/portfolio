"use client";

import React from "react";
import { Mail, Phone, ArrowRight, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="relative bg-[#fcfbf9] border-t border-black/10 pt-16 pb-12 px-6 sm:px-12 md:px-24 overflow-hidden z-10">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Brand Info & Social Vectors */}
          <div className="md:col-span-6 space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-black font-sans tracking-tight uppercase">
              MUHAMMAD SAIF
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm max-w-md leading-relaxed font-sans font-medium">
              Let&apos;s build high-performance e-commerce platforms, marketplace plugins, containerized microservices, and modern web applications together.
            </p>
            <div className="flex gap-3">
              <a
                href="mailto:muhammadsaifk00@gmail.com"
                className="p-3 rounded-xl bg-white border border-black/10 text-slate-700 hover:text-amber-600 hover:border-amber-600/30 transition-all shadow-xs"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="tel:+917905693918"
                className="p-3 rounded-xl bg-white border border-black/10 text-slate-700 hover:text-amber-600 hover:border-amber-600/30 transition-all shadow-xs"
                title="Call Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/Saif-21"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white border border-black/10 text-slate-700 hover:text-black transition-all shadow-xs"
                title="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-saif-10122a1b9/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white border border-black/10 text-slate-700 hover:text-amber-600 transition-all shadow-xs"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Terminal Info & Quick Links */}
          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:pl-8">
            <div>
              <span className="font-mono text-xs font-bold text-black uppercase tracking-wider block mb-3">
                Location & Availability
              </span>
              <ul className="space-y-2 text-xs font-mono text-slate-600">
                <li className="flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-amber-600" />
                  <span>Noida, UP, India</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-amber-600" />
                  <span>Full-Time</span>
                </li>
              </ul>
            </div>

            <div>
              <span className="font-mono text-xs font-bold text-black uppercase tracking-wider block mb-3">
                Quick Links
              </span>
              <ul className="space-y-2 text-xs font-mono text-slate-600">
                <li>
                  <a href="/contact" className="hover:text-black transition-colors font-bold text-amber-700">
                    • Contact Page
                  </a>
                </li>
                <li>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">
                    • GitHub Profile
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">
                    • LinkedIn Profile
                  </a>
                </li>
                <li>
                  <a href="mailto:muhammadsaifk00@gmail.com" className="hover:text-black transition-colors">
                    • Email Direct
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-black/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-500">
          <span>© 2026 Muhammad Saif. All Rights Reserved.</span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1.5 bg-white border border-black/10 text-slate-700 hover:text-black px-3 py-1.5 rounded-lg transition-all cursor-pointer shadow-xs"
          >
            <span>Return to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
