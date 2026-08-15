"use client";

import Image from "next/image";

export default function Hero() {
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
    <header className="pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" id="home">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Column: Copy & Actions */}
        <div className="flex flex-col gap-6">
          <span className="brand-gold-text font-label-md text-label-md uppercase tracking-wider">
            STRONG CONCEPTS. BRIGHT FUTURE.
          </span>
          <h1 className="font-display-lg text-display-lg text-primary">
            Tuition Centre in Tuticorin – Raji Tuition Centre
          </h1>
          <div className="inline-block brand-navy-bg text-on-primary font-label-md text-label-md px-4 py-2 rounded-full w-max mt-2">
            ADMISSIONS OPEN!
          </div>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
            Personalised tuition classes from LKG to 12th Standard with individual attention and regular tests.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-4">
            <a 
              className="brand-navy-bg text-on-primary font-label-md text-label-md px-8 py-4 rounded hover:opacity-90 transition-opacity flex items-center gap-2" 
              href="#enquire"
              onClick={(e) => handleSmoothScroll(e, "enquire")}
            >
              Enquire Now 
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </a>
            <a 
              className="border border-outline-variant text-primary font-label-md text-label-md px-8 py-4 rounded hover:bg-surface-variant transition-colors flex items-center gap-2" 
              href="tel:+918940868181"
            >
              <span className="material-symbols-outlined">call</span> Call Now
            </a>
          </div>

          {/* Core Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-outline-variant">
            <div className="flex flex-col items-center text-center gap-2">
              <span className="material-symbols-outlined text-primary text-3xl">menu_book</span>
              <span className="font-label-md text-[12px] text-on-surface-variant">All Subjects</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <span className="material-symbols-outlined text-primary text-3xl">groups</span>
              <span className="font-label-md text-[12px] text-on-surface-variant">Individual Attention</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <span className="material-symbols-outlined text-primary text-3xl">quiz</span>
              <span className="font-label-md text-[12px] text-on-surface-variant">Regular Tests</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <span className="material-symbols-outlined text-primary text-3xl">lightbulb</span>
              <span className="font-label-md text-[12px] text-on-surface-variant">Concept-Based</span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Image */}
        <div className="relative rounded-2xl overflow-hidden shadow-soft h-[500px]">
          <Image 
            className="object-cover" 
            alt="Raji Tuition Centre students attending tuition classes in Tuticorin"
            src="/students.png"
            fill
            priority
            sizes="(max-w-7xl) 50vw, 100vw"
          />
          {/* Decorative element mimicking the curved background in original design */}
          <div className="absolute -right-20 -bottom-20 w-64 h-64 brand-gold-bg rounded-full opacity-20 blur-3xl"></div>
        </div>
      </div>
    </header>
  );
}
