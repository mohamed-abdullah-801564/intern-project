"use client";

import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of the fixed navbar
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

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About Us", id: "about" },
    { name: "Classes", id: "classes" },
    { name: "Why Us", id: "why-us" },
    { name: "Testimonials", id: "testimonials" },
    { name: "Contact", id: "contact" }
  ];

  return (
    <nav className="bg-surface/90 backdrop-blur-md fixed top-0 w-full z-50 border-b border-outline-variant shadow-sm h-20 transition-all">
      <div className="flex justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop h-full">
        {/* Brand Logo */}
        <a 
          className="flex items-center gap-2 text-headline-md font-headline-md font-extrabold text-primary transition-transform hover:scale-[0.98]" 
          href="#home"
          onClick={(e) => handleSmoothScroll(e, "home")}
        >
          <Image 
            alt="Raji Tuition Centre Logo" 
            className="h-12 w-auto object-contain" 
            src="/logo.png"
            width={180}
            height={48}
            priority
          />
        </a>

        {/* Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8 font-label-md text-label-md">
          {navLinks.map((link) => (
            <a
              key={link.id}
              className={
                link.id === "home"
                  ? "text-primary font-bold border-b-2 border-primary pb-1 transition-all"
                  : "text-on-surface-variant hover:text-primary transition-colors hover:bg-primary/5 px-2 py-1 rounded"
              }
              href={`#${link.id}`}
              onClick={(e) => handleSmoothScroll(e, link.id)}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a 
            className="flex items-center gap-2 text-primary font-label-md text-label-md hover:opacity-80 transition-opacity" 
            href="tel:+918940868181"
          >
            <span className="material-symbols-outlined">call</span>
            +91 89408 68181
          </a>
          <a 
            className="brand-navy-bg text-on-primary font-label-md text-label-md px-6 py-3 rounded hover:opacity-90 transition-opacity flex items-center gap-2" 
            href="#enquire"
            onClick={(e) => handleSmoothScroll(e, "enquire")}
          >
            Enquire Now
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-primary p-2 focus:outline-none"
          aria-label="Toggle Menu"
        >
          <span className="material-symbols-outlined">{isOpen ? "close" : "menu"}</span>
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div 
        className={`fixed left-0 right-0 top-20 bg-surface border-b border-outline-variant shadow-md transition-all duration-300 md:hidden z-40 ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex flex-col p-6 space-y-4 font-label-md text-label-md">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleSmoothScroll(e, link.id)}
              className="text-on-surface-variant hover:text-primary transition-colors py-2 px-3 rounded hover:bg-primary/5"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-outline-variant flex flex-col gap-4">
            <a 
              className="flex items-center justify-center gap-2 text-primary py-2.5 hover:opacity-80 transition-opacity" 
              href="tel:+918940868181"
            >
              <span className="material-symbols-outlined">call</span>
              +91 89408 68181
            </a>
            <a 
              className="brand-navy-bg text-on-primary py-3 rounded text-center flex items-center justify-center gap-2 hover:opacity-90 transition-opacity" 
              href="#enquire"
              onClick={(e) => handleSmoothScroll(e, "enquire")}
            >
              Enquire Now
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
