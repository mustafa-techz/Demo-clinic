"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AppIcon from "../../components/ui/AppIcon";

const TREATMENTS_LIST = [
  "Joint Pain Treatment",
  "Kidney Disorders",
  "Skin Problems",
  "Digestive Issues",
  "Diabetes Support",
  "Women's Health",
  "Men's Health",
  "General Wellness"
];

export default function AppointmentSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    treatment: "",
    date: "",
    message: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Pre-fill selection based on custom events from TreatmentsSection
  useEffect(() => {
    const handleSelectTreatment = (e: Event) => {
      const treatmentTitle = (e as CustomEvent).detail;
      if (TREATMENTS_LIST.includes(treatmentTitle)) {
        setFormData((prev) => ({ ...prev, treatment: treatmentTitle }));
      }
    };

    window.addEventListener("select-treatment", handleSelectTreatment);
    return () => window.removeEventListener("select-treatment", handleSelectTreatment);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required";
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid phone number";
    }
    if (!formData.treatment) newErrors.treatment = "Please select a treatment";
    if (!formData.date) newErrors.date = "Please select a preferred date";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API call for premium UI experience
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const handleWhatsAppConfirm = () => {
    const text = `Hello Raheem Unani Clinic,

I have submitted an appointment request:
- Name: ${formData.fullName}
- Phone: ${formData.phone}
- Treatment: ${formData.treatment}
- Preferred Date: ${formData.date}
${formData.message ? `- Note: ${formData.message}` : ""}

Please confirm my booking. Thank you.`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/919030417500?text=${encodedText}`, "_blank");
  };

  const handleBackToHome = () => {
    setFormData({
      fullName: "",
      phone: "",
      treatment: "",
      date: "",
      message: ""
    });
    setIsSuccess(false);
    
    const element = document.getElementById("home");
    if (element) {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="appointment" className="py-24 sm:py-32 bg-background-primary relative overflow-hidden">
      {/* Background glow overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-primary/3 blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10">
            <AppIcon name="calendar" className="text-brand-primary" size={12} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary">
              Direct Booking
            </span>
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-heading-color leading-tight">
            Schedule Your Consultation
          </h2>
          <p className="text-xs sm:text-sm text-body-text/80 leading-relaxed max-w-xl mx-auto font-sans">
            Book an appointment with Dr. Khalid Khan. We will contact you shortly to confirm your slot.
          </p>
        </div>

        {/* Glass Card Form */}
        <div className="glass-card rounded-3xl p-8 sm:p-12">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmit}
                className="space-y-6"
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-brand-secondary">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Mohammad Ali"
                      className={`w-full px-4 py-3 rounded-xl bg-white/50 border ${
                        errors.fullName ? "border-red-400" : "border-brand-primary/10"
                      } focus:border-brand-primary focus:bg-white text-sm outline-none transition-all duration-300 font-sans text-heading-color`}
                    />
                    {errors.fullName && <p className="text-[11px] text-red-500 font-medium">{errors.fullName}</p>}
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-brand-secondary">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98765 43210"
                      className={`w-full px-4 py-3 rounded-xl bg-white/50 border ${
                        errors.phone ? "border-red-400" : "border-brand-primary/10"
                      } focus:border-brand-primary focus:bg-white text-sm outline-none transition-all duration-300 font-sans text-heading-color`}
                    />
                    {errors.phone && <p className="text-[11px] text-red-500 font-medium">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Treatment Needed */}
                  <div className="space-y-2">
                    <label htmlFor="treatment" className="block text-xs font-bold uppercase tracking-wider text-brand-secondary">
                      Treatment Required
                    </label>
                    <select
                      id="treatment"
                      name="treatment"
                      value={formData.treatment}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl bg-white/50 border ${
                        errors.treatment ? "border-red-400" : "border-brand-primary/10"
                      } focus:border-brand-primary focus:bg-white text-sm outline-none transition-all duration-300 font-sans text-heading-color cursor-pointer appearance-none`}
                    >
                      <option value="">Select treatment type</option>
                      {TREATMENTS_LIST.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    {errors.treatment && <p className="text-[11px] text-red-500 font-medium">{errors.treatment}</p>}
                  </div>

                  {/* Preferred Date */}
                  <div className="space-y-2">
                    <label htmlFor="date" className="block text-xs font-bold uppercase tracking-wider text-brand-secondary">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl bg-white/50 border ${
                        errors.date ? "border-red-400" : "border-brand-primary/10"
                      } focus:border-brand-primary focus:bg-white text-sm outline-none transition-all duration-300 font-sans text-heading-color cursor-pointer`}
                    />
                    {errors.date && <p className="text-[11px] text-red-500 font-medium">{errors.date}</p>}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-brand-secondary">
                    Message / Symptoms (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Briefly describe your symptoms or medical query..."
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-brand-primary/10 focus:border-brand-primary focus:bg-white text-sm outline-none transition-all duration-300 font-sans text-heading-color resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg shadow-brand-primary/10 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      <span>Processing Booking...</span>
                    </>
                  ) : (
                    <>
                      <AppIcon name="calendar" size={16} />
                      <span>Request Appointment</span>
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-8 py-6"
              >
                {/* Check Animation */}
                <div className="mx-auto w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  >
                    <AppIcon name="check" size={32} />
                  </motion.div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-serif font-bold text-2xl text-heading-color">
                    Booking Request Received!
                  </h3>
                  <p className="text-xs sm:text-sm text-body-text/85 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-bold text-heading-color">{formData.fullName}</span>. Your slot request for <span className="font-bold text-heading-color">{formData.treatment}</span> has been logged.
                  </p>
                </div>

                {/* Interactive CTAs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl mx-auto pt-4">
                  <button
                    onClick={handleWhatsAppConfirm}
                    className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider shadow-sm hover:shadow hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                  >
                    <AppIcon name="whatsapp" size={16} />
                    Confirm via WhatsApp
                  </button>

                  <a
                    href="tel:+919030417500"
                    className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border border-brand-primary/20 text-brand-primary text-xs font-bold uppercase tracking-wider hover:bg-brand-primary/5 hover:scale-[1.02] transition-all duration-300"
                  >
                    <AppIcon name="phone" size={16} />
                    Call Clinic Now
                  </a>

                  <button
                    onClick={handleBackToHome}
                    className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border border-brand-primary/10 text-body-text text-xs font-bold uppercase tracking-wider hover:bg-white hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                  >
                    Back to Home
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
