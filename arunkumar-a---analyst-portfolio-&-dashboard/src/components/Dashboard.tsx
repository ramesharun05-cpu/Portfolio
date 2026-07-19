/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { 
  BarChart3, Plus, Trash2, Edit2, Mail, Eye, 
  MousePointerClick, Download, Sparkles, BookOpen, 
  FolderGit2, Check, RefreshCw, X, FileSpreadsheet, 
  TrendingUp, MessageSquare, PlusCircle
} from 'lucide-react';
import { Project, BlogPost, ContactSubmission, AnalyticsData } from '../types';

interface DashboardProps {
  analytics: AnalyticsData;
  projects: Project[];
  blogs: BlogPost[];
  submissions: ContactSubmission[];
  onAddProject: (project: Omit<Project, 'id' | 'views' | 'clicks' | 'date'>) => void;
  onEditProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
  onAddBlog: (blog: Omit<BlogPost, 'id' | 'views' | 'likes' | 'publishedAt'>) => void;
  onEditBlog: (blog: BlogPost) => void;
  onDeleteBlog: (id: string) => void;
  onDeleteSubmission: (id: string) => void;
  onSimulateTraffic: () => void;
}

export default function Dashboard({
  analytics,
  projects,
  blogs,
  submissions,
  onAddProject,
  onEditProject,
  onDeleteProject,
  onAddBlog,
  onEditBlog,
  onDeleteBlog,
  onDeleteSubmission,
  onSimulateTraffic
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'blogs' | 'inbox'>('overview');
  
  // Modal & form states
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    techStackString: '',
    category: 'Web App',
    link: '#',
    github: ''
  });

  const [showBlogModal, setShowBlogModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [blogForm, setBlogForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'NLP',
    readTime: '5 min read'
  });

  const [simulationActive, setSimulationActive] = useState(false);

  // Trigger traffic simulation
  const handleSimulate = () => {
    setSimulationActive(true);
    onSimulateTraffic();
    setTimeout(() => {
      setSimulationActive(false);
    }, 800);
  };

  // Project form handlers
  const handleOpenAddProject = () => {
    setEditingProject(null);
    setProjectForm({
      title: '',
      description: '',
      techStackString: '',
      category: 'Web App',
      link: '#',
      github: ''
    });
    setShowProjectModal(true);
  };

  const handleOpenEditProject = (proj: Project) => {
    setEditingProject(proj);
    setProjectForm({
      title: proj.title,
      description: proj.description,
      techStackString: proj.techStack.join(', '),
      category: proj.category,
      link: proj.link,
      github: proj.github
    });
    setShowProjectModal(true);
  };

  const handleProjectSubmit = (e: FormEvent) => {
    e.preventDefault();
    const techStack = projectForm.techStackString
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    if (editingProject) {
      onEditProject({
        ...editingProject,
        title: projectForm.title,
        description: projectForm.description,
        techStack,
        category: projectForm.category,
        link: projectForm.link,
        github: projectForm.github
      });
    } else {
      onAddProject({
        title: projectForm.title,
        description: projectForm.description,
        techStack,
        category: projectForm.category,
        link: projectForm.link,
        github: projectForm.github
      });
    }
    setShowProjectModal(false);
  };

  // Blog form handlers
  const handleOpenAddBlog = () => {
    setEditingBlog(null);
    setBlogForm({
      title: '',
      excerpt: '',
      content: '',
      category: 'NLP',
      readTime: '5 min read'
    });
    setShowBlogModal(true);
  };

  const handleOpenEditBlog = (blog: BlogPost) => {
    setEditingBlog(blog);
    setBlogForm({
      title: blog.title,
      excerpt: blog.excerpt,
      content: blog.content,
      category: blog.category,
      readTime: blog.readTime
    });
    setShowBlogModal(true);
  };

  const handleBlogSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (editingBlog) {
      onEditBlog({
        ...editingBlog,
        title: blogForm.title,
        excerpt: blogForm.excerpt,
        content: blogForm.content,
        category: blogForm.category,
        readTime: blogForm.readTime
      });
    } else {
      onAddBlog({
        title: blogForm.title,
        excerpt: blogForm.excerpt,
        content: blogForm.content,
        category: blogForm.category,
        readTime: blogForm.readTime
      });
    }
    setShowBlogModal(false);
  };

  // Find max value for custom charts scaling
  const maxViews = Math.max(...analytics.viewsByDay.map(d => d.views), 1);
  const maxSkillValue = Math.max(...analytics.skillInterests.map(s => s.value), 1);

  return (
    <div className="py-8 space-y-8" id="admin-dashboard-container">
      
      {/* Dashboard Title & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div>
          <h2 className="font-display text-3xl font-extrabold text-slate-950 tracking-tight">
            Real-Time Analytics Dashboard
          </h2>
          <p className="text-sm text-slate-500 font-medium">
            Manage portfolio items, blog entries, and monitor real-time user engagements.
          </p>
        </div>

        {/* Real-time traffic simulation button */}
        <button
          id="simulate-traffic-btn"
          onClick={handleSimulate}
          disabled={simulationActive}
          className={`flex items-center space-x-2 rounded-xl bg-linear-to-r from-indigo-600 to-indigo-700 px-5 py-3 text-sm font-bold text-white shadow-md shadow-indigo-150 transition-all hover:scale-102 active:scale-98 ${
            simulationActive ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'
          }`}
        >
          <RefreshCw className={`h-4.5 w-4.5 ${simulationActive ? 'animate-spin' : ''}`} />
          <span>{simulationActive ? 'Simulating Visit...' : 'Simulate Live Traffic'}</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* KPI 1 */}
        <div className="rounded-2xl border border-slate-150 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Page Views</span>
            <div className="rounded-lg bg-indigo-50 p-1.5 text-indigo-600">
              <Eye className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900">{analytics.pageViews}</h3>
            <p className="text-[10px] text-emerald-600 font-bold flex items-center space-x-0.5 mt-0.5">
              <TrendingUp className="h-3 w-3" />
              <span>Real-time Active</span>
            </p>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="rounded-2xl border border-slate-150 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Project Clicks</span>
            <div className="rounded-lg bg-emerald-50 p-1.5 text-emerald-600">
              <MousePointerClick className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900">{analytics.projectClicks}</h3>
            <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Across all portfolios</p>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="rounded-2xl border border-slate-150 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Blog Reads</span>
            <div className="rounded-lg bg-purple-50 p-1.5 text-purple-600">
              <BookOpen className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900">{analytics.blogViews}</h3>
            <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Insight views</p>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="rounded-2xl border border-slate-150 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Downloads</span>
            <div className="rounded-lg bg-cyan-50 p-1.5 text-cyan-600">
              <Download className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900">{analytics.resumeDownloads}</h3>
            <p className="text-[10px] text-indigo-600 font-bold mt-0.5">PDF exports</p>
          </div>
        </div>

        {/* KPI 5 */}
        <div className="col-span-2 lg:col-span-1 rounded-2xl border border-slate-150 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Inquiries</span>
            <div className="relative rounded-lg bg-rose-50 p-1.5 text-rose-600">
              <Mail className="h-4.5 w-4.5" />
              {submissions.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5 rounded-full bg-rose-500 animate-pulse"></span>
              )}
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900">{analytics.contactSubmissionsCount}</h3>
            <p className="text-[10px] text-rose-500 font-bold mt-0.5">{submissions.length} unread in inbox</p>
          </div>
        </div>

      </div>

      {/* Dashboard sub navigation */}
      <div className="flex border-b border-slate-200 overflow-x-auto">
        <button
          id="dash-tab-overview"
          onClick={() => setActiveTab('overview')}
          className={`shrink-0 border-b-2 px-4 py-3 text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'overview'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Analytics & Insights
        </button>
        <button
          id="dash-tab-projects"
          onClick={() => setActiveTab('projects')}
          className={`shrink-0 border-b-2 px-4 py-3 text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'projects'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Manage Projects ({projects.length})
        </button>
        <button
          id="dash-tab-blogs"
          onClick={() => setActiveTab('blogs')}
          className={`shrink-0 border-b-2 px-4 py-3 text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'blogs'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Manage Blogs ({blogs.length})
        </button>
        <button
          id="dash-tab-inbox"
          onClick={() => setActiveTab('inbox')}
          className={`shrink-0 border-b-2 px-4 py-3 text-sm font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
            activeTab === 'inbox'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>Inbox Submissions</span>
          {submissions.length > 0 && (
            <span className="rounded-full bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-600 border border-rose-100">
              {submissions.length}
            </span>
          )}
        </button>
      </div>

      {/* Sub-tab view panel */}
      <div className="min-h-[400px]">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="overview-tab-content">
            
            {/* Custom SVG Column Chart: Views by Day */}
            <div className="rounded-2xl border border-slate-150 bg-white p-6 shadow-2xs">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h4 className="font-display text-base font-extrabold text-slate-900">Weekly Traffic Coordinates</h4>
                  <p className="text-xs text-slate-400 font-medium">Page views breakdown per weekday</p>
                </div>
                <div className="flex items-center space-x-1 text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>Interactive Real-Time</span>
                </div>
              </div>

              {/* Chart Grid with Custom SVG */}
              <div className="relative h-64 w-full flex items-end justify-between px-2 pt-6 pb-2 border-b border-slate-100">
                
                {/* Horizontal scale helper lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none text-[10px] text-slate-300 font-medium">
                  <div className="border-t border-dashed border-slate-100 w-full pt-1">Max ({maxViews} views)</div>
                  <div className="border-t border-dashed border-slate-100 w-full pt-1">{Math.round(maxViews / 2)} views</div>
                  <div className="w-full">0</div>
                </div>

                {/* SVG Visual Bars */}
                {analytics.viewsByDay.map((item, idx) => {
                  const percentageHeight = (item.views / maxViews) * 100;
                  return (
                    <div key={idx} className="flex flex-col items-center group relative z-10 w-1/8">
                      {/* Hover stats label */}
                      <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950 text-white text-[10px] font-bold px-2 py-1 rounded-md pointer-events-none shadow-md">
                        {item.views} Views
                      </div>
                      
                      {/* Vertical Column */}
                      <div 
                        style={{ height: `${percentageHeight}%` }}
                        className="w-full max-w-[32px] rounded-t-md bg-linear-to-t from-indigo-500 to-indigo-600 group-hover:from-indigo-600 group-hover:to-indigo-700 transition-all duration-500 shadow-xs"
                      />
                      
                      {/* Label */}
                      <span className="mt-2 text-xs font-bold text-slate-500 group-hover:text-slate-900">
                        {item.day}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Custom Horizontal Progress Chart: Skill Interest */}
            <div className="rounded-2xl border border-slate-150 bg-white p-6 shadow-2xs">
              <div className="mb-6">
                <h4 className="font-display text-base font-extrabold text-slate-900">Recruiter Interest Metric</h4>
                <p className="text-xs text-slate-400 font-medium">Recruiter metrics based on dynamic skill interactions</p>
              </div>

              <div className="space-y-4 pt-2">
                {analytics.skillInterests.map((skill, idx) => {
                  const percentage = (skill.value / maxSkillValue) * 100;
                  return (
                    <div key={idx} className="space-y-1.5" id={`skill-metric-${idx}`}>
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-bold text-slate-700">{skill.category}</span>
                        <span className="font-semibold text-slate-400">{skill.value} interactions</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden relative">
                        <div 
                          style={{ width: `${percentage}%` }}
                          className={`h-full rounded-full transition-all duration-1000 ${
                            idx === 0 ? 'bg-indigo-500' :
                            idx === 1 ? 'bg-emerald-500' :
                            idx === 2 ? 'bg-cyan-500' :
                            idx === 3 ? 'bg-purple-500' : 'bg-amber-500'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* PROJECTS TAB */}
        {activeTab === 'projects' && (
          <div className="space-y-6 animate-fade-in" id="projects-tab-content">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-base font-extrabold text-slate-950">Active Portfolio Projects</h4>
              <button
                id="dash-add-project-btn"
                onClick={handleOpenAddProject}
                className="flex items-center space-x-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add Project</span>
              </button>
            </div>

            {/* Admin projects list */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <th className="px-6 py-4">Project Info</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Real-time Views</th>
                    <th className="px-6 py-4">Clicks</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {projects.map(proj => (
                    <tr key={proj.id} className="hover:bg-slate-50/50" id={`dash-project-row-${proj.id}`}>
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900">{proj.title}</div>
                        <div className="text-xs text-slate-400 mt-0.5 line-clamp-1 max-w-sm font-normal">
                          {proj.description}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                          {proj.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-700">{proj.views}</td>
                      <td className="px-6 py-4 font-extrabold text-indigo-600">{proj.clicks}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            id={`dash-edit-proj-${proj.id}`}
                            onClick={() => handleOpenEditProject(proj)}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            id={`dash-delete-proj-${proj.id}`}
                            onClick={() => onDeleteProject(proj.id)}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* BLOGS TAB */}
        {activeTab === 'blogs' && (
          <div className="space-y-6 animate-fade-in" id="blogs-tab-content">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-base font-extrabold text-slate-950">Active Blog Articles</h4>
              <button
                id="dash-add-blog-btn"
                onClick={handleOpenAddBlog}
                className="flex items-center space-x-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add Article</span>
              </button>
            </div>

            {/* Admin blogs list */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <th className="px-6 py-4">Article Title</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Reading Time</th>
                    <th className="px-6 py-4">Views</th>
                    <th className="px-6 py-4">Likes</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {blogs.map(blog => (
                    <tr key={blog.id} className="hover:bg-slate-50/50" id={`dash-blog-row-${blog.id}`}>
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900">{blog.title}</div>
                        <div className="text-xs text-slate-400 mt-0.5 font-normal">
                          Published: {blog.publishedAt}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                          {blog.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 font-medium">{blog.readTime}</td>
                      <td className="px-6 py-4 font-bold text-slate-700">{blog.views}</td>
                      <td className="px-6 py-4 font-extrabold text-rose-600">{blog.likes}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            id={`dash-edit-blog-${blog.id}`}
                            onClick={() => handleOpenEditBlog(blog)}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            id={`dash-delete-blog-${blog.id}`}
                            onClick={() => onDeleteBlog(blog.id)}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* INBOX TAB */}
        {activeTab === 'inbox' && (
          <div className="space-y-6 animate-fade-in" id="inbox-tab-content">
            <h4 className="font-display text-base font-extrabold text-slate-950">Inquiries Submissions Inbox</h4>
            
            {submissions.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 p-12 text-center text-slate-400 space-y-2">
                <Mail className="h-8 w-8 mx-auto text-slate-300" />
                <p className="font-bold">Inbox is empty</p>
                <p className="text-xs max-w-xs mx-auto">
                  Submit inquiries via the contact form on the portfolio page or simulate live traffic.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {submissions.map(sub => (
                  <div 
                    key={sub.id} 
                    id={`submission-card-${sub.id}`}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3 relative group"
                  >
                    {/* Delete button */}
                    <button
                      id={`dash-delete-sub-${sub.id}`}
                      onClick={() => onDeleteSubmission(sub.id)}
                      className="absolute top-4 right-4 text-slate-400 hover:text-rose-600 rounded-lg p-1 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pr-6">
                      <div>
                        <h5 className="font-extrabold text-slate-900 text-base">{sub.name}</h5>
                        <p className="text-xs font-semibold text-indigo-600">{sub.email}</p>
                      </div>
                      <span className="text-xs text-slate-400 font-medium">
                        {sub.submittedAt}
                      </span>
                    </div>

                    <div className="border-t border-slate-50 pt-2">
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">
                        {sub.subject}
                      </span>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed font-normal">
                        {sub.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* PROJECT FORM MODAL */}
      {showProjectModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
          onClick={() => setShowProjectModal(false)}
          id="project-form-modal"
        >
          <div 
            className="relative w-full max-w-xl rounded-2xl border border-slate-100 bg-white shadow-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h4 className="font-display text-lg font-bold text-slate-900">
                {editingProject ? 'Edit Project' : 'Add New Project'}
              </h4>
              <button 
                id="close-project-modal"
                onClick={() => setShowProjectModal(false)}
                className="text-slate-400 hover:text-slate-900 p-1.5 rounded-full hover:bg-slate-50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleProjectSubmit} className="mt-4 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Project Title</label>
                <input
                  type="text"
                  required
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  placeholder="e.g. AI Content Writer"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Category</label>
                  <select
                    value={projectForm.category}
                    onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm"
                  >
                    <option value="Web App">Web App</option>
                    <option value="ML / AI">ML / AI</option>
                    <option value="Data Analytics">Data Analytics</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">GitHub Repo URL</label>
                  <input
                    type="url"
                    value={projectForm.github}
                    onChange={(e) => setProjectForm({ ...projectForm, github: e.target.value })}
                    placeholder="https://github.com/..."
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Tech Stack (comma-separated)</label>
                <input
                  type="text"
                  required
                  value={projectForm.techStackString}
                  onChange={(e) => setProjectForm({ ...projectForm, techStackString: e.target.value })}
                  placeholder="React, TypeScript, PyTorch, SQL"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Description</label>
                <textarea
                  required
                  rows={3}
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  placeholder="Short, highly descriptive overview of accomplishments..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                id="submit-project-btn"
                className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white hover:bg-indigo-700 transition-colors"
              >
                {editingProject ? 'Save Changes' : 'Publish Project'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* BLOG FORM MODAL */}
      {showBlogModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
          onClick={() => setShowBlogModal(false)}
          id="blog-form-modal"
        >
          <div 
            className="relative w-full max-w-2xl rounded-2xl border border-slate-100 bg-white shadow-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h4 className="font-display text-lg font-bold text-slate-900">
                {editingBlog ? 'Edit Blog Article' : 'Write New Article'}
              </h4>
              <button 
                id="close-blog-modal"
                onClick={() => setShowBlogModal(false)}
                className="text-slate-400 hover:text-slate-900 p-1.5 rounded-full hover:bg-slate-50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleBlogSubmit} className="mt-4 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Article Title</label>
                <input
                  type="text"
                  required
                  value={blogForm.title}
                  onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                  placeholder="e.g. Navigating Multi-class Point Cloud Labeling"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Category</label>
                  <select
                    value={blogForm.category}
                    onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm"
                  >
                    <option value="NLP">NLP</option>
                    <option value="Computer Vision">Computer Vision</option>
                    <option value="Data Science">Data Science</option>
                    <option value="AI Technologies">AI Technologies</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Reading Time</label>
                  <input
                    type="text"
                    required
                    value={blogForm.readTime}
                    onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                    placeholder="e.g. 5 min read"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Excerpt</label>
                <input
                  type="text"
                  required
                  value={blogForm.excerpt}
                  onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                  placeholder="One sentence description explaining content context..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Article Content (Support Markdown Headings ##)</label>
                <textarea
                  required
                  rows={8}
                  value={blogForm.content}
                  onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                  placeholder="Write the full content. Separate sections using ## heading lines and double enters..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm resize-none font-sans"
                />
              </div>

              <button
                type="submit"
                id="submit-blog-btn"
                className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white hover:bg-indigo-700 transition-colors"
              >
                {editingBlog ? 'Save Article' : 'Publish Article'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
