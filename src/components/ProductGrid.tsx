import React, { useState, useMemo } from "react";
import { Search, MessageCircle, AlertTriangle, Flame, ShoppingBag, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";
import { PRODUCTS, WHATSAPP_LINK_BASE } from "../data";

interface ProductGridProps {
  onProductClick: (product: Product) => void;
}

export default function ProductGrid({ onProductClick }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "Handbags", "School Bags", "Travel", "Totes", "Kids"];

  // Filter and search logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleWhatsAppOrder = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation(); // prevent modal opening
    const text = encodeURIComponent(
      `Hello Ara Tote Store! I want to order the "${product.name}" (${product.category}) priced at ₦${product.price.toLocaleString()}.`
    );
    window.open(`${WHATSAPP_LINK_BASE}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full bg-brand-sand py-12 px-4 md:px-8" id="shop-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-syne font-extrabold text-brand-dark mb-3">
            Explore Our Gorgeous Bags ❤️
          </h2>
          <p className="text-brand-dark/75 max-w-lg mx-auto font-sans">
            Affordable premium bags for every journey and budget. Handpicked in Ogbomosho & Iseyin.
          </p>
        </div>

        {/* Search & Filter Bar Container */}
        <div className="flex flex-col gap-6 mb-8 bg-brand-dark/5 p-4 rounded-lg border border-brand-dark/10 shadow-inner">
          {/* Search bar */}
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-dark/45" />
            <input
              type="text"
              id="product-search-input"
              placeholder="Search by bag name, style, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-brand-sand/90 text-brand-dark font-sans placeholder-brand-dark/50 border border-brand-dark/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-amber focus:border-transparent shadow-sm transition-all text-base"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-brand-dark/60 hover:text-brand-dark font-bold font-sans cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Categories Filter buttons - custom scrollable list */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-thin scrollbar-thumb-brand-dark" id="category-filter-list">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`filter-btn-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-[6px] text-xs md:text-sm font-sans font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-brand-dark text-brand-amber shadow-md scale-102"
                    : "bg-brand-sand/70 text-brand-dark border border-brand-dark/10 hover:bg-brand-sand hover:border-brand-dark/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Count & Query Status */}
        <div className="flex items-center justify-between mb-6 px-1">
          <span className="text-sm font-sans font-extrabold text-brand-dark/70">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? "Bag" : "Bags"}
          </span>
          {selectedCategory !== "All" && (
            <button
              onClick={() => setSelectedCategory("All")}
              className="text-xs font-sans font-bold text-brand-rust hover:underline flex items-center gap-1 cursor-pointer"
            >
              Reset Category
            </button>
          )}
        </div>

        {/* Grid Container: 2 columns mobile, 3 columns desktop */}
        {filteredProducts.length > 0 ? (
          <div 
            className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8"
            id="products-grid-layout"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  key={product.id}
                  onClick={() => onProductClick(product)}
                  className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl border border-brand-dark/5 hover:border-brand-amber/20 flex flex-col justify-between h-full transition-all duration-300 cursor-pointer"
                  id={`product-card-${product.id}`}
                >
                  {/* Badge Overlays */}
                  <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1.5 max-w-[85%]">
                    {product.isHot && (
                      <span className="inline-flex items-center gap-1 bg-brand-rust text-white text-[10px] md:text-xs font-black px-2.5 py-1 rounded-[4px] uppercase tracking-wider shadow-md">
                        <Flame className="w-3 h-3 fill-white" />
                        🔥 Hot Seller
                      </span>
                    )}
                    {product.isLowStock && (
                      <span className="inline-flex items-center gap-1 bg-brand-amber text-brand-dark text-[10px] md:text-xs font-black px-2.5 py-1 rounded-[4px] uppercase tracking-wider shadow-md">
                        <AlertTriangle className="w-3 h-3 fill-brand-dark" />
                        Only 3 Left!
                      </span>
                    )}
                  </div>

                  {/* Product Photo with hover transition */}
                  <div className="relative aspect-square overflow-hidden bg-zinc-100 flex items-center justify-center p-3">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-md group-hover:scale-105 transition-transform duration-500 ease-out"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (product.fallbackUrl && target.src !== product.fallbackUrl) {
                          target.src = product.fallbackUrl;
                        }
                      }}
                    />
                    
                    {/* Dark overlay showing "Quick View" icon on hover (desktop only) */}
                    <div className="hidden md:flex absolute inset-0 bg-brand-dark/20 opacity-0 group-hover:opacity-100 items-center justify-center transition-opacity duration-300">
                      <div className="bg-brand-sand text-brand-dark font-sans font-extrabold text-sm px-4 py-2.5 rounded-lg shadow-lg flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        <Eye className="w-4 h-4 text-brand-amber" />
                        View Details
                      </div>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-3 md:p-5 flex flex-col flex-grow justify-between bg-white">
                    <div>
                      {/* Category Badge */}
                      <span className="text-[10px] md:text-xs font-sans font-black text-brand-rust uppercase tracking-widest block mb-1">
                        {product.category}
                      </span>
                      {/* Name */}
                      <h3 className="text-sm md:text-base font-syne font-extrabold text-brand-dark line-clamp-2 leading-tight group-hover:text-brand-rust transition-colors mb-2">
                        {product.name}
                      </h3>
                    </div>

                    <div className="mt-2 pt-2 border-t border-brand-sand/30">
                      {/* Price in Bold Rust */}
                      <div className="text-base md:text-xl font-sans font-extrabold text-brand-rust mb-3">
                        ₦{product.price.toLocaleString()}
                      </div>

                      {/* WhatsApp Button */}
                      <button
                        onClick={(e) => handleWhatsAppOrder(e, product)}
                        id={`card-order-btn-${product.id}`}
                        className="w-full flex items-center justify-center gap-1.5 bg-whatsapp-green hover:bg-whatsapp-green/90 text-white font-sans font-bold text-xs md:text-sm py-2.5 px-3 rounded-[6px] shadow active:scale-95 transition-all cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                        <span>Order via WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-lg p-8 shadow-inner border border-brand-dark/5" id="no-products-found">
            <ShoppingBag className="w-12 h-12 text-brand-dark/30 mx-auto mb-4" />
            <h3 className="text-xl font-syne font-extrabold text-brand-dark mb-2">
              No Bags Found Matching "{searchQuery}"
            </h3>
            <p className="text-brand-dark/60 font-sans max-w-md mx-auto mb-6">
              Don't worry, we add beautiful designs regularly! Try clearing your filters or search keywords.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="bg-brand-dark text-brand-sand font-sans font-bold px-6 py-2.5 rounded-[6px] cursor-pointer hover:bg-brand-amber hover:text-brand-dark transition-all"
            >
              Browse All Bags
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
