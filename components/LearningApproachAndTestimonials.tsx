"use client";

import { useState } from "react";

const testimonials = [
  {
    quote: "A great place for my child to learn. The individual attention and regular tests have helped my son understand concepts much better. We are happy with his progress.",
    name: "S. Karthik",
    role: "Parent of 8th Standard Student, Tuticorin"
  },
  {
    quote: "Strong focus on concepts and practice. The teaching approach is simple and easy to understand. My daughter has become more confident in her studies.",
    name: "Priya Raj",
    role: "Parent of 10th Standard Student, Thoothukudi"
  },
  {
    quote: "Very supportive learning environment. We were looking for personalised attention for our son, and Raji Tuition Centre has been a good choice.",
    name: "M. Saravanan",
    role: "Parent of 6th Standard Student, Tuticorin"
  },
  {
    quote: "Good academic guidance. The regular assessments help us understand our child's progress. We appreciate the consistent support given to students.",
    name: "J. Meena",
    role: "Parent of 12th Standard Student, Thoothukudi"
  }
];

export default function LearningApproachAndTestimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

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
    <section className="py-20 px-4 md:px-12 bg-[#01255C] text-white" id="testimonials">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Learning Approach */}
        <div className="lg:col-span-8">
          <h2 className="text-3xl font-bold mb-12">OUR LEARNING APPROACH</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 relative">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center z-10">
                <div className={`w-20 h-20 rounded-full ${step.iconBg} flex items-center justify-center mb-4 shadow`}>
                  <span className="material-symbols-outlined text-3xl">{step.icon}</span>
                </div>
                <h4 className="font-semibold text-sm mb-2 uppercase">{step.number}</h4>
                <p className="text-sm text-white/80">{step.description}</p>
              </div>
            ))}
            <div className="hidden md:block absolute top-10 left-10 right-10 h-0.5 bg-white/20 z-0"></div>
          </div>
        </div>

        {/* Right: Testimonials Panel */}
        <div className="lg:col-span-4 bg-white text-[#333333] rounded-xl p-8 shadow-md relative">
          <h3 className="text-xl font-bold text-[#01255C] mb-4">WHAT PARENTS IN TUTICORIN SAY</h3>
          <div className="flex gap-1 mb-4 text-[#E89B09]">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="material-symbols-outlined fill text-xl">star</span>
            ))}
          </div>

          <p className="text-sm text-gray-700 italic min-h-[90px] mb-6">
            &ldquo;{testimonials[currentTestimonial].quote}&rdquo;
          </p>
          <div className="font-bold text-sm text-[#01255C]">{testimonials[currentTestimonial].name}</div>
          <div className="text-xs text-gray-500 mb-6">{testimonials[currentTestimonial].role}</div>

          {/* Dots Indicator */}
          <div className="flex gap-2 justify-center">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentTestimonial(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentTestimonial === idx ? "bg-[#01255C] w-6" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
