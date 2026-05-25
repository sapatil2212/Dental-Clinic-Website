import Link from "next/link";
import { Phone, Mail, MapPin, Clock, HeartPulse, ShieldAlert, Award } from "lucide-react";
import { treatmentsData } from "@/data/treatments";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const workingHours = [
    { day: "Monday", hours: "9 AM – 8 PM" },
    { day: "Tuesday", hours: "9 AM – 5 PM" },
    { day: "Wednesday", hours: "9 AM – 8 PM" },
    { day: "Thursday", hours: "9 AM – 8 PM" },
    { day: "Friday", hours: "9 AM – 8 PM" },
    { day: "Saturday", hours: "9 AM – 8 PM" },
    { day: "Sunday", hours: "Closed" }
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 font-sans border-t border-slate-900 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-teal-blue text-white shadow-md">
                <HeartPulse className="h-5.5 w-5.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-black tracking-tight text-white leading-none font-outfit">
                  TOTAL 32
                </span>
                <span className="text-[9px] font-bold text-teal-400 uppercase tracking-widest leading-none mt-1">
                  Dr. Masal Clinic
                </span>
              </div>
            </Link>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Total 32, Dr. Masal Multispeciality Dental Clinic provides premium, world-class dental treatments in Sangli. Driven by advanced digital tools and hygienic standards, we ensure a painless, clean, and luxurious medical experience for every smile.
            </p>
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-300">
              <div className="flex items-center gap-1">
                <Award className="h-4 w-4 text-teal-400" />
                <span>5.0 ⭐ Clinic Rating</span>
              </div>
              <div className="flex items-center gap-1">
                <ShieldAlert className="h-4 w-4 text-teal-400" />
                <span>100% Sterilization Guarantee</span>
              </div>
            </div>
          </div>

          {/* Col 2: Treatments Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white border-b border-slate-900 pb-2">
              Treatments
            </h4>
            <ul className="space-y-2 text-xs">
              {treatmentsData.slice(0, 5).map((t) => (
                <li key={t.id}>
                  <Link href={`/treatments/${t.id}`} className="hover:text-teal-400 transition-colors">
                    {t.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/treatments" className="text-teal-400 font-bold hover:underline">
                  View All Services &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Business Hours */}
          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white border-b border-slate-900 pb-2">
              Working Hours
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-500">
              {workingHours.map((h, i) => (
                <li key={i} className="flex justify-between">
                  <span className="font-medium text-slate-400">{h.day}</span>
                  <span className={h.hours === "Closed" ? "text-red-400 font-bold" : "text-slate-300"}>
                    {h.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact details */}
          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white border-b border-slate-900 pb-2">
              Get In Touch
            </h4>
            <ul className="space-y-3.5 text-xs text-slate-500">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4.5 w-4.5 text-teal-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-400">
                  Prabhu Shri Ram Mandir, Sangli, to, Civil Hospital Rd, Shivaji Nagar, Khanbhag, Sangli Miraj Kupwad, Maharashtra 416416
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4.5 w-4.5 text-teal-400 flex-shrink-0" />
                <a href="tel:08390059422" className="text-slate-300 font-bold hover:text-white transition-colors">
                  083900 59422
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4.5 w-4.5 text-teal-400 flex-shrink-0" />
                <a href="mailto:info@total32clinic.com" className="text-slate-300 hover:text-white transition-colors">
                  info@total32clinic.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Maps Embed Row */}
        <div className="border-t border-slate-900 pt-8 pb-4">
          <div className="rounded-2xl overflow-hidden border border-slate-900 bg-slate-900/20 h-40 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3818.4239841804245!2d74.57077977467664!3d16.85489811804101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1230e7fa34bb1%3A0xc34cc42ec8fefcf8!2sCivil%20Hospital%20Rd%2C%20Shivaji%20Nagar%2C%20Khanbhag%2C%20Sangli%20Miraj%20Kupwad%2C%20Maharashtra%20416416!5e0!3m2!1sen!2sin!4v1716612000000!5m2!1sen!2sin" 
              className="absolute inset-0 w-full h-full border-0 filter invert grayscale opacity-60 hover:opacity-100 transition-opacity" 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-900 pt-8 text-[11px] text-slate-600 font-semibold gap-4">
          <p>© {currentYear} Total 32 Dental Clinic. All Rights Reserved. Designed by Dr. Monika Masal.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
