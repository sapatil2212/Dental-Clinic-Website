"use client";

import { Star, MessageSquare, ShieldAlert, Award } from "lucide-react";
import { testimonialsData } from "@/data/testimonials";

export default function TestimonialsPage() {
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
                Patient Feedback
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-950 font-outfit tracking-tight leading-tight">
                Clinic Reviews & <br />
                <span className="text-gradient-teal-blue">Patient Stories</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 max-w-xl leading-relaxed">
                Read stories from individuals who experienced our sterile setup, modern rotary tools, and compassionate consultations.
              </p>
            </div>
            {/* Header Image */}
            <div className="md:col-span-4 flex justify-center w-full">
              <div className="relative w-full h-40 sm:h-48 rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
                <img src="/images/consultation.png" alt="Patient Consultation Interaction" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overview Card */}
      <section className="mx-auto max-w-lg px-4">
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-md text-center space-y-3">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-600">
            <Star className="h-6 w-6 fill-teal-500 text-teal-500" />
          </div>
          <h3 className="text-3xl font-black text-slate-950 font-outfit">5.0 / 5.0 ⭐</h3>
          <p className="text-xs text-slate-400 font-medium">Verified Patient Rating across Google Reviews</p>
          <div className="flex justify-center gap-6 pt-2 text-[10px] font-bold text-slate-500 border-t border-slate-50">
            <span>✓ Patient-first counseling</span>
            <span>✓ Pain-free tools</span>
          </div>
        </div>
      </section>

      {/* 3. Review List Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonialsData.map((test) => (
            <div 
              key={test.id} 
              className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md hover:border-slate-200/50 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: test.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4.5 w-4.5 fill-teal-500 text-teal-500" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-slate-300">{test.date}</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed italic">
                  "{test.text}"
                </p>
              </div>

              <div className="flex items-center gap-3 border-t border-slate-50 pt-4">
                <div className="h-9 w-9 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold font-outfit">
                  {test.initials}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 leading-none">{test.name}</h4>
                  <span className="text-[9px] font-medium text-teal-600 uppercase tracking-widest mt-1 block">
                    {test.treatmentVisited}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
