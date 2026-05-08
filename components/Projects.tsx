"use client";

import { useState } from "react";
import { projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";

const categories = ["All", "Automation", "API Testing", "Performance", "Mobile", "Tooling"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-sky-400 text-sm font-semibold tracking-widest uppercase">Projects</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Featured QA Work</h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full" />
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            A selection of automation frameworks, testing suites, and QA tooling projects that demonstrate my technical depth and quality-first approach.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = activeFilter === cat;
            const btnClass = isActive
              ? "px-5 py-2 rounded-full text-sm font-medium bg-sky-500 text-white shadow-lg shadow-sky-500/25"
              : "px-5 py-2 rounded-full text-sm font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700 transition-colors";
            return (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={btnClass}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-500">
            No projects found in this category.
          </div>
        )}
      </div>
    </section>
  );
}
