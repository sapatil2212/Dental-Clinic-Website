"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { X, Calendar, Phone, User, MessageSquare, Briefcase, CheckCircle, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { treatmentsData } from "@/data/treatments";

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTreatmentId?: string;
}

interface FormValues {
  name: string;
  phone: string;
  treatment: string;
  date: string;
  timeSlot: string;
  message: string;
}

export default function AppointmentModal({ isOpen, onClose, initialTreatmentId }: AppointmentModalProps) {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    defaultValues: {
      treatment: initialTreatmentId || "dental-checkup",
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

  const handleClose = () => {
    setIsSuccess(false);
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-md"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl bg-white p-6 shadow-2xl md:p-8 border border-slate-100"
        >
          {/* Close button */}
          <button 
            onClick={handleClose}
            className="absolute top-5 right-5 rounded-full p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          {!isSuccess ? (
            <div>
              <div className="mb-6">
                <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-600 mb-2">
                  Total 32 Speciality Care
                </span>
                <h3 className="text-2xl font-bold text-slate-950 font-outfit">
                  Book Premium Consultation
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Dr. Monika Masal will provide personalized counseling and treatment planning.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="e.g. Rahul Patil"
                      {...register("name", { required: "Name is required" })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                    />
                  </div>
                  {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name.message}</span>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Phone Number</label>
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
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                    />
                  </div>
                  {errors.phone && <span className="text-xs text-red-500 mt-1 block">{errors.phone.message}</span>}
                </div>

                {/* Treatment Type */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Treatment Type</label>
                  <div className="relative">
                    <Briefcase className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                    <select
                      {...register("treatment", { required: true })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white appearance-none"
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
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                      <input 
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        {...register("date", { required: "Date is required" })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                      />
                    </div>
                    {errors.date && <span className="text-xs text-red-500 mt-1 block">{errors.date.message}</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Preferred Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                      <select
                        {...register("timeSlot", { required: true })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white appearance-none"
                      >
                        <option value="09:00 AM">09:00 AM - 11:00 AM</option>
                        <option value="11:00 AM">11:00 AM - 01:00 PM</option>
                        <option value="02:00 PM">02:00 PM - 04:00 PM</option>
                        <option value="04:00 PM">04:00 PM - 06:00 PM</option>
                        <option value="06:00 PM">06:00 PM - 08:00 PM</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Additional Message (Optional)</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                    <textarea 
                      placeholder="e.g. Experiencing pain in lower jaw..."
                      rows={2}
                      {...register("message")}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                    />
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-4 flex items-center justify-center rounded-xl bg-gradient-teal-blue py-3.5 text-sm font-semibold text-white shadow-lg hover:shadow-teal-500/20 active:scale-[0.99] transition-all disabled:opacity-50"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Scheduling appointment...
                    </span>
                  ) : "Confirm Appointment"}
                </button>
              </form>
            </div>
          ) : (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center justify-center text-center py-8"
            >
              <CheckCircle className="h-16 w-16 text-teal-500 mb-4 animate-bounce" />
              <h3 className="text-2xl font-bold text-slate-950 font-outfit">Booking Confirmed!</h3>
              <p className="text-sm text-slate-500 mt-2 max-w-sm">
                Thank you for choosing Total 32. Dr. Monika Masal looks forward to seeing you. We have sent a confirmation details mockup to your request.
              </p>
              
              <div className="mt-6 w-full rounded-2xl bg-teal-50/50 p-4 border border-teal-100 text-left text-xs text-slate-600 space-y-2">
                <p><strong>Patient Name:</strong> Success User</p>
                <p><strong>Clinic:</strong> Prabhu Shri Ram Mandir, Civil Hospital Rd, Sangli</p>
                <p><strong>Contact Support:</strong> 083900 59422</p>
              </div>

              <button
                onClick={handleClose}
                className="mt-8 rounded-xl bg-slate-900 px-6 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
              >
                Close Window
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
