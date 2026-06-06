"use client";

import { motion } from "framer-motion";
import AppImage from "../../components/ui/AppImage";
import AppIcon from "../../components/ui/AppIcon";

export default function AboutSection() {
  const qualifications = [
    { title: "B.U.M.S", institution: "Bachelor of Unani Medicine & Surgery" },
    { title: "MD (Unani)", institution: "Specialist in Natural Herbs & Healing" },
    { title: "Islamic Medicine Specialist", institution: "Tib-e-Nabwi Formulations" },
    { title: "Registered Medical Practitioner", institution: "Telangana Medical Council" }
  ];

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }
    }
  };

  const imageRevealVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as any }
    }
  };

  return (
    <section id="about" className="py-24 sm:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column (Doctor Image with overlay) */}
          <motion.div
            variants={imageRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Soft backdrop blur card */}
            <div className="absolute -inset-4 bg-brand-primary/5 rounded-[40px] -rotate-3 scale-95 pointer-events-none" />
            
            <div className="relative w-full aspect-[4/5] rounded-[32px] overflow-hidden shadow-xl border border-brand-primary/5 bg-background-primary">
              <AppImage
                src="/assets/images/image-1780746104055.png"
                alt="Dr. Khalid Khan - Unani Specialist"
                fill
                className="object-cover"
              />
              
              {/* Glass overlay badge on the image */}
              <div className="absolute bottom-6 left-6 right-6 glass-panel p-5 rounded-2xl">
                <p className="font-serif text-lg font-bold text-heading-color leading-tight">
                  Dr. Khalid Khan
                </p>
                <p className="text-xs text-brand-primary font-semibold uppercase tracking-wider mt-1">
                  Chief Physician & Consultant
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column (Details) */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10">
                <AppIcon name="user" className="text-brand-primary" size={12} />
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary">
                  Meet the Doctor
                </span>
              </div>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl text-heading-color leading-tight">
                Pioneering Holistic Recovery with Ancient Wisdom
              </h2>
            </div>

            <p className="text-base text-body-text/90 leading-relaxed font-sans">
              Dr. Khalid Khan is a globally respected figure in Unani and Islamic medicine, based in Toli Chowki, Hyderabad. Over the past 15+ years, he has successfully treated thousands of chronic cases through herbal extractions, lifestyle rectifications, and natural diagnostics.
            </p>

            {/* Mission Statement */}
            <div className="p-6 rounded-2xl bg-background-primary border-l-4 border-brand-primary space-y-2">
              <h3 className="font-serif font-bold text-heading-color text-sm">
                Our Medical Mission
              </h3>
              <p className="text-xs text-body-text/80 leading-relaxed">
                "To restore the body's natural humors (Dam, Balgham, Safra, Sauda) to their optimal equilibrium using safe, chemical-free herbal preparations, and Islamic medicine (Tib-e-Nabwi)."
              </p>
            </div>

            {/* Qualifications Grid */}
            <div className="space-y-4">
              <h3 className="font-sans font-bold uppercase tracking-wider text-xs text-heading-color">
                Credentials & Qualifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {qualifications.map((q, idx) => (
                  <div key={idx} className="flex gap-3 items-start p-4 rounded-xl border border-brand-primary/5 hover:border-brand-primary/10 bg-background-primary/40 hover:bg-white hover:shadow-sm transition-all duration-300">
                    <div className="p-2 rounded-lg bg-brand-primary/5 text-brand-primary shrink-0">
                      <AppIcon name="check" size={14} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-heading-color leading-tight">{q.title}</p>
                      <p className="text-[11px] text-body-text/75 mt-0.5">{q.institution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
