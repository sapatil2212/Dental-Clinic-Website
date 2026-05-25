import type { Metadata, Viewport } from "next";
import { Inter, Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppCTA from "@/components/ui/WhatsAppCTA";
import AIChatbotMock from "@/components/ui/AIChatbotMock";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0ea5e9",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Total 32 | Dr. Masal Multispeciality Dental Clinic Sangli",
    template: "%s | Total 32 Dental Clinic"
  },
  description: "Experience premium, painless dental treatments at Total 32, Dr. Masal Multispeciality Dental Clinic in Sangli. Managed by expert dentist Dr. Monika Masal. 5.0 ⭐ Rated.",
  keywords: [
    "Best Dental Clinic in Sangli",
    "Root Canal Treatment in Sangli",
    "Cosmetic Dentist Sangli",
    "Affordable Dental Clinic Sangli",
    "Teeth Cleaning Sangli",
    "Dental X-Ray Sangli",
    "Dr. Monika Masal Dentist",
    "Total 32 Clinic Sangli"
  ],
  authors: [{ name: "Dr. Monika Masal" }],
  creator: "Dr. Monika Masal",
  publisher: "Total 32 Dental Clinic",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.total32dental.com",
    title: "Total 32 | Dr. Masal Multispeciality Dental Clinic Sangli",
    description: "Premium, painless, and hygienic dental clinic in Sangli led by Dr. Monika Masal. Schedule your appointment online.",
    siteName: "Total 32 Dental Clinic",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${roboto.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-slate-50/20 text-slate-900">
        <Navbar />
        {/* Main margin-top to account for fixed header */}
        <main className="flex-1 pt-24 pb-12">
          {children}
        </main>
        <Footer />
        <WhatsAppCTA />
        <AIChatbotMock />
      </body>
    </html>
  );
}
