import React from "react";
import { Search, Heart, MessageCircle, Truck, CreditCard, RefreshCcw, Landmark, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { ORDER_STEPS, DELIVERY_REGIONS, WHATSAPP_LINK_BASE } from "../data";

interface HowToOrderProps {
  onBrowseClick: () => void;
}

export default function HowToOrder({ onBrowseClick }: HowToOrderProps) {
  const handleWhatsAppClick = () => {
    const text = encodeURIComponent("Hello! I am on the How to Order page of Ara Tote Store and I'd like to check out some bags.");
    window.open(`${WHATSAPP_LINK_BASE}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const getStepIcon = (name: string) => {
    switch (name) {
      case "Search":
        return <Search className="w-8 h-8 text-brand-amber" />;
      case "Heart":
        return <Heart className="w-8 h-8 text-brand-rust" />;
      case "MessageCircle":
        return <MessageCircle className="w-8 h-8 text-whatsapp-green fill-emerald-100" />;
      default:
        return <Search className="w-8 h-8 text-brand-amber" />;
    }
  };

  return (
    <div className="w-full bg-brand-sand py-12 md:py-16 px-4 md:px-8" id="howtoorder-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-syne font-extrabold text-brand-dark mb-4">
            How to Buy From Us 👜
          </h2>
          <p className="text-brand-dark/75 max-w-lg mx-auto font-sans text-base md:text-lg">
            Ordering is simple, direct, and completely secure. No complicated checkouts or hidden fees.
          </p>
        </div>

        {/* 1. 3-Step Visual Process */}
        <div className="mb-16">
          <h3 className="text-xl md:text-2xl font-syne font-black text-brand-dark text-center mb-8 flex items-center justify-center gap-2">
            <span>Our Simple 3-Step Process</span>
          </h3>

          <div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 relative"
            id="order-steps-grid"
          >
            {/* Horizontal line for desktop stepper connection */}
            <div className="hidden md:block absolute top-1/2 left-1/6 right-1/6 h-0.5 bg-brand-dark/10 -translate-y-12 z-0" />

            {ORDER_STEPS.map((step, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.15 }}
                key={step.stepNumber}
                className="relative bg-white p-8 rounded-lg border border-brand-dark/5 hover:border-brand-amber/15 shadow-sm hover:shadow-md transition-all text-center flex flex-col items-center z-10 group"
                id={`step-card-${step.stepNumber}`}
              >
                {/* Step circle indicator */}
                <span className="absolute -top-4 bg-brand-amber text-white w-10 h-10 rounded-full font-syne font-extrabold flex items-center justify-center shadow-md">
                  {step.stepNumber}
                </span>

                {/* Step icon */}
                <div className="w-16 h-16 rounded-md bg-brand-sand flex items-center justify-center mb-5 group-hover:scale-108 transition-transform duration-300">
                  {getStepIcon(step.iconName)}
                </div>

                {/* Step details */}
                <h4 className="text-lg font-syne font-extrabold text-brand-dark mb-2">
                  {step.title}
                </h4>
                <p className="text-sm text-brand-dark/70 font-sans leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2 & 3. Delivery & Payments grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Delivery Details */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-6 md:p-8 rounded-lg border border-brand-dark/5 shadow-sm flex flex-col justify-between"
            id="delivery-info-box"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-brand-amber/10 p-2.5 rounded-md text-brand-amber">
                  <Truck className="w-6 h-6" />
                </div>
                <h3 className="text-xl md:text-2xl font-syne font-black text-brand-dark">
                  Fast & Local Delivery Info
                </h3>
              </div>

              <div className="space-y-4 font-sans">
                {DELIVERY_REGIONS.map((region, index) => (
                  <div 
                    key={index}
                    className="p-4 bg-brand-sand/35 rounded-md border border-brand-dark/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 hover:bg-brand-sand/50 transition-colors"
                  >
                    <div>
                      <h4 className="font-extrabold text-sm text-brand-dark flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-brand-rust" />
                        {region.area}
                      </h4>
                      <p className="text-xs text-brand-dark/60 font-semibold mt-0.5">
                        Time: {region.time}
                      </p>
                    </div>
                    <div className="bg-brand-amber text-white font-syne font-black text-xs px-3 py-1 rounded-[4px] text-center shrink-0 w-max sm:w-auto self-start sm:self-center">
                      Fee: {region.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-brand-dark/50 mt-6 italic font-sans">
              *All deliveries are carefully packaged to ensure your beautiful bags arrive pristine. Same-day delivery applies to in-stock items ordered before 12 PM in Ogbomosho!
            </p>
          </motion.div>

          {/* Payment & Returns Policy */}
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            {/* Payment Methods */}
            <div className="bg-white p-6 md:p-8 rounded-lg border border-brand-dark/5 shadow-sm" id="payment-methods-box">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-brand-rust/10 p-2.5 rounded-md text-brand-rust">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h3 className="text-xl md:text-2xl font-syne font-black text-brand-dark">
                  Convenient Payment Methods
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
                <div className="p-4 border border-brand-dark/5 bg-brand-sand/35 rounded-md flex items-start gap-3">
                  <div className="bg-whatsapp-green/10 text-whatsapp-green p-2 rounded-md mt-0.5">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-brand-dark">Direct Bank Transfer</h4>
                    <p className="text-xs text-brand-dark/60 leading-relaxed mt-1">
                      Pay directly to our bank account. Secure, fast, and verified instantly.
                    </p>
                  </div>
                </div>

                <div className="p-4 border border-brand-dark/5 bg-brand-sand/35 rounded-md flex items-start gap-3">
                  <div className="bg-brand-amber/10 text-brand-amber p-2 rounded-md mt-0.5">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-brand-dark">Cash on Delivery (COD)</h4>
                    <p className="text-xs text-brand-dark/60 leading-relaxed mt-1">
                      Pay in cash or transfer to the dispatch rider upon receiving your bag.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simple Returns Policy */}
            <div className="bg-white p-6 md:p-8 rounded-lg border border-brand-dark/5 shadow-sm" id="returns-policy-box">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-whatsapp-green/10 p-2.5 rounded-md text-whatsapp-green">
                  <RefreshCcw className="w-6 h-6" />
                </div>
                <h3 className="text-xl md:text-2xl font-syne font-black text-brand-dark">
                  Stress-free Return Policy
                </h3>
              </div>

              <div className="font-sans text-sm text-brand-dark/80 space-y-3 leading-relaxed">
                <p>
                  We care deeply about your satisfaction! We provide a <strong>24-hour return and exchange policy</strong> starting from the moment you receive your bag:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs text-brand-dark/75">
                  <li>Bags must be returned in their original packaging, unused, and undamaged.</li>
                  <li>In the rare event of a factory defect, we'll replace the item or offer a full refund immediately.</li>
                  <li>To start a return or exchange, simply send us a picture of the bag on WhatsApp and we will handle the rest!</li>
                </ul>
              </div>
            </div>

          </motion.div>
        </div>

        {/* Call to action at bottom */}
        <div className="bg-brand-dark text-brand-sand rounded-lg p-8 md:p-12 text-center relative overflow-hidden" id="howtoorder-footer-cta">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-amber/10 rounded-full blur-xl pointer-events-none" />
          <h3 className="text-2xl md:text-3xl font-syne font-extrabold text-brand-sand mb-4">
            See a bag you absolutely love?
          </h3>
          <p className="text-brand-sand/80 font-sans max-w-lg mx-auto mb-8">
            Click browse to see our real-time stock list, colors, and features. Let us help you find your next fav.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onBrowseClick}
              className="flex items-center gap-2 bg-brand-amber hover:bg-brand-amber/90 active:scale-95 text-white font-sans font-extrabold px-6 py-3.5 rounded-[6px] transition-all cursor-pointer"
            >
              <Search className="w-4.5 h-4.5" />
              Start Browsing Shop
            </button>
            <button
              onClick={handleWhatsAppClick}
              className="flex items-center gap-2 bg-transparent hover:bg-white/5 active:scale-95 border border-white/20 text-brand-sand font-sans font-bold px-6 py-3.5 rounded-[6px] transition-all cursor-pointer"
            >
              <MessageCircle className="w-4.5 h-4.5 text-whatsapp-green fill-whatsapp-green" />
              Chat General Inquiry
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
