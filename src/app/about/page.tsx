"use client";

import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Sparkles, 
  Award, 
  Heart, 
  Activity, 
  Camera, 
  Calendar,
  CheckCircle,
  HelpCircle
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import AppointmentModal from "@/components/ui/AppointmentModal";

export default function AboutPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const values = [
    {
      icon: ShieldCheck,
      title: "100% Sterile Protocol",
      desc: "Every dental set goes through rigorous washing, sterilization in a Class-B vacuum autoclave, and is sealed in protective sleeves before patient use."
    },
    {
      icon: Sparkles,
      title: "Digital Diagnostics",
      desc: "By adopting high-resolution digital scanning and radiography, we make diagnoses visual, precise, and extremely fast with 90% less radiation."
    },
    {
      icon: Award,
      title: "Honest Counseling",
      desc: "Dr. Monika Masal explains clinical findings line-by-line using intraoral scans. We suggest only what is medically necessary with complete pricing clarity."
    },
    {
      icon: Heart,
      title: "Atraumatic Comfort",
      desc: "Our localized numbing gels, customized blocks, and smooth rotary tools ensure children and adults feel minimal pressure or vibration."
    }
  ];

  const technologies = [
    {
      name: "Class-B Autoclaves",
      purpose: "Sterilization",
      desc: "Ensures complete penetration of high-temperature steam to neutralize microbes on all hollow and solid instruments."
    },
    {
      name: "Digital Radiography",
      purpose: "Low-Radiation X-Rays",
      desc: "Produces immediate, high-definition skeletal structures of teeth with a fraction of the radiation of traditional film scanners."
    },
    {
      name: "Rotary Endodontics",
      purpose: "Painless Root Canals",
      desc: "Computerized micro-motors shape root canals with exceptional accuracy, reducing time and eliminating manual drilling vibrations."
    },
    {
      name: "Intraoral Cameras",
      purpose: "Real-Time Visuals",
      desc: "Allows patients to see exactly what the doctor sees inside their mouth on an HD screen, making counseling transparent."
    }
  ];

  return (
    <div className="space-y-24 py-8 font-sans">
      {/* 1. Page Header */}
      <section className="relative overflow-hidden bg-gradient-luxury py-16 text-center border-b border-slate-100">
        <div className="absolute top-10 left-10 h-64 w-64 rounded-full bg-teal-200/10 blur-3xl animate-pulse-subtle" />
        <div className="absolute bottom-5 right-10 h-64 w-64 rounded-full bg-sky-200/10 blur-3xl animate-float-slow" />
        
        <div className="mx-auto max-w-4xl px-4 relative z-10 space-y-4">
          <span className="inline-block rounded-full bg-teal-50 border border-teal-100 px-3.5 py-1.5 text-xs font-semibold text-teal-600">
            About Total 32 Dental Clinic
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-950 font-outfit tracking-tight">
            Setting the Benchmark for <br />
            <span className="text-gradient-teal-blue">Clinical Integrity & Comfort</span>
          </h1>
          <p className="text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
            Learn about our sterilization protocols, advanced diagnostics, and the chief surgeon Dr. Monika Masal dedicated to protecting Sangli's smiles.
          </p>
        </div>
      </section>

      {/* 2. Doctor Bio / Profile */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Col 5: Profile Image card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-80 h-[450px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-100">
              <img src="/images/doctor.png" alt="Dr. Monika Masal" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent">
                <span className="text-[10px] font-black text-teal-400 uppercase tracking-widest leading-none mb-1">
                  Founder & Chief Surgeon
                </span>
                <h3 className="text-2xl font-bold text-white font-outfit leading-none mb-1">
                  Dr. Monika Masal
                </h3>
                <span className="text-xs font-semibold text-slate-400">
                  Bachelor of Dental Surgery (B.D.S)
                </span>
                <p className="text-[10px] text-slate-500 mt-2 font-medium">
                  Registration No. available upon request. Expert in endodontics & cosmetic restorations.
                </p>
              </div>
            </div>
          </div>

          {/* Col 7: Text Bio */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">Chief Practitioner</span>
              <h2 className="text-3xl font-extrabold font-outfit text-slate-950 tracking-tight">Dr. Monika Masal</h2>
            </div>
            
            <p className="text-sm text-slate-500 leading-relaxed">
              Dr. Monika Masal completed her Bachelor of Dental Surgery (B.D.S) with clinical honors, specializing in conservative dentistry, root canal treatments, and cosmetic rehabilitation. Driven by a deep commitment to community dental wellness, she founded **Total 32** in Sangli to provide access to premium medical-grade dental care.
            </p>
            <p className="text-sm text-slate-500 leading-relaxed">
              She believes that patient education is key to successful treatment. By using real-time digital imaging, she shows patients exactly what needs attention and guides them through step-by-step treatment roadmaps. 
            </p>

            {/* Achievements row */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-100 text-xs">
              <div className="flex gap-2.5 items-start">
                <CheckCircle className="h-5 w-5 text-teal-500 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900">1000+ Cases Solved</h4>
                  <p className="text-[10px] text-slate-400">From root canals to cosmetic veneers.</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <CheckCircle className="h-5 w-5 text-teal-500 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900">Painless Practice</h4>
                  <p className="text-[10px] text-slate-400">Pioneering soft-tissue and pressure-free surgery.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Values Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">Our Philosophy</span>
          <h2 className="text-3xl font-extrabold font-outfit text-slate-950 tracking-tight">Our Core Clinical Values</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, idx) => (
            <div 
              key={idx} 
              className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300 group"
            >
              <div className="h-10 w-10 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 mb-4 group-hover:scale-105 transition-transform">
                <v.icon className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-outfit">{v.title}</h3>
                <p className="text-[11px] text-slate-400 font-semibold leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Advanced Technology Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Tech List (Col 7) */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-semibold text-teal-600">
              Technology Matrix
            </span>
            <h2 className="text-3xl font-extrabold font-outfit text-slate-950 tracking-tight">
              Advanced Clinical Equipment
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              We invest in leading equipment to ensure high diagnostic precision, safety, and rapid recovery times.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {technologies.map((t, idx) => (
                <div key={idx} className="rounded-2xl border border-slate-100 bg-white p-4 space-y-1">
                  <span className="text-[9px] font-black text-teal-500 uppercase tracking-widest">{t.purpose}</span>
                  <h4 className="text-xs font-bold text-slate-950 font-outfit">{t.name}</h4>
                  <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual abstract card (Col 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6 items-center w-full">
            {/* Real Clinic Interior Image */}
            <div className="relative w-full h-48 rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
              <img src="/images/clinic.png" alt="Total 32 Clinic Interior" className="w-full h-full object-cover" />
            </div>
            
            <div className="w-full rounded-3xl bg-slate-950 text-white p-6 border border-slate-900 shadow-xl space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl" />
              <div className="space-y-2">
                <span className="text-[10px] font-black text-teal-400 uppercase tracking-widest block">Hygiene Standards</span>
                <h3 className="text-2xl font-bold font-outfit text-white tracking-tight">Our Sterilization Mandate</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Total 32 follows strict guidelines mandated for clinical safety:
              </p>
              
              <ul className="space-y-3 text-[11px] text-slate-300 font-semibold">
                <li className="flex items-center gap-2">
                  <div className="h-4.5 w-4.5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center flex-shrink-0 font-bold">✓</div>
                  <span>High-Temperature Class-B Autoclaving</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-4.5 w-4.5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center flex-shrink-0 font-bold">✓</div>
                  <span>Single-use sterile mouth mirrors and probes</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-4.5 w-4.5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center flex-shrink-0 font-bold">✓</div>
                  <span>Active surface sanitization between patients</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-4.5 w-4.5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center flex-shrink-0 font-bold">✓</div>
                  <span>Clean double-distilled water loops for scalers</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="mx-auto max-w-4xl px-4">
        <div className="rounded-3xl bg-slate-950 p-8 sm:p-12 text-center text-white relative overflow-hidden border border-slate-900 shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-950/20 to-sky-950/20 opacity-30" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl font-extrabold font-outfit tracking-tight">Ready for a Dental Evaluation?</h2>
            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
              Dr. Monika Masal will provide customized visual diagnostics and layout a clear timeline for your treatment.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-bold text-slate-950 hover:bg-slate-50 transition-colors active:scale-95 shadow-md"
              >
                <Calendar className="h-3.5 w-3.5" />
                Schedule Consultation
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
