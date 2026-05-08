"use client";

import { ExternalLink, Award } from 'lucide-react';
import { certifications, education } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sky-400 text-sm font-semibold tracking-widest uppercase">
            Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Certifications &amp; Education
          </h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center">
                <Award size={16} className="text-sky-400" />
              </div>
              <h3 className="text-white font-bold text-xl">Certifications</h3>
            </div>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="group bg-slate-800/50 border border-slate-700/50 hover:border-sky-500/30 rounded-xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/5"
                >
                  <div className="flex items-start gap-4">
                    <div className={"w-12 h-12 rounded-xl bg-gradient-to-br " + cert.color + " flex items-center justify-center text-xl flex-shrink-0 shadow-lg"}>
                      {cert.badge}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-white font-semibold text-sm leading-snug group-hover:text-sky-400 transition-colors">
                          {cert.name}
                        </h4>
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-500 hover:text-sky-400 transition-colors flex-shrink-0 mt-0.5"
                          aria-label={"View " + cert.name + " credential"}
                        >
                          <ExternalLink size={14} />
                        </a>
                      </div>
                      <div className="text-sky-400 text-xs font-medium mt-1">{cert.issuer}</div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-slate-500 text-xs">{cert.date}</span>
                        <span className="text-slate-600 text-xs font-mono">{cert.credentialId}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center">
                <span className="text-sky-400 text-base">🎓</span>
              </div>
              <h3 className="text-white font-bold text-xl">Education</h3>
            </div>

            {education.map((edu) => (
              <div
                key={edu.id}
                className="bg-slate-800/50 border border-slate-700/50 hover:border-sky-500/30 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/5"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-2xl flex-shrink-0 shadow-lg">
                    🎓
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg leading-snug">{edu.degree}</h4>
                    <div className="text-sky-400 font-semibold mt-1">{edu.institution}</div>
                    <div className="text-slate-400 text-sm mt-0.5">{edu.location}</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-4 pl-1">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                    {edu.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                    GPA: {edu.gpa}
                  </span>
                </div>

                <ul className="space-y-2">
                  {edu.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-slate-400 text-sm">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Quick Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-sky-400">6</div>
                <div className="text-slate-400 text-xs mt-1">Certifications</div>
              </div>
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-sky-400">ISTQB</div>
                <div className="text-slate-400 text-xs mt-1">Foundation + Advanced</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
