"use client";

import { useState } from "react";
import { Sparkles, Calendar, Heart } from "lucide-react";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import AppointmentModal from "@/components/ui/AppointmentModal";

export default function GalleryPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const cases = [
    {
      title: "Case 1: Deep Ultrasonic Cleaning & Scaling",
      description: "Severe coffee micro-staining and calcified tartar deposits removed from back and front enamel surfaces.",
      beforeBg: "linear-gradient(to right, #fef08a, #fef08a)",
      afterBg: "linear-gradient(to right, #e0f2fe, #f0f9ff)",
      beforeLabel: "Before Scaling",
      afterLabel: "After scaling & polishing"
    },
    {
      title: "Case 2: Premium Smile Makeover (Porcelain Veneers)",
      description: "Correction of slight structural crowding and gaps on upper central incisors to achieve symmetrical alignment.",
      beforeBg: "linear-gradient(to right, #fde047, #fef08a)",
      afterBg: "linear-gradient(to right, #ffffff, #fcfdfe)",
      beforeLabel: "Misaligned & stained",
      afterLabel: "Symmetrical white veneers"
    },
    {
      title: "Case 3: Metal-Free Composite Restorations",
      description: "Replacement of old dark leaking silver amalgam filling with tooth-colored biocompatible composite resin.",
      beforeBg: "linear-gradient(to right, #475569, #64748b)",
      afterBg: "linear-gradient(to right, #f8fafc, #ffffff)",
      beforeLabel: "Amalgam Filling",
      afterLabel: "Composite Filling"
    }
  ];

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
                Smile Restorations
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-950 font-outfit tracking-tight leading-tight">
                Before & After <br />
                <span className="text-gradient-teal-blue">Smile Gallery</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 max-w-xl leading-relaxed">
                Drag the slider bars to see the precision and craftsmanship in our dental cleaning, veneers, and composite restorations.
              </p>
            </div>
            {/* Header Image */}
            <div className="md:col-span-4 flex justify-center w-full">
              <div className="relative w-full h-40 sm:h-48 rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
                <img src="/images/smile_banner.png" alt="Sparkling White Smile Outcome" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Cases List */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 space-y-16">
        {cases.map((c, idx) => (
          <div key={idx} className="space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-black text-teal-500 uppercase tracking-widest block">Restoration Case {idx + 1}</span>
              <h3 className="text-xl font-bold font-outfit text-slate-950">{c.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{c.description}</p>
            </div>
            
            <BeforeAfterSlider 
              beforeLabel={c.beforeLabel}
              afterLabel={c.afterLabel}
              beforeBg={c.beforeBg}
              afterBg={c.afterBg}
            />
          </div>
        ))}
      </section>

      {/* 3. CTA Section */}
      <section className="mx-auto max-w-4xl px-4">
        <div className="rounded-3xl bg-slate-950 p-8 sm:p-12 text-center text-white relative overflow-hidden border border-slate-900 shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-950/20 to-sky-950/20 opacity-30" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl font-extrabold font-outfit tracking-tight">Want to Transform Your Smile?</h2>
            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
              Schedule a comprehensive checkup with Dr. Monika Masal to review options for scaling, fillings, or custom cosmetic makeovers.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-bold text-slate-950 hover:bg-slate-50 transition-colors active:scale-95 shadow-md"
              >
                <Calendar className="h-3.5 w-3.5" />
                Schedule Smile Evaluation
              </button>
            </div>
          </div>
        </div>
      </section>

      <AppointmentModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />
    </div>
  );
}
