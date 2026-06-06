"use client";

import { motion } from "framer-motion";
import AppIcon from "../../components/ui/AppIcon";

export default function ContactSection() {
  const whatsAppLink = "https://wa.me/919030417500?text=Hello%20Raheem%20Unani%20Clinic%2C%20I%20would%20like%20to%20inquire%20about%20your%20treatments.";
  const phoneLink = "tel:+919030417500";
  const directionsLink = "https://www.google.com/maps/dir/?api=1&destination=Raheem+Unani+Clinic+Toli+Chowki+Hyderabad";
  
  // Custom Google Maps iframe src for Tolichowki, Hyderabad
  const mapEmbedSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.5614917546647!2d78.40698187595304!3d17.39922950204739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97abc5a557b7%3A0xe54e6378e90c744f!2sTolichowki%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1717672200000!5m2!1sen!2sin";

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 85,
        damping: 18
      }
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column - Details */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10">
                <AppIcon name="mapPin" className="text-brand-primary" size={12} />
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary">
                  Reach Out
                </span>
              </div>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl text-heading-color leading-tight">
                Visit Our Hyderabad Clinic
              </h2>
              <p className="text-xs sm:text-sm text-body-text/80 leading-relaxed font-sans">
                Our clinic is fully equipped to provide complete outpatient care, herbal therapy consultations, and diagnostic evaluations.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-4 pt-4">
              {/* Address Card */}
              <motion.div variants={itemVariants} className="flex gap-4 p-5 rounded-2xl bg-background-primary/40 border border-brand-primary/5 hover:bg-white hover:shadow-sm transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-brand-primary/5 text-brand-primary flex items-center justify-center shrink-0">
                  <AppIcon name="mapPin" size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-secondary">Address</h4>
                  <p className="text-sm font-semibold text-heading-color mt-1">Toli Chowki, Hyderabad, Telangana</p>
                </div>
              </motion.div>

              {/* Phone Card */}
              <motion.div variants={itemVariants} className="flex gap-4 p-5 rounded-2xl bg-background-primary/40 border border-brand-primary/5 hover:bg-white hover:shadow-sm transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-brand-primary/5 text-brand-primary flex items-center justify-center shrink-0">
                  <AppIcon name="phone" size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-secondary">Phone Support</h4>
                  <a href="tel:+919030417500" className="text-sm font-semibold text-heading-color hover:text-brand-primary mt-1 block transition-colors">
                    +91 90304 17500
                  </a>
                </div>
              </motion.div>

              {/* Hours Card */}
              <motion.div variants={itemVariants} className="flex gap-4 p-5 rounded-2xl bg-background-primary/40 border border-brand-primary/5 hover:bg-white hover:shadow-sm transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-brand-primary/5 text-brand-primary flex items-center justify-center shrink-0">
                  <AppIcon name="clock" size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-secondary">Business Hours</h4>
                  <p className="text-sm font-semibold text-heading-color mt-1">Open 24 Hours (Daily)</p>
                </div>
              </motion.div>
            </div>

            {/* Quick Action CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 pt-4 border-t border-brand-primary/5">
              <a
                href={phoneLink}
                className="flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-brand-primary hover:bg-brand-secondary transition-all duration-300 shadow-md shadow-brand-primary/10 cursor-pointer"
              >
                <AppIcon name="phone" size={14} />
                Call Now
              </a>

              <a
                href={whatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-brand-primary hover:text-white border border-brand-primary/15 hover:border-brand-primary bg-transparent hover:bg-brand-primary transition-all duration-300 shadow-sm cursor-pointer"
              >
                <AppIcon name="whatsapp" size={14} />
                WhatsApp
              </a>

              <a
                href={directionsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-body-text hover:text-brand-primary hover:bg-background-primary/10 border border-transparent hover:border-brand-primary/5 bg-transparent transition-all duration-300 cursor-pointer"
              >
                <AppIcon name="mapPin" size={14} />
                Get Directions
              </a>
            </motion.div>

          </motion.div>

          {/* Right Column - Map Embed */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 relative w-full aspect-video sm:aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-brand-primary/5"
          >
            <iframe
              src={mapEmbedSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Raheem Unani Clinic Location Map"
              className="grayscale-[20%] contrast-[110%] saturate-[90%]"
            />
          </motion.div>

        </div>

      </div>
    </section>
  );
}
