"use client";

import { motion } from "framer-motion";
import { STATS } from "@/constants/content";

export default function StatsBar() {
  return (
    <div style={{ background: "var(--brand-blue)", padding: "28px 24px" }}>
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <div
              className="text-3xl font-extrabold text-white leading-none"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {stat.value}
            </div>
            <div
              className="text-[11px] font-normal tracking-widest uppercase mt-1"
              style={{ color: "rgba(255,255,255,0.65)", fontFamily: "var(--font-sans)" }}
            >
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
