import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Classes from "@/components/Classes";
import WhyChooseUs from "@/components/WhyChooseUs";
import LearningApproachAndTestimonials from "@/components/LearningApproachAndTestimonials";
import AdmissionsEnquiry from "@/components/AdmissionsEnquiry";
import Footer from "@/components/Footer";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "EducationalOrganization"],
    "name": "Raji Tuition Centre",
    "image": "https://rajituitioncentre.com/logo.png",
    "telephone": "+91 89408 68181",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Tuticorin / Thoothukudi, Tamil Nadu",
      "addressLocality": "Tuticorin",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "IN"
    },
    "openingHours": "Mo-Su 17:30-21:00",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "17:30",
      "closes": "21:00"
    },
    "url": "https://rajituitioncentre.com"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar/>
      <main className="flex-1">
        <Hero/>
        <About/>
        <Classes/>
        <WhyChooseUs/>
        <LearningApproachAndTestimonials/>
        <AdmissionsEnquiry/>
      </main>
      <Footer/>
    </>
  );
}
