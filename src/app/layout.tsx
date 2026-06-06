import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "../styles/index.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Raheem Unani Clinic | Trusted Unani & Islamic Medicine Hyderabad",
  description: "Experience premium, natural healing through trusted Unani & Islamic medicine at Raheem Unani Clinic, Toli Chowki, Hyderabad. Specializing in Joint Pain, Kidney Disorders, Skin Problems, and Digestive Care. Open 24 Hours.",
  keywords: "Unani Medicine Hyderabad, Islamic Medicine, Tib-e-Nabwi, Dr. Khalid Khan, Joint Pain Treatment Hyderabad, Kidney Stones Natural Cure, PCOD Unani, Toli Chowki Clinic, 24 Hours Clinic Hyderabad",
  authors: [{ name: "Raheem Unani Clinic" }],
  creator: "ManiTechZ Solutions",
  metadataBase: new URL("https://raheemunaniclinic.com"),
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Raheem Unani Clinic | Trusted Unani & Islamic Medicine",
    description: "Premium natural healthcare treatments in Hyderabad. Restore balance to your life with personalized traditional remedies. Open 24 Hours.",
    url: "https://raheemunaniclinic.com",
    siteName: "Raheem Unani Clinic",
    images: [
      {
        url: "/assets/images/image-1780746104055.png",
        width: 1200,
        height: 630,
        alt: "Dr. Khalid Khan at Raheem Unani Clinic"
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Raheem Unani Clinic | Trusted Unani Medicine Hyderabad",
    description: "Holistic healing through traditional herbs and Islamic medicine formulations.",
    images: ["/assets/images/image-1780746104055.png"]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const medicalClinicSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "name": "RAHEEM UNANI CLINIC",
    "alternateName": "Raheem Unani Clinic",
    "description": "Trusted Unani & Islamic Medicine Treatment in Hyderabad. Offering personalized natural care for joint pain, kidney stones, skin problems, digestive issues, and chronic health wellness.",
    "url": "https://raheemunaniclinic.com",
    "logo": "https://raheemunaniclinic.com/assets/images/app_logo.png",
    "image": "https://raheemunaniclinic.com/assets/images/image-1780746104055.png",
    "telephone": "+91 90304 17500",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Toli Chowki",
      "addressLocality": "Hyderabad",
      "addressRegion": "Telangana",
      "postalCode": "500008",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "17.3992",
      "longitude": "78.4070"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "medicalSpecialty": [
      "HolisticMedicine",
      "PrimaryCare"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.7",
      "reviewCount": "180"
    }
  };

  return (
    <html
      lang="en"
      className={`${outfit.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalClinicSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background-primary text-body-text selection:bg-brand-primary/10 selection:text-brand-primary font-sans">
        {children}
      </body>
    </html>
  );
}
