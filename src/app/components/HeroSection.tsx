"use client";

import { motion } from "framer-motion";
import AppIcon from "../../components/ui/AppIcon";
import AppImage from "../../components/ui/AppImage";

export default function HeroSection() {
  const whatsAppLink = "https://wa.me/919030417500?text=Hello%20Raheem%20Unani%20Clinic%2C%20I%20would%20like%20to%20inquire%20about%20your%20treatments.";
  const phoneLink = "tel:+919030417500";

  const handleBookClick = () => {
    const element = document.getElementById("appointment");
    if (element) {
      const offset = element.offsetTop - 80;
      window.scrollTo({
        top: offset,
        behavior: "smooth"
      });
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 20
      }
    }
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 120,
        damping: 15
      }
    }
  };

  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut" as const
      }
    }
  };

  const floatingOppositeVariants = {
    animate: {
      y: [0, 10, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut" as const,
        delay: 1
      }
    }
  };

  const trustBarVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.2,
        duration: 0.8,
        ease: "easeOut" as const
      }
    }
  };

  const trustBadges = [
    { text: "Open 24 Hours", icon: "clock" as const },
    { text: "Hyderabad Location", icon: "mapPin" as const },
    { text: "Trusted Care", icon: "shield" as const },
    { text: "Patient Focused", icon: "heart" as const }
  ];

  const trustBarItems = [
    { text: "4.7 Rating", icon: "star" as const, prefix: "⭐" },
    { text: "Hyderabad", icon: "mapPin" as const },
    { text: "Open 24 Hours", icon: "clock" as const },
    { text: "Natural Treatment", icon: "leaf" as const },
    { text: "WhatsApp Support", icon: "whatsapp" as const }
  ];

  return (
    <section id="home" className="relative min-h-screen pt-24 pb-12 flex flex-col justify-between overflow-hidden bg-background-primary">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-brand-primary/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-brand-accent/4 blur-[130px] pointer-events-none" />
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow flex items-center py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
          
          {/* Left Column (Text & CTAs) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-8 text-left z-10"
          >
            {/* Tagline Badge */}
            <motion.div variants={badgeVariants} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-primary/5 border border-brand-primary/10">
              <AppIcon name="leaf" className="text-brand-primary animate-pulse" size={14} />
              <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-brand-secondary">
                Trusted Unani & Islamic Medicine in Hyderabad
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-heading-color leading-[1.15]"
            >
              Raheem Unani Clinic Natural Healing Through <span className="text-brand-primary font-normal italic">Trusted Unani</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="font-sans text-base sm:text-lg text-body-text/90 max-w-xl leading-relaxed"
            >
              Helping patients achieve long-term wellness through personalized Unani treatments and compassionate healthcare.
            </motion.p>

            {/* Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={handleBookClick}
                className="px-7 py-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-brand-primary hover:bg-brand-secondary transition-all duration-300 shadow-md hover:shadow-lg shadow-brand-primary/10 cursor-pointer"
              >
                Book Appointment
              </button>
              
              <a
                href={whatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-4 rounded-xl text-xs font-bold uppercase tracking-wider text-brand-primary hover:text-white border border-brand-primary/15 hover:border-brand-primary bg-transparent hover:bg-brand-primary transition-all duration-300 shadow-sm"
              >
                <AppIcon name="whatsapp" size={16} />
                WhatsApp Now
              </a>

              <a
                href={phoneLink}
                className="flex items-center gap-2 px-6 py-4 rounded-xl text-xs font-bold uppercase tracking-wider text-body-text hover:text-brand-primary hover:bg-white border border-transparent hover:border-brand-primary/10 bg-transparent transition-all duration-300"
              >
                <AppIcon name="phone" size={16} />
                Call Now
              </a>
            </motion.div>

            {/* Key Badges */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-brand-primary/5"
            >
              {trustBadges.map((badge, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-medium text-body-text/85">
                  <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-white border border-brand-primary/5 text-brand-primary shadow-sm">
                    <AppIcon name={badge.icon} size={14} />
                  </div>
                  <span>{badge.text}</span>
                </div>
              ))}
            </motion.div>

          </motion.div>

          {/* Right Column (Doctor Photo & Floating Cards) */}
          <div className="lg:col-span-5 relative flex justify-center items-center mt-8 lg:mt-0">
            {/* Background Blob/Circle */}
            <div className="absolute w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full bg-brand-primary/5 pointer-events-none" />

            {/* Doctor Image Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative w-[280px] h-[350px] sm:w-[350px] sm:h-[430px] rounded-3xl overflow-hidden shadow-2xl premium-shadow border border-brand-primary/10 z-10"
            >
              <AppImage
                src="/assets/images/image-1780746104055.png"
                alt="Dr. Khalid Khan - Unani Specialist"
                fill
                priority
                className="object-cover"
              />
            </motion.div>

            {/* Rating Badge (Floating Top Right) */}
            <motion.div
              variants={floatingVariants}
              animate="animate"
              className="absolute -top-4 -right-2 sm:right-0 glass-card p-4 rounded-2xl flex items-center gap-3 z-20"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-primary/5 flex items-center justify-center text-brand-primary">
                <AppIcon name="star" size={20} className="fill-brand-primary" />
              </div>
              <div>
                <p className="text-xs text-body-text/70 font-medium leading-none">Google Reviews</p>
                <p className="text-base font-bold text-heading-color mt-1">4.7 Rating</p>
              </div>
            </motion.div>

            {/* Experience Card (Floating Bottom Left) */}
            <motion.div
              variants={floatingOppositeVariants}
              animate="animate"
              className="absolute -bottom-4 -left-2 sm:left-0 glass-card p-4 rounded-2xl flex items-center gap-3 z-20"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-primary/5 flex items-center justify-center text-brand-primary">
                <AppIcon name="stethoscope" size={20} />
              </div>
              <div>
                <p className="text-xs text-body-text/70 font-medium leading-none">Experience</p>
                <p className="text-base font-bold text-heading-color mt-1">15+ Years</p>
              </div>
            </motion.div>

          </div>

        </div>
      </div>

      {/* Trust Bar */}
      <motion.div
        variants={trustBarVariants}
        initial="hidden"
        animate="visible"
        className="w-full bg-white/40 backdrop-blur-md border-y border-brand-primary/5 py-5 mt-8 z-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-6 lg:gap-8">
            {trustBarItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-heading-color">
                {item.prefix ? (
                  <span className="text-base shrink-0">{item.prefix}</span>
                ) : (
                  <AppIcon name={item.icon} className="text-brand-primary shrink-0" size={16} />
                )}
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

    </section>
  );
}
