/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  INITIAL_PROJECTS, 
  INITIAL_BLOGS, 
  INITIAL_ANALYTICS, 
  RESUME_DETAILS 
} from './initialData';
import { Project, BlogPost, ContactSubmission, AnalyticsData } from './types';
import Header from './components/Header';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import ProjectsSection from './components/ProjectsSection';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';
import Dashboard from './components/Dashboard';
import { Sparkles, X, Check, Bell } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'dashboard'>('portfolio');

  // Load from local storage or fallback to INITIALS
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('arunkumar_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [blogs, setBlogs] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('arunkumar_blogs');
    return saved ? JSON.parse(saved) : INITIAL_BLOGS;
  });

  const [analytics, setAnalytics] = useState<AnalyticsData>(() => {
    const saved = localStorage.getItem('arunkumar_analytics');
    return saved ? JSON.parse(saved) : INITIAL_ANALYTICS;
  });

  const [submissions, setSubmissions] = useState<ContactSubmission[]>(() => {
    const saved = localStorage.getItem('arunkumar_submissions');
    return saved ? JSON.parse(saved) : [
      {
        id: 'mock-1',
        name: 'Ramesh Arun',
        email: 'ramesh@example.com',
        subject: 'Project Collaboration',
        message: 'Hi Arunkumar, I saw your awesome background in NLP and Computer Vision projects using AWS SageMaker and Encord. Let us discuss an upcoming automation contract we have.',
        submittedAt: '2026-07-18 10:15 AM'
      }
    ];
  });

  const [resumeDownloaded, setResumeDownloaded] = useState(false);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);

  // Sync state with local storage
  useEffect(() => {
    localStorage.setItem('arunkumar_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('arunkumar_blogs', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('arunkumar_analytics', JSON.stringify(analytics));
  }, [analytics]);

  useEffect(() => {
    localStorage.setItem('arunkumar_submissions', JSON.stringify(submissions));
  }, [submissions]);

  // Update Page View on mount
  useEffect(() => {
    setAnalytics(prev => ({
      ...prev,
      pageViews: prev.pageViews + 1,
      viewsByDay: prev.viewsByDay.map(dayObj => {
        const todayStr = new Date().toLocaleString('en-US', { weekday: 'short' });
        if (dayObj.day === todayStr) {
          return { ...dayObj, views: dayObj.views + 1 };
        }
        return dayObj;
      })
    }));
  }, []);

  // 1. Download Resume & Increment Metrics
  const handleDownloadResume = () => {
    setResumeDownloaded(true);
    setAnalytics(prev => ({
      ...prev,
      resumeDownloads: prev.resumeDownloads + 1
    }));

    // Trigger a mock clean PDF formatting file representation download
    const resumeText = `
ARUNKUMAR A - Analyst & Data Scientist
Coimbatore, India | +91 6369507276 | ramesharun05@gmail.com | linkedin.com/in/arunkumar-a-929ba9252

PROFILE STATEMENT:
${RESUME_DETAILS.profile}

WORK HISTORY:
Analyst - Objectways Technologies (08/2023 - Present, Coimbatore)
Highlights:
${RESUME_DETAILS.experience[0].highlights.map(h => `- ${h}`).join('\n')}

TECHNICAL SKILLS:
${RESUME_DETAILS.skills.map(s => `- ${s.name} (${s.level}) - ${s.category}`).join('\n')}

EDUCATION:
- ${RESUME_DETAILS.education.degree} (${RESUME_DETAILS.education.score}), ${RESUME_DETAILS.education.college} (${RESUME_DETAILS.education.period})

CERTIFICATIONS:
${RESUME_DETAILS.certificates.map(c => `- ${c}`).join('\n')}
    `;

    const blob = new Blob([resumeText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Arunkumar_A_Resume_Details.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // Reset indicator after a delay
    setTimeout(() => {
      setResumeDownloaded(false);
    }, 4000);
  };

  // 2. Project view/click incrementor
  const handleProjectClick = (projectId: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return {
          ...p,
          clicks: p.clicks + 1,
          views: p.views + 1
        };
      }
      return p;
    }));

    setAnalytics(prev => {
      // Find the clicked project category to increment corresponding interest values
      const clickedProj = projects.find(p => p.id === projectId);
      const categoryLabel = clickedProj ? clickedProj.category : 'Machine Learning';
      
      const updatedSkillInterests = prev.skillInterests.map(si => {
        if (si.category === categoryLabel || (categoryLabel === 'ML / AI' && si.category === 'Machine Learning') || (categoryLabel === 'Web App' && si.category === 'SQL & Database')) {
          return { ...si, value: si.value + 1 };
        }
        return si;
      });

      return {
        ...prev,
        projectClicks: prev.projectClicks + 1,
        pageViews: prev.pageViews + 1,
        skillInterests: updatedSkillInterests
      };
    });
  };

  // 3. Blog reading tracker
  const handleBlogRead = (blogId: string) => {
    setBlogs(prev => prev.map(b => {
      if (b.id === blogId) {
        return { ...b, views: b.views + 1 };
      }
      return b;
    }));

    setAnalytics(prev => {
      // Increment category interest representing blogs
      const readBlog = blogs.find(b => b.id === blogId);
      const cat = readBlog ? readBlog.category : 'NLP';
      const updatedSkillInterests = prev.skillInterests.map(si => {
        if (si.category.includes(cat) || (cat === 'Computer Vision' && si.category === 'Computer Vision') || (cat === 'NLP' && si.category === 'Natural Language Processing')) {
          return { ...si, value: si.value + 1 };
        }
        return si;
      });

      return {
        ...prev,
        blogViews: prev.blogViews + 1,
        pageViews: prev.pageViews + 1,
        skillInterests: updatedSkillInterests
      };
    });
  };

  // 4. Blog like tracker
  const handleBlogLike = (blogId: string) => {
    setBlogs(prev => prev.map(b => {
      if (b.id === blogId) {
        return { ...b, likes: b.likes + 1 };
      }
      return b;
    }));
  };

  // 5. Submit contact message live
  const handleSubmitContact = (newSub: Omit<ContactSubmission, 'id' | 'submittedAt'>) => {
    const createdSub: ContactSubmission = {
      ...newSub,
      id: `sub-${Date.now()}`,
      submittedAt: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      })
    };

    setSubmissions(prev => [createdSub, ...prev]);
    setAnalytics(prev => ({
      ...prev,
      contactSubmissionsCount: prev.contactSubmissionsCount + 1,
      pageViews: prev.pageViews + 1
    }));
  };

  // 6. Traffic Simulator
  const handleSimulateTraffic = () => {
    const randomSeed = Math.floor(Math.random() * 4);
    let logMessage = '';

    if (randomSeed === 0) {
      // Simulate Project Inspection
      const randomProj = projects[Math.floor(Math.random() * projects.length)];
      handleProjectClick(randomProj.id);
      logMessage = `Simulated Visitor inspected project: "${randomProj.title}"`;
    } else if (randomSeed === 1) {
      // Simulate Blog Reading
      const randomBlog = blogs[Math.floor(Math.random() * blogs.length)];
      handleBlogRead(randomBlog.id);
      logMessage = `Simulated Recruiter read blog: "${randomBlog.title}"`;
    } else if (randomSeed === 2) {
      // Simulate Resume Download
      setAnalytics(prev => ({ ...prev, resumeDownloads: prev.resumeDownloads + 1 }));
      logMessage = `Simulated Hiring Manager downloaded resume PDF details`;
    } else {
      // Simulate Contact Submission
      const names = ['Ananya Sen', 'David Miller', 'Sanjay Kumar', 'Emily Watson'];
      const emails = ['ananya@techventures.co', 'd.miller@recruiters.org', 'sanjay@dataworld.in', 'emily@codelab.io'];
      const messages = [
        'Hi, looking to collaborate on a computer vision dataset project.',
        'Hi Arunkumar, are you open to immediate contract opportunities in Coimbatore?',
        'Extremely impressed by your mathematical education and data background. Let us chat.',
        'Would love to interview you for our Senior Analyst opening next week!'
      ];
      const subjects = ['Project Collaboration', 'Full-Time Hiring', 'Data Annotation Consultation', 'Just Saying Hello'];
      
      const idx = Math.floor(Math.random() * names.length);
      handleSubmitContact({
        name: names[idx],
        email: emails[idx],
        subject: subjects[idx],
        message: messages[idx]
      });
      logMessage = `Simulated LIVE Lead submitted inquiry: "${subjects[idx]}"`;
    }

    setSimulationLogs(prev => [logMessage, ...prev].slice(0, 5));
  };

  // Project managers
  const handleAddProject = (newP: Omit<Project, 'id' | 'views' | 'clicks' | 'date'>) => {
    const finalProj: Project = {
      ...newP,
      id: `proj-${Date.now()}`,
      views: 0,
      clicks: 0,
      date: new Date().toISOString().substring(0, 7) // YYYY-MM
    };
    setProjects(prev => [...prev, finalProj]);
  };

  const handleEditProject = (updatedP: Project) => {
    setProjects(prev => prev.map(p => p.id === updatedP.id ? updatedP : p));
  };

  const handleDeleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  // Blog managers
  const handleAddBlog = (newB: Omit<BlogPost, 'id' | 'views' | 'likes' | 'publishedAt'>) => {
    const finalBlog: BlogPost = {
      ...newB,
      id: `blog-${Date.now()}`,
      views: 0,
      likes: 0,
      publishedAt: new Date().toISOString().substring(0, 10) // YYYY-MM-DD
    };
    setBlogs(prev => [...prev, finalBlog]);
  };

  const handleEditBlog = (updatedB: BlogPost) => {
    setBlogs(prev => prev.map(b => b.id === updatedB.id ? updatedB : b));
  };

  const handleDeleteBlog = (id: string) => {
    setBlogs(prev => prev.filter(b => b.id !== id));
  };

  const handleDeleteSubmission = (id: string) => {
    setSubmissions(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans selection:bg-indigo-150 selection:text-indigo-900 flex flex-col">
      
      {/* Dynamic Floating Toast for Real-time events */}
      {simulationLogs.length > 0 && activeTab === 'dashboard' && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm space-y-2 pointer-events-none">
          <div className="flex items-center space-x-2 rounded-xl bg-slate-900 text-white p-4 shadow-xl ring-1 ring-white/10 animate-slide-up pointer-events-auto">
            <Bell className="h-5 w-5 text-indigo-400 shrink-0 animate-bounce" />
            <div className="text-xs">
              <p className="font-bold text-indigo-300">Live Traffic Event</p>
              <p className="text-slate-300 mt-0.5">{simulationLogs[0]}</p>
            </div>
            <button 
              id="clear-logs-btn"
              onClick={() => setSimulationLogs([])}
              className="ml-auto text-slate-500 hover:text-white pointer-events-auto"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Header Component */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        unreadSubmissionsCount={submissions.length}
      />

      {/* Main Container Stage */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {activeTab === 'portfolio' ? (
          <div className="space-y-4 animate-fade-in" id="public-portfolio-view">
            {/* About / Intro Section */}
            <AboutSection 
              onDownloadResume={handleDownloadResume}
              onResumeDownloadState={resumeDownloaded}
            />

            {/* Experience Section */}
            <ExperienceSection />

            {/* Skills grid section */}
            <SkillsSection />

            {/* Selected projects gallery */}
            <ProjectsSection 
              projects={projects}
              onProjectClick={handleProjectClick}
            />

            {/* Education and certifications details */}
            <EducationSection />

            {/* Insights and blog section */}
            <BlogSection 
              blogs={blogs}
              onBlogRead={handleBlogRead}
              onBlogLike={handleBlogLike}
            />

            {/* Contact form section */}
            <ContactSection 
              onSubmitContact={handleSubmitContact}
            />
          </div>
        ) : (
          <div className="animate-fade-in" id="admin-panel-view">
            <Dashboard 
              analytics={analytics}
              projects={projects}
              blogs={blogs}
              submissions={submissions}
              onAddProject={handleAddProject}
              onEditProject={handleEditProject}
              onDeleteProject={handleDeleteProject}
              onAddBlog={handleAddBlog}
              onEditBlog={handleEditBlog}
              onDeleteBlog={handleDeleteBlog}
              onDeleteSubmission={handleDeleteSubmission}
              onSimulateTraffic={handleSimulateTraffic}
            />
          </div>
        )}

      </main>

      {/* Aesthetic humbler footer */}
      <footer className="border-t border-slate-200/60 bg-white/50 py-8 text-center text-xs text-slate-400 mt-20">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p>© 2026 Arunkumar A. Built with premium custom layout and full-stack real-time monitoring.</p>
          <div className="flex justify-center space-x-6">
            <a href="mailto:ramesharun05@gmail.com" className="hover:text-slate-900 transition-colors">Email</a>
            <a href="https://linkedin.com/in/arunkumar-a-929ba9252" target="_blank" rel="noreferrer" className="hover:text-slate-900 transition-colors">LinkedIn</a>
            <button 
              id="footer-admin-btn"
              onClick={() => setActiveTab(activeTab === 'portfolio' ? 'dashboard' : 'portfolio')}
              className="hover:text-slate-900 font-bold transition-colors cursor-pointer"
            >
              {activeTab === 'portfolio' ? 'Admin Portal' : 'Public Portfolio'}
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}
