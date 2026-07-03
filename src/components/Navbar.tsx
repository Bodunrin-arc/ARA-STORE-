import React, { useState } from "react";
import { ShoppingBag, MessageCircle, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { WHATSAPP_LINK_BASE } from "../data";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenQuickConsult: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onOpenQuickConsult }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "shop", label: "Shop" },
    { id: "how-to-order", label: "How to Order" },
  ];

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent("Hello Ara Tote Store! I want to order a bag.");
    window.open(`${WHATSAPP_LINK_BASE}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <nav className="sticky top-0 z-50 bg-brand-sand/90 backdrop-blur-md shadow-sm border-b border-brand-amber/15 text-brand-dark py-3 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo Left */}
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => { setActiveTab("home"); setIsOpen(false); }}
          id="logo-container"
        >
          <div className="bg-brand-amber text-brand-dark p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-syne font-extrabold text-lg md:text-xl tracking-wider text-brand-dark leading-none">
              ARA TOTE
            </span>
            <span className="font-sans text-[10px] text-brand-rust uppercase tracking-widest font-black">
              STORE
            </span>
          </div>
        </div>

        {/* Menu Links Desktop */}
        <div className="hidden md:flex items-center gap-8 font-sans font-medium">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-item-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`relative py-1 text-sm tracking-wide transition-all duration-200 cursor-pointer ${
                activeTab === item.id 
                  ? "text-brand-rust font-extrabold" 
                  : "text-brand-dark/75 hover:text-brand-dark"
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-rust"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Action Button Right */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={handleWhatsAppClick}
            id="desktop-whatsapp-order"
            className="flex items-center gap-2 bg-whatsapp-green hover:bg-whatsapp-green/90 active:bg-whatsapp-green text-white font-sans font-bold text-xs px-5 py-2.5 rounded-lg shadow-lg active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            Order on WhatsApp
          </button>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={handleWhatsAppClick}
            id="mobile-quick-wa-btn"
            className="bg-whatsapp-green text-white p-2 rounded-full cursor-pointer hover:bg-whatsapp-green/90 active:scale-95 transition-all"
            title="Order on WhatsApp"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            id="mobile-menu-toggle"
            className="text-brand-dark p-2 rounded-lg hover:bg-brand-dark/5 active:scale-95 transition-all cursor-pointer"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-brand-sand border-t border-brand-amber/15 shadow-xl"
            id="mobile-nav-drawer"
          >
            <div className="py-4 px-2 flex flex-col gap-3 font-sans font-medium">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`mobile-nav-item-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left py-3 px-4 rounded-xl text-base transition-colors ${
                    activeTab === item.id 
                      ? "bg-brand-amber/10 text-brand-rust font-extrabold border-l-4 border-brand-rust" 
                      : "text-brand-dark/75 hover:bg-brand-dark/5 hover:text-brand-dark"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="pt-2 border-t border-brand-dark/10 px-4">
                <button
                  onClick={() => {
                    handleWhatsAppClick();
                    setIsOpen(false);
                  }}
                  id="mobile-drawer-whatsapp"
                  className="w-full flex items-center justify-center gap-2 bg-whatsapp-green hover:bg-whatsapp-green/90 text-white font-sans font-bold py-3 px-4 rounded-lg shadow-lg mt-2 cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  Order on WhatsApp
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
