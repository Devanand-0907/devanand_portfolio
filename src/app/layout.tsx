import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Devanand N | Electronics & Communication Engineer | RF, Antenna & IoT Innovator",
  description: "Professional engineering portfolio of Devanand N, specializing in RF Engineering, Antenna Design (HFSS), IoT systems, automation, and AI. Exploring positions at Intel, Qualcomm, Texas Instruments, and Bosch.",
  keywords: [
    "Devanand N",
    "Devanand N Portfolio",
    "RF Engineering",
    "Antenna Design",
    "Ansys HFSS",
    "Electronics and Communication Engineering",
    "IoT",
    "Robotics",
    "Coimbatore",
    "Dr. N.G.P Institute of Technology"
  ],
  authors: [{ name: "Devanand N" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${outfit.variable} ${plusJakarta.variable} font-sans antialiased bg-[#030014] text-[#f3f4f6]`}>
        {children}
      </body>
    </html>
  );
}
