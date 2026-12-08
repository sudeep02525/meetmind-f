// 1. external libraries
import { Inter, Instrument_Serif } from "next/font/google";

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

// display serif for the marketing page headlines
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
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
      className={`${inter.variable} ${instrumentSerif.variable}`}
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
