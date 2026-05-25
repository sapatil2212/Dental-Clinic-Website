"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Activity, Layers, Grid, Scissors } from "lucide-react";

interface ToothRegion {
  id: string;
  name: string;
  description: string;
  symptoms: string;
  treatmentName: string;
  treatmentLink: string;
  icon: any;
  colorClass: string;
  accentColor: string;
  teethNumbers: string;
}

const TEETH_REGIONS: ToothRegion[] = [
  {
    id: "incisors",
    name: "Front Incisors",
    description: "Your smile's focal point. Used for cutting food, these teeth frequently require cosmetic attention, bonding, or veneers for a flawless aesthetic.",
    symptoms: "Chipped edges, yellowing, gaps between front teeth",
    treatmentName: "Cosmetic Dentistry",
    treatmentLink: "/treatments/cosmetic-dentistry",
    icon: Sparkles,
    colorClass: "bg-teal-50 border-teal-200 text-teal-700",
    accentColor: "#0d9488",
    teethNumbers: "8, 9, 7, 10, 23, 24, 25, 26"
  },
  {
    id: "premolars",
    name: "Bicuspids & Premolars",
    description: "Located between your canines and molars. Transition teeth used for tearing and crushing food. Often prone to minor decay in deep grooves.",
    symptoms: "Food traps, mild sensitivity to hot or cold drinks",
    treatmentName: "Dental Fillings & Coatings",
    treatmentLink: "/treatments/dental-fillings",
    icon: Layers,
    colorClass: "bg-cyan-50 border-cyan-200 text-cyan-700",
    accentColor: "#0891b2",
    teethNumbers: "4, 5, 12, 13, 20, 21, 28, 29"
  },
  {
    id: "molars",
    name: "Back Molars",
    description: "Large teeth at the back of the mouth used for grinding food. Because of their deep grooves and heavy usage, they are highly prone to deep decay and root canal infections.",
    symptoms: "Severe throbbing toothache, sensitivity when chewing",
    treatmentName: "Root Canal Treatment",
    treatmentLink: "/treatments/root-canal",
    icon: Activity,
    colorClass: "bg-sky-50 border-sky-200 text-sky-700",
    accentColor: "#0284c7",
    teethNumbers: "2, 3, 14, 15, 18, 19, 30, 31"
  },
  {
    id: "wisdom",
    name: "Wisdom Teeth (Third Molars)",
    description: "The last teeth to emerge, typically in late teens or early twenties. They often become impacted (trapped beneath gums) due to lack of jaw space, requiring extraction.",
    symptoms: "Swelling in back gums, jaw pain, pressure at the back",
    treatmentName: "Tooth Extraction",
    treatmentLink: "/treatments/tooth-extraction",
    icon: Scissors,
    colorClass: "bg-slate-50 border-slate-200 text-slate-700",
    accentColor: "#475569",
    teethNumbers: "1, 16, 17, 32"
  },
  {
    id: "arches",
    name: "Gumline & Dental Arches",
    description: "The supportive bone and soft tissue structures. Missing gaps in these regions can cause adjacent teeth to shift, requiring fixed bridges or dentures to restore structure.",
    symptoms: "Missing teeth, shifting bite, loose fitting partials",
    treatmentName: "Dentures & Bridges",
    treatmentLink: "/treatments/dentures-bridges",
    icon: Grid,
    colorClass: "bg-indigo-50 border-indigo-200 text-indigo-700",
    accentColor: "#4f46e5",
    teethNumbers: "Upper/Lower Jaw Arches"
  }
];

