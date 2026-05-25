"use client";

import { useState } from "react";
import { BookOpen, Calendar, Clock, User, Heart, ChevronDown } from "lucide-react";
import { blogsData, BlogPost } from "@/data/blogs";

export default function BlogPage() {
  const [expandedBlogId, setExpandedBlogId] = useState<string | null>(null);

  const toggleExpandBlog = (id: string) => {
    setExpandedBlogId(expandedBlogId === id ? null : id);
  };

  return (
    <div className="space-y-24 py-8 font-sans">
      {/* 1. Page Header */}
      <section className="relative overflow-hidden bg-gradient-luxury py-12 lg:py-16 border-b border-slate-100">
        <div className="absolute top-10 left-10 h-64 w-64 rounded-full bg-teal-200/10 blur-3xl animate-pulse-subtle" />
        <div className="absolute bottom-5 right-10 h-64 w-64 rounded-full bg-sky-200/10 blur-3xl animate-float-slow" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Header Text */}
            <div className="md:col-span-8 space-y-4 text-left">
              <span className="inline-block rounded-full bg-teal-50 border border-teal-100 px-3.5 py-1.5 text-xs font-semibold text-teal-700">
                Educational Resources
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-950 font-outfit tracking-tight leading-tight">
                Total 32 <br />
                <span className="text-gradient-teal-blue">Oral Health Blog</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 max-w-xl leading-relaxed">
                Read medical guidelines and diagnostic tips compiled by chief surgeon Dr. Monika Masal to protect your household's smiles.
              </p>
            </div>
            {/* Header Image */}
            <div className="md:col-span-4 flex justify-center w-full">
              <div className="relative w-full h-40 sm:h-48 rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
                <img src="/images/consultation.png" alt="Clinical Consultations Educational Blog" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Blog List */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 space-y-8">
        {blogsData.map((blog) => {
          const isExpanded = expandedBlogId === blog.id;
          return (
            <article 
              key={blog.id} 
              className="rounded-3xl border border-slate-100 bg-white p-6 sm:p-8 shadow-sm space-y-4 hover:shadow-md transition-all duration-300"
            >
              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <span className="bg-teal-50 text-teal-600 rounded-full px-2.5 py-1">{blog.category}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {blog.date}</span>
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {blog.readTime}</span>
                <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> {blog.author}</span>
              </div>

              {/* Title */}
              <h2 className="text-lg sm:text-xl font-bold font-outfit text-slate-950">
                {blog.title}
              </h2>

              {/* Content / Excerpt */}
              <p className="text-xs text-slate-500 leading-relaxed">
                {isExpanded ? blog.content : blog.excerpt}
              </p>

              {/* Action */}
              <div className="pt-2 flex justify-between items-center">
                <button
                  onClick={() => toggleExpandBlog(blog.id)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 hover:text-teal-700 focus:outline-none"
                >
                  {isExpanded ? "Collapse Article" : "Read Full Article"}
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                </button>
                <div className="flex items-center gap-1 text-[10px] text-slate-300 font-semibold">
                  <Heart className="h-4 w-4 text-slate-300 fill-transparent" />
                  <span>Interactive Guide</span>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
