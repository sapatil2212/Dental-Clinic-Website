"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Mail, 
  Calendar, 
  CheckCircle,
  HelpCircle,
  ChevronDown,
  User,
  MessageSquare,
  Briefcase
} from "lucide-react";
import confetti from "canvas-confetti";
import { treatmentsData } from "@/data/treatments";

interface FormValues {
  name: string;
  phone: string;
  treatment: string;
  date: string;
  timeSlot: string;
  message: string;
}

export default function ContactPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    defaultValues: {
      treatment: "dental-checkup",
      timeSlot: "10:00 AM",
      date: new Date().toISOString().split('T')[0]
    }
  });

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSuccess(true);
    
    // Trigger confetti
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#0d9488", "#0284c7", "#2dd4bf"]
    });
    
    // Save to local storage for patient record mock
    const appointments = JSON.parse(localStorage.getItem("appointments") || "[]");
    appointments.push({ ...data, id: Date.now(), status: "Confirmed" });
    localStorage.setItem("appointments", JSON.stringify(appointments));
  };

  const handleReset = () => {
    setIsSuccess(false);
    reset();
  };

  const workingHours = [
    { day: "Monday", hours: "9 AM – 8 PM" },
    { day: "Tuesday", hours: "9 AM – 5 PM" },
    { day: "Wednesday", hours: "9 AM – 8 PM" },
    { day: "Thursday", hours: "9 AM – 8 PM" },
    { day: "Friday", hours: "9 AM – 8 PM" },
    { day: "Saturday", hours: "9 AM – 8 PM" },
    { day: "Sunday", hours: "Closed" }
  ];

  const faqs = [
    { q: "Is root canal treatment painful?", a: "With modern local anesthetics and computer-guided rotary endodontics, a root canal feels no different than getting a basic filling. It actually relieves your severe pain immediately." },
    { q: "Do you accept walk-ins?", a: "To ensure that every patient gets dedicated counseling and undergoes no waiting delays, we strongly recommend scheduling a slot online. Emergency cases are prioritized immediately." },
    { q: "How much does cosmetic smile design cost?", a: "The cost varies depending on whether you choose composite bonding, teeth whitening systems, or porcelain veneers. Dr. Monika Masal will provide an exact cost guide during the consultation." },
    { q: "What should I do in case of a dental emergency?", a: "If you experience severe jaw swelling, a fractured tooth, or extreme throbbing pain, call us immediately at 083900 59422. We reserve emergency slots every day." }
  ];

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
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
                Contact & Appointments
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-950 font-outfit tracking-tight leading-tight">
                Schedule Your Visit & <br />
                <span className="text-gradient-teal-blue">Find Our Clinic</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 max-w-xl leading-relaxed">
                Submit your details below for a confirmed slot, find our operating hours, or speak to Dr. Monika Masal directly.
              </p>
            </div>
            {/* Header Image */}
            <div className="md:col-span-4 flex justify-center w-full">
              <div className="relative w-full h-40 sm:h-48 rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
                <img src="/images/reception.png" alt="Total 32 Clinic Reception" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Contact Split Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Form (Col 7) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xl">
            {!isSuccess ? (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-950 font-outfit">Book Appointment</h3>
                  <p className="text-xs text-slate-400 mt-1">Fill out the diagnostic inquiry below to register your consultation slot.</p>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="e.g. Anand Patil"
                      {...register("name", { required: "Name is required" })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-xs text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                    />
                  </div>
                  {errors.name && <span className="text-[10px] text-red-500 mt-1 block">{errors.name.message}</span>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                    <input 
                      type="tel" 
                      placeholder="e.g. 9876543210"
                      {...register("phone", { 
                        required: "Phone number is required",
                        pattern: {
                          value: /^[0-9]{10}$/,
                          message: "Please enter a valid 10-digit number"
                        }
                      })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-xs text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                    />
                  </div>
                  {errors.phone && <span className="text-[10px] text-red-500 mt-1 block">{errors.phone.message}</span>}
                </div>

                {/* Treatment Type */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1">Treatment Type</label>
                  <div className="relative">
                    <Briefcase className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                    <select
                      {...register("treatment", { required: true })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-xs text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white appearance-none"
                    >
                      {treatmentsData.map((t) => (
                        <option key={t.id} value={t.id}>{t.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date & Time Slot */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1">Preferred Date</label>
                    <input 
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      {...register("date", { required: "Date is required" })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-4 text-xs text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                    />
                    {errors.date && <span className="text-[10px] text-red-500 mt-1 block">{errors.date.message}</span>}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1">Time Slot</label>
                    <select
                      {...register("timeSlot", { required: true })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-4 text-xs text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white appearance-none"
                    >
                      <option value="09:00 AM">09:00 AM - 11:00 AM</option>
                      <option value="11:00 AM">11:00 AM - 01:00 PM</option>
                      <option value="02:00 PM">02:00 PM - 04:00 PM</option>
                      <option value="04:00 PM">04:00 PM - 06:00 PM</option>
                      <option value="06:00 PM">06:00 PM - 08:00 PM</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1">Inquiry / Message</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                    <textarea 
                      placeholder="Please details your tooth concern..."
                      rows={3}
                      {...register("message")}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-xs text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                    />
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center rounded-xl bg-gradient-teal-blue py-3.5 text-xs font-bold text-white shadow-lg hover:shadow-teal-500/20 active:scale-[0.99] transition-all disabled:opacity-50"
                >
                  {isLoading ? "Scheduling slot..." : "Book Session Now"}
                </button>
              </form>
            ) : (
              <div className="text-center py-12 space-y-4">
                <CheckCircle className="h-16 w-16 text-teal-500 mx-auto animate-bounce" />
                <h3 className="text-2xl font-bold font-outfit text-slate-900">Appointment Scheduled!</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                  Thank you. Dr. Monika Masal's support desk will contact you via phone shortly to confirm your consultation timing.
                </p>
                <button
                  onClick={handleReset}
                  className="rounded-full bg-slate-950 px-6 py-2 text-xs font-bold text-white hover:bg-slate-800 transition-colors"
                >
                  Book Another Slot
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Contact Details (Col 5) */}
          <div className="lg:col-span-5 space-y-8">
            {/* Quick Cards */}
            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-950 font-outfit uppercase tracking-wider">
                Clinic Contacts
              </h3>
              
              <ul className="space-y-4 text-xs">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-teal-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800 block">Address</span>
                    <p className="text-slate-400 leading-relaxed mt-0.5">
                      Prabhu Shri Ram Mandir, Sangli, to, Civil Hospital Rd, Shivaji Nagar, Khanbhag, Sangli, Maharashtra 416416
                    </p>
                  </div>
                </li>

                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-teal-500 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800 block">Phone</span>
                    <a href="tel:08390059422" className="font-bold text-teal-600 hover:underline">
                      083900 59422
                    </a>
                  </div>
                </li>

                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-teal-500 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800 block">Inquiries</span>
                    <a href="mailto:info@total32clinic.com" className="text-slate-400 hover:text-slate-900 transition-colors">
                      info@total32clinic.com
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Operating hours */}
            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-950 font-outfit uppercase tracking-wider">
                Operating Hours
              </h3>
              <ul className="space-y-2 text-xs text-slate-500">
                {workingHours.map((h, idx) => (
                  <li key={idx} className="flex justify-between font-semibold">
                    <span className="text-slate-400">{h.day}</span>
                    <span className={h.hours === "Closed" ? "text-red-500" : "text-slate-800"}>{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Maps Embed */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl overflow-hidden border border-slate-100 h-96 relative shadow-lg">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3818.4239841804245!2d74.57077977467664!3d16.85489811804101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1230e7fa34bb1%3A0xc34cc42ec8fefcf8!2sCivil%20Hospital%20Rd%2C%20Shivaji%20Nagar%2C%20Khanbhag%2C%20Sangli%20Miraj%20Kupwad%2C%20Maharashtra%20416416!5e0!3m2!1sen!2sin!4v1716612000000!5m2!1sen!2sin" 
            className="absolute inset-0 w-full h-full border-0 filter opacity-90 hover:opacity-100 transition-opacity" 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* 4. Interactive FAQs Accordion */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">Inquiries Index</span>
          <h2 className="text-3xl font-extrabold font-outfit text-slate-950 tracking-tight">Interactive FAQ Directory</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-100 bg-white overflow-hidden shadow-sm">
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full flex items-center justify-between p-5 text-left font-semibold text-xs uppercase tracking-wider text-slate-900 hover:bg-slate-50/50 transition-colors focus:outline-none"
              >
                <span className="flex items-center gap-2">
                  <HelpCircle className="h-4.5 w-4.5 text-teal-500 flex-shrink-0" />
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
    </div>
  );
}
