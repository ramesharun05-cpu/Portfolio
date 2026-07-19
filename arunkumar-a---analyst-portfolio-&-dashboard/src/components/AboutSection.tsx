/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Mail, Phone, MapPin, Linkedin, Download, FileText, Sparkles, Award } from 'lucide-react';
import { RESUME_DETAILS } from '../initialData';

interface AboutSectionProps {
  onDownloadResume: () => void;
  onResumeDownloadState: boolean;
}

export default function AboutSection({ onDownloadResume, onResumeDownloadState }: AboutSectionProps) {
  const resume = RESUME_DETAILS;

  return (
    <section id="about" className="py-16 sm:py-24 border-b border-slate-100">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Brief Bio & Profile statement */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <Sparkles className="h-3 w-3 text-indigo-500" />
            <span>Available for New Roles</span>
          </div>
          
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-none">
            Hi, I'm <span className="text-indigo-600 block sm:inline">{resume.name}</span>
          </h1>
          
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-700 font-display">
            Analyst at Objectways Technologies & Data Science Explorer
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            {resume.profile}
          </p>

          {/* Quick contact tags */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <a 
              href={`mailto:${resume.email}`}
              id="about-email-link"
              className="flex items-center space-x-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3 text-slate-600 transition-all hover:border-indigo-100 hover:bg-indigo-50/30 hover:text-slate-950"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Email Me</p>
                <p className="truncate text-sm font-semibold">{resume.email}</p>
              </div>
            </a>

            <a 
              href={`tel:${resume.phone}`}
              id="about-phone-link"
              className="flex items-center space-x-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3 text-slate-600 transition-all hover:border-indigo-100 hover:bg-indigo-50/30 hover:text-slate-950"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <Phone className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Call Me</p>
                <p className="truncate text-sm font-semibold">{resume.phone}</p>
              </div>
            </a>

            <div className="flex items-center space-x-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3 text-slate-600">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Location</p>
                <p className="truncate text-sm font-semibold">{resume.location}</p>
              </div>
            </div>

            <a 
              href={`https://${resume.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              id="about-linkedin-link"
              className="flex items-center space-x-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3 text-slate-600 transition-all hover:border-indigo-100 hover:bg-indigo-50/30 hover:text-slate-950"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Linkedin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">LinkedIn</p>
                <p className="truncate text-sm font-semibold">arunkumar-a-929ba9252</p>
              </div>
            </a>
          </div>

          {/* Call to action download resume */}
          <div className="pt-4 flex flex-wrap gap-4">
            <button
              id="about-download-resume-btn"
              onClick={onDownloadResume}
              className="flex items-center space-x-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-100 transition-all hover:bg-indigo-700 hover:shadow-xl active:scale-98"
            >
              <Download className="h-4.5 w-4.5" />
              <span>{onResumeDownloadState ? 'Resume Downloaded!' : 'Download Resume Details (PDF)'}</span>
            </button>
            
            <a
              href="#projects"
              id="about-view-projects-link"
              className="flex items-center space-x-1 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition-all hover:bg-slate-50 hover:text-indigo-600"
            >
              <span>Explore Projects</span>
            </a>
          </div>
        </div>

        {/* Right Column: Visual Bento cards / statistics summary */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          
          {/* Main Visual Card */}
          <div className="col-span-2 rounded-2xl border border-slate-200 bg-linear-to-br from-slate-900 to-indigo-950 p-6 text-white shadow-lg">
            <div className="flex justify-between items-start">
              <FileText className="h-8 w-8 text-indigo-400" />
              <div className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-indigo-300 uppercase tracking-wide">
                Live Status
              </div>
            </div>
            <div className="mt-8 space-y-1">
              <p className="text-xs font-medium text-slate-400">Current Work</p>
              <h3 className="text-xl font-bold font-display">Analyst, Objectways</h3>
              <p className="text-sm text-indigo-200">Processing complex Computer Vision & NLP datasets</p>
            </div>
          </div>

          {/* Stat 1 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all hover:shadow-md">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Experience</p>
            <p className="mt-2 text-3xl font-extrabold font-display text-slate-900">2+ Yrs</p>
            <p className="mt-1 text-xs text-slate-500">In AI/ML, NLP, & CV projects</p>
          </div>

          {/* Stat 2 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all hover:shadow-md">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Quality Rate</p>
            <p className="mt-2 text-3xl font-extrabold font-display text-emerald-600">100%</p>
            <p className="mt-1 text-xs text-slate-500">Strict accuracy & validation standards</p>
          </div>

          {/* Stat 3 */}
          <div className="col-span-2 rounded-2xl border border-slate-100 bg-slate-50 p-5 shadow-xs flex items-center space-x-4">
            <div className="rounded-xl bg-indigo-100 p-2 text-indigo-600 shrink-0">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Education Background</h4>
              <p className="text-xs text-slate-500">Bachelor of Mathematics with Computer Application (81%)</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
