"use client";

export default function About() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-20 px-4 md:px-12 max-w-7xl mx-auto" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Section 4: About Section */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="text-[#E89B09] font-semibold text-sm uppercase tracking-wider">
            About Raji Tuition Centre
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#01255C]">
            Tuition Centre in Tuticorin for Better Learning
          </h2>
          <p className="text-gray-700 leading-relaxed">
            At Raji Tuition Centre, we provide personalised tuition classes in Tuticorin for students from LKG to 12th Standard.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our teaching approach focuses on helping students understand concepts clearly rather than simply memorising lessons. Through individual attention, regular practice and assessments, we help students build confidence and improve their academic performance.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Whether your child needs support with school subjects, stronger fundamentals or focused examination preparation, our school tuition classes in Tuticorin are designed to support their learning needs.
          </p>
        </div>

        {/* Section 8: Local SEO Highlight Box */}
        <div className="lg:col-span-5 bg-[#F8FAFC] border border-gray-200 rounded-2xl p-8 shadow-sm">
          <h3 className="text-2xl font-bold text-[#01255C] mb-4">
            Looking for a Tuition Centre in Tuticorin?
          </h3>
          <p className="text-gray-700 text-sm leading-relaxed mb-6">
            Finding the right tuition centre in Tuticorin (Thoothukudi) can make a difference in a student&apos;s academic journey. If you are a parent looking for tuition classes in Tuticorin for your child, get in touch with us to learn more about our classes, timings and admissions.
          </p>
          <div className="flex flex-col gap-3 text-sm text-gray-800 font-medium mb-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#01255C]">location_on</span>
              <span>Tuticorin / Thoothukudi, Tamil Nadu</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#01255C]">call</span>
              <a href="tel:+918940868181" className="hover:text-[#01255C]">+91 89408 68181</a>
            </div>
          </div>
          <a
            href="#enquire"
            onClick={(e) => handleSmoothScroll(e, "enquire")}
            className="block w-full text-center bg-[#01255C] text-white font-semibold py-3 px-4 rounded hover:bg-opacity-90 transition-opacity"
          >
            Enquire About Admissions
          </a>
        </div>
      </div>
    </section>
  );
}
