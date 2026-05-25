"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  ShieldCheck, 
  Activity, 
  Users, 
  MapPin, 
  Star, 
  Calendar, 
  ArrowRight,
  TrendingUp,
  Heart,
  Clock,
  VolumeX,
  Stethoscope,
  Smile,
  Shield,
  HelpCircle,
  ChevronDown
} from "lucide-react";
import { treatmentsData } from "@/data/treatments";
import { testimonialsData } from "@/data/testimonials";
import TeethAnatomy from "@/components/ui/TeethAnatomy";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import AppointmentModal from "@/components/ui/AppointmentModal";

// Client-side counter component
function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    const totalDuration = 2000;
    const incrementTime = Math.max(Math.floor(totalDuration / end), 20);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 100);
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{count}{suffix}</span>;
}

export default function HomePage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const heroFeatures = [
    { icon: VolumeX, title: "Painless Procedures", desc: "Expert local anesthesia and soft-touch micro-instruments." },
    { icon: Activity, title: "Advanced Technology", desc: "Digital intraoral scanners and computer-guided rotary endodontics." },
    { icon: ShieldCheck, title: "Hygienic Clinic", desc: "100% sterile autoclaved instruments and sanitization protocols." },
    { icon: Stethoscope, title: "Experienced Dentist", desc: "Under the expertise of chief doctor Dr. Monika Masal." },
    { icon: Smile, title: "Affordable Treatment", desc: "Premium healthcare services priced transparently for all families." }
  ];

  const stats = [
    { value: 1000, suffix: "+", label: "Happy Patients" },
    { value: 5, suffix: ".0 ★", label: "Google Ratings" },
    { value: 12, suffix: "+", label: "Advanced Equipment Types" },
    { value: 8, suffix: "+", label: "Years of Care" }
  ];

  const faqs = [
    { q: "Is root canal treatment painful at Total 32?", a: "No! We specialize in virtually painless treatments. Under the care of Dr. Monika Masal, modern local anesthetic blocks and computerized rotary endodontics ensure your procedure feels as smooth as a standard filling." },
    { q: "What precautions do you take for hygiene?", a: "Hygiene is our highest priority. We run class-B autoclaves for 100% sterilization, utilize single-use dental kits, and run air purification systems to match international sterile clinical standards." },
    { q: "Do you offer emergency dental services in Sangli?", a: "Yes, we handle emergency dental concerns including severe toothaches, chipped teeth, wisdom tooth swelling, or oral injuries. Call us immediately at 083900 59422." }
  ];

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="space-y-24 pb-20">
      {/* 1. Cinematic Hero Section */}
      <section className="relative overflow-hidden bg-gradient-luxury py-12 lg:py-24">
        {/* Decorative Floating Circles */}
        <div className="absolute top-1/4 left-10 h-72 w-72 rounded-full bg-teal-200/20 blur-3xl animate-pulse-subtle" />
        <div className="absolute bottom-10 right-20 h-96 w-96 rounded-full bg-sky-200/20 blur-3xl animate-float-slow" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text Reveal Block */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 space-y-6 text-left"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 border border-teal-200/80 px-3.5 py-1.5 text-xs font-semibold text-teal-700">
                <Sparkles className="h-3.5 w-3.5" />
                Sangli's Elite Multispeciality Clinic
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.1] font-outfit">
                Advanced Dental Care <br />
                <span className="text-gradient-teal-blue">For Your Perfect Smile</span>
              </h1>
              <p className="text-base text-slate-500 max-w-xl leading-relaxed">
                Experience world-class dental expertise under **Dr. Monika Masal**. We integrate premium diagnostic scanning, painless anesthesia, and absolute clinical hygiene protocols to transform your oral health safely.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white hover:bg-slate-800 transition-colors active:scale-95 shadow-lg shadow-slate-950/20"
                >
                  Book Appointment
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/treatments"
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-slate-900 active:scale-95 transition-all"
                >
                  Explore Treatments
                </Link>
              </div>

              {/* Clinic Location Badge */}
              <div className="flex items-center gap-2 pt-6 text-xs text-slate-400 font-semibold border-t border-slate-100">
                <MapPin className="h-4.5 w-4.5 text-teal-500" />
                <span>Shivaji Nagar, Khanbhag, Civil Hospital Rd, Sangli</span>
              </div>
            </motion.div>

            {/* Custom SVG Teeth graphic/Visual element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-teal-500/10 to-sky-500/10 border border-teal-500/20 flex items-center justify-center p-6 animate-float-medium">
                {/* 3D Visual lookalike overlay */}
                <div className="absolute inset-4 rounded-full border border-dashed border-teal-500/15" />
                
                {/* Sparkling visual badge */}
                <div className="absolute top-8 right-8 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-100 p-3 shadow-md flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
                    <Star className="h-4.5 w-4.5 fill-teal-600" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-slate-800 leading-none">5.0 ⭐ Clinic</h4>
                    <span className="text-[8px] font-medium text-slate-400">Sangli's Top Choice</span>
                  </div>
                </div>

                <div className="absolute bottom-8 left-8 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-100 p-3 shadow-md flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full bg-sky-50 flex items-center justify-center text-sky-600">
                    <Shield className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-slate-800 leading-none">100% Sterile</h4>
                    <span className="text-[8px] font-medium text-slate-400">Class-B Sterilization</span>
                  </div>
                </div>

                {/* Main Tooth Illustration Vector */}
                <svg className="w-52 h-52 text-teal-500" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 15C32 15 28 25 28 40C28 55 35 65 38 80C39.5 86 42 85 45 81C47.5 78 49 76 50 76C51 76 52.5 78 55 81C58 85 60.5 86 62 80C65 65 72 55 72 40C72 25 68 15 50 15Z" 
                    fill="url(#toothGrad)" 
                    stroke="#0d9488" 
                    strokeWidth="2.5"
                  />
                  <path d="M42 30C46 27 54 27 58 30" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M45 42C48 40 52 40 55 42" stroke="white" strokeWidth="2" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="toothGrad" x1="50" y1="15" x2="50" y2="85" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#ffffff" />
                      <stop offset="0.5" stopColor="#e0f2fe" />
                      <stop offset="1" stopColor="#ccfb71" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Hero Features Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {heroFeatures.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-slate-200 transition-all duration-300 group"
            >
              <div className="h-10 w-10 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 mb-4 group-hover:scale-105 transition-transform">
                <feat.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900 font-outfit uppercase tracking-wider mb-1">
                  {feat.title}
                </h3>
                <p className="text-[11px] text-slate-400 font-semibold leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Stats Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-950 p-8 sm:p-12 relative overflow-hidden border border-slate-900 shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-950/20 to-sky-950/20 opacity-30" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center relative z-10">
            {stats.map((stat, i) => (
              <div key={i} className="space-y-1.5">
                <h4 className="text-3xl sm:text-5xl font-black text-white font-outfit tracking-tight">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </h4>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About Doctor Preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual col (5) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-80 h-96 rounded-3xl overflow-hidden border border-slate-200 shadow-2xl bg-slate-100">
              <img src="/images/doctor.png" alt="Dr. Monika Masal" className="absolute inset-0 w-full h-full object-cover" />
              {/* Doctor abstract display */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent">
                <span className="text-[10px] font-black text-teal-400 uppercase tracking-widest leading-none mb-1">
                  Founder & Chief Surgeon
                </span>
                <h3 className="text-xl font-bold text-white font-outfit leading-none mb-1">
                  Dr. Monika Masal
                </h3>
                <p className="text-[10px] font-medium text-slate-400">
                  Multispeciality Dental Surgeon • B.D.S
                </p>
              </div>

              {/* Styled Badge */}
              <div className="absolute top-5 left-5 rounded-2xl bg-white/95 backdrop-blur-md px-3.5 py-2.5 shadow-md border border-slate-100 flex items-center gap-2">
                <div className="h-7 w-7 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
                  <TrendingUp className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-slate-800 leading-none">8+ Years</h4>
                  <span className="text-[8px] font-semibold text-slate-400">Clinical Trust</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description col (7) */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-semibold text-teal-600">
              Patient-First Care Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-slate-950 tracking-tight">
              Leading the Standard for Pain-Free Clinical Excellence
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Dr. Monika Masal established **Total 32** in Sangli with a strict vision: to replace dental anxiety with a transparent, hygienic, and thoroughly comfortable care process. 
            </p>
            <p className="text-sm text-slate-500 leading-relaxed">
              By utilizing apex locators, low-radiation digital radiography, and sterilized single-visit rotary technologies, the clinic ensures that root canals, fillings, and complex extractions are done smoothly and efficiently.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs text-slate-700 font-semibold">
              <div className="flex items-center gap-2">
                <Heart className="h-4.5 w-4.5 text-teal-500" />
                <span>Painless Dental Blocks</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4.5 w-4.5 text-teal-500" />
                <span>Transparent Quick Sessions</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline"
              >
                Meet Dr. Monika Masal &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Treatments Showcase (Glassmorphic cards) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="inline-block rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-semibold text-teal-600">
            Multispeciality Treatments
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-slate-950 tracking-tight">
            Specialized Care for Every Smile
          </h2>
          <p className="text-sm text-slate-500 max-w-lg mx-auto">
            From routine checkups to cosmetic smile design and root canals, choose a service below.
          </p>
        </div>

        {/* Treatment cards list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatmentsData.map((t) => (
            <Link
              key={t.id}
              href={`/treatments/${t.id}`}
              className="group glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between h-[220px]"
            >
              <div>
                {/* Visual marker */}
                <div className="h-9 w-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 mb-4 group-hover:scale-105 transition-transform">
                  <Sparkles className="h-4.5 w-4.5" />
                </div>
                <h3 className="text-sm font-bold text-slate-950 font-outfit uppercase tracking-wider mb-1">
                  {t.title}
                </h3>
                <p className="text-[11px] text-slate-400 font-semibold leading-relaxed line-clamp-3">
                  {t.shortDesc}
                </p>
              </div>
              <div className="text-[10px] font-bold text-teal-600 group-hover:underline flex items-center gap-1 mt-4">
                Learn Treatment Process
                <ArrowRight className="h-3 w-3" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Interactive Teeth Anatomy Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="inline-block rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-semibold text-teal-600">
            Interactive Diagnostics
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-slate-950 tracking-tight">
            Explore Dental Anatomy
          </h2>
          <p className="text-sm text-slate-500 max-w-lg mx-auto">
            Click on the teeth regions below to visualize common symptoms and find the matching dental treatment.
          </p>
        </div>

        <TeethAnatomy />
      </section>

      {/* 7. Why Choose Us (Bento Grid Layout) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="inline-block rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-semibold text-teal-600">
            Total 32 Advantages
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-slate-950 tracking-tight">
            Why Patients Choose Our Clinic
          </h2>
          <p className="text-sm text-slate-500 max-w-lg mx-auto">
            We've set a premium benchmark for dental diagnostics and sanitation in Maharashtra.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[160px]">
          {/* Card 1: Hygiene (Double wide) */}
          <div className="md:col-span-2 rounded-3xl bg-white border border-slate-100 p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
            <div className="h-9 w-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600">
              <Shield className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-950 font-outfit uppercase tracking-wider mb-1">
                Sterile Hygienic Environment
              </h3>
              <p className="text-[11px] text-slate-400 font-semibold leading-relaxed">
                Our clinic utilizes localized sterile packing, double autoclave verification, and active clinical sanitization after every patient procedure.
              </p>
            </div>
          </div>

          {/* Card 2: Technology */}
          <div className="rounded-3xl bg-slate-950 text-white border border-slate-900 p-6 shadow-md flex flex-col justify-between hover:translate-y-[-2px] transition-transform">
            <div className="h-9 w-9 rounded-xl bg-teal-900/20 border border-teal-800/30 flex items-center justify-center text-teal-400">
              <Activity className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-outfit uppercase tracking-wider mb-1">
                Modern Equipment
              </h3>
              <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">
                Low-radiation digital radiography, intraoral cameras, and silent rotary tools.
              </p>
            </div>
          </div>

          {/* Card 3: Pricing */}
          <div className="rounded-3xl bg-white border border-slate-100 p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
            <div className="h-9 w-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600">
              <TrendingUp className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-950 font-outfit uppercase tracking-wider mb-1">
                Affordable & Honest Pricing
              </h3>
              <p className="text-[11px] text-slate-400 font-semibold leading-relaxed">
                Every treatment cost is explained beforehand. Absolutely zero hidden fees.
              </p>
            </div>
          </div>

          {/* Card 4: Support & Care (Double wide) */}
          <div className="md:col-span-2 rounded-3xl bg-teal-50/50 border border-teal-100 p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
            <div className="h-9 w-9 rounded-xl bg-teal-100 flex items-center justify-center text-teal-600">
              <Users className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-950 font-outfit uppercase tracking-wider mb-1">
                Friendly & Cooperative Support Staff
              </h3>
              <p className="text-[11px] text-slate-600 font-semibold leading-relaxed">
                Our support team and assistants are trained to provide a humble, warm, and highly professional clinical experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Before/After Smile Slider Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="inline-block rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-semibold text-teal-600">
            Treatment Gallery
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-slate-950 tracking-tight">
            See the Total 32 Difference
          </h2>
          <p className="text-sm text-slate-500 max-w-lg mx-auto">
            Drag the slider to review the restoration quality before vs after our specialized teeth cleansing treatment.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <BeforeAfterSlider />
          <div className="mt-4 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline"
            >
              View More Before/After Cases &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Emergency Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-red-50 border border-red-200 p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2 text-center md:text-left">
            <span className="inline-block rounded-full bg-red-100 px-3 py-1 text-[10px] font-black text-red-700 uppercase tracking-widest">
              Emergency Dental Care
            </span>
            <h3 className="text-2xl font-bold font-outfit text-slate-950 tracking-tight">
              Experiencing Severe Tooth Pain or Injury?
            </h3>
            <p className="text-xs text-red-900/60 max-w-lg">
              Swelling, broken teeth, or sharp throbbing aches require immediate diagnostic care. Dr. Monika Masal prioritizes emergency cases to relieve pain quickly.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a
              href="tel:08390059422"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 text-xs font-bold text-white shadow-md hover:bg-red-700 transition-colors"
            >
              <Clock className="h-4 w-4" />
              Call Emergency: 083900 59422
            </a>
          </div>
        </div>
      </section>

      {/* 10. Testimonials Carousel Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="inline-block rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-semibold text-teal-600">
            Patient Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-slate-950 tracking-tight">
            Loved by Sangli Families
          </h2>
          <p className="text-sm text-slate-500 max-w-lg mx-auto">
            Read authentic reviews from patients who experienced our gentle counseling and detailed treatments.
          </p>
        </div>

        {/* Carousel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsData.slice(0, 3).map((test) => (
            <div 
              key={test.id} 
              className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md transition-all duration-300"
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

        <div className="text-center">
          <Link
            href="/testimonials"
            className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline"
          >
            Read All Reviews &rarr;
          </Link>
        </div>
      </section>

      {/* 11. FAQ Preview Accordion */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 space-y-12">
        <div className="text-center space-y-2">
          <span className="inline-block rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-semibold text-teal-600">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl font-extrabold font-outfit text-slate-950 tracking-tight">
            Common Dental Queries
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className="rounded-2xl border border-slate-100 bg-white overflow-hidden shadow-sm transition-all"
            >
              <button
                onClick={() => toggleFaq(i)}
                className="w-full flex items-center justify-between p-5 text-left font-semibold text-xs uppercase tracking-wider text-slate-900 hover:bg-slate-50/50 transition-colors focus:outline-none"
              >
                <span className="flex items-center gap-2.5">
                  <HelpCircle className="h-4.5 w-4.5 text-teal-500 flex-shrink-0" />
                  {faq.q}
                </span>
                <ChevronDown 
                  className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${
                    activeFaq === i ? "rotate-180 text-teal-600" : ""
                  }`} 
                />
              </button>

              <div 
                className={`transition-all duration-300 ease-in-out ${
                  activeFaq === i ? "max-h-40 border-t border-slate-100" : "max-h-0"
                } overflow-hidden`}
              >
                <div className="p-5 text-xs text-slate-500 leading-relaxed bg-slate-50/20">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline"
          >
            Visit FAQ & Contact Page &rarr;
          </Link>
        </div>
      </section>

      {/* Appointment Modal Render */}
      <AppointmentModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />

      {/* Local SEO Schema Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Dentist",
            "name": "Total 32, Dr. Masal Multispeciality Dental Clinic",
            "image": "https://www.total32dental.com/logo.png",
            "@id": "https://www.total32dental.com/#clinic",
            "url": "https://www.total32dental.com",
            "telephone": "083900 59422",
            "priceRange": "$$",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Prabhu Shri Ram Mandir, Sangli, to, Civil Hospital Rd, Shivaji Nagar, Khanbhag, Sangli Miraj Kupwad",
              "addressLocality": "Sangli",
              "addressRegion": "MH",
              "postalCode": "416416",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 16.854898,
              "longitude": 74.570779
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Wednesday", "Thursday", "Friday", "Saturday"],
                "opens": "09:00",
                "closes": "20:00"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Tuesday",
                "opens": "09:00",
                "closes": "17:00"
              }
            ],
            "sameAs": [
              "https://www.google.com/maps?cid=14072818983944682744"
            ]
          })
        }}
      />
    </div>
  );
}
