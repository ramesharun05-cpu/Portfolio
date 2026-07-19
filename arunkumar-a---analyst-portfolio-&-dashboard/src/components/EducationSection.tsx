/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GraduationCap, Award, Calendar, MapPin, BadgeCheck, FileCheck } from 'lucide-react';
import { RESUME_DETAILS } from '../initialData';

export default function EducationSection() {
  const edu = RESUME_DETAILS.education;
  const certs = RESUME_DETAILS.certificates;

  return (
    <section id="education" className="py-16 sm:py-24 border-b border-slate-100">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Education column */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900">
              Education
            </h2>
            <p className="text-slate-500">
              A solid academic foundation combining analytical logic with computing.
            </p>
          </div>

          <div className="relative rounded-2xl border border-slate-150 bg-white p-6 shadow-xs group transition-all duration-300 hover:border-indigo-200 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 mb-6">
              <GraduationCap className="h-6 w-6" />
            </div>

            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 border border-indigo-100 self-start">
                  Grade: {edu.score}
                </span>
                <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {edu.period}
                </span>
              </div>

              <h3 className="font-display text-lg font-extrabold text-slate-900 pt-2 leading-snug">
                {edu.degree}
              </h3>
              
              <p className="font-bold text-slate-700 text-sm">
                {edu.college}
              </p>

              <p className="text-xs text-slate-400 flex items-center gap-1 pt-1 font-medium">
                <MapPin className="h-3.5 w-3.5" />
                {edu.location}
              </p>
            </div>
          </div>
        </div>

        {/* Certificates column */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900">
              Certifications
            </h2>
            <p className="text-slate-500">
              Professional validation & extra courses from elite corporations.
            </p>
          </div>

          <div className="space-y-3">
            {certs.map((cert, index) => (
              <div 
                key={index}
                id={`cert-item-${index}`}
                className="flex items-start space-x-4 rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition-all hover:bg-white hover:shadow-xs hover:border-slate-200"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <FileCheck className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-800 leading-snug">
                    {cert}
                  </p>
                  <p className="text-xs font-bold text-indigo-600">
                    Verified Credential
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
