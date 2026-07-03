import React, { useState, useEffect, useMemo, useRef } from "react";
import { X, MessageCircle, Minus, Plus, ShoppingBag, Check, Award, ArrowLeft, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { Product } from "../types";
import { PRODUCTS, WHATSAPP_LINK_BASE } from "../data";

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onRelatedProductClick: (product: Product) => void;
}

export default function ProductDetailModal({ product, onClose, onRelatedProductClick }: ProductDetailModalProps) {
  const [activeImage, setActiveImage] = useState(product.imageUrl);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "");
  const [quantity, setQuantity] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);

  // Sync state if product changes (e.g. user clicks related product)
  useEffect(() => {
    setActiveImage(product.imageUrl);
    setSelectedColor(product.colors[0]?.name || "");
    setQuantity(1);
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [product]);

  // Handle color click
  const handleColorSelect = (colorName: string) => {
    setSelectedColor(colorName);
  };

  // Adjust quantity
  const handleQuantityChange = (type: "inc" | "dec") => {
    if (type === "inc") {
      setQuantity((prev) => prev + 1);
    } else {
      setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
    }
  };

  // Calculate total price
  const totalPrice = product.price * quantity;

  // Generate customized pre-filled WhatsApp message
  const handleWhatsAppOrder = () => {
    const colorString = selectedColor ? ` in "${selectedColor}" color` : "";
    const text = encodeURIComponent(
      `Hello Ara Tote Store! 👜 I would like to order:\n\n` +
      `- Product: ${product.name}\n` +
      `- Quantity: ${quantity}\n` +
      `- Price: ₦${product.price.toLocaleString()} each\n` +
      `${colorString ? `- Chosen Color: ${selectedColor}\n` : ""}` +
      `- Total: ₦${totalPrice.toLocaleString()}\n\n` +
      `Is this item available for delivery to Ogbomosho / Iseyin? Thank you!`
    );
    window.open(`${WHATSAPP_LINK_BASE}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  // Filter 4 related products
  const relatedProducts = useMemo(() => {
    // 1. Get products in the same category (excluding current)
    const sameCategory = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);
    // 2. If fewer than 4, get products from other categories
    const others = PRODUCTS.filter((p) => p.category !== product.category && p.id !== product.id);
    // Combine and slice to 4
    return [...sameCategory, ...others].slice(0, 4);
  }, [product]);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-brand-dark/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 animate-fadeIn">
      {/* Scrollable Container Wrapper */}
      <div 
        ref={topRef}
        className="relative bg-brand-sand w-full max-w-4xl rounded-lg overflow-hidden shadow-2xl border border-brand-amber/10 my-auto max-h-[96vh] flex flex-col"
        id="product-detail-modal-body"
      >
        
        {/* Header - Sticky inside the Modal */}
        <div className="sticky top-0 bg-brand-sand/90 backdrop-blur-md px-6 py-4 border-b border-brand-dark/5 flex items-center justify-between z-30">
          <button 
            onClick={onClose}
            className="flex items-center gap-1.5 text-brand-dark hover:text-brand-rust font-sans font-bold text-sm cursor-pointer"
            id="detail-back-button"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Store</span>
          </button>
          
          <span className="font-syne font-black text-xs text-brand-rust uppercase tracking-widest bg-brand-rust/10 px-3 py-1 rounded-[4px]">
            {product.category} Details
          </span>

          <button
            onClick={onClose}
            id="close-detail-modal-btn"
            className="p-2 rounded-full bg-brand-dark/5 hover:bg-brand-rust hover:text-white transition-all cursor-pointer"
            title="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scroll Content */}
        <div className="overflow-y-auto p-4 sm:p-6 md:p-8 space-y-8 flex-grow">
          
          {/* Main detail top grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* Gallery Left (Main Image + 3 Thumbnails) */}
            <div className="flex flex-col gap-3">
              {/* Main Image Stage */}
              <div className="relative aspect-square bg-zinc-100 rounded-lg overflow-hidden border border-brand-dark/5 shadow-inner">
                {product.isHot && (
                  <span className="absolute top-3 left-3 z-10 bg-brand-rust text-white text-[10px] md:text-xs font-black px-2.5 py-1 rounded-[4px] shadow">
                    🔥 HOT SELLER
                  </span>
                )}
                {product.isLowStock && (
                  <span className="absolute top-3 left-3 z-10 bg-brand-amber text-brand-dark text-[10px] md:text-xs font-black px-2.5 py-1 rounded-[4px] shadow">
                    Only 3 Left!
                  </span>
                )}
                <img
                  src={activeImage}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnails Container */}
              <div className="grid grid-cols-4 gap-2.5" id="detail-image-thumbnails">
                {/* Always show main image first as a thumbnail option */}
                <button
                  onClick={() => setActiveImage(product.imageUrl)}
                  className={`aspect-square rounded-md overflow-hidden border-2 bg-zinc-100 cursor-pointer ${
                    activeImage === product.imageUrl ? "border-brand-amber shadow-md" : "border-transparent"
                  }`}
                >
                  <img src={product.imageUrl} referrerPolicy="no-referrer" alt="Main" className="w-full h-full object-cover" />
                </button>

                {/* Map dynamic thumbnails */}
                {product.thumbnails.map((thumb, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(thumb)}
                    className={`aspect-square rounded-md overflow-hidden border-2 bg-zinc-100 cursor-pointer ${
                      activeImage === thumb ? "border-brand-amber shadow-md" : "border-transparent"
                    }`}
                  >
                    <img src={thumb} referrerPolicy="no-referrer" alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}

                {/* If fewer than 3 thumbnails exist in list, add premium graphic/placeholders to fulfill "3 thumbnail placeholders" requirement */}
                {Array.from({ length: Math.max(0, 3 - product.thumbnails.length) }).map((_, idx) => (
                  <div
                    key={`placeholder-${idx}`}
                    className="aspect-square rounded-md border border-dashed border-brand-dark/20 bg-brand-dark/5 flex flex-col items-center justify-center text-brand-dark/30 select-none text-[10px] font-sans font-bold"
                  >
                    <ShoppingBag className="w-4 h-4 opacity-40 mb-0.5" />
                    <span>Ara Tote</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Info and Actions Right */}
            <div className="flex flex-col gap-6 text-left">
              <div>
                <h2 className="text-2xl sm:text-3xl font-syne font-extrabold text-brand-dark leading-tight mb-2">
                  {product.name}
                </h2>
                
                {/* Price in Bold Large Amber */}
                <div className="text-2xl sm:text-3xl font-syne font-black text-brand-amber mt-2">
                  ₦{product.price.toLocaleString()}
                </div>
              </div>

              {/* Description */}
              <div className="bg-white p-4 rounded-lg border border-brand-dark/5 shadow-inner">
                <h4 className="text-xs font-sans font-black text-brand-rust uppercase tracking-wider mb-2">
                  Product Description
                </h4>
                <p className="text-sm text-brand-dark/80 font-sans leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Color Circles Selector */}
              <div>
                <span className="text-xs font-sans font-black text-brand-dark/70 uppercase tracking-widest block mb-2.5">
                  Choose Color: <span className="text-brand-rust lowercase italic font-bold">({selectedColor})</span>
                </span>
                <div className="flex items-center gap-3" id="detail-color-selector">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => handleColorSelect(color.name)}
                      className={`relative w-8 h-8 rounded-full border border-brand-dark/20 flex items-center justify-center transition-all cursor-pointer ${
                        selectedColor === color.name ? "scale-110 shadow-md ring-2 ring-brand-amber ring-offset-2 ring-offset-brand-sand" : "hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {selectedColor === color.name && (
                        <Check 
                          className="w-4 h-4 font-black" 
                          style={{ color: color.hex === "#1A1A1A" || color.hex === "#111" || color.hex === "#2C1810" ? "#fff" : "#000" }} 
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div>
                <span className="text-xs font-sans font-black text-brand-dark/70 uppercase tracking-widest block mb-2.5">
                  Select Quantity:
                </span>
                <div className="flex items-center gap-3.5">
                  <div className="inline-flex items-center bg-white border border-brand-dark/10 rounded-lg overflow-hidden p-1 shadow-sm">
                    <button
                      onClick={() => handleQuantityChange("dec")}
                      className="p-2 text-brand-dark/70 hover:text-brand-rust hover:bg-brand-sand rounded-md transition-colors active:scale-90 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-5 font-syne font-black text-brand-dark text-base min-w-[32px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange("inc")}
                      className="p-2 text-brand-dark/70 hover:text-brand-rust hover:bg-brand-sand rounded-md transition-colors active:scale-90 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {/* Total calculation indicator */}
                  <div className="font-sans text-xs font-semibold text-brand-dark/60">
                    Total: <span className="font-syne font-black text-sm text-brand-dark">₦{totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Large Green WhatsApp order CTA button */}
              <div className="pt-2 border-t border-brand-dark/5">
                <button
                  onClick={handleWhatsAppOrder}
                  id="detail-whatsapp-order-btn"
                  className="w-full flex items-center justify-center gap-3 bg-whatsapp-green hover:bg-whatsapp-green/90 text-white font-sans font-bold text-base md:text-lg py-3.5 px-6 rounded-[6px] shadow-lg active:scale-98 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-6 h-6 fill-white text-white" />
                  <span>Order on WhatsApp</span>
                </button>
                <span className="block text-center text-[11px] font-sans text-brand-dark/50 mt-2 font-semibold">
                  ⚡ Pre-filled order list loaded. Clicking opens WhatsApp instantly.
                </span>
              </div>
            </div>
          </div>

          {/* Customer Assurance banner */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 bg-white rounded-lg border border-brand-dark/5 shadow-inner">
            <div className="text-center font-sans">
              <div className="text-brand-amber font-syne font-extrabold text-sm flex items-center justify-center gap-1">
                <Award className="w-4 h-4" /> Best Price Guarantee
              </div>
              <p className="text-[10px] text-brand-dark/60 font-semibold mt-0.5">Top-grade affordable materials</p>
            </div>
            <div className="text-center font-sans">
              <div className="text-whatsapp-green font-syne font-extrabold text-sm flex items-center justify-center gap-1">
                <MessageCircle className="w-4 h-4 fill-emerald-100" /> 24/7 Fast Chat
              </div>
              <p className="text-[10px] text-brand-dark/60 font-semibold mt-0.5">Immediate responses always</p>
            </div>
            <div className="text-center font-sans col-span-2 md:col-span-1">
              <div className="text-brand-rust font-syne font-extrabold text-sm flex items-center justify-center gap-1">
                <RefreshCw className="w-4 h-4" /> 24-Hour Return Policy
              </div>
              <p className="text-[10px] text-brand-dark/60 font-semibold mt-0.5">Easy swaps, worry-free</p>
            </div>
          </div>

          {/* 3. You May Also Like Related Products */}
          <div className="pt-6 border-t border-brand-dark/10 text-left">
            <h3 className="text-lg md:text-xl font-syne font-black text-brand-dark mb-4 flex items-center gap-2">
              <span>You May Also Like</span>
            </h3>

            {/* 4 related product cards */}
            <div 
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
              id="related-products-grid"
            >
              {relatedProducts.map((relProduct) => (
                <div
                  key={relProduct.id}
                  onClick={() => onRelatedProductClick(relProduct)}
                  className="group bg-white rounded-lg overflow-hidden border border-brand-dark/5 hover:border-brand-amber/20 shadow-sm hover:shadow transition-all p-2 flex flex-col justify-between h-full cursor-pointer"
                  id={`related-card-${relProduct.id}`}
                >
                  <div className="aspect-square rounded-md overflow-hidden bg-zinc-50 relative">
                    {relProduct.isHot && (
                      <span className="absolute top-1.5 left-1.5 z-10 bg-brand-rust text-white text-[8px] font-black px-1.5 py-0.5 rounded-[4px]">
                        🔥 HOT
                      </span>
                    )}
                    <img
                      src={relProduct.imageUrl}
                      alt={relProduct.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                    />
                  </div>
                  
                  <div className="pt-2 flex flex-col justify-between flex-grow">
                    <div>
                      <span className="text-[9px] font-sans font-black text-brand-rust uppercase tracking-wider block">
                        {relProduct.category}
                      </span>
                      <h4 className="text-xs font-syne font-extrabold text-brand-dark leading-tight line-clamp-1 group-hover:text-brand-rust transition-colors mt-0.5">
                        {relProduct.name}
                      </h4>
                    </div>

                    <div className="mt-1.5 pt-1 border-t border-brand-sand/40 flex items-center justify-between">
                      <span className="text-xs font-syne font-black text-brand-amber">
                        ₦{relProduct.price.toLocaleString()}
                      </span>
                      <span className="text-[9px] font-sans font-bold text-brand-dark/40 group-hover:text-brand-dark">
                        View →
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
