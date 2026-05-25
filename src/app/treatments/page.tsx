"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, ClipboardCheck, Layers, Scissors, Activity, Droplet, ScanLine, Grid, ShieldAlert, Award } from "lucide-react";
import { treatmentsData, Treatment } from "@/data/treatments";
import AppointmentModal from "@/components/ui/AppointmentModal";

const ICON_MAP: Record<string, any> = {
  ClipboardCheck,
  Sparkles,
  Grid,
  Scissors,
  Layers,
  Activity,
  Droplet,
  ScanLine
};

export default function TreatmentsPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string | undefined>(undefined);

  const handleBookClick = (id: string) => {
    setSelectedTreatmentId(id);
    setIsBookingOpen(true);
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
                Speciality Treatments
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-950 font-outfit tracking-tight leading-tight">
                Our Dental Services & <br />
                <span className="text-gradient-teal-blue">Clinical Procedures</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 max-w-xl leading-relaxed">
                From preventive scaling to advanced rotary endodontics and cosmetic rehabilitation, we suggest options customized for your dental health.
              </p>
            </div>
            {/* Header Image */}
            <div className="md:col-span-4 flex justify-center w-full">
              <div className="relative w-full h-40 sm:h-48 rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
                <img src="/images/treatments_banner.png" alt="Advanced Dental Instruments" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Treatments List Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatmentsData.map((t) => {
            const IconComponent = ICON_MAP[t.iconName] || Sparkles;
            return (
              <div 
                key={t.id}
                className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-slate-200 transition-all duration-300 group"
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="flex items-center justify-between">
                    <div className="h-10 w-10 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 group-hover:scale-105 transition-transform">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <span className="inline-block rounded-full bg-slate-50 border border-slate-100 px-2.5 py-0.5 text-[9px] font-bold text-slate-500">
                      {t.highlightStat}
                    </span>
                  </div>

                  {/* Text */}
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold text-slate-950 font-outfit uppercase tracking-wider">
                      {t.title}
                    </h3>
                    <p className="text-[11px] text-slate-400 font-semibold leading-relaxed line-clamp-3">
                      {t.shortDesc}
                    </p>
                  </div>

                  {/* Quick stats tags */}
                  <div className="flex flex-wrap gap-2 pt-2 text-[9px] font-semibold text-slate-500">
                    <span className="bg-slate-50 rounded-lg px-2 py-1">⏱️ {t.duration}</span>
                    <span className="bg-slate-50 rounded-lg px-2 py-1">🎯 {t.successRate} Success</span>
                    <span className="bg-slate-50 rounded-lg px-2 py-1">💰 {t.priceEstimate}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4 pt-6 border-t border-slate-50 mt-6">
                  <Link 
                    href={`/treatments/${t.id}`}
                    className="text-xs font-bold text-slate-900 hover:text-teal-600 transition-colors flex items-center gap-1"
                  >
                    View Process &rarr;
                  </Link>
                  <button
                    onClick={() => handleBookClick(t.id)}
                    className="ml-auto rounded-xl bg-slate-950 hover:bg-slate-800 text-[10px] font-bold text-white px-4 py-2.5 transition-colors shadow-sm"
                  >
                    Book Session
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Safety Standards banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-950 text-white p-8 sm:p-12 relative overflow-hidden border border-slate-900 shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-950/20 to-sky-950/20 opacity-30" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block rounded-full bg-teal-900/40 border border-teal-800/40 px-3 py-1 text-[10px] font-black text-teal-400 uppercase tracking-widest">
                Autoclave Guarantee
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-outfit tracking-tight">
                Our Sterilization Guarantee for Every Service
              </h2>
              <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
                Whether you visit us for scaling or teeth extractions, we use Class-B fractional pre-vacuum autoclaves running at 134°C to destroy all micro-pathogens on surgical sets. Your health is completely protected.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-row lg:flex-col gap-4 text-xs font-semibold">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-teal-400 flex-shrink-0" />
                <span>Single-use Sterile Examination Kits</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-teal-400 flex-shrink-0" />
                <span>Distilled Water Loops Only</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Modal Render */}
      <AppointmentModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        initialTreatmentId={selectedTreatmentId}
      />
    </div>
  );
}
