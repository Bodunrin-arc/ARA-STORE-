import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag, ArrowRight, Truck, MessageCircle, Heart, Star } from "lucide-react";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import Reviews from "./components/Reviews";
import HowToOrder from "./components/HowToOrder";
import ProductDetailModal from "./components/ProductDetailModal";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from "./components/Footer";

// Types & Data
import { Product } from "./types";
import { PRODUCTS, WHATSAPP_LINK_BASE } from "./data";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Scroll to top of window on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  return (
    <div className="relative min-h-screen bg-brand-sand flex flex-col justify-between selection:bg-brand-amber/30 selection:text-brand-dark overflow-x-hidden">
      {/* 🌟 Dynamic Layered Tonal Background with Custom Fashion Image & Gradient 🌟 */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Underlying Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-[0.04] saturate-[0.25] contrast-[1.1] scale-105" 
          style={{ backgroundImage: `url(${PRODUCTS[0].imageUrl})` }} 
        />
        {/* Subtle Fashion Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#2C1810_1px,transparent_1px),linear-gradient(to_bottom,#2C1810_1px,transparent_1px)] bg-[size:32px_32px]" />
        {/* Multitoned Linear and Radial Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#F5EFE0] via-[#FAF5E6] to-[#EFE7D8] opacity-90" />
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-brand-amber/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-brand-rust/5 rounded-full blur-3xl" />
      </div>

      {/* Content wrapper with higher z-index to sit perfectly above the background */}
      <div className="relative z-10 flex flex-col justify-between min-h-screen w-full">
        {/* 1. Header / Sticky Navbar */}
        <Navbar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          onOpenQuickConsult={() => {
            const text = encodeURIComponent("Hello! I want to ask some general questions about your beautiful bags.");
            window.open(`${WHATSAPP_LINK_BASE}?text=${text}`, "_blank", "noopener,noreferrer");
          }}
        />

        {/* 2. Main Tabbed Content Area with framer-motion transitions */}
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            {activeTab === "home" && (
              <motion.div
                key="home-page"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {/* Homepage Hero */}
                <Hero onShopClick={() => setActiveTab("shop")} />

                {/* Featured Category Quick-Leads (Bento Teaser) */}
                <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
                <div className="text-center mb-10">
                  <span className="text-xs font-sans font-black text-brand-rust uppercase tracking-widest block mb-2">
                    Handpicked Best Sellers
                  </span>
                  <h2 className="text-2xl md:text-3.5xl font-syne font-extrabold text-brand-dark">
                    Bags For Every Occasion 👜
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" id="bento-teaser-grid">
                  {/* Category 1 */}
                  <div className="bg-white p-6 rounded-3xl border border-brand-dark/5 flex flex-col justify-between h-56 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-amber/10 rounded-full blur-2xl pointer-events-none group-hover:bg-brand-amber/25 transition-colors duration-500" />
                    <div>
                      <span className="bg-brand-rust/10 text-brand-rust text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider block w-max mb-3">
                        Trend Alert
                      </span>
                      <h3 className="text-lg font-syne font-black text-brand-dark leading-tight">
                        Korean Totes
                      </h3>
                      <p className="text-xs text-brand-dark/65 font-sans mt-2 max-w-[80%] leading-relaxed">
                        Aesthetic soft canvas designs loved by students. Fits all study gears!
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab("shop")}
                      className="text-xs font-sans font-extrabold text-brand-amber hover:text-brand-dark flex items-center gap-1 group/btn cursor-pointer mt-4"
                    >
                      Shop Korean Totes
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  {/* Category 2 */}
                  <div className="bg-white p-6 rounded-3xl border border-brand-dark/5 flex flex-col justify-between h-56 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-rust/5 rounded-full blur-2xl pointer-events-none group-hover:bg-brand-rust/15 transition-colors duration-500" />
                    <div>
                      <span className="bg-brand-amber/10 text-brand-amber text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider block w-max mb-3">
                        Classic Premium
                      </span>
                      <h3 className="text-lg font-syne font-black text-brand-dark leading-tight">
                        Chic Handbags
                      </h3>
                      <p className="text-xs text-brand-dark/65 font-sans mt-2 max-w-[80%] leading-relaxed">
                        Top-handle structured statement leather items starting at ₦6,000.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab("shop")}
                      className="text-xs font-sans font-extrabold text-brand-amber hover:text-brand-dark flex items-center gap-1 group/btn cursor-pointer mt-4"
                    >
                      Shop Handbags
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  {/* Category 3 */}
                  <div className="bg-white p-6 rounded-3xl border border-brand-dark/5 flex flex-col justify-between h-56 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-emerald-500/15 transition-colors duration-500" />
                    <div>
                      <span className="bg-emerald-600/10 text-emerald-600 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider block w-max mb-3">
                        Campus Ready
                      </span>
                      <h3 className="text-lg font-syne font-black text-brand-dark leading-tight">
                        School Bags
                      </h3>
                      <p className="text-xs text-brand-dark/65 font-sans mt-2 max-w-[80%] leading-relaxed">
                        Waterproof laptop compartments & double straps for daily comfort.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab("shop")}
                      className="text-xs font-sans font-extrabold text-brand-amber hover:text-brand-dark flex items-center gap-1 group/btn cursor-pointer mt-4"
                    >
                      Shop Backpacks
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </section>

              {/* Star Rating Reviews & WhatsApp rust red Banner */}
              <Reviews />
            </motion.div>
          )}

          {activeTab === "shop" && (
            <motion.div
              key="shop-page"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Product Grid / Search / Filters */}
              <ProductGrid onProductClick={(p) => setSelectedProduct(p)} />

              {/* Review Testimonials & Contact banner shown globally for reassurance */}
              <Reviews />
            </motion.div>
          )}

          {activeTab === "how-to-order" && (
            <motion.div
              key="how-to-order-page"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Step Sequence, delivery covers, payments, and return terms */}
              <HowToOrder onBrowseClick={() => setActiveTab("shop")} />

              {/* Reviews & WhatsApp banner */}
              <Reviews />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 3. Dynamic Product Detail overlay (Full Responsive detail modal with "You May Also Like") */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onRelatedProductClick={(newProduct) => {
              // Smooth transition to new product
              setSelectedProduct(newProduct);
            }}
          />
        )}
      </AnimatePresence>

      {/* 4. Floating Bouncing WhatsApp Button */}
      <FloatingWhatsApp />

      {/* 5. Website Brand Footer */}
      <Footer setActiveTab={setActiveTab} />
      </div>
    </div>
  );
}
