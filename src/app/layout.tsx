import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import WhatsAppLink from "@/components/whatsapp-link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const studyAccent = Instrument_Serif({
  variable: "--font-study-accent",
  subsets: ["latin"],
  style: "italic",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Thinkly Tutor | Personalized One-to-One Online Tutoring",
 verification: {
    google: "RZaMqjkx897y3q7Mjab2K5PQk9FjzRfvtRfxBszgyAg",
  },
  description:
    "Personalized learning, one student at a time. Connect with dedicated online tutors for one-to-one lessons from anywhere in the world.",
  icons: {
    icon: "/images/logo.jpeg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${studyAccent.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="study-backdrop" aria-hidden="true" />
        <SiteHeader />
        <main className="site-main flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppLink />
      </body>
    </html>
  );
}
