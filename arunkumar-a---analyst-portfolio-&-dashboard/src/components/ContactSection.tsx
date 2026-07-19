/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Mail, Send, CheckCircle, HelpCircle, FileText, Sparkles } from 'lucide-react';
import { ContactSubmission } from '../types';

interface ContactSectionProps {
  onSubmitContact: (submission: Omit<ContactSubmission, 'id' | 'submittedAt'>) => void;
}

export default function ContactSection({ onSubmitContact }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Project Collaboration',
    message: ''
  });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    onSubmitContact(formData);
    setSuccess(true);
    setFormData({
      name: '',
      email: '',
      subject: 'Project Collaboration',
      message: ''
    });

    setTimeout(() => {
      setSuccess(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: text descriptor */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Let's build something beautiful together
            </h2>
            <p className="text-slate-600 leading-relaxed font-normal">
              Whether you are looking to hire a contract analyst, consult on training dataset preparations, design complex machine learning pipelines, or build BI dashboards, I would love to connect.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 space-y-4">
            <h3 className="font-bold text-slate-900 flex items-center space-x-2">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              <span>Real-Time Demo Integration</span>
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              This contact form is **live-linked** to the admin dashboard! Submit a message here, and immediately switch to the **Dashboard** tab at the top of the page to watch your submission pop up in real-time in the submissions inbox.
            </p>
          </div>
        </div>

        {/* Right Column: Contact form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-250 bg-white p-6 sm:p-8 shadow-sm">
            {success ? (
              <div className="flex flex-col items-center justify-center text-center py-12 space-y-4" id="contact-success-state">
                <div className="rounded-full bg-emerald-50 p-3 text-emerald-600 ring-8 ring-emerald-50">
                  <CheckCircle className="h-8 w-8 animate-bounce" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-950">Message Received Instantly!</h3>
                  <p className="text-sm text-slate-500 max-w-sm">
                    Thank you for your message. Your inquiry has been processed and logged live in the Admin Dashboard database.
                  </p>
                </div>
                <button
                  id="contact-reset-btn"
                  onClick={() => setSuccess(false)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Arun"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:outline-hidden transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. ramesh@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:outline-hidden transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Inquiry Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-indigo-600 focus:outline-hidden transition-colors"
                  >
                    <option value="Project Collaboration">Project Collaboration / Consulting</option>
                    <option value="Full-Time Hiring">Full-Time Hiring Opportunity</option>
                    <option value="Data Annotation Consultation">Data Annotation Consultation</option>
                    <option value="Just Saying Hello">Just Saying Hello</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Message Content</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your analytics project or pipeline bottlenecks..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:outline-hidden transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  id="contact-submit-btn"
                  className="flex w-full items-center justify-center space-x-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all cursor-pointer"
                >
                  <Send className="h-4.5 w-4.5" />
                  <span>Send Live Message</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
