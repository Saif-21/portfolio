"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Terminal,
  ShoppingBag,
  Server,
  Cloud,
  Database,
  MessageSquare,
  Layout,
  Wrench,
  SlidersHorizontal,
} from "lucide-react";

interface SkillItem {
  name: string;
  badge: "EXPERT" | "ADVANCED";
  level: number;
}

interface SkillCategory {
  id: string;
  code: string;
  categoryTag: string;
  title: string;
  filterGroup: "ALL" | "FRONTEND" | "BACKEND" | "ECOMMERCE" | "CLOUD_TOOLS";
  icon: any;
  skills: SkillItem[];
}

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<string>("ALL");

  const skillCategories: SkillCategory[] = [
    {
      id: "frontend-frameworks",
      code: "SYSTEM DOMAIN 01",
      categoryTag: "FRONTEND",
      title: "FRONTEND FRAMEWORKS",
      filterGroup: "FRONTEND",
      icon: Layout,
      skills: [
        { name: "Next.js", badge: "EXPERT", level: 92 },
        { name: "React.js", badge: "EXPERT", level: 94 },
        { name: "React Native (Expo Mobile)", badge: "ADVANCED", level: 88 },
        { name: "Redux Toolkit (State Management)", badge: "ADVANCED", level: 88 },
        { name: "Tailwind CSS (UI Systems)", badge: "EXPERT", level: 94 },
      ],
    },
    {
      id: "ecommerce",
      code: "SYSTEM DOMAIN 02",
      categoryTag: "ECOMMERCE",
      title: "E-COMMERCE & CHECKOUT",
      filterGroup: "ECOMMERCE",
      icon: ShoppingBag,
      skills: [
        { name: "PrestaShop Architecture", badge: "EXPERT", level: 92 },
        { name: "Gift Card Workflows", badge: "EXPERT", level: 95 },
        { name: "Custom Marketplace Plugins", badge: "EXPERT", level: 90 },
        { name: "Multi-Vendor Extensions", badge: "ADVANCED", level: 88 },
      ],
    },
    {
      id: "backend",
      code: "SYSTEM DOMAIN 03",
      categoryTag: "BACKEND",
      title: "BACKEND CORE",
      filterGroup: "BACKEND",
      icon: Server,
      skills: [
        { name: "Node.js", badge: "EXPERT", level: 94 },
        { name: "Express.js", badge: "EXPERT", level: 92 },
        { name: "RESTful APIs", badge: "EXPERT", level: 95 },
        { name: "JWT Auth & Security Headers", badge: "EXPERT", level: 90 },
      ],
    },
    {
      id: "languages",
      code: "SYSTEM DOMAIN 04",
      categoryTag: "LANGUAGES",
      title: "PROGRAMMING LANGUAGES",
      filterGroup: "FRONTEND",
      icon: Terminal,
      skills: [
        { name: "JavaScript", badge: "EXPERT", level: 95 },
        { name: "TypeScript", badge: "EXPERT", level: 92 },
        { name: "PHP (OOPs & PrestaShop Plugins)", badge: "ADVANCED", level: 86 },
      ],
    },
    {
      id: "database",
      code: "SYSTEM DOMAIN 05",
      categoryTag: "DATABASE",
      title: "DATABASES & CACHING",
      filterGroup: "BACKEND",
      icon: Database,
      skills: [
        { name: "MongoDB & Query Indexing", badge: "EXPERT", level: 90 },
        { name: "Redis Query Caching (50% Speed)", badge: "EXPERT", level: 92 },
        { name: "MySQL Relational Schema", badge: "ADVANCED", level: 86 },
        { name: "Aggregation Pipelines", badge: "EXPERT", level: 88 },
      ],
    },
    {
      id: "cloud",
      code: "SYSTEM DOMAIN 06",
      categoryTag: "DEVOPS",
      title: "CLOUD & DEVOPS",
      filterGroup: "CLOUD_TOOLS",
      icon: Cloud,
      skills: [
        { name: "Docker Containerization", badge: "ADVANCED", level: 88 },
        { name: "Git & GitHub CI/CD Pipelines", badge: "EXPERT", level: 92 },
        { name: "Microservices Architecture", badge: "ADVANCED", level: 85 },
        { name: "Modular Monolithic Architecture", badge: "ADVANCED", level: 85 },
      ],
    },
    {
      id: "messaging",
      code: "SYSTEM DOMAIN 07",
      categoryTag: "INTEGRATIONS",
      title: "MESSAGING & PAYMENTS",
      filterGroup: "ECOMMERCE",
      icon: MessageSquare,
      skills: [
        { name: "Stripe & Razorpay Checkout", badge: "EXPERT", level: 92 },
        { name: "PayPal & Payment Integrations", badge: "EXPERT", level: 90 },
        { name: "Twilio SMS OTP Pipeline", badge: "ADVANCED", level: 88 },
        { name: "WhatsApp Business API", badge: "ADVANCED", level: 86 },
      ],
    },
    {
      id: "dev-tools",
      code: "SYSTEM DOMAIN 08",
      categoryTag: "TOOLS",
      title: "DEVELOPER TOOLS",
      filterGroup: "CLOUD_TOOLS",
      icon: Wrench,
      skills: [
        { name: "Postman & API Testing Suites", badge: "EXPERT", level: 92 },
        { name: "npm / Yarn / Bun Package Manager", badge: "EXPERT", level: 94 },
        { name: "Chrome DevTools Profiling", badge: "EXPERT", level: 82 },
      ],
    },
  ];

  const filteredCategories =
    activeFilter === "ALL"
      ? skillCategories
      : skillCategories.filter((cat) => cat.filterGroup === activeFilter || cat.categoryTag === activeFilter);

  return (
    <section id="skills" className="relative scroll-mt-28 py-24 px-6 sm:px-12 md:px-24 flex flex-col justify-center border-t border-black/5 bg-[#fcfbf9] overflow-hidden">
      <div className="max-w-6xl mx-auto w-full z-10 pt-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-black/5 pb-6">
          <div>
            <span className="text-amber-600 font-mono text-[9px] uppercase tracking-[0.25em] block mb-2 font-bold">
              03 // FLUENT CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground uppercase">
              SKILLS MATRIX
            </h2>
          </div>
          <p className="text-slate-600 font-mono text-[10px] sm:text-[11px] max-w-sm mt-4 md:mt-0 uppercase tracking-widest leading-relaxed">
            Technical competencies across frontend frameworks, e-commerce architecture, backend core, developer tools, and messaging APIs.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-10 justify-start items-center font-mono">
          <span className="text-[10px] text-slate-500 uppercase tracking-widest mr-3 flex items-center gap-1.5 font-bold">
            <SlidersHorizontal className="w-3.5 h-3.5 text-amber-600" /> FILTER BY MATRIX:
          </span>
          {[
            { label: "ALL CAPABILITIES", filter: "ALL" },
            { label: "FRONTEND & UI", filter: "FRONTEND" },
            { label: "E-COMMERCE & CHECKOUT", filter: "ECOMMERCE" },
            { label: "BACKEND & APIs", filter: "BACKEND" },
            { label: "CLOUD & TOOLS", filter: "CLOUD_TOOLS" },
          ].map((item) => (
            <button
              key={item.filter}
              onClick={() => setActiveFilter(item.filter)}
              className={`px-4 py-1.5 rounded-full text-[9px] uppercase tracking-widest border transition-all duration-300 cursor-pointer ${activeFilter === item.filter
                ? "bg-black text-white border-black shadow-sm font-bold"
                : "bg-white text-slate-600 border-black/10 hover:border-black/30 hover:text-black font-medium"
                }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCategories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={cat.id}
                className="bg-[#f5f0e6] border border-black/[0.08] p-6 flex flex-col justify-between group/card hover:border-amber-600/30 transition-all duration-300 rounded-3xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-black/5 text-slate-700 group-hover/card:bg-amber-500/10 group-hover/card:text-amber-700 transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[9px] font-mono font-bold text-amber-700 bg-amber-500/10 px-2 py-0.5 rounded uppercase tracking-wider">
                      {cat.categoryTag}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-black uppercase tracking-tight mb-5 border-b border-black/5 pb-2">
                    {cat.title}
                  </h3>

                  <div className="space-y-3 font-sans">
                    {cat.skills.map((skill) => (
                      <div key={skill.name} className="space-y-1">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-slate-800 text-[11px]">
                            {skill.name}
                          </span>
                        </div>

                        <div className="w-full bg-black/5 rounded-full h-1 overflow-hidden">
                          <div
                            className="bg-amber-600 h-full rounded-full transition-all duration-500"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-black/[0.08] group-hover/card:border-amber-600/20 flex items-center justify-between font-mono text-[9px] font-bold transition-colors">
                  <span className="text-slate-400 group-hover/card:text-slate-600 uppercase tracking-wider transition-colors">{cat.code}</span>
                  <span className="text-amber-700 group-hover/card:text-amber-600 uppercase tracking-widest transition-colors">{cat.categoryTag}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
