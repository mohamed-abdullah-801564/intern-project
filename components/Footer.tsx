"use client";

import Image from "next/image";

export default function Footer() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-primary dark:bg-tertiary-container text-on-primary dark:text-on-tertiary-container w-full py-section-gap" id="contact">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <a
            href="#home"
            onClick={(e) => handleSmoothScroll(e, "home")}
            className="inline-flex items-center justify-center bg-white p-2 rounded-xl w-24 h-24 shadow-sm hover:opacity-95 transition-opacity shrink-0"
          >
            <Image 
              alt="Raji Tuition Centre Logo" 
              className="w-full h-full object-contain" 
              src="/logo.png"
              width={80}
              height={80}
              style={{ width: "auto", height: "auto" }}
            />
          </a>
          <h4 className="text-headline-md font-headline-md font-bold text-on-primary mt-4">
            Strong Concepts.<br />Bright Future.
          </h4>
          <p className="font-body-md text-body-md text-on-primary-container max-w-xs">
            Helping students learn, grow and succeed with confidence.
          </p>
        </div>

        {/* Quick Links Column */}
        <div className="flex flex-col gap-4">
          <h5 className="font-label-md text-label-md text-secondary-fixed font-semibold uppercase tracking-wider mb-2">
            Quick Links
          </h5>
          <div className="grid grid-cols-2 gap-y-3">
            <a 
              className="text-on-primary-container dark:text-outline-variant hover:text-on-primary transition-colors hover:opacity-80" 
              href="#home"
              onClick={(e) => handleSmoothScroll(e, "home")}
            >
              Home
            </a>
            <a 
              className="text-on-primary-container dark:text-outline-variant hover:text-on-primary transition-colors hover:opacity-80" 
              href="#why-us"
              onClick={(e) => handleSmoothScroll(e, "why-us")}
            >
              Why Us
            </a>
            <a 
              className="text-on-primary-container dark:text-outline-variant hover:text-on-primary transition-colors hover:opacity-80" 
              href="#about"
              onClick={(e) => handleSmoothScroll(e, "about")}
            >
              About Us
            </a>
            <a 
              className="text-on-primary-container dark:text-outline-variant hover:text-on-primary transition-colors hover:opacity-80" 
              href="#testimonials"
              onClick={(e) => handleSmoothScroll(e, "testimonials")}
            >
              Testimonials
            </a>
            <a 
              className="text-on-primary-container dark:text-outline-variant hover:text-on-primary transition-colors hover:opacity-80" 
              href="#classes"
              onClick={(e) => handleSmoothScroll(e, "classes")}
            >
              Classes
            </a>
            <a 
              className="text-on-primary-container dark:text-outline-variant hover:text-on-primary transition-colors hover:opacity-80" 
              href="#contact"
              onClick={(e) => handleSmoothScroll(e, "contact")}
            >
              Contact
            </a>
          </div>
        </div>

        {/* Contact Column */}
        <div className="flex flex-col gap-4">
          <h5 className="font-label-md text-label-md text-secondary-fixed font-semibold uppercase tracking-wider mb-2">
            Contact Us
          </h5>
          <a className="flex items-start gap-3 text-on-primary-container hover:text-on-primary transition-colors group" href="tel:+918940868181">
            <span className="material-symbols-outlined mt-0.5 group-hover:text-secondary-fixed transition-colors">call</span>
            <span className="font-body-md text-body-md">+91 89408 68181</span>
          </a>
          <div className="flex items-start gap-3 text-on-primary-container mt-2">
            <span className="material-symbols-outlined mt-0.5 text-on-primary-container">location_on</span>
            <span className="font-body-md text-body-md">Tuticorin / Thoothukudi, Tamil Nadu</span>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-16 pt-8 border-t border-on-primary-container/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-caption text-caption text-on-primary-container">
          &copy; 2026 Raji Tuition Centre. All Rights Reserved.
        </p>
        <p className="font-caption text-caption text-on-primary-container/60">
          Designed for Better Learning. Built for Bright Futures.
        </p>
      </div>
    </footer>
  );
}
