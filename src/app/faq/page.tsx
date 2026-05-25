"use client";

import { useState } from "react";
import Link from "next/link";
import { HelpCircle, ChevronDown, Calendar, MessageCircle } from "lucide-react";
import AppointmentModal from "@/components/ui/AppointmentModal";

export default function FAQPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const faqs = [
    {
      q: "Is root canal treatment painful?",
      a: "No! We specialize in virtually painless root canal procedures. Under the care of Dr. Monika Masal, modern local anesthetic blocks and computerized rotary endodontics ensure your procedure feels as smooth as a standard filling."
    },
    {
      q: "What sterilization standards do you follow?",
      a: "Total 32 follows global sanitation guidelines. We run fractional vacuum Class-B autoclaves at 134°C to sterilize all multi-use instruments. All basic diagnosis probes, masks, and needles are 100% single-use and disposed of safely."
    },
    {
      q: "Do you have digital X-Rays in the clinic?",
      a: "Yes! We utilize low-radiation digital dental radiography. This helps us visualize deep bone loss, cysts, and internal decay instantly on screen with 90% less radiation exposure than old film systems."
    },
    {
      q: "What are your operating hours?",
      a: "We are open Monday, Wednesday, Thursday, Friday, and Saturday from 9 AM to 8 PM. Tuesdays we are open 9 AM to 5 PM. We are closed on Sundays."
    },
    {
      q: "How much does dental scaling (cleaning) cost?",
      a: "Ultrasonic cleaning and polish sessions typically range from ₹1,000 to ₹1,500 depending on the level of calcified tartar build-up and surface coffee staining."
    },
    {
      q: "What should I do if my child has a dental cavity?",
      a: "Schedule a checkup immediately. We provide child-friendly fluoride fillings and dental sealants (protective coatings) to arrest early decay and protect growing teeth."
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
                Support Center
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-950 font-outfit tracking-tight leading-tight">
                Frequently Asked <br />
                <span className="text-gradient-teal-blue">Dental Questions</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 max-w-xl leading-relaxed">
                Find answers to common questions about root canals, scaling, scheduling, and safety standards below.
              </p>
            </div>
            {/* Header Image */}
            <div className="md:col-span-4 flex justify-center w-full">
              <div className="relative w-full h-40 sm:h-48 rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
                <img src="/images/reception.png" alt="Total 32 FAQ Help Desk" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Accordion */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-100 bg-white overflow-hidden shadow-sm">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left font-semibold text-xs uppercase tracking-wider text-slate-900 hover:bg-slate-50/50 transition-colors focus:outline-none"
              >
                <span className="flex items-center gap-2">
                  <HelpCircle className="h-4 w-4 text-teal-500 flex-shrink-0" />
                  {faq.q}
                </span>
                <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${activeFaq === idx ? "rotate-180 text-teal-600" : ""}`} />
              </button>

              <div className={`transition-all duration-300 ease-in-out ${activeFaq === idx ? "max-h-40 border-t border-slate-100" : "max-h-0"} overflow-hidden`}>
                <div className="p-5 text-xs text-slate-500 leading-relaxed bg-slate-50/20">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CTA */}
      <section className="mx-auto max-w-4xl px-4">
        <div className="rounded-3xl bg-slate-950 p-8 sm:p-12 text-center text-white relative overflow-hidden border border-slate-900 shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-950/20 to-sky-950/20 opacity-30" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl font-extrabold font-outfit tracking-tight">Still Have Questions?</h2>
            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
              Dr. Monika Masal offers comprehensive diagnostic evaluations. Schedule an in-person session today.
            </p>
            <div className="pt-2 flex justify-center gap-4">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold text-slate-950 hover:bg-slate-50 transition-colors active:scale-95 shadow-md"
              >
                <Calendar className="h-3.5 w-3.5" />
                Schedule Checkup
              </button>
              <a
                href="tel:08390059422"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-800 bg-transparent px-6 py-3 text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-900 transition-all"
              >
                Call Clinic
              </a>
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
