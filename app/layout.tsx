import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Charly's Auto Service | Auto Repair in Las Vegas, NV",
  description:
    "Charly's Auto Service at 1498 N Nellis Blvd #100, Las Vegas, NV 89110. Diagnostics, engine & transmission repair, A/C, brakes, oil changes. Mon–Fri 9AM–6PM, Sat 9AM–3PM. Call (702) 647-1920.",
  keywords: [
    "auto repair Las Vegas",
    "mechanic Las Vegas NV",
    "engine repair Las Vegas",
    "transmission repair Las Vegas",
    "check engine light Las Vegas",
    "oil change Las Vegas",
    "AC repair Las Vegas",
  ],
  openGraph: {
    title: "Charly's Auto Service | Auto Repair in Las Vegas, NV",
    description:
      "Auto repair in Las Vegas, NV. 1498 N Nellis Blvd #100. Mon–Fri 9AM–6PM, Sat 9AM–3PM. Call (702) 647-1920.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
