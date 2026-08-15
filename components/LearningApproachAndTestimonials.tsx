"use client";

import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";

export default function LearningApproachAndTestimonials() {
  const steps = [
    {
      number: "01 - Understand",
      icon: "search",
      iconBg: "bg-white text-[#01255C]",
      description: "Build a clear understanding of important concepts and fundamentals."
    },
    {
      number: "02 - Practice",
      icon: "edit_note",
      iconBg: "bg-[#E89B09] text-white",
      description: "Strengthen learning through regular exercises, revision and practice."
    },
    {
      number: "03 - Assess",
      icon: "fact_check",
      iconBg: "bg-white text-[#01255C]",
      description: "Use regular tests and assessments to measure progress and identify areas that need attention."
    },
    {
      number: "04 - Improve",
      icon: "insights",
      iconBg: "bg-[#E89B09] text-white",
      description: "Provide focused guidance to help students overcome difficulties and improve their academic performance."
    }
  ];

  return (
    <>
      {/* Our Learning Approach Section */}
      <section className="py-20 bg-[#01255C] text-white" id="learning-approach">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <h2 className="text-3xl font-bold mb-12 text-center uppercase tracking-wider">
            Our Learning Approach
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 relative">
            {steps.map((step, index) => {
              const delays = ["delay-100", "delay-200", "delay-300", "delay-400"];
              return (
                <div 
                  key={index} 
                  className={`group flex flex-col items-center text-center z-10 transition-all duration-300 hover:-translate-y-2 p-6 rounded-2xl hover:bg-white/5 cursor-pointer animate-fade-in-up ${delays[index]}`}
                >
                  <div className={`w-20 h-20 rounded-full ${step.iconBg} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300`}>
                    <span className="material-symbols-outlined text-3xl">{step.icon}</span>
                  </div>
                  <h4 className="font-semibold text-sm mb-2 uppercase tracking-wide">{step.number}</h4>
                  <p className="text-sm text-white/80 group-hover:text-white transition-colors duration-300">{step.description}</p>
                </div>
              );
            })}
            {/* Connecting line on desktop */}
            <div className="hidden md:block absolute top-16 left-20 right-20 h-0.5 animate-flow-line z-0"></div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background" id="testimonials">
        <div className="max-w-7xl mx-auto px-4 md:px-12 mb-8">
          <span className="block text-center text-[#E89B09] font-semibold text-sm uppercase tracking-wider mb-2">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#01255C] text-center uppercase tracking-wider">
            What Parents in Tuticorin Say
          </h2>
        </div>
        <StaggerTestimonials />
      </section>
    </>
  );
}
