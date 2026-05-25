"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  HelpCircle, 
  ChevronDown, 
  ShieldCheck, 
  Clock, 
  CheckCircle,
  AlertTriangle,
  FileSpreadsheet,
  Activity,
  ClipboardCheck,
  Grid,
  Scissors,
  Layers,
  Droplet,
  ScanLine
} from "lucide-react";
import { treatmentsData } from "@/data/treatments";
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

export default function TreatmentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const treatment = treatmentsData.find((t) => t.id === resolvedParams.id);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  if (!treatment) {
    notFound();
  }

  const IconComponent = ICON_MAP[treatment.iconName] || Sparkles;

  // Filter other treatments for the 'Related' section
  const relatedTreatments = treatmentsData.filter((t) => t.id !== treatment.id).slice(0, 3);

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <div className="space-y-24 py-8 font-sans">
      {/* 1. Interactive Treatment Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-luxury py-16 border-b border-slate-100">
        <div className="absolute top-10 left-10 h-64 w-64 rounded-full bg-teal-200/10 blur-3xl animate-pulse-subtle" />
        <div className="absolute bottom-5 right-10 h-64 w-64 rounded-full bg-sky-200/10 blur-3xl animate-float-slow" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-6">
              <Link 
                href="/treatments" 
                className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 hover:underline"
              >
                &larr; Back to Treatments
              </Link>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600">
                  <IconComponent className="h-5 w-5" />
                </div>
                <span className="inline-block rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-semibold text-teal-600">
                  {treatment.highlightStat}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-black text-slate-950 font-outfit tracking-tight leading-tight">
                {treatment.title}
              </h1>
              <p className="text-base text-slate-500 max-w-xl leading-relaxed">
                {treatment.longDesc}
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-7 py-3.5 text-xs font-bold text-white hover:bg-slate-800 transition-colors active:scale-95 shadow-md"
                >
                  <Calendar className="h-4 w-4" />
                  Schedule Appointment
                </button>
                <div className="flex items-center gap-4 text-xs font-semibold text-slate-400">
                  <span>⏱️ Average: {treatment.duration}</span>
                  <span>💰 Estimate: {treatment.priceEstimate}</span>
                </div>
              </div>
            </div>

            {/* Right Card Panel */}
            <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-100 p-6 shadow-xl space-y-4 flex flex-col">
              {/* Treatment clinical photo */}
              <div className="relative w-full h-32 rounded-2xl overflow-hidden border border-slate-100 bg-slate-50 mb-2">
                <img src="/images/treatments_banner.png" alt="Clinical Setup" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xs font-bold text-slate-950 font-outfit uppercase tracking-wider border-b border-slate-50 pb-2">
                Treatment Diagnostics
              </h3>
              <div className="space-y-3.5 text-xs text-slate-500">
                <div>
                  <span className="font-bold text-slate-700 block mb-0.5">Pain Management:</span>
                  <p>{treatment.painManagement}</p>
                </div>
                <div>
                  <span className="font-bold text-slate-700 block mb-0.5">Recovery Timeline:</span>
                  <p>{treatment.recoveryTimeline}</p>
                </div>
                <div>
                  <span className="font-bold text-slate-700 block mb-0.5">Expected Success Rate:</span>
                  <p className="font-bold text-teal-600">{treatment.successRate}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Symptoms Check & Benefits Split */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Symptoms List */}
          <div className="rounded-3xl bg-yellow-50/50 border border-yellow-100 p-8 space-y-6">
            <h3 className="text-lg font-bold font-outfit text-yellow-900 tracking-tight flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              Do You Experience These Symptoms?
            </h3>
            <ul className="space-y-3 text-xs text-yellow-950/70 font-semibold">
              {treatment.symptoms.map((s, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-yellow-600 mt-2 flex-shrink-0" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Benefits List */}
          <div className="rounded-3xl bg-teal-50/50 border border-teal-100 p-8 space-y-6">
            <h3 className="text-lg font-bold font-outfit text-teal-900 tracking-tight flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-teal-600" />
              Treatment Outcomes & Benefits
            </h3>
            <ul className="space-y-3 text-xs text-teal-950/70 font-semibold">
              {treatment.benefits.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-600 mt-2 flex-shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Treatment Process Timeline */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">Workflow Timeline</span>
          <h2 className="text-3xl font-extrabold font-outfit text-slate-950 tracking-tight">Step-by-Step Clinical Process</h2>
        </div>

        <div className="relative border-l border-slate-100 pl-6 ml-4 space-y-8">
          {treatment.process.map((step, idx) => (
            <div key={idx} className="relative space-y-2">
              {/* Dot */}
              <div className="absolute -left-[31px] top-1 h-4.5 w-4.5 rounded-full border-2 border-white bg-teal-500 shadow-sm" />
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black text-teal-500 uppercase tracking-widest leading-none">Step {idx + 1}</span>
                {step.duration && <span className="text-[9px] font-bold text-slate-300">({step.duration})</span>}
              </div>
              <h3 className="text-sm font-bold text-slate-950 font-outfit">{step.title}</h3>
              <p className="text-xs text-slate-400 font-semibold leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FAQs Accordion */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">FAQs</span>
          <h2 className="text-2xl font-extrabold font-outfit text-slate-950 tracking-tight">Common Questions</h2>
        </div>

        <div className="space-y-4">
          {treatment.faqs.map((faq, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-100 bg-white overflow-hidden shadow-sm">
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full flex items-center justify-between p-5 text-left font-semibold text-xs uppercase tracking-wider text-slate-900 hover:bg-slate-50/50 transition-colors focus:outline-none"
              >
                <span className="flex items-center gap-2">
                  <HelpCircle className="h-4 w-4 text-teal-500 flex-shrink-0" />
                  {faq.question}
                </span>
                <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${activeFaq === idx ? "rotate-180 text-teal-600" : ""}`} />
              </button>

              <div className={`transition-all duration-300 ease-in-out ${activeFaq === idx ? "max-y-40 border-t border-slate-100" : "max-h-0"} overflow-hidden`}>
                <div className="p-5 text-xs text-slate-500 leading-relaxed bg-slate-50/20">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Related Treatments */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">Explore More</span>
          <h2 className="text-2xl font-extrabold font-outfit text-slate-950 tracking-tight">Other Related Treatments</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedTreatments.map((t) => (
            <Link
              key={t.id}
              href={`/treatments/${t.id}`}
              className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm flex flex-col justify-between h-[180px] hover:shadow-md transition-all group"
            >
              <div>
                <h3 className="text-xs font-bold text-slate-950 font-outfit uppercase tracking-wider mb-1">
                  {t.title}
                </h3>
                <p className="text-[10px] text-slate-400 font-semibold leading-relaxed line-clamp-2">
                  {t.shortDesc}
                </p>
              </div>
              <span className="text-[10px] font-bold text-teal-600 group-hover:underline flex items-center gap-1 mt-4">
                View Treatment Process &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      <AppointmentModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        initialTreatmentId={treatment.id}
      />
    </div>
  );
}
