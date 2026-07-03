import React from "react";
import { ArrowRight, MessageCircle, ShoppingBag, Truck, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { WHATSAPP_LINK_BASE } from "../data";
import bag1Img from "../assets/images/google_bag_1.jpg";

interface HeroProps {
  onShopClick: () => void;
}

export default function Hero({ onShopClick }: HeroProps) {
  const handleWhatsAppClick = () => {
    const text = encodeURIComponent("Hello Ara Tote Store! I'd like to check out your bags and make an order.");
    window.open(`${WHATSAPP_LINK_BASE}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative overflow-hidden bg-brand-sand pt-6 pb-12 md:py-20 lg:py-24 px-4 md:px-8 border-b border-brand-amber/10">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-[0.06] pointer-events-none" 
        style={{ backgroundImage: `url(${bag1Img})` }} 
      />

      {/* Decorative Warm Accent Circles */}
      <div className="absolute top-1/4 -left-16 w-64 h-64 bg-brand-amber/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-16 w-80 h-80 bg-brand-rust/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Hero Copy (7 cols on desktop) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 bg-brand-rust text-white px-3.5 py-1 rounded-[4px] text-xs font-bold uppercase mb-6"
            id="hero-tagline-badge"
          >
            <Truck className="w-3.5 h-3.5" />
            EST. 2024 • OGBOMOSHO & ISEYIN
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            id="hero-headline"
            className="text-4xl md:text-5xl lg:text-6xl font-syne font-extrabold text-brand-dark tracking-tight leading-[1.1] mb-6"
          >
            Your Next Favourite <br />
            <span className="text-brand-rust relative inline-block">
              Bag Starts Here 👜
              <span className="absolute left-0 bottom-1 w-full h-[6px] bg-brand-amber/20 rounded" />
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            id="hero-subtext"
            className="text-lg md:text-xl text-brand-dark/80 font-sans leading-relaxed mb-8 max-w-xl"
          >
            Discover beautiful, durable, and highly affordable handbags, Korean tote bags, school backpacks, travel bags, and kids bags. Handpicked designs curated to match your everyday fashion.
          </motion.p>

          {/* Core Trust Pillars */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 gap-4 mb-8 w-full max-w-md text-sm font-semibold"
          >
            <div className="flex items-center gap-2 text-brand-dark/90">
              <CheckCircle2 className="w-5 h-5 text-brand-rust shrink-0" />
              <span>Premium Quality Bags</span>
            </div>
            <div className="flex items-center gap-2 text-brand-dark/90">
              <CheckCircle2 className="w-5 h-5 text-brand-rust shrink-0" />
              <span>Fast 1-2 Day Delivery</span>
            </div>
            <div className="flex items-center gap-2 text-brand-dark/90">
              <CheckCircle2 className="w-5 h-5 text-brand-rust shrink-0" />
              <span>Highly Affordable Prices</span>
            </div>
            <div className="flex items-center gap-2 text-brand-dark/90">
              <CheckCircle2 className="w-5 h-5 text-brand-rust shrink-0" />
              <span>Bank Transfer & COD</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            id="hero-cta-container"
          >
            <button
              onClick={onShopClick}
              id="hero-cta-shop"
              className="flex items-center justify-center gap-2 bg-brand-amber hover:bg-brand-amber/90 active:bg-brand-amber text-white font-sans font-extrabold text-base px-8 py-4 rounded-[6px] shadow-lg active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              Shop All Bags
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={handleWhatsAppClick}
              id="hero-cta-whatsapp"
              className="flex items-center justify-center gap-2 bg-transparent hover:bg-brand-dark/5 active:bg-brand-dark/10 border-2 border-brand-dark text-brand-dark font-sans font-bold text-base px-8 py-3.5 rounded-[6px] active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 text-whatsapp-green fill-whatsapp-green" />
              Order on WhatsApp
            </button>
          </motion.div>
        </div>

        {/* Hero Visual Mockup (5 cols on desktop) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 relative flex justify-center items-center z-10"
          id="hero-visual-container"
        >
          <div className="relative w-full max-w-[400px] h-[400px] bg-brand-dark rounded-xl overflow-hidden p-6 shadow-xl flex flex-col justify-between border-4 border-brand-amber">
            {/* Visual Glass Header overlay */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-brand-dark opacity-30" />
            
            <div className="flex justify-between items-start z-10">
              <span className="bg-brand-rust text-white text-xs font-bold px-3 py-1 rounded-[4px] uppercase tracking-wider shadow">
                HOT SELLER 🔥
              </span>
              <span className="bg-brand-amber text-white text-xs font-bold px-3 py-1 rounded-[4px] shadow uppercase tracking-wider">
                TRENDING ✨
              </span>
            </div>

            {/* Bag Image Product Mockup */}
            <div className="my-auto relative flex justify-center py-4 z-10">
              <img
                src={bag1Img}
                alt="Featured Bag"
                referrerPolicy="no-referrer"
                className="h-52 object-contain filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.4)] hover:scale-105 transition-transform duration-500 rounded-lg"
                onError={(e) => {
                  const target = e.currentTarget;
                  const fallbackUrl = "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600";
                  if (target.src !== fallbackUrl) {
                    target.src = fallbackUrl;
                  }
                }}
              />
            </div>


            {/* Bag Footer details */}
            <div className="bg-brand-sand/10 backdrop-blur-md rounded-lg p-4 border border-brand-sand/10 z-10 flex items-center justify-between">
              <div>
                <h3 className="text-brand-sand text-base font-bold font-syne leading-tight">
                  Bunny-Ear Gray Canvas
                </h3>
                <p className="text-brand-amber text-xs font-semibold mt-0.5">
                  Category: Totes
                </p>
              </div>
              <button 
                onClick={handleWhatsAppClick}
                className="bg-whatsapp-green text-white p-2.5 rounded-lg hover:bg-whatsapp-green/90 active:scale-90 transition-transform cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-white text-white" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
