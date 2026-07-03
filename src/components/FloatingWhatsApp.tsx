import React from "react";
import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { WHATSAPP_LINK_BASE } from "../data";

export default function FloatingWhatsApp() {
  const handleClick = () => {
    const text = encodeURIComponent("Hello! I'd like to order from Ara Tote Store 👜");
    window.open(`${WHATSAPP_LINK_BASE}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-6 right-6 z-40" id="floating-whatsapp-container">
      {/* Decorative pulse ring */}
      <div className="absolute inset-0 bg-whatsapp-green rounded-full animate-ping opacity-30 pointer-events-none" />
      
      <motion.button
        onClick={handleClick}
        id="floating-whatsapp-trigger"
        className="relative bg-whatsapp-green hover:bg-whatsapp-green/90 text-white p-4 rounded-full shadow-2xl active:scale-90 transition-all cursor-pointer flex items-center justify-center group"
        aria-label="Order on WhatsApp"
        // Subtle bounce animation using motion
        animate={{
          y: [0, -6, 0]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <MessageCircle className="w-7 h-7 fill-white text-white group-hover:rotate-12 transition-transform duration-300" />
        
        {/* Tooltip badge that slides out on hover */}
        <span className="absolute right-14 bg-brand-dark border border-brand-amber/10 text-brand-sand font-sans font-bold text-xs py-2 px-3.5 rounded-lg shadow-lg whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none duration-200">
          Order on WhatsApp 💬
        </span>
      </motion.button>
    </div>
  );
}
