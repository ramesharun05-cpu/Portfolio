/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  category: string;
  link: string;
  github: string;
  views: number;
  clicks: number;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  publishedAt: string;
  views: number;
  likes: number;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface DailyView {
  day: string;
  views: number;
}

export interface SkillCategory {
  category: string;
  value: number;
}

export interface AnalyticsData {
  pageViews: number;
  resumeDownloads: number;
  projectClicks: number;
  blogViews: number;
  contactSubmissionsCount: number;
  viewsByDay: DailyView[];
  skillInterests: SkillCategory[];
}
