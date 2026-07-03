import React from "react";
import { Star, MessageCircle, Heart, ShieldCheck, Smile } from "lucide-react";
import { motion } from "motion/react";
import { REVIEWS, WHATSAPP_LINK_BASE } from "../data";

export default function Reviews() {
  const handleBannerWhatsAppClick = () => {
    const text = encodeURIComponent("Hello Ara Tote Store! I want to order a bag.");
    window.open(`${WHATSAPP_LINK_BASE}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full bg-brand-sand py-12 md:py-16" id="reviews-section">
      
      {/* 1. Customer Reviews Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-16">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-brand-rust/10 border border-brand-rust/20 px-3 py-1 rounded-full text-brand-rust text-xs font-black tracking-wider uppercase mb-3"
          >
            <Heart className="w-3.5 h-3.5 text-brand-rust fill-brand-rust" />
            Verified Customer Stories
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-syne font-extrabold text-brand-dark">
            What Our Customers Say ❤️
          </h2>
          <p className="text-brand-dark/75 mt-3 max-w-md mx-auto font-sans">
            Hear from happy bag lovers and students across Ogbomosho, Iseyin, and nearby campuses.
          </p>
        </div>

        {/* Reviews Grid */}
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          id="reviews-cards-layout"
        >
          {REVIEWS.map((rev, index) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              key={rev.id}
              className="bg-white p-6 rounded-lg border border-brand-dark/5 hover:border-brand-amber/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              id={`review-card-${rev.id}`}
            >
              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-0.5 text-amber-500 mb-4" id={`review-stars-${rev.id}`}>
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-amber-500 stroke-amber-500" />
                  ))}
                </div>
                {/* Quote */}
                <p className="text-sm md:text-base text-brand-dark/85 font-sans italic leading-relaxed mb-6">
                  "{rev.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-2.5 pt-4 border-t border-brand-sand/50">
                <div className="w-8 h-8 rounded-full bg-brand-amber/10 text-brand-amber font-syne font-black text-sm flex items-center justify-center uppercase">
                  {rev.customerName.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-syne font-bold text-brand-dark">
                    {rev.customerName}
                  </h4>
                  <p className="text-xs font-sans text-brand-dark/60 font-semibold">
                    📍 {rev.location}, Oyo State
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 2. Full-Width WhatsApp CTA Banner in Rust Red (#C0392B) */}
      <div className="w-full bg-brand-rust relative overflow-hidden py-14 px-4 md:px-8 shadow-xl" id="whatsapp-banner">
        {/* Background Decorative Graphic */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-amber/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
          <Smile className="w-12 h-12 text-brand-sand mb-4 animate-bounce" />
          
          <h2 className="text-3xl md:text-5xl font-syne font-extrabold text-brand-sand tracking-tight leading-tight mb-4">
             Ready to Order? It's This Easy 👜
          </h2>
          
          <p className="text-brand-sand/90 font-sans text-base md:text-lg max-w-2xl leading-relaxed mb-8">
            Pick your favourite bag, specify your desired quantity, and send us a direct message on WhatsApp. We offer speedy bank transfers or cash on delivery in Ogbomosho & Iseyin!
          </p>

          <button
            onClick={handleBannerWhatsAppClick}
            id="banner-whatsapp-cta-btn"
            className="flex items-center justify-center gap-3 bg-whatsapp-green hover:bg-whatsapp-green/90 text-white font-sans font-bold text-base md:text-lg px-8 py-4 rounded-[6px] shadow-xl active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            <MessageCircle className="w-6 h-6 fill-white text-white" />
            <span>Chat on WhatsApp to Order</span>
          </button>

          <div className="flex items-center gap-4 mt-6 text-brand-sand/80 text-xs font-semibold">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-brand-sand" /> Immediate Confirmation
            </span>
            <span className="text-brand-sand/40">|</span>
            <span>No Complex Sign-ups</span>
          </div>
        </div>
      </div>
    </div>
  );
}
