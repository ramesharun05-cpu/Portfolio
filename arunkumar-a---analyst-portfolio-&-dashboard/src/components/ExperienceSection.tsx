/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { RESUME_DETAILS } from '../initialData';

export default function ExperienceSection() {
  const experiences = RESUME_DETAILS.experience;

  return (
    <section id="experience" className="py-16 sm:py-24 border-b border-slate-100">
      <div className="space-y-4">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Professional Experience
        </h2>
        <p className="max-w-2xl text-slate-500">
          A career centered around data intelligence, neural labeling architectures, and operational scaling.
        </p>
      </div>

      <div className="mt-12 relative border-l border-slate-200 pl-6 sm:pl-8 ml-4 sm:ml-6 space-y-12">
        {/* Experience Items */}
        {experiences.map((exp, index) => (
          <div key={`${exp.company}-${index}`} className="relative group">
            
            {/* Timeline bullet icon */}
            <div className="absolute -left-[39px] sm:-left-[47px] top-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-indigo-600 shadow-xs group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
              <Briefcase className="h-4 w-4" />
            </div>

            {/* Core Header Card */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {exp.role} <span className="text-indigo-600 font-medium">@ {exp.company}</span>
                  </h3>
                  <div className="flex flex-wrap gap-4 mt-2 text-sm font-semibold text-slate-500">
                    <span className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      <span>{exp.period}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4 text-slate-400" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>
                <div className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-100 self-start sm:self-center">
                  Active Contract
                </div>
              </div>

              {/* Achievement Bullets */}
              <div className="grid grid-cols-1 gap-3.5 pt-2">
                {exp.highlights.map((highlight, idx) => (
                  <div 
                    key={idx} 
                    id={`exp-highlight-${idx}`}
                    className="flex items-start space-x-3 rounded-xl border border-slate-50 bg-white p-4 shadow-2xs hover:border-slate-100 hover:shadow-xs transition-shadow"
                  >
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                      {highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
