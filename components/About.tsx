"use client";

import { MapPin, Mail, Phone, Download } from 'lucide-react';
import { personalInfo } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sky-400 text-sm font-semibold tracking-widest uppercase">About Me</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Passionate About Quality
          </h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Avatar + Contact Info */}
          <div className="flex flex-col items-center lg:items-start gap-6">
            <div className="relative">
              <div className="w-56 h-56 rounded-2xl overflow-hidden border-2 border-sky-500/30 shadow-2xl shadow-sky-500/10">
                <img
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 shadow-lg">
                <div className="text-sky-400 font-bold text-lg">5+</div>
                <div className="text-slate-400 text-xs">Years Exp.</div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-3 w-full max-w-xs">
              <div className="flex items-center gap-3 text-slate-300">
                <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={15} className="text-sky-400" />
                </div>
                <span className="text-sm">{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={15} className="text-sky-400" />
                </div>
                <a href={"mailto:" + personalInfo.email} className="text-sm hover:text-sky-400 transition-colors">
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={15} className="text-sky-400" />
                </div>
                <span className="text-sm">{personalInfo.phone}</span>
              </div>
            </div>

            <a
              href={personalInfo.resumeUrl}
              download
              className="flex items-center gap-2 px-6 py-3 bg-sky-500 hover:bg-sky-400 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-sky-500/25 hover:-translate-y-0.5"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>

          {/* Bio + Highlights */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              SQA Engineer &amp; Test Automation Specialist
            </h3>
            <div className="space-y-4 text-slate-400 leading-relaxed">
              {personalInfo.bio.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
              {personalInfo.highlights.map((h) => (
                <div
                  key={h.label}
                  className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4 text-center hover:border-sky-500/30 transition-colors"
                >
                  <div className="text-2xl font-bold text-sky-400">{h.value}</div>
                  <div className="text-xs text-slate-400 mt-1">{h.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
