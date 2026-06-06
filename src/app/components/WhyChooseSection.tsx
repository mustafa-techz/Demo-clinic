"use client";

import { motion } from "framer-motion";
import AppIcon, { IconName } from "../../components/ui/AppIcon";

interface Pillar {
  title: string;
  description: string;
  icon: IconName;
}

const PILLARS: Pillar[] = [
  {
    title: "Personalized Care",
    description: "Treatments are uniquely tailored to match your specific body humor (Mizaj) for deeper, customized healing.",
    icon: "user"
  },
  {
    title: "Natural Healing",
    description: "We utilize 100% chemical-free herbal extractions, minerals, and safe, traditional medicine principles.",
    icon: "leaf"
  },
  {
    title: "Trusted Treatments",
    description: "Supported by over 15+ years of verified clinical expertise and thousands of recovered patients.",
    icon: "shield"
  },
  {
    title: "Patient First Approach",
    description: "Attentive, compassionate consultation and thorough guidance throughout your recovery journey.",
    icon: "handshake"
  },
  {
    title: "Convenient Location",
    description: "Centrally based in Toli Chowki, Hyderabad, with fully accessible, modern, clean clinic amenities.",
    icon: "mapPin"
  },
  {
    title: "24 Hour Support",
    description: "Open 24 hours a day, providing constant availability for emergencies and virtual guidance.",
    icon: "clock"
  }
];

export default function WhyChooseSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 90,
        damping: 18
      }
    }
  };

  return (
    <section className="py-24 sm:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10">
            <AppIcon name="sparkles" className="text-brand-primary" size={12} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary">
              Why Choose Us
            </span>
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-heading-color leading-tight">
            Setting the Benchmark in Natural Healing
          </h2>
          <p className="text-sm sm:text-base text-body-text/80 leading-relaxed font-sans">
            Our approach blends classical Unani diagnostics with patient-centric dedication to deliver premium holistic healthcare.
          </p>
        </div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="flex items-start gap-5 p-6 rounded-2xl bg-background-primary/30 border border-brand-primary/5 hover:border-brand-primary/10 hover:bg-white hover:shadow-md transition-all duration-300 group"
            >
              {/* Icon Container */}
              <div className="p-3 rounded-xl bg-white border border-brand-primary/5 text-brand-primary shadow-sm group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300 shrink-0">
                <AppIcon name={pillar.icon} size={20} />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-serif font-bold text-base text-heading-color tracking-wide">
                  {pillar.title}
                </h3>
                <p className="text-xs text-body-text/80 leading-relaxed font-sans">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
