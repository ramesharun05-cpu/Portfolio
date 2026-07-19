/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BookOpen, Calendar, Clock, ThumbsUp, ChevronRight, X, Eye, ArrowLeft } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogSectionProps {
  blogs: BlogPost[];
  onBlogRead: (blogId: string) => void;
  onBlogLike: (blogId: string) => void;
}

export default function BlogSection({ blogs, onBlogRead, onBlogLike }: BlogSectionProps) {
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(blogs.map(b => b.category)))];

  const filteredBlogs = activeCategory === 'All'
    ? blogs
    : blogs.filter(b => b.category === activeCategory);

  const handleOpenBlog = (blog: BlogPost) => {
    setSelectedBlog(blog);
    onBlogRead(blog.id);
  };

  return (
    <section id="blog" className="py-16 sm:py-24 border-b border-slate-100">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-4">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Insights & Writing
          </h2>
          <p className="max-w-2xl text-slate-500">
            Thoughts on data science, computer vision models, and translating math to code.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-1.5 self-start md:self-auto">
          {categories.map(cat => (
            <button
              key={cat}
              id={`blog-filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Blogs Grid */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredBlogs.map((blog) => (
          <article
            key={blog.id}
            id={`blog-card-${blog.id}`}
            onClick={() => handleOpenBlog(blog)}
            className="group flex flex-col justify-between rounded-2xl border border-slate-150 bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xs cursor-pointer"
          >
            <div className="space-y-4">
              {/* Header metadata */}
              <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-slate-600 font-bold">
                  {blog.category}
                </span>
                <span className="flex items-center space-x-1">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{blog.readTime}</span>
                </span>
              </div>

              {/* Title & Excerpt */}
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold text-slate-950 group-hover:text-indigo-600 transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed font-normal">
                  {blog.excerpt}
                </p>
              </div>
            </div>

            {/* Footer views, likes & read button */}
            <div className="mt-6 flex items-center justify-between border-t border-slate-50 pt-4 text-xs font-medium text-slate-400">
              <div className="flex items-center space-x-3">
                <span className="flex items-center space-x-1" title="Views count">
                  <Eye className="h-4 w-4" />
                  <span>{blog.views}</span>
                </span>
                <button
                  id={`blog-like-btn-${blog.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onBlogLike(blog.id);
                  }}
                  className="flex items-center space-x-1 hover:text-rose-500 transition-colors"
                  title="Like article"
                >
                  <ThumbsUp className="h-3.5 w-3.5 text-slate-400 hover:text-rose-500" />
                  <span>{blog.likes}</span>
                </button>
              </div>

              <span className="flex items-center text-indigo-600 font-bold group-hover:translate-x-0.5 transition-transform">
                <span>Read More</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Reader Modal / Overlay */}
      {selectedBlog && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedBlog(null)}
          id="blog-reader-modal"
        >
          <div 
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-100 bg-white shadow-2xl p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-6 border-b border-slate-100">
              <button 
                id="blog-modal-back-btn"
                onClick={() => setSelectedBlog(null)}
                className="flex items-center space-x-2 text-slate-500 hover:text-slate-900 text-sm font-bold bg-slate-50 hover:bg-slate-100 rounded-xl px-3.5 py-2 transition-all"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>All Articles</span>
              </button>
              
              <button 
                id="blog-modal-close-btn"
                onClick={() => setSelectedBlog(null)}
                className="rounded-full bg-slate-50 p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Container */}
            <div className="mt-8 space-y-6">
              <div className="flex items-center space-x-4 text-xs font-semibold text-indigo-600">
                <span className="rounded-full bg-indigo-50 px-3 py-1 border border-indigo-100">
                  {selectedBlog.category}
                </span>
                <span className="flex items-center space-x-1 text-slate-400 font-medium">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{selectedBlog.readTime}</span>
                </span>
                <span className="flex items-center space-x-1 text-slate-400 font-medium">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Published {selectedBlog.publishedAt}</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
                {selectedBlog.title}
              </h1>

              {/* Dynamic body parsing for markdown block rendering */}
              <div className="prose prose-indigo max-w-none text-slate-600 leading-relaxed space-y-4 font-normal pt-4">
                {selectedBlog.content.split('\n\n').map((paragraph, pIdx) => {
                  if (paragraph.startsWith('## ')) {
                    return <h2 key={pIdx} className="font-display text-xl sm:text-2xl font-bold text-slate-900 pt-6 pb-2 border-b border-slate-100">{paragraph.replace('## ', '')}</h2>;
                  }
                  if (paragraph.startsWith('### ')) {
                    return <h3 key={pIdx} className="font-display text-lg font-extrabold text-slate-900 pt-4 pb-1">{paragraph.replace('### ', '')}</h3>;
                  }
                  if (paragraph.startsWith('* ')) {
                    return (
                      <ul key={pIdx} className="list-disc pl-5 space-y-2 py-2">
                        {paragraph.split('\n').map((li, liIdx) => (
                          <li key={liIdx} className="text-sm sm:text-base text-slate-600">{li.replace('* ', '')}</li>
                        ))}
                      </ul>
                    );
                  }
                  return <p key={pIdx} className="text-sm sm:text-base text-slate-600">{paragraph}</p>;
                })}
              </div>

              {/* Interactive bottom bar */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-8 mt-10">
                <div className="flex items-center space-x-2">
                  <button
                    id={`blog-modal-like-${selectedBlog.id}`}
                    onClick={() => onBlogLike(selectedBlog.id)}
                    className="flex items-center space-x-2 rounded-xl bg-rose-50 border border-rose-100 text-rose-600 px-4 py-2.5 text-sm font-bold shadow-xs hover:bg-rose-100/80 transition-all active:scale-95"
                  >
                    <ThumbsUp className="h-4 w-4" />
                    <span>Like Article • {selectedBlog.likes}</span>
                  </button>
                </div>
                
                <div className="text-xs font-semibold text-slate-400">
                  Total Views: <span className="text-slate-800 font-extrabold">{selectedBlog.views}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
