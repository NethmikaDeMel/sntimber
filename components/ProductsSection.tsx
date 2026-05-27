"use client";

import { motion } from "framer-motion";
import { PRODUCTS } from "@/constants/content";
import { Card, CardContent } from "@/components/ui/card";

export default function ProductsSection() {
  return (
    <section id="products" className="py-24" style={{ background: "var(--cream)" }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="pill-label mb-4">Our Range</span>
          <h2 className="section-title mt-1">
            Premium <span>Timber</span> & Crafted Goods
          </h2>
          <p className="section-sub mx-auto mt-3 text-center">
            From raw hardwood planks to masterfully finished furniture and joinery — every
            product is sourced sustainably and crafted with care.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              <Card
                className="overflow-hidden border-0 cursor-pointer group transition-all duration-350"
                style={{
                  background: "var(--white)",
                  boxShadow: "var(--shadow-card)",
                  borderRadius: "var(--radius)",
                  border: "1px solid rgba(107,63,31,0.08)",
                }}
              >
                {/* Image */}
                <div className="relative h-[220px] overflow-hidden" style={{ background: "var(--cream-dark)" }}>
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span
                    className="absolute top-3 right-3 text-white text-[11px] font-medium tracking-wider uppercase px-2.5 py-1 rounded-full"
                    style={{ background: "var(--brand-blue)" }}
                  >
                    {product.tag}
                  </span>
                </div>

                <CardContent className="p-6">
                  <div
                    className="text-[11px] font-medium tracking-widest uppercase mb-1.5"
                    style={{ color: "var(--wood-light)", fontFamily: "var(--font-sans)" }}
                  >
                    {product.category}
                  </div>
                  <h3
                    className="text-xl font-bold mb-2"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--wood-dark)",
                    }}
                  >
                    {product.name}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{
                      fontFamily: "var(--font-serif)",
                      color: "var(--slate)",
                    }}
                  >
                    {product.desc}
                  </p>
                  <div
                    className="flex items-center justify-between pt-4"
                    style={{ borderTop: "1px solid var(--cream-dark)" }}
                  >
                    <span
                      className="text-lg font-bold"
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--brand-blue)",
                      }}
                    >
                      {product.price}
                    </span>
                    <a
                      href="#contact"
                      className="flex items-center gap-1 text-sm font-medium transition-all group-hover:gap-2"
                      style={{
                        color: "var(--brand-blue)",
                        fontFamily: "var(--font-sans)",
                      }}
                    >
                      Enquire
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M2 6h8M6 2l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
