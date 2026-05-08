"use client";

import { Code2 as Github, Eye, Star } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  category: string;
  github: string;
  demo: string | null;
  image: string;
  highlights: string[];
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group bg-slate-800/50 border border-slate-700/50 hover:border-sky-500/40 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-sky-500/10 hover:-translate-y-1 flex flex-col">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-slate-900">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        {/* Category badge */}
        <span className="absolute top-3 right-3 px-2.5 py-1 bg-sky-500/90 text-white text-xs font-semibold rounded-full">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-white font-bold text-lg mb-2 group-hover:text-sky-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Highlights */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.highlights.map((h) => (
            <span
              key={h}
              className="flex items-center gap-1 text-xs text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-full"
            >
              <Star size={10} />
              {h}
            </span>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 bg-slate-700/60 text-slate-300 text-xs rounded-md border border-slate-600/50"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3 mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium rounded-lg transition-colors flex-1 justify-center"
            aria-label={"View " + project.title + " on GitHub"}
          >
            <Github size={15} />
            Code
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white text-sm font-medium rounded-lg transition-colors flex-1 justify-center"
              aria-label={"View live demo of " + project.title}
            >
              <Eye size={15} />
              Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
