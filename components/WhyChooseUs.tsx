"use client";

export default function WhyChooseUs() {
  const points = [
    {
      title: "Individual Attention",
      icon: "groups",
      iconClass: "text-primary",
      description: "Personalised guidance based on each student's learning needs."
    },
    {
      title: "All Subjects",
      icon: "menu_book",
      iconClass: "brand-gold-text",
      description: "Complete academic support across all major school subjects."
    },
    {
      title: "Regular Tests",
      icon: "assignment_turned_in",
      iconClass: "text-primary",
      description: "Regular assessments to track progress and improve performance."
    },
    {
      title: "Strong Concepts",
      icon: "lightbulb",
      iconClass: "brand-gold-text",
      description: "Focus on understanding core concepts rather than just memorising."
    },
    {
      title: "Personalised Learning",
      icon: "person_search",
      iconClass: "text-primary",
      description: "Teaching approaches adapted to match each student's unique level."
    },
    {
      title: "Better Results",
      icon: "trending_up",
      iconClass: "brand-gold-text",
      description: "Consistent practice and guidance to improve overall academic results."
    }
  ];

  return (
    <>
      <div id="about" className="scroll-mt-24" />
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" id="why-us">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
            WHY CHOOSE RAJI TUITION CENTRE?
          </h2>
          <div className="w-24 h-1 brand-gold-bg mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((pt, index) => (
            <div 
              key={index} 
              className="group flex flex-col items-center text-center p-6 hover:-translate-y-1 transition-all duration-300 ease-in-out"
            >
              <span className={`material-symbols-outlined ${pt.iconClass} text-5xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {pt.icon}
              </span>
              <h4 className="font-headline-md text-[20px] text-primary mb-2">
                {pt.title}
              </h4>
              <p className="font-body-md text-on-surface-variant">
                {pt.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
