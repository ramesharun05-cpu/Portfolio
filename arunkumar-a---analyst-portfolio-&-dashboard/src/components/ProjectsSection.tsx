/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ExternalLink, Github, Eye, MousePointerClick, Code, FolderGit2 } from 'lucide-react';
import { Project } from '../types';

interface ProjectsSectionProps {
  projects: Project[];
  onProjectClick: (projectId: string) => void;
}

export default function ProjectsSection({ projects, onProjectClick }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<string>('All');
  
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];
  
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-16 sm:py-24 border-b border-slate-100">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-4">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Selected Work & Projects
          </h2>
          <p className="max-w-2xl text-slate-500">
            Interactive, functional tools built to solve analytical challenges and tax complexities.
          </p>
        </div>

        {/* Categories filters */}
        <div className="flex flex-wrap gap-1.5 self-start md:self-auto">
          {categories.map(cat => (
            <button
              key={cat}
              id={`project-filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => setFilter(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-150 text-slate-600 hover:bg-slate-200 hover:text-slate-950'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            id={`project-card-${project.id}`}
            onClick={() => onProjectClick(project.id)}
            className="group relative flex flex-col justify-between rounded-2xl border border-slate-150 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-indigo-150 hover:shadow-md cursor-pointer"
          >
            {/* Upper Info */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                  {project.category}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  {project.date}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                {project.description}
              </p>
            </div>

            {/* Lower Info / Tags & Actions */}
            <div className="mt-6 space-y-4">
              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map(tech => (
                  <span 
                    key={tech}
                    className="rounded-md bg-indigo-50/50 px-2 py-0.5 text-xs font-semibold text-indigo-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Stats & Links */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-400">
                {/* Real-time counters displaying live action */}
                <div className="flex items-center space-x-3">
                  <span className="flex items-center space-x-1" title="Interactive Project Views">
                    <Eye className="h-4.5 w-4.5 text-slate-400" />
                    <span>{project.views} views</span>
                  </span>
                  <span className="flex items-center space-x-1" title="Interactive Project Clicks">
                    <MousePointerClick className="h-4 w-4 text-indigo-500" />
                    <span className="text-indigo-600 font-bold">{project.clicks} clicks</span>
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`project-github-${project.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onProjectClick(project.id);
                    }}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all"
                    title="View Source on GitHub"
                  >
                    <Github className="h-4.5 w-4.5" />
                  </a>
                  <a
                    href={project.link}
                    id={`project-link-${project.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onProjectClick(project.id);
                    }}
                    className="flex items-center space-x-1 rounded-lg bg-slate-50 px-2.5 py-1.5 font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 transition-all"
                  >
                    <span>Inspect</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
