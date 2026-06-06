"use client";

import { motion } from "framer-motion";
import AppIcon, { IconName } from "../../components/ui/AppIcon";

interface Treatment {
  title: string;
  description: string;
  icon: IconName;
  details: string;
}

const TREATMENTS: Treatment[] = [
  {
    title: "Joint Pain Treatment",
    description: "Holistic healing for arthritis, gout, back pain, and sciatica.",
    icon: "activity",
    details: "Using natural anti-inflammatory oils, herbal compress therapies, and specialized regimens to restore mobility and relieve joint pain without side effects."
  },
  {
    title: "Kidney Disorders",
    description: "Natural support for kidney stones, urinary tract infections, and renal care.",
    icon: "droplet",
    details: "Unani formulations that aid in dissolving kidney stones naturally, boosting filtration capacity, and relieving persistent urinary blockages."
  },
  {
    title: "Skin Problems",
    description: "Effective treatment for eczema, psoriasis, acne, and blood purification.",
    icon: "sparkles",
    details: "Utilizing blood-purifying herbal decoctions and soothing local applications to treat root-level impurities and promote natural skin health."
  },
  {
    title: "Digestive Issues",
    description: "Regulate acidity, indigestion, IBS, and chronic liver detoxification.",
    icon: "flower",
    details: "Restoring digestive fire (Hazm) with herbal elixirs, addressing acidity, gas, constipation, and optimizing metabolic functions."
  },
  {
    title: "Diabetes Support",
    description: "Natural management of blood sugar levels and prevention of complications.",
    icon: "stethoscope",
    details: "Supporting insulin sensitivity and protecting nervous system health through traditional Unani herbs and strict dietary guides."
  },
  {
    title: "Women's Health",
    description: "Natural remedies for PCOD, thyroid, and menstrual irregularities.",
    icon: "heart",
    details: "Gentle, non-hormonal herbal therapies formulated to restore balance, support ovarian health, and relieve painful periods."
  },
  {
    title: "Men's Health",
    description: "Support general vitality, stamina, and nervous system strength.",
    icon: "shield",
    details: "Formulations targeting fatigue, performance issues, and general wellness, ensuring structural and energetic balance."
  },
  {
    title: "General Wellness",
    description: "Customized detox plans, weight management, and immunity boosters.",
    icon: "leaf",
    details: "Complete body purification (Tanqiya) and tissue rejuvenation to build defense mechanisms and long-lasting vitality."
  }
];

export default function TreatmentsSection() {
  const handleLearnMore = (treatmentTitle: string) => {
    // Scroll to appointment section
    const element = document.getElementById("appointment");
    if (element) {
      const offset = element.offsetTop - 80;
      window.scrollTo({
        top: offset,
        behavior: "smooth"
      });
      
      // Dispatch a custom event to pre-fill the form
      const event = new CustomEvent("select-treatment", { detail: treatmentTitle });
      window.dispatchEvent(event);
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 18
      }
    }
  };

  return (
    <section id="treatments" className="py-24 sm:py-32 bg-background-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10">
            <AppIcon name="stethoscope" className="text-brand-primary" size={12} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary">
              Specialized Care
            </span>
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-heading-color leading-tight">
            Our Traditional Treatments
          </h2>
          <p className="text-sm sm:text-base text-body-text/80 leading-relaxed font-sans">
            We target the root cause of chronic illnesses using individualized diagnostic approaches and clinically proven Unani methodologies.
          </p>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {TREATMENTS.map((treatment, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="group relative flex flex-col justify-between p-8 rounded-2xl bg-white border border-brand-primary/5 hover-glow shadow-sm h-full"
            >
              <div>
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-xl bg-brand-primary/5 text-brand-primary flex items-center justify-center mb-6 group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
                  <AppIcon name={treatment.icon} size={22} />
                </div>

                <h3 className="font-serif font-bold text-lg text-heading-color mb-3 tracking-wide leading-snug">
                  {treatment.title}
                </h3>
                
                <p className="text-xs text-body-text/85 leading-relaxed font-sans mb-4">
                  {treatment.description}
                </p>
                
                <p className="text-[11px] text-body-text/70 leading-relaxed font-sans hidden group-hover:block border-t border-brand-primary/5 pt-4 transition-all duration-500">
                  {treatment.details}
                </p>
              </div>

              <button
                onClick={() => handleLearnMore(treatment.title)}
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-primary hover:text-brand-secondary mt-6 transition-colors duration-200 cursor-pointer pt-2"
              >
                Learn More
                <AppIcon name="chevronRight" size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
