import type { Metadata } from "next";
import { Manrope, Work_Sans } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rajituitioncentre.com"),
  title: "Tuition Centre in Tuticorin | Raji Tuition Centre",
  description:
    "Raji Tuition Centre is a tuition centre in Tuticorin offering personalised tuition classes from LKG to 12th Standard with individual attention, regular tests and concept-based learning.",
  keywords: [
    "Tuition Centre in Tuticorin",
    "Tuition Centre in Thoothukudi",
    "Tuition Classes in Tuticorin",
    "Tuition Classes in Thoothukudi",
    "School Tuition in Tuticorin",
    "Tuition for LKG to 12th Standard",
    "Best Tuition Centre in Tuticorin",
    "Maths Tuition in Tuticorin",
    "Science Tuition in Tuticorin",
    "10th Standard Tuition in Tuticorin",
    "12th Standard Tuition in Tuticorin",
  ],
  authors: [{ name: "Raji Tuition Centre" }],
  openGraph: {
    title: "Tuition Centre in Tuticorin | Raji Tuition Centre",
    description:
      "Raji Tuition Centre is a tuition centre in Tuticorin offering personalised tuition classes from LKG to 12th Standard with individual attention, regular tests and concept-based learning.",
    type: "website",
    locale: "en_IN",
    siteName: "Raji Tuition Centre",
    url: "https://rajituitioncentre.com",
    images: [{ url: "/students.png", width: 1200, height: 630, alt: "Raji Tuition Centre Tuticorin" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tuition Centre in Tuticorin | Raji Tuition Centre",
    description:
      "Raji Tuition Centre is a tuition centre in Tuticorin offering personalised tuition classes from LKG to 12th Standard with individual attention, regular tests and concept-based learning.",
    images: ["/students.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${workSans.variable} h-full antialiased`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#333333] font-sans">
        {children}
      </body>
    </html>
  );
}
