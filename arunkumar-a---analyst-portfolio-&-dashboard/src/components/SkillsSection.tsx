/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Database, LineChart, Code, BrainCircuit, HeartHandshake, Eye } from 'lucide-react';
import { RESUME_DETAILS } from '../initialData';

const CATEGORY_MAP: { [key: string]: { label: string; icon: any; color: string } } = {
  Languages: { label: 'Languages & Querying', icon: Code, color: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
  'AI/ML': { label: 'Artificial Intelligence & ML', icon: BrainCircuit, color: 'text-purple-600 bg-purple-50 border-purple-100' },
  Visualization: { label: 'Business Intelligence & BI Tools', icon: LineChart, color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
  'Soft Skills': { label: 'Soft Skills & Thinking', icon: HeartHandshake, color: 'text-amber-600 bg-amber-50 border-amber-100' }
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const skills = RESUME_DETAILS.skills;

  // Group skills
  const categories = ['All', ...Array.from(new Set(skills.map(s => s.category)))];

  const filteredSkills = selectedCategory === 'All'
    ? skills
    : skills.filter(s => s.category === selectedCategory);

  return (
    <section id="skills" className="py-16 sm:py-24 border-b border-slate-100">
      <div className="space-y-4">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Core Competencies & Skills
        </h2>
        <p className="max-w-2xl text-slate-500">
          A blend of mathematical modeling, database query optimization, and AI annotation technologies.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            id={`skill-tab-${cat.replace(/\s+/g, '-').toLowerCase()}`}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            {cat === 'All' ? 'All Skills' : cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.map((skill, index) => {
          const config = CATEGORY_MAP[skill.category] || { label: skill.category, icon: Database, color: 'text-slate-600 bg-slate-50' };
          const IconComponent = config.icon;

          return (
            <div
              key={skill.name}
              id={`skill-card-${index}`}
              className="group relative rounded-2xl border border-slate-100 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-slate-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                {/* Icon & Category */}
                <div className="flex items-center space-x-3">
                  <div className={`rounded-xl border p-2.5 ${config.color}`}>
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-base">{skill.name}</h3>
                    <p className="text-xs text-slate-400 font-medium">{config.label}</p>
                  </div>
                </div>

                {/* Level Tag */}
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                  skill.level === 'Expert' 
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                    : skill.level === 'Advanced'
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                    : 'bg-slate-50 text-slate-600 border border-slate-100'
                }`}>
                  {skill.level}
                </span>
              </div>

              {/* Decorative progress representation */}
              <div className="mt-4">
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      skill.level === 'Expert' 
                        ? 'bg-emerald-500 w-full' 
                        : skill.level === 'Advanced' 
                        ? 'bg-indigo-500 w-[85%]' 
                        : 'bg-slate-400 w-[65%]'
                    }`}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
