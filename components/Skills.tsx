"use client";

import { skills, toolBadges } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sky-400 text-sm font-semibold tracking-widest uppercase">Skills</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Tools &amp; Technologies
          </h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full" />
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            A comprehensive toolkit built over 5+ years of hands-on QA engineering across diverse domains and tech stacks.
          </p>
        </div>

        {/* Tool Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {toolBadges.map((tool) => (
            <span
              key={tool}
              className="px-4 py-2 bg-slate-800 border border-slate-700 hover:border-sky-500/50 hover:bg-sky-500/5 text-slate-300 hover:text-sky-400 text-sm font-medium rounded-full transition-all duration-200 cursor-default"
            >
              {tool}
            </span>
          ))}
        </div>

        {/* Skill Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category) => (
            <div
              key={category.category}
              className="bg-slate-900 border border-slate-800 hover:border-sky-500/30 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/5 group"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-white font-semibold">{category.category}</h3>
              </div>
              <div className="space-y-4">
                {category.items.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-slate-300 text-sm">{skill.name}</span>
                      <span className="text-sky-400 text-xs font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-sky-500 to-blue-500 rounded-full transition-all duration-1000"
                        style={{ width: skill.level + "%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
