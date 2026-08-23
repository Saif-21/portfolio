"use client";

import React, { useState } from "react";
import StarfieldCanvas from "@/components/StarfieldCanvas";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
  Container,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

interface SkillItem {
  name: string;
  badge: "EXPERT" | "ADVANCED";
  level: number;
  note: string;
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

export default function SkillsPage() {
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
        { name: "Next.js", badge: "EXPERT", level: 92, note: "" },
        { name: "React.js", badge: "EXPERT", level: 94, note: "Hooks, Context API, Dynamic UI Components" },
        { name: "React Native", badge: "ADVANCED", level: 88, note: "Expo Mobile, Biometrics, Security Vault" },
        { name: "Redux Toolkit", badge: "ADVANCED", level: 88, note: "Global State & Async Thunk Pipelines" },
        { name: "Tailwind CSS", badge: "EXPERT", level: 94, note: "Responsive Layouts & Design Token Systems" },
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
        { name: "PrestaShop Architecture", badge: "EXPERT", level: 92, note: "Plugin Development & Hooks" },
        { name: "Gift Card Workflows", badge: "EXPERT", level: 95, note: "PrestaShop & Marketplace Logic" },
        { name: "Custom Marketplace Plugins", badge: "EXPERT", level: 90, note: "Multi-vendor Architecture" },
        { name: "Checkout Optimization", badge: "ADVANCED", level: 88, note: "Sub-second Conversion Rails" },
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
        { name: "Node.js", badge: "EXPERT", level: 94, note: "Express.js REST APIs & Event Loop Architecture" },
        { name: "Express.js", badge: "EXPERT", level: 92, note: "Middleware Chains & Route Controllers" },
        { name: "RESTful APIs", badge: "EXPERT", level: 95, note: "Microservices Inter-service Communication" },
        { name: "JWT Authorization", badge: "EXPERT", level: 90, note: "Dual-Token Rotation & Security Headers" },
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
        { name: "JavaScript (ES6+)", badge: "EXPERT", level: 95, note: "Async/Await, Promises & Closure Scope" },
        { name: "TypeScript", badge: "EXPERT", level: 92, note: "Generics, Strict Typing & Interface Declarations" },
        { name: "PHP", badge: "ADVANCED", level: 86, note: "PrestaShop Plugins & OOPs Logic" },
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
        { name: "MongoDB", badge: "EXPERT", level: 90, note: "Indexing Strategies & Document Schema Modeling" },
        { name: "Redis Query Caching", badge: "EXPERT", level: 92, note: "50% API Response Time Reduction" },
        { name: "MySQL", badge: "ADVANCED", level: 86, note: "Relational Schema & Transaction Isolation" },
        { name: "Aggregation Pipelines", badge: "EXPERT", level: 88, note: "Complex Data Wrangling & Analytics" },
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
        { name: "Docker Containerization", badge: "ADVANCED", level: 88, note: "Multi-stage Builds & Environment Parity" },
        { name: "Git & GitHub CI/CD", badge: "EXPERT", level: 92, note: "Automated Testing & Release Automation" },
        { name: "Microservices", badge: "ADVANCED", level: 85, note: "Decoupled Service Layers & API Gateways" },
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
        { name: "Stripe & Razorpay", badge: "EXPERT", level: 92, note: "Unified Checkout & Payment Processing" },
        { name: "PayPal Integration", badge: "EXPERT", level: 90, note: "Multi-Currency Order Capture Engine" },
        { name: "Twilio SMS & WhatsApp", badge: "ADVANCED", level: 88, note: "Instant Multi-channel OTP Authentication" },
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
        { name: "Postman & API Suites", badge: "EXPERT", level: 92, note: "Contract Verification & Environment Testing" },
        { name: "Package Managers", badge: "EXPERT", level: 94, note: "npm, Yarn & Bun Workspace Setup" },
      ],
    },
  ];

  const filteredCategories =
    activeFilter === "ALL"
      ? skillCategories
      : skillCategories.filter((cat) => cat.filterGroup === activeFilter || cat.categoryTag === activeFilter);

  return (
    <main className="relative min-h-screen bg-transparent text-[#0e0e11] selection:bg-amber-500/20 selection:text-amber-950">
      <div className="cloud-bg" aria-hidden="true">
        <div className="cloud-orb-1" />
        <div className="cloud-orb-2" />
        <div className="cloud-orb-3" />
      </div>

      <StarfieldCanvas />

      <Navbar />

      <div className="relative z-10 pt-44 pb-24 px-6 sm:px-12 md:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-black/5 pb-8">
            <div>
              <span className="text-amber-600 font-mono text-[10px] uppercase tracking-[0.25em] block mb-3 font-bold">
                03 // FLUENT CAPABILITIES
              </span>
              <h1 className="text-4xl sm:text-6xl font-bold text-black tracking-tight uppercase leading-none">
                Skills Matrix
              </h1>
              <p className="text-xs sm:text-sm font-sans font-bold text-amber-700 uppercase tracking-widest mt-2">
                Frontend Frameworks, E-Commerce Architecture, Backend Core & Developer Tools
              </p>
            </div>
            <p className="text-slate-600 font-mono text-[11px] max-w-sm mt-4 md:mt-0 uppercase tracking-widest leading-relaxed">
              Explore the full technology stack used to build production applications, enterprise marketplace plugins, and high-performance UI systems.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-12 justify-start items-center font-mono">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {filteredCategories.map((cat) => {
              const IconComponent = cat.icon;
              return (
                <div
                  key={cat.id}
                  className="neumorphic-card p-6 sm:p-8 flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-black/5">
                      <div className="flex items-center space-x-3">
                        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-600">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <h2 className="text-base font-bold text-black uppercase tracking-tight">
                          {cat.title}
                        </h2>
                      </div>
                      <span className="text-[9px] font-mono font-bold text-amber-700 bg-amber-500/10 px-2.5 py-1 rounded uppercase tracking-wider">
                        {cat.categoryTag}
                      </span>
                    </div>

                    <div className="space-y-4">
                      {cat.skills.map((skill) => (
                        <div key={skill.name} className="space-y-1.5 font-sans group/item cursor-pointer">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-black text-xs sm:text-[13px] group-hover/item:text-amber-600 transition-colors duration-200">
                                {skill.name}
                              </span>
                            </div>
                            <span className="font-mono text-xs font-bold text-black group-hover/item:text-amber-600 transition-colors duration-200">
                              {skill.level}%
                            </span>
                          </div>

                          {/* Interactive Color Progress Bar */}
                          <div className="h-1.5 w-full bg-black/10 group-hover/item:bg-amber-500/10 rounded-full overflow-hidden transition-colors duration-300">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8 }}
                              className="h-full bg-black group-hover/item:bg-gradient-to-r group-hover/item:from-amber-500 group-hover/item:to-orange-500 rounded-full transition-all duration-300"
                            />
                          </div>

                          <span className="text-[10px] text-slate-500 group-hover/item:text-amber-700/80 block font-medium transition-colors">
                            {skill.note}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 pt-4 border-t border-black/[0.08] group-hover/card:border-amber-600/20 flex items-center justify-between font-mono text-[9px] font-bold transition-colors">
                    <span className="text-slate-400 group-hover/card:text-slate-600 uppercase tracking-wider transition-colors">{cat.code}</span>
                    <span className="text-amber-700 group-hover/card:text-amber-600 uppercase tracking-widest transition-colors">{cat.categoryTag}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Deep Dive Engineering Pillars */}
          <div className="mb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-black/5 pb-6">
              <div>
                <span className="text-amber-600 font-mono text-[9px] uppercase tracking-[0.25em] block mb-2 font-bold">
                  SPECIALIZATION // DEEP DIVE
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground uppercase">
                  Core Engineering Pillars
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="neumorphic-card p-6">
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 w-fit mb-4">
                  <Layout className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-black mb-2">Frontend & React Ecosystem</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Building responsive, accessible web interfaces with Next.js App Router, React.js hooks, React Native cross-platform mobile apps, Redux Toolkit, and Tailwind CSS.
                </p>
              </div>

              <div className="neumorphic-card p-6">
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 w-fit mb-4">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-black mb-2">E-Commerce Checkout Systems</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Expertise in engineering custom e-commerce plugins, gift card workflow logic, PrestaShop integrations, and sub-second checkout rails.
                </p>
              </div>

              <div className="neumorphic-card p-6">
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 w-fit mb-4">
                  <Container className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-black mb-2">Docker & Microservices</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Decoupling monolithic backend architectures into containerized Docker microservices for reproducible production deployments and cloud scalability.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="neumorphic-card p-8 text-center flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-white to-amber-500/5">
            <h3 className="text-2xl font-semibold text-black uppercase tracking-tight">
              See these skills in action
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed font-medium">
              Check out the featured e-commerce projects built using this technical arsenal.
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
      </div>

      {/* Shared Footer */}
      <Footer />
    </main>
  );
}
