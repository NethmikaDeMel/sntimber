"use client";

import { motion } from "framer-motion";
import { COMPANY, FOOTER_QUICK_LINKS, FOOTER_PRODUCTS } from "@/constants/content";

/* ── Contact Section ──────────────────────────────────────── */
export function ContactSection() {
  return (
    <section id="contact" className="py-24" style={{ background: "var(--cream)" }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="pill-label mb-4">Get in Touch</span>
          <h2 className="section-title mt-1">
            Let's build something <span>great</span>.
          </h2>
        </div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-2xl"
          style={{ boxShadow: "var(--shadow-hover)" }}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Left: details */}
          <div className="p-12 lg:p-14" style={{ background: "var(--brand-blue)", color: "white" }}>
            <span
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-widest uppercase rounded-full px-3.5 py-1.5 mb-4"
              style={{
                color: "rgba(255,255,255,0.8)",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full block" style={{ background: "var(--wood-light)" }} />
              S N Timber Stores
            </span>
            <h3
              className="text-3xl font-extrabold text-white leading-tight mb-8"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Visit Us or<br />Reach Out
            </h3>

            <ul className="flex flex-col gap-6">
              {[
                {
                  icon: "📍",
                  label: "Address",
                  value: `${COMPANY.address.street},\n${COMPANY.address.city}, ${COMPANY.address.state} ${COMPANY.address.zip}`,
                },
                { icon: "📞", label: "Phone", value: COMPANY.phone },
                { icon: "✉️", label: "Email",  value: COMPANY.email },
                {
                  icon: "🕐",
                  label: "Yard Hours",
                  value: COMPANY.hours
                    .map((h) => `${h.days}: ${h.time}`)
                    .join("\n"),
                },
              ].map((item) => (
                <li key={item.label} className="flex gap-4 items-start">
                  <div
                    className="w-11 h-11 rounded-[10px] flex items-center justify-center text-lg flex-shrink-0 mt-0.5"
                    style={{ background: "rgba(255,255,255,0.12)" }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      className="text-[10px] font-medium tracking-widest uppercase mb-1"
                      style={{ color: "rgba(255,255,255,0.55)" }}
                    >
                      {item.label}
                    </div>
                    <div
                      className="text-[15px] leading-relaxed whitespace-pre-line"
                      style={{ fontFamily: "var(--font-serif)", color: "white" }}
                    >
                      {item.value}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Social buttons */}
            <div className="flex gap-2.5 mt-10">
              {["f", "ig", "in"].map((s) => (
                <button
                  key={s}
                  className="w-10 h-10 rounded-[10px] flex items-center justify-center text-white text-sm font-medium transition-all hover:bg-white/25"
                  style={{ background: "rgba(255,255,255,0.12)" }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Map */}
          <div className="relative min-h-[420px] lg:min-h-0" style={{ background: "var(--cream-dark)" }}>
            <iframe
              src={COMPANY.mapEmbedUrl}
              className="w-full h-full border-none absolute inset-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="S N Timber Stores Location"
              style={{ filter: "saturate(0.85) contrast(1.05)" }}
            />
            <div
              className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
              style={{
                background: "linear-gradient(to top, rgba(245,239,230,0.6), transparent)",
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Footer ───────────────────────────────────────────────── */
export function Footer() {
  return (
    <footer className="px-6 pt-16 pb-8" style={{ background: "var(--black)" }}>
      <div
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 pb-12"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        {/* Brand col */}
        <div>
          <a
            href="#hero"
            className="flex items-center gap-2.5 mb-4"
            style={{ fontFamily: "var(--font-display)", color: "var(--white)" }}
          >
            <div
              className="w-9 h-9 rounded-[10px] flex items-center justify-center text-white text-base"
              style={{ background: "var(--brand-blue)" }}
            >
              🌲
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight leading-none">S N Timber</span>
              <span
                className="block text-[10px] font-normal tracking-[0.14em] uppercase leading-none mt-0.5"
                style={{ color: "rgba(255,255,255,0.4)" }}
              >
                Stores
              </span>
            </div>
          </a>
          <p
            className="text-sm leading-relaxed max-w-xs"
            style={{ fontFamily: "var(--font-serif)", color: "rgba(255,255,255,0.45)" }}
          >
            Premium, sustainably sourced timber and handcrafted wood products — rooted in a
            tradition of quality since {COMPANY.founded}.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4
            className="font-bold mb-5 text-base"
            style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}
          >
            Quick Links
          </h4>
          <ul className="flex flex-col gap-2.5 list-none">
            {FOOTER_QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm transition-colors hover:text-[var(--wood-light)]"
                  style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-sans)" }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Products */}
        <div>
          <h4
            className="font-bold mb-5 text-base"
            style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}
          >
            Our Products
          </h4>
          <ul className="flex flex-col gap-2.5 list-none">
            {FOOTER_PRODUCTS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm transition-colors hover:text-[var(--wood-light)]"
                  style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-sans)" }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-6xl mx-auto pt-7 flex flex-wrap items-center justify-between gap-3">
        <p
          className="text-xs"
          style={{ color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-sans)" }}
        >
          © {new Date().getFullYear()} S N Timber Stores. All rights reserved.
        </p>
        <span
          className="flex items-center gap-1.5 text-xs"
          style={{ color: "rgba(255,255,255,0.25)", fontFamily: "var(--font-sans)" }}
        >
          🌱 Sustainably sourced · Responsibly crafted
        </span>
      </div>
    </footer>
  );
}
