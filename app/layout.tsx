import type { Metadata } from "next";
import { Barlow_Condensed, IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";
import MayaProvider from "./components/MayaProvider";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Charly's Auto Service | Precision Auto Repair in Las Vegas, NV",
  description:
    "Charly's Auto Service at 1498 N Nellis Blvd #100, Las Vegas, NV. Diagnostics-first auto repair: engine, transmission, A/C, brakes, suspension, maintenance. Mon–Fri 9AM–6PM, Sat 9AM–3PM. Call (702) 647-1920.",
  openGraph: {
    title: "Charly's Auto Service | Las Vegas Auto Repair",
    description:
      "Real diagnostics. Straight answers. Professional automotive repair in Las Vegas.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <MayaProvider>{children}</MayaProvider>
      </body>
    </html>
  );
}
