import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, Oswald } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muhammad Saif | Backend Software Engineer",
  description: "Developer portfolio of Muhammad Saif, specializing in high-throughput backend services, Node.js microservices, multi-channel payment ecosystems, and scalable full-stack web applications.",
  keywords: [
    "Muhammad Saif",
    "Backend Engineer",
    "Backend Software Engineer",
    "Full-Stack Engineer",
    "Node.js",
    "Express.js",
    "Microservices",
    "Next.js",
    "Payment Integration",
    "Docker",
    "Noida India"
  ],
  authors: [{ name: "Muhammad Saif", url: "https://github.com" }],
  openGraph: {
    title: "Muhammad Saif | Backend Software Engineer",
    description: "Building high-throughput backend services, Node.js microservices, multi-channel payment ecosystems, and low-latency applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Saif | Backend Software Engineer",
    description: "Building high-throughput backend services & resilient microservices.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} ${oswald.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#fcfbf9] text-[#171717] font-sans selection:bg-orange-500/20 selection:text-orange-950 relative">
        {children}
      </body>
    </html>
  );
}
