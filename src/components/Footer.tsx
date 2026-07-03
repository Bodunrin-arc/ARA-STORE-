import React from "react";
import { ShoppingBag, MessageCircle, MapPin, Compass, Globe } from "lucide-react";
import { WHATSAPP_LINK_BASE, WHATSAPP_NUMBER } from "../data";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const handleWhatsAppContact = () => {
    const text = encodeURIComponent("Hello Ara Tote Store! I'd like to reach out and inquire about your bag stocks.");
    window.open(`${WHATSAPP_LINK_BASE}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const handleTikTokClick = () => {
    window.open("https://tiktok.com/@aratotestore", "_blank", "noopener,noreferrer");
  };

  return (
    <footer className="bg-brand-dark text-brand-sand border-t border-brand-amber/15 pt-12 pb-8 px-4 md:px-8 font-sans" id="site-footer">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-10">
        
        {/* Column 1: Logo & Tagline (5 cols on md) */}
        <div className="md:col-span-5 flex flex-col items-start gap-4 text-left">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setActiveTab("home")}>
            <div className="bg-brand-amber text-brand-dark p-2 rounded-xl group-hover:rotate-6 transition-transform">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-syne font-black text-lg tracking-wider text-brand-sand">
                ARA TOTE
              </span>
              <span className="text-[10px] text-brand-amber font-black uppercase tracking-widest leading-none">
                STORE
              </span>
            </div>
          </div>
          
          <p className="text-sm text-brand-sand/70 max-w-sm leading-relaxed">
            Bags for every journey, every budget. Selling gorgeous handbags, Korean tote bags, school bags, travel bags, and kids bags for <span className="text-brand-amber font-bold">₦5,000 – ₦10,000</span> and above.
          </p>

          <div className="flex items-center gap-3 text-xs text-brand-sand/50 font-semibold">
            <span>© 2026 Ara Tote Store.</span>
            <span>•</span>
            <span>Oyo State, Nigeria</span>
          </div>
        </div>

        {/* Column 2: Quick Links (3 cols on md) */}
        <div className="md:col-span-3 text-left">
          <h4 className="font-syne font-black text-xs uppercase text-brand-amber tracking-widest mb-4">
            Quick Navigation
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm font-medium">
            <li>
              <button
                onClick={() => setActiveTab("home")}
                className="text-brand-sand/75 hover:text-brand-amber hover:translate-x-1 transition-all cursor-pointer"
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab("shop")}
                className="text-brand-sand/75 hover:text-brand-amber hover:translate-x-1 transition-all cursor-pointer"
              >
                Shop All Bags
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab("shop")}
                className="text-brand-sand/75 hover:text-brand-amber hover:translate-x-1 transition-all cursor-pointer"
              >
                Categories
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab("how-to-order")}
                className="text-brand-sand/75 hover:text-brand-amber hover:translate-x-1 transition-all cursor-pointer"
              >
                How to Order
              </button>
            </li>
            <li>
              <button
                onClick={handleWhatsAppContact}
                className="text-brand-sand/75 hover:text-brand-amber hover:translate-x-1 transition-all cursor-pointer"
              >
                Contact Us
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Details (4 cols on md) */}
        <div className="md:col-span-4 text-left">
          <h4 className="font-syne font-black text-xs uppercase text-brand-amber tracking-widest mb-4">
            Store Contacts & Info
          </h4>
          
          <ul className="flex flex-col gap-3.5 text-sm">
            <li className="flex items-start gap-3">
              <MessageCircle className="w-5 h-5 text-whatsapp-green fill-emerald-950 shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs font-bold text-brand-sand/50 uppercase">WhatsApp Order Line</span>
                <button
                  onClick={handleWhatsAppContact}
                  className="text-brand-sand hover:text-brand-amber font-bold cursor-pointer transition-colors"
                >
                  +234 701 335 0535
                </button>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <Globe className="w-5 h-5 text-brand-amber shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs font-bold text-brand-sand/50 uppercase">TikTok Socials</span>
                <button
                  onClick={handleTikTokClick}
                  className="text-brand-sand hover:text-brand-amber font-bold cursor-pointer transition-colors"
                >
                  @aratotestore
                </button>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-rust shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs font-bold text-brand-sand/50 uppercase">Location & Dispatch Hubs</span>
                <span className="text-brand-sand/85 font-medium leading-relaxed">
                  Ogbomosho & Iseyin, Oyo State, Nigeria
                </span>
              </div>
            </li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom credits */}
      <div className="max-w-7xl mx-auto pt-6 border-t border-brand-sand/10 text-center text-xs text-brand-sand/40 font-semibold flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>Ara Tote Store — Premium & Affordable Bags for Students & Professionals.</p>
        <div className="flex items-center gap-4">
          <span className="hover:text-brand-amber transition-colors cursor-pointer" onClick={() => setActiveTab("how-to-order")}>Delivery Terms</span>
          <span>•</span>
          <span className="hover:text-brand-amber transition-colors cursor-pointer" onClick={() => setActiveTab("how-to-order")}>Returns</span>
        </div>
      </div>
    </footer>
  );
}