export default function TeethAnatomy() {
  const [activeRegion, setActiveRegion] = useState<ToothRegion>(TEETH_REGIONS[0]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 md:p-10 rounded-3xl border border-slate-100 shadow-xl">
      {/* Visual teeth map (Col 5) */}
      <div className="lg:col-span-5 flex flex-col items-center justify-center">
        <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6 text-center font-sans">
          Interactive Oral Map
        </h4>

        {/* Tooth SVG / Visual representation */}
        <div className="relative w-64 h-64 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-dashed border-slate-200 animate-spin-slow" />
          
          {/* Inner Circle backing */}
          <div className="absolute h-48 w-48 rounded-full bg-slate-50/50 border border-slate-100 flex items-center justify-center" />

          {/* Interactive SVG arch representing teeth layout */}
          <svg className="w-48 h-48 z-10 drop-shadow-md" viewBox="0 0 100 100">
            {/* Upper Arch */}
            <path d="M15 50 Q50 15 85 50" fill="none" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
            {/* Lower Arch */}
            <path d="M15 50 Q50 85 85 50" fill="none" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />

            {/* Wisdom region markers (Left/Right ends) */}
            <circle 
              cx="16" cy="50" r="5" 
              fill={activeRegion.id === "wisdom" ? "#475569" : "#94a3b8"} 
              className="cursor-pointer transition-all hover:scale-125"
              onClick={() => setActiveRegion(TEETH_REGIONS[3])}
            />
            <circle 
              cx="84" cy="50" r="5" 
              fill={activeRegion.id === "wisdom" ? "#475569" : "#94a3b8"} 
              className="cursor-pointer transition-all hover:scale-125"
              onClick={() => setActiveRegion(TEETH_REGIONS[3])}
            />

            {/* Molars (middle upper / lower) */}
            <circle 
              cx="26" cy="34" r="5.5" 
              fill={activeRegion.id === "molars" ? "#0284c7" : "#cbd5e1"} 
              className="cursor-pointer transition-all hover:scale-125"
              onClick={() => setActiveRegion(TEETH_REGIONS[2])}
            />
            <circle 
              cx="74" cy="34" r="5.5" 
              fill={activeRegion.id === "molars" ? "#0284c7" : "#cbd5e1"} 
              className="cursor-pointer transition-all hover:scale-125"
              onClick={() => setActiveRegion(TEETH_REGIONS[2])}
            />
            <circle 
              cx="26" cy="66" r="5.5" 
              fill={activeRegion.id === "molars" ? "#0284c7" : "#cbd5e1"} 
              className="cursor-pointer transition-all hover:scale-125"
              onClick={() => setActiveRegion(TEETH_REGIONS[2])}
            />
            <circle 
              cx="74" cy="66" r="5.5" 
              fill={activeRegion.id === "molars" ? "#0284c7" : "#cbd5e1"} 
              className="cursor-pointer transition-all hover:scale-125"
              onClick={() => setActiveRegion(TEETH_REGIONS[2])}
            />

            {/* Premolars (closer to front) */}
            <circle 
              cx="36" cy="23" r="5" 
              fill={activeRegion.id === "premolars" ? "#0891b2" : "#cbd5e1"} 
              className="cursor-pointer transition-all hover:scale-125"
              onClick={() => setActiveRegion(TEETH_REGIONS[1])}
            />
            <circle 
              cx="64" cy="23" r="5" 
              fill={activeRegion.id === "premolars" ? "#0891b2" : "#cbd5e1"} 
              className="cursor-pointer transition-all hover:scale-125"
              onClick={() => setActiveRegion(TEETH_REGIONS[1])}
            />
            <circle 
              cx="36" cy="77" r="5" 
              fill={activeRegion.id === "premolars" ? "#0891b2" : "#cbd5e1"} 
              className="cursor-pointer transition-all hover:scale-125"
              onClick={() => setActiveRegion(TEETH_REGIONS[1])}
            />
            <circle 
              cx="64" cy="77" r="5" 
              fill={activeRegion.id === "premolars" ? "#0891b2" : "#cbd5e1"} 
              className="cursor-pointer transition-all hover:scale-125"
              onClick={() => setActiveRegion(TEETH_REGIONS[1])}
            />

            {/* Incisors (dead front center) */}
            <circle 
              cx="50" cy="16" r="5" 
              fill={activeRegion.id === "incisors" ? "#0d9488" : "#cbd5e1"} 
              className="cursor-pointer transition-all hover:scale-125"
              onClick={() => setActiveRegion(TEETH_REGIONS[0])}
            />
            <circle 
              cx="50" cy="84" r="5" 
              fill={activeRegion.id === "incisors" ? "#0d9488" : "#cbd5e1"} 
              className="cursor-pointer transition-all hover:scale-125"
              onClick={() => setActiveRegion(TEETH_REGIONS[0])}
            />
          </svg>

          {/* Central Pulsing indicator */}
          <div 
            className="absolute h-2.5 w-2.5 rounded-full transition-all duration-300 pointer-events-none"
            style={{ 
              backgroundColor: activeRegion.accentColor,
              boxShadow: `0 0 15px 4px ${activeRegion.accentColor}`
            }}
          />
        </div>

        {/* Buttons list (Responsive layout) */}
        <div className="flex flex-wrap gap-2 justify-center mt-6">
          {TEETH_REGIONS.map((region) => (
            <button
              key={region.id}
              onClick={() => setActiveRegion(region)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                activeRegion.id === region.id
                  ? "bg-slate-900 border-slate-900 text-white shadow-md"
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {region.name}
            </button>
          ))}
        </div>
      </div>

      {/* Info panel (Col 7) */}
      <div className="lg:col-span-7 space-y-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRegion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-2xl border ${activeRegion.colorClass}`}>
                <activeRegion.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-outfit text-slate-950">{activeRegion.name}</h3>
                <p className="text-xs text-slate-400 font-medium">Teeth Reference IDs: {activeRegion.teethNumbers}</p>
              </div>
            </div>

            <p className="text-sm text-slate-500 leading-relaxed">
              {activeRegion.description}
            </p>

            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Common Symptoms
              </span>
              <p className="text-xs font-semibold text-slate-700">
                {activeRegion.symptoms}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Recommended Treatment
                </span>
                <span className="text-sm font-bold text-slate-900">
                  {activeRegion.treatmentName}
                </span>
              </div>
              <a
                href={activeRegion.treatmentLink}
                className="inline-flex items-center justify-center rounded-xl bg-gradient-teal-blue px-4 py-2.5 text-xs font-bold text-white shadow-md hover:shadow-teal-500/10 hover:translate-x-0.5 active:scale-95 transition-all"
              >
                Learn Treatment Process
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
