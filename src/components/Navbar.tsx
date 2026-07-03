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
    <nav className="sticky top-0 z-50 bg-brand-dark/95 backdrop-blur-md shadow-md border-b border-brand-amber/10 text-brand-sand py-3 px-4 md:px-8">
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
            <span className="font-syne font-extrabold text-lg md:text-xl tracking-wider text-brand-sand leading-none">
              ARA TOTE
            </span>
            <span className="font-sans text-[10px] text-brand-amber uppercase tracking-widest font-bold">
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
                  ? "text-brand-amber font-bold" 
                  : "text-brand-sand/80 hover:text-brand-sand"
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-amber"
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
            className="text-brand-sand p-2 rounded-lg hover:bg-brand-sand/10 active:scale-95 transition-all cursor-pointer"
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
            className="md:hidden overflow-hidden bg-brand-dark border-t border-brand-amber/10"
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
                      ? "bg-brand-amber/15 text-brand-amber font-bold border-l-4 border-brand-amber" 
                      : "text-brand-sand/80 hover:bg-brand-sand/5 hover:text-brand-sand"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="pt-2 border-t border-brand-sand/10 px-4">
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
