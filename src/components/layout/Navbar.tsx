"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, Calendar, HeartPulse } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { treatmentsData } from "@/data/treatments";
import AppointmentModal from "../ui/AppointmentModal";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on navigation
  useEffect(() => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Clinic", href: "/about" },
    { name: "Smile Gallery", href: "/gallery" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Contact & FAQ", href: "/contact" }
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? "glass-navbar shadow-md py-3" 
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-teal-blue text-white shadow-md group-hover:scale-105 transition-all">
                <HeartPulse className="h-5.5 w-5.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-black tracking-tight text-slate-900 leading-none font-outfit">
                  TOTAL 32
                </span>
                <span className="text-[9px] font-bold text-teal-600 uppercase tracking-widest leading-none mt-1">
                  Dr. Masal Clinic
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.slice(0, 2).map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={`text-xs font-bold uppercase tracking-wider transition-colors ${
                    pathname === link.href 
                      ? "text-teal-600" 
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* Treatments Dropdown */}
              <div className="relative">
                <button
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 focus:outline-none"
                >
                  Treatments
                  <ChevronDown className="h-3 w-3" />
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      onMouseLeave={() => setIsDropdownOpen(false)}
                      className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-72 rounded-3xl bg-white p-4 shadow-xl border border-slate-100 grid grid-cols-1 gap-1"
                    >
                      <div className="px-3 py-1.5 border-b border-slate-50 mb-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Our Services</span>
                      </div>
                      {treatmentsData.map((t) => (
                        <Link
                          key={t.id}
                          href={`/treatments/${t.id}`}
                          className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition-all"
                        >
                          {t.title}
                        </Link>
                      ))}
                      <Link
                        href="/treatments"
                        className="mt-2 text-center text-[10px] font-bold text-teal-600 hover:underline block pt-2 border-t border-slate-50"
                      >
                        View All Treatments &rarr;
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.slice(2).map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={`text-xs font-bold uppercase tracking-wider transition-colors ${
                    pathname === link.href 
                      ? "text-teal-600" 
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Right Buttons */}
            <div className="hidden md:flex items-center gap-4">
              <a 
                href="tel:08390059422" 
                className="flex items-center gap-1.5 text-xs font-bold text-slate-800 hover:text-teal-600 transition-colors"
              >
                <Phone className="h-4 w-4 text-teal-500" />
                083900 59422
              </a>
              <button
                onClick={() => setIsBookingOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 transition-colors active:scale-95 shadow-md shadow-slate-950/10"
              >
                <Calendar className="h-3.5 w-3.5" />
                Book Appointment
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex md:hidden items-center gap-2">
              <a 
                href="tel:08390059422" 
                className="p-2 rounded-full bg-slate-50 border border-slate-200 text-slate-700"
              >
                <Phone className="h-4 w-4 text-teal-500" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full bg-slate-900 text-white hover:bg-slate-800 focus:outline-none"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-100 bg-white shadow-lg overflow-hidden"
            >
              <div className="space-y-1 px-4 py-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`block rounded-xl px-4 py-3 text-sm font-bold uppercase tracking-wider ${
                      pathname === link.href
                        ? "bg-teal-50 text-teal-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                
                {/* Treatments List in Mobile */}
                <div className="border-t border-slate-100 pt-3 mt-3">
                  <span className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                    Our Treatments
                  </span>
                  <div className="grid grid-cols-2 gap-1 px-2">
                    {treatmentsData.map((t) => (
                      <Link
                        key={t.id}
                        href={`/treatments/${t.id}`}
                        className="rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-teal-600"
                      >
                        {t.title}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col gap-2 mt-4">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setIsBookingOpen(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-teal-blue py-3.5 text-sm font-bold text-white shadow-md"
                  >
                    <Calendar className="h-4 w-4" />
                    Book Appointment
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Appointment Modal Render */}
      <AppointmentModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />
    </>
  );
}
