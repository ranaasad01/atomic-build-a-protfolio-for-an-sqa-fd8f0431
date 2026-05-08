"use client";

import { MapPin, Calendar } from 'lucide-react';
import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sky-400 text-sm font-semibold tracking-widest uppercase">Experience</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Work History</h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-sky-500 via-sky-500/50 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative flex gap-6 sm:gap-8">
                {/* Timeline dot */}
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-slate-800 border-2 border-sky-500/50 flex items-center justify-center shadow-lg shadow-sky-500/10 z-10 relative overflow-hidden">
                    <img
                      src={exp.logo}
                      alt={exp.company}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = '<span class="text-sky-400"><svg xmlns=\'http://www.w3.org/2000/svg\' width=\'20\' height=\'20\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\'><rect x=\'2\' y=\'7\' width=\'20\' height=\'14\' rx=\'2\'/><path d=\'M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\'/></svg></span>';
                        }
                      }}
                    />
                  </div>
                  {index < experiences.length - 1 && (
                    <div className="absolute top-16 left-1/2 -translate-x-1/2 w-px h-full bg-sky-500/20" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 bg-slate-800/50 border border-slate-700/50 hover:border-sky-500/30 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/5 mb-2">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-white font-bold text-lg">{exp.role}</h3>
                      <div className="text-sky-400 font-semibold mt-0.5">{exp.company}</div>
                    </div>
                    <span className="px-3 py-1 bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-medium rounded-full">
                      {exp.type}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-5">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={13} className="text-sky-500" />
                      {exp.duration}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-sky-500" />
                      {exp.location}
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-slate-400 text-sm leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0" />
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
