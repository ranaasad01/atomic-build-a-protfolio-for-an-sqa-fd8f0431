"use client";

import { Download, ArrowRight, Code2 as Github, Briefcase as Linkedin, Mail } from 'lucide-react';
import { personalInfo } from "@/lib/data";

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Radial glow */}
      <div className="absolute inset-0 bg-gradient-radial from-sky-900/30 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-sm font-medium mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          Available for new opportunities
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
            {personalInfo.name}
          </span>
        </h1>

        {/* Title */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px w-12 bg-sky-500/50" />
          <h2 className="text-xl sm:text-2xl text-sky-400 font-semibold tracking-wide">
            {personalInfo.title}
          </h2>
          <div className="h-px w-12 bg-sky-500/50" />
        </div>

        {/* Tagline */}
        <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          {personalInfo.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button
            onClick={() => scrollTo("projects")}
            className="group flex items-center gap-2 px-8 py-3.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-sky-500/25 hover:shadow-sky-400/30 hover:-translate-y-0.5"
          >
            View My Projects
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href={personalInfo.resumeUrl}
            download
            className="flex items-center gap-2 px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl border border-slate-700 hover:border-slate-600 transition-all duration-200 hover:-translate-y-0.5"
          >
            <Download size={18} />
            Download Resume
          </a>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-5">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
            aria-label="GitHub"
          >
            <Github size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-sm hidden sm:block">GitHub</span>
          </a>
          <div className="w-px h-5 bg-slate-700" />
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-400 hover:text-sky-400 transition-colors group"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-sm hidden sm:block">LinkedIn</span>
          </a>
          <div className="w-px h-5 bg-slate-700" />
          <a
            href={"mailto:" + personalInfo.email}
            className="flex items-center gap-2 text-slate-400 hover:text-sky-400 transition-colors group"
            aria-label="Email"
          >
            <Mail size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-sm hidden sm:block">Email Me</span>
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-slate-500 to-transparent animate-bounce" />
        </div>
      </div>
    </section>
  );
}
