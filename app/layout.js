// 1. external libraries
import { Inter } from "next/font/google";

// 2. components
import Toaster from "@/components/ui/Toaster";

// 6. utils / lib
import Providers from "@/lib/providers";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "MeetMind — Turn meetings into decisions and tasks",
  description:
    "Record or upload meetings, verify evidence-linked minutes, and track approved action items.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={inter.variable}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-canvas font-sans text-ink" suppressHydrationWarning>
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
