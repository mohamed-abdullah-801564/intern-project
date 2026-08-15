"use client";

export default function Classes() {
  const classesList = [
    {
      standards: "LKG – 5th Standard",
      icon: "child_care",
      iconBg: "brand-gold-bg",
      description: "Early foundational learning. Build strong fundamentals through simple and engaging learning."
    },
    {
      standards: "6th – 8th Standard",
      icon: "local_library",
      iconBg: "brand-navy-bg",
      description: "Strengthen core concepts and develop consistent study habits for middle school."
    },
    {
      standards: "9th – 10th Standard",
      icon: "school",
      iconBg: "brand-gold-bg",
      description: "Focused academic support, regular practice and 10th Standard board examination preparation."
    },
    {
      standards: "11th – 12th Standard",
      icon: "workspace_premium",
      iconBg: "brand-navy-bg",
      description: "Subject-focused guidance and consistent preparation for higher secondary and 12th Standard."
    }
  ];

  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-low border-y border-outline-variant" id="classes">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
            TUITION CLASSES FROM LKG TO 12TH STANDARD
          </h2>
          <div className="w-24 h-1 brand-gold-bg mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {classesList.map((item, index) => (
            <div 
              key={index} 
              className="bg-surface rounded-xl border border-outline-variant p-8 flex flex-col items-center text-center shadow-sm hover:shadow-md hover:border-primary/30 hover:-translate-y-1.5 transition-all duration-300 ease-in-out"
            >
              <div className={`w-20 h-20 rounded-full ${item.iconBg} flex items-center justify-center text-on-primary mb-6`}>
                <span className="material-symbols-outlined text-4xl">{item.icon}</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary mb-3">
                {item.standards}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
