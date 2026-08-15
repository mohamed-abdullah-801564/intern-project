"use client";

import React, { useState } from "react";

interface FormData {
  parentName: string;
  studentName: string;
  studentClass: string;
  phoneNumber: string;
  whatsAppNumber: string;
  preferredTime: string;
  message: string;
}

interface FormErrors {
  parentName?: string;
  studentName?: string;
  studentClass?: string;
  phoneNumber?: string;
  whatsAppNumber?: string;
}

export default function AdmissionsEnquiry() {
  const [formData, setFormData] = useState<FormData>({
    parentName: "",
    studentName: "",
    studentClass: "",
    phoneNumber: "",
    whatsAppNumber: "",
    preferredTime: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.parentName.trim()) {
      newErrors.parentName = "Parent name is required";
    }
    if (!formData.studentName.trim()) {
      newErrors.studentName = "Student name is required";
    }
    if (!formData.studentClass) {
      newErrors.studentClass = "Please select a standard";
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    const cleanPhone = formData.phoneNumber.replace(/\s+/g, "");
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!phoneRegex.test(cleanPhone)) {
      newErrors.phoneNumber = "Enter a valid 10-digit phone number";
    }

    if (formData.whatsAppNumber.trim()) {
      const cleanWA = formData.whatsAppNumber.replace(/\s+/g, "");
      if (!phoneRegex.test(cleanWA)) {
        newErrors.whatsAppNumber = "Enter a valid 10-digit WhatsApp number";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setIsSuccess(true);

      // Confetti burst
      try {
        const confettiModule = await import("canvas-confetti");
        confettiModule.default({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.log("Confetti trigger failed:", err);
      }

      setFormData({
        parentName: "",
        studentName: "",
        studentClass: "",
        phoneNumber: "",
        whatsAppNumber: "",
        preferredTime: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" id="enquire">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Info & Quick Action Panel */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Timing & Location Info */}
          <div className="bg-surface-container-low border border-outline-variant rounded-xl p-8 shadow-sm hover:shadow-md hover:border-primary/20 hover:-translate-y-0.5 transition-all duration-300 ease-in-out">
            <h3 className="font-headline-md text-[20px] text-primary mb-6 uppercase">
              Admissions Are Open!
            </h3>
            <p className="font-body-md text-on-surface-variant mb-8">
              Give your child the right guidance and build a strong academic foundation for the future.
            </p>
            
            <div className="flex flex-col gap-6">
              <div className="flex gap-4 items-start">
                <span className="material-symbols-outlined text-primary text-2xl mt-1">school</span>
                <div>
                  <div className="font-label-md text-label-md text-primary">CLASSES</div>
                  <div className="font-body-md text-on-surface-variant">LKG to 12th Standard</div>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <span className="material-symbols-outlined text-primary text-2xl mt-1">schedule</span>
                <div>
                  <div className="font-label-md text-label-md text-primary">TIMING</div>
                  <div className="font-body-md text-on-surface-variant">5:30 PM – 9:00 PM</div>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <span className="material-symbols-outlined text-primary text-2xl mt-1">location_on</span>
                <div>
                  <div className="font-label-md text-label-md text-primary">LOCATION</div>
                  <div className="font-body-md text-on-surface-variant">Tuticorin / Thoothukudi, Tamil Nadu</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Action Box */}
          <div className="bg-primary-fixed-dim/20 border border-outline-variant rounded-xl p-8 shadow-sm hover:shadow-md hover:border-primary/20 hover:-translate-y-0.5 transition-all duration-300 ease-in-out">
            <h4 className="font-headline-md text-[18px] text-primary mb-4">
              Have questions about admissions or classes? Contact us today!
            </h4>
            <div className="flex flex-col gap-3">
              <a 
                className="brand-navy-bg text-on-primary font-label-md text-label-md py-3 px-4 rounded text-center flex items-center justify-center gap-2 hover:opacity-90" 
                href="tel:+918940868181"
              >
                <span className="material-symbols-outlined">call</span> CALL NOW
              </a>
              <a 
                className="bg-[#25D366] text-white font-label-md text-label-md py-3 px-4 rounded text-center flex items-center justify-center gap-2 hover:opacity-90" 
                href="https://wa.me/918940868181"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                WHATSAPP US
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Form Container */}
        <div className="lg:col-span-8 bg-surface border border-outline-variant rounded-xl p-8 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 ease-in-out">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-8 text-center uppercase">
            ENQUIRE ABOUT TUITION CLASSES
          </h2>

          {isSuccess && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-sm">
              <span className="font-bold">Success!</span> Your enquiry has been submitted successfully. We will contact you soon.
              <button 
                type="button" 
                onClick={() => setIsSuccess(false)}
                className="block text-xs underline font-bold mt-2 hover:text-emerald-950"
              >
                Send another enquiry
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6" noValidate>
            {/* Parent Name */}
            <div>
              <label htmlFor="parentName" className="block font-label-md text-[12px] text-on-surface-variant mb-1">
                Parent / Guardian Name <span className="text-error">*</span>
              </label>
              <input 
                type="text"
                id="parentName"
                name="parentName"
                value={formData.parentName}
                onChange={handleChange}
                disabled={isSubmitting}
                className={`w-full border border-outline-variant rounded bg-surface-container-lowest focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none px-3 py-2 text-sm ${
                  errors.parentName ? "border-rose-500 bg-rose-50/10" : ""
                }`}
                required
              />
              {errors.parentName && (
                <span className="text-rose-500 text-xs font-semibold mt-1 block">{errors.parentName}</span>
              )}
            </div>

            {/* Student Name */}
            <div>
              <label htmlFor="studentName" className="block font-label-md text-[12px] text-on-surface-variant mb-1">
                Student Name <span className="text-error">*</span>
              </label>
              <input 
                type="text"
                id="studentName"
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                disabled={isSubmitting}
                className={`w-full border border-outline-variant rounded bg-surface-container-lowest focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none px-3 py-2 text-sm ${
                  errors.studentName ? "border-rose-500 bg-rose-50/10" : ""
                }`}
                required
              />
              {errors.studentName && (
                <span className="text-rose-500 text-xs font-semibold mt-1 block">{errors.studentName}</span>
              )}
            </div>

            {/* Student Class */}
            <div>
              <label htmlFor="studentClass" className="block font-label-md text-[12px] text-on-surface-variant mb-1">
                Student Class <span className="text-error">*</span>
              </label>
              <select 
                id="studentClass"
                name="studentClass"
                value={formData.studentClass}
                onChange={handleChange}
                disabled={isSubmitting}
                className={`w-full border border-gray-300 rounded bg-white focus:border-[#01255C] focus:ring-1 focus:ring-[#01255C] outline-none px-3 py-2 text-sm ${
                  errors.studentClass ? "border-rose-500 bg-rose-50/10" : ""
                }`}
                required
              >
                <option value="">Select Class</option>
                <option value="LKG">LKG</option>
                <option value="UKG">UKG</option>
                <option value="1st Standard">1st Standard</option>
                <option value="2nd Standard">2nd Standard</option>
                <option value="3rd Standard">3rd Standard</option>
                <option value="4th Standard">4th Standard</option>
                <option value="5th Standard">5th Standard</option>
                <option value="6th Standard">6th Standard</option>
                <option value="7th Standard">7th Standard</option>
                <option value="8th Standard">8th Standard</option>
                <option value="9th Standard">9th Standard</option>
                <option value="10th Standard">10th Standard</option>
                <option value="11th Standard">11th Standard</option>
                <option value="12th Standard">12th Standard</option>
              </select>
              {errors.studentClass && (
                <span className="text-rose-500 text-xs font-semibold mt-1 block">{errors.studentClass}</span>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="phoneNumber" className="block font-label-md text-[12px] text-on-surface-variant mb-1">
                Phone Number <span className="text-error">*</span>
              </label>
              <input 
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                disabled={isSubmitting}
                className={`w-full border border-outline-variant rounded bg-surface-container-lowest focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none px-3 py-2 text-sm ${
                  errors.phoneNumber ? "border-rose-500 bg-rose-50/10" : ""
                }`}
                required
              />
              {errors.phoneNumber && (
                <span className="text-rose-500 text-xs font-semibold mt-1 block">{errors.phoneNumber}</span>
              )}
            </div>

            {/* WhatsApp Number */}
            <div>
              <label htmlFor="whatsAppNumber" className="block font-label-md text-[12px] text-on-surface-variant mb-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-[#25D366] fill">chat</span> 
                WhatsApp Number
              </label>
              <input 
                type="tel"
                id="whatsAppNumber"
                name="whatsAppNumber"
                value={formData.whatsAppNumber}
                onChange={handleChange}
                disabled={isSubmitting}
                className={`w-full border border-outline-variant rounded bg-surface-container-lowest focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none px-3 py-2 text-sm ${
                  errors.whatsAppNumber ? "border-rose-500 bg-rose-50/10" : ""
                }`}
              />
              {errors.whatsAppNumber && (
                <span className="text-rose-500 text-xs font-semibold mt-1 block">{errors.whatsAppNumber}</span>
              )}
            </div>

            {/* Preferred Contact Time */}
            <div>
              <label htmlFor="preferredTime" className="block font-label-md text-[12px] text-on-surface-variant mb-1">
                Preferred Contact Time
              </label>
              <select 
                id="preferredTime"
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full border border-outline-variant rounded bg-surface-container-lowest focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none px-3 py-2 text-sm"
              >
                <option value="">Select Time</option>
                <option value="morning">Morning</option>
                <option value="afternoon">Afternoon</option>
                <option value="evening">Evening</option>
              </select>
            </div>

            {/* Message */}
            <div className="md:col-span-2">
              <label htmlFor="message" className="block font-label-md text-[12px] text-on-surface-variant mb-1">
                Message / Requirement
              </label>
              <textarea 
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full border border-outline-variant rounded bg-surface-container-lowest focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none px-3 py-2 text-sm resize-none"
                rows={3}
              />
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2 pt-4 border-t border-outline-variant">
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full brand-navy-bg text-on-primary font-label-md text-label-md py-4 rounded hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-75 flex items-center justify-center gap-2"
              >
                {isSubmitting ? "SUBMITTING..." : "SUBMIT ENQUIRY"}
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}
