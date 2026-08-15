"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

export default function WhyChooseUs() {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);

  const points = [
    {
      title: "Individual Attention",
      icon: "groups",
      description: "Personalised guidance based on each student's learning needs.",
      image: "/why-1.png"
    },
    {
      title: "All Subjects",
      icon: "menu_book",
      description: "Complete academic support across all major school subjects.",
      image: "/why-2.png"
    },
    {
      title: "Regular Tests",
      icon: "assignment_turned_in",
      description: "Regular assessments to track progress and improve performance.",
      image: "/why-3.png"
    },
    {
      title: "Strong Concepts",
      icon: "lightbulb",
      description: "Focus on understanding core concepts rather than just memorising.",
      image: "/why-4.png"
    },
    {
      title: "Personalised Learning",
      icon: "person_search",
      description: "Teaching approaches adapted to match each student's unique level.",
      image: "/why-5.png"
    },
    {
      title: "Better Results",
      icon: "trending_up",
      description: "Consistent practice and guidance to improve overall academic results.",
      image: "/why-6.png"
    }
  ];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cards = container.querySelectorAll(".scrollytelling-card");
    
    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrollingRef.current) return;

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute("data-index") || "0", 10);
            setActiveStep(index);
          }
        });
      },
      {
        rootMargin: "-25% 0px -25% 0px",
        threshold: 0.2,
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => {
      observer.disconnect();
    };
  }, []);

  const scrollToCard = (index: number) => {
    isScrollingRef.current = true;
    setActiveStep(index);

    const card = document.querySelector(`.scrollytelling-card[data-index="${index}"]`);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    // Suppress observer updates for 1000ms until smooth scrolling settles
    setTimeout(() => {
      isScrollingRef.current = false;
    }, 1000);
  };

  return (
    <>
      <section className="scroll-mt-20 py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" id="why-us">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-4 uppercase">
            Why Choose Raji Tuition Centre?
          </h2>
          <div className="w-24 h-1 brand-gold-bg mx-auto"></div>
        </div>

        <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center lg:items-start relative">
          
          {/* Sticky Image Showcase Column (Larger Showcase: 7 columns) */}
          <div className="lg:col-span-7 sticky top-[80px] lg:sticky lg:top-28 z-30 w-full mb-4 lg:mb-0 bg-background/95 lg:bg-transparent py-4 lg:py-0 lg:pt-0">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-[450px] max-w-lg lg:max-w-xl mx-auto rounded-2xl overflow-hidden shadow-soft border border-outline-variant bg-surface max-h-[30vh] lg:max-h-none">
              {points.map((pt, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all ease-in-out ${
                    activeStep === index ? "opacity-100 scale-100 z-10" : "opacity-0 scale-95 z-0"
                  }`}
                  style={{ willChange: "opacity, transform", transitionDuration: "1500ms" }}
                >
                  <Image
                    src={pt.image}
                    alt={pt.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#01255C]/40 to-transparent mix-blend-multiply" />
                </div>
              ))}
            </div>
          </div>

          {/* Scrollable Step Feed Column (Sleek Sleek Cards: 5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-0 py-4 lg:pt-0 lg:pb-8">
            {points.map((pt, index) => {
              const isActive = activeStep === index;
              return (
                <div
                  key={index}
                  data-index={index}
                  className="scrollytelling-card flex items-center justify-start min-h-[50vh] md:min-h-[70vh] lg:min-h-[55vh] py-8 md:py-12 lg:py-0 w-full"
                >
                  {/* Compact Visual Card Box */}
                  <div
                    onClick={() => scrollToCard(index)}
                    className={`w-full max-w-md p-6 md:p-8 rounded-2xl border-2 transition-all duration-500 ease-in-out cursor-pointer flex flex-col bg-white/95 backdrop-blur-sm shadow-sm ${
                      isActive
                        ? "border-[#E89B09] shadow-[0_10px_30px_rgba(232,155,9,0.08)] translate-x-1 opacity-100"
                        : "border-gray-100 opacity-50 hover:opacity-85"
                    }`}
                  >
                    {/* Header: Golden Numeric/Icon Badge and Text Heading */}
                    <div className="flex items-center gap-3">
                      {/* Golden Numeric/Icon Badge */}
                      <div className={`relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-500 ease-in-out flex-shrink-0 ${
                        isActive
                          ? "bg-[#E89B09] text-white shadow-[0_0_15px_rgba(232,155,9,0.4)]"
                          : "bg-[#01255C]/5 text-[#01255C]/70"
                      }`}>
                        <span className="material-symbols-outlined text-xl">
                          {pt.icon}
                        </span>
                        {isActive && (
                          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E89B09] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E89B09]"></span>
                          </span>
                        )}
                      </div>

                      {/* Numeric Index & Heading Stack */}
                      <div className="flex flex-col">
                        <span className={`text-[10px] font-extrabold uppercase tracking-widest transition-colors duration-500 ease-in-out ${
                          isActive ? "text-[#E89B09]" : "text-[#01255C]/40"
                        }`}>
                          0{index + 1}
                        </span>
                        <h4 className={`font-headline-md text-xl font-bold transition-colors duration-500 ease-in-out ${
                          isActive ? "text-primary" : "text-primary/80"
                        }`}>
                          {pt.title}
                        </h4>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="font-body-md text-sm text-gray-600 leading-relaxed mt-2">
                      {pt.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </>
  );
}
