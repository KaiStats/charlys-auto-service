import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Charly's Auto Service | Independent Auto Repair in Las Vegas, NV",
  description:
    "Charly's Auto Service is a locally operated auto shop in Las Vegas, NV. Honest advice, thoughtful repairs, and clear communication for domestic and import vehicles. Call (702) 647-1920.",
  openGraph: {
    title: "Charly's Auto Service | Las Vegas Auto Repair",
    description:
      "A neighborhood auto shop you can feel good about. Honest advice and thoughtful car care in Las Vegas.",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "Charly's Auto Service",
  telephone: "+1-702-647-1920",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1498 N Nellis Blvd #100",
    addressLocality: "Las Vegas",
    addressRegion: "NV",
    postalCode: "89110",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "15:00",
    },
  ],
  areaServed: "Las Vegas, NV",
  url: "https://charlys-auto-services.vercel.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=DM+Serif+Display:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
