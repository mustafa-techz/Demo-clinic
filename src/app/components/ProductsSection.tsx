"use client";

import { motion } from "framer-motion";
import AppIcon from "../../components/ui/AppIcon";
import AppImage from "../../components/ui/AppImage";

interface Product {
  name: string;
  description: string;
  benefits: string[];
}

const PRODUCTS: Product[] = [
  {
    name: "Herbal Immunity Syrup",
    description: "A concentrated blend of traditional immune-supportive herbs designed to boost defense systems naturally.",
    benefits: ["Strengthens respiratory immunity", "Powerful antioxidant properties", "Safe for all age groups"]
  },
  {
    name: "Joint Relief Oil",
    description: "Premium therapeutic oil formulated to penetrate joints and muscles to relieve inflammation and pain.",
    benefits: ["Soothes osteoarthritis discomfort", "Relieves sciatic nerve irritation", "Enhances joint flexibility"]
  },
  {
    name: "Digestive Wellness Powder",
    description: "A classical Unani herbal formula to balance stomach enzymes, relieve gas, and detoxify the liver.",
    benefits: ["Prevents bloating and acidity", "Supports smooth bowel regulation", "Regulates digestive fire (Hazm)"]
  },
  {
    name: "Hair Care Oil",
    description: "Enriched with Unani cold-pressed herbal oils to nourish follicles, prevent dandruff, and promote growth.",
    benefits: ["Controls excessive hair fall", "Eliminates scalp dryness", "Retains natural hair sheen"]
  },
  {
    name: "Women's Wellness Tonic",
    description: "A gentle daily herbal tonic supporting female reproductive systems and general energy levels.",
    benefits: ["Balances hormones naturally", "Eases menstrual discomfort", "Combats chronic fatigue"]
  },
  {
    name: "General Health Tonic",
    description: "Vitalizing tonic rich in natural bio-active compounds to boost stamina, memory, and general health.",
    benefits: ["Rejuvenates cells & tissues", "Improves cognitive clarity", "Enhances daily stamina"]
  }
];

export default function ProductsSection() {
  const getWhatsAppLink = (productName: string) => {
    const baseText = `Hello Doctor,

I am interested in learning more about ${productName}.

Please share details regarding benefits, usage, availability, and pricing.

Thank you.`;

    const encodedText = encodeURIComponent(baseText);
    return `https://wa.me/919030417500?text=${encodedText}`;
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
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
        stiffness: 80,
        damping: 18
      }
    }
  };

  return (
    <section id="products" className="py-24 sm:py-32 bg-background-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10">
            <AppIcon name="leaf" className="text-brand-primary" size={12} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary">
              Apothecary & Products
            </span>
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-heading-color leading-tight">
            Featured Herbal Formulations
          </h2>
          <p className="text-sm sm:text-base text-body-text/80 leading-relaxed font-sans">
            Our clinic prepares traditional, chemical-free Unani formulas following strict classical standards. Inquiry leads directly to WhatsApp.
          </p>
        </div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {PRODUCTS.map((product, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="flex flex-col justify-between rounded-2xl bg-white border border-brand-primary/5 overflow-hidden shadow-sm hover:shadow-md hover:border-brand-primary/10 transition-all duration-300"
            >
              <div>
                {/* Product Image Wrapper */}
                <div className="aspect-[4/3] w-full relative overflow-hidden bg-background-primary border-b border-brand-primary/5">
                  <AppImage
                    src="/assets/images/no_image.png"
                    alt={product.name}
                    fill
                    className="object-cover scale-90 group-hover:scale-95 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-brand-primary text-white text-[9px] font-bold uppercase tracking-wider">
                    Unani Medicine
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 space-y-4">
                  <h3 className="font-serif font-bold text-lg text-heading-color tracking-wide">
                    {product.name}
                  </h3>
                  <p className="text-xs text-body-text/80 leading-relaxed font-sans">
                    {product.description}
                  </p>
                  
                  {/* Benefits */}
                  <div className="space-y-2 pt-2 border-t border-brand-primary/5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary">Key Benefits</p>
                    <ul className="space-y-1">
                      {product.benefits.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-center gap-2 text-xs text-body-text/85">
                          <AppIcon name="check" className="text-brand-primary shrink-0" size={12} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Get Details Button */}
              <div className="p-6 pt-0">
                <a
                  href={getWhatsAppLink(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold uppercase tracking-wider shadow-sm hover:shadow transition-all duration-300"
                >
                  <AppIcon name="whatsapp" size={16} />
                  Get Details via WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
