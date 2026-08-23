"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, CheckCircle2, X, Code2, Globe } from "lucide-react";
import { GithubIcon } from "./Icons";

interface ProjectModule {
  id: string;
  code: string;
  name: string;
  role: string;
  description: string;
  capabilities: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  architectureSnippet: string;
  liveUrl?: string;
  githubUrl?: string;
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectModule | null>(null);

  const projects: ProjectModule[] = [
    {
      id: "secure-vault",
      code: "PERSONAL PROJECT 02",
      name: "Secure Vault — Encrypted Digital Fortress",
      role: "Encrypted Mobile Security Application",
      description:
        "Cross-platform personal mobile application providing bank-grade encryption for passwords, financial notes, and credentials. Utilizes client-side AES-256 encryption before network transmission.",
      capabilities: [
        "Client-side AES-256 payload encryption for passwords, notes, and financial logs",
        "Dual-token JWT authorization with automatic background refresh token rotation",
        "OTP email verification and Firebase Cloud Messaging (FCM) security alerts",
        "Offline vault caching with biometric authentication support",
      ],
      metrics: [
        { label: "Encryption", value: "AES-256" },
        { label: "Alert Latency", value: "<150ms" },
        { label: "Mobile Performance", value: "60 FPS" },
      ],
      stack: ["React Native", "Expo", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Crypto JS", "FCM"],
      architectureSnippet: `// Client-Side Zero-Knowledge Encryption Vault
import CryptoJS from "crypto-js";

export function encryptPayload(data: object, masterKey: string): string {
  const ciphertext = CryptoJS.AES.encrypt(
    JSON.stringify(data),
    masterKey
  ).toString();
  return ciphertext;
}`,
      githubUrl: "https://github.com",
    },
    {
      id: "test-taker",
      code: "PERSONAL PROJECT 03",
      name: "Test Taker — Online Evaluation Platform",
      role: "Real-Time Assessment & Exam Engine",
      description:
        "Low-latency real-time examination platform with instant test grading, performance analytics, interactive practice tests, and anti-cheat session monitoring.",
      capabilities: [
        "Instant grading engine capable of evaluating 100+ concurrent question sets",
        "Real-time student performance analytics and score breakdowns",
        "Granular role-based access control (RBAC) with dual-token authentication",
        "Interactive test timer with automatic submission on deadline",
      ],
      metrics: [
        { label: "Grading Speed", value: "<10ms" },
        { label: "Concurrent Users", value: "5,000+" },
        { label: "Accuracy Rate", value: "100%" },
      ],
      stack: ["Next.js", "Node.js", "Express.js", "MongoDB", "Redux", "JWT"],
      architectureSnippet: `// Low-Latency Grading Calculation Engine
export function evaluateAssessment(userAnswers: Record<string, string>, answerKey: Map<string, string>) {
  let score = 0;
  const breakdown = [];
  for (const [qId, ans] of Object.entries(userAnswers)) {
    const isCorrect = answerKey.get(qId) === ans;
    if (isCorrect) score += 1;
    breakdown.push({ qId, isCorrect });
  }
  return { score, breakdown, percentage: (score / answerKey.size) * 100 };
}`,
      githubUrl: "https://github.com",
    },

    {
      id: "dark-store",
      code: "",
      name: "Dark Store — E-Commerce & Sentiment Analysis",
      role: "Full-Stack Engineer & Sentiment Analytics",
      description:
        "Full-stack e-commerce platform integrating customer sentiment analysis to generate actionable insights and drive business strategy via dynamic, feedback-responsive product rankings.",
      capabilities: [
        "Engineered e-commerce platform integrating sentiment analysis for actionable customer insights",
        "Optimized user engagement metrics by implementing feedback-responsive product ranking systems",
        "Driven buyer decision-making through real-time review sentiment scoring algorithms",
        "Architected scalable REST APIs and data pipelines using React.js, Node.js, and MongoDB",
      ],
      metrics: [
        { label: "Engagement", value: "Optimized" },
        { label: "Analytics", value: "NLP Sentiment" },
        { label: "Architecture", value: "MERN Stack" },
      ],
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Sentiment Analysis", "Tailwind CSS", "Netlify"],
      architectureSnippet: `// Sentiment-Driven Product Ranking Engine
export function calculateSentimentWeightedRank(reviews: Array<{ score: number; sentiment: number }>) {
  const totalSentiment = reviews.reduce((sum, r) => sum + r.sentiment, 0);
  const averageSentiment = reviews.length ? totalSentiment / reviews.length : 0;
  const weightedRanking = averageSentiment * Math.log10(reviews.length + 1);
  return Number(weightedRanking.toFixed(2));
}`,
      githubUrl: "https://github.com/Saif-21/DarkStore",
      liveUrl: "https://dashboard-darkstore.netlify.app/",
    },
  ];

  return (
    <section id="projects" className="relative py-24 px-6 sm:px-12 md:px-24 flex flex-col justify-center border-t border-black/5 bg-[#fcfbf9] overflow-hidden">
      <div className="max-w-6xl mx-auto w-full z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-black/5 pb-6">
          <div>
            <span className="text-amber-600 font-mono text-[10px] uppercase tracking-[0.25em] block mb-2 font-bold">
              05 // FEATURED PROJECTS
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground uppercase">
              FEATURED PROJECTS
            </h2>
          </div>
          <p className="text-slate-600 font-mono text-[11px] max-w-sm mt-4 md:mt-0 uppercase tracking-widest leading-relaxed">
            IN-DEPTH SHOWCASE OF ENTERPRISE CLIENT PLATFORMS AND PERSONAL APPLICATIONS ENGINEERED FROM SDLC TO DEPLOYMENT.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="neumorphic-card p-6 sm:p-8 flex flex-col justify-between h-full"
            >
              <div>
                {/* Header */}

                <h3 className="text-xl font-semibold text-black mb-1 leading-snug uppercase tracking-tight">
                  {project.name}
                </h3>
                <p className="text-xs font-sans text-amber-600 font-bold mb-4">
                  Role: {project.role}
                </p>

                <p className="text-slate-600 text-xs leading-relaxed mb-6 font-medium">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 mb-6 p-3 rounded-xl bg-slate-50 border border-black/5 text-center font-sans">
                  {project.metrics.map((m, idx) => (
                    <div key={idx} className="border-r last:border-r-0 border-black/10 px-1">
                      <span className="text-[10px] text-slate-400 block uppercase font-mono">{m.label}</span>
                      <span className="text-xs font-bold text-black block mt-0.5 font-mono">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 mb-6 font-sans">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded bg-black/[0.03] border border-black/5 text-[10px] font-bold text-slate-700 uppercase tracking-wide"
                    >
                      {tech}
                    </span>
                  ))}
                </div>


                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-black/5 hover:bg-black/10 text-slate-600 transition"
                        title="View Source Code"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-black/5 hover:bg-black/10 text-slate-600 hover:text-amber-600 transition"
                        title="View Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Blueprint Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-black/10 p-6 sm:p-8 shadow-2xl z-10"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-black/10 pb-4 mb-6">
                <div>
                  <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-wider block">
                    PROJECT ARCHITECTURE SPECIFICATIONS
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold text-black uppercase tracking-tight">
                    {selectedProject.name}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-full bg-black/5 hover:bg-black/10 text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Capabilities */}
              <div className="mb-6 font-sans">
                <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-3">
                  Key Technical Capabilities:
                </h4>
                <div className="space-y-2">
                  {selectedProject.capabilities.map((cap, i) => (
                    <div key={i} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Code Snippet */}
              <div className="mb-6">
                <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>Architecture Logic Snippet</span>
                  <span className="text-amber-600 font-mono text-[10px]">TypeScript / Node.js</span>
                </h4>
                <div className="p-4 rounded-2xl bg-slate-900 text-amber-300 font-mono text-xs overflow-x-auto">
                  <pre>{selectedProject.architectureSnippet}</pre>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-black/10">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-full bg-black text-white text-xs font-sans font-bold tracking-wide cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
