"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { TEAM, ABOUT, Employee } from "@/constants/content";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

/* ── Single Employee Row ────────────────────────────────────── */
function EmployeeRow({ employee, index }: { employee: Employee; index: number }) {
  const isOdd = index % 2 === 0; // 0-indexed: 0,2,4… → image left
  const plugin = useRef(Autoplay({ delay: 2800, stopOnInteraction: false }));

  const carouselEl = (
    <motion.div
      initial={{ opacity: 0, x: isOdd ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      className="rounded-2xl overflow-hidden aspect-[4/3]"
      style={{ background: "rgba(255,255,255,0.05)" }}
    >
      <Carousel plugins={[plugin.current]} opts={{ loop: true }} className="h-full">
        <CarouselContent className="h-full">
          {employee.photos.map((photo, pi) => (
            <CarouselItem key={pi} className="h-full">
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </motion.div>
  );

  const infoEl = (
    <motion.div
      initial={{ opacity: 0, x: isOdd ? 30 : -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: 0.12, ease: [0.4, 0, 0.2, 1] }}
    >
      <div
        className="flex items-center gap-2 text-[11px] font-medium tracking-widest uppercase mb-1.5"
        style={{ color: "var(--wood-light)", fontFamily: "var(--font-sans)" }}
      >
        {employee.role}
        <span
          className="flex-1 max-w-[40px] h-px opacity-50"
          style={{ background: "var(--wood-light)" }}
        />
      </div>
      <h3
        className="text-3xl lg:text-4xl font-extrabold text-white leading-tight mb-5"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {employee.name}
      </h3>
      <p
        className="text-sm leading-[1.8] mb-6"
        style={{
          fontFamily: "var(--font-serif)",
          color: "rgba(245,239,230,0.7)",
        }}
      >
        {employee.bio}
      </p>
      <div className="flex flex-wrap gap-2">
        {employee.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] font-medium rounded-full px-3 py-1"
            style={{
              color: "var(--wood-light)",
              background: "rgba(200,149,107,0.12)",
              border: "1px solid rgba(200,149,107,0.25)",
              fontFamily: "var(--font-sans)",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center py-16"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
    >
      {isOdd ? (
        <>
          {carouselEl}
          {infoEl}
        </>
      ) : (
        <>
          {infoEl}
          {carouselEl}
        </>
      )}
    </div>
  );
}

/* ── About + Team Sections ──────────────────────────────────── */
export default function AboutTeamSection() {
  return (
    <>
      {/* ABOUT */}
      <section id="about" className="py-24 relative overflow-hidden" style={{ background: "var(--wood-dark)" }}>
        {/* decorative radial */}
        <div
          className="absolute -top-20 -right-20 w-96 h-96 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(107,63,31,0.4) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-6xl mx-auto px-6">
          {/* Intro grid */}
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center pb-20"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}
          >
            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="pill-label-light mb-4">Our Story</span>
              <h2
                className="text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight mt-1 mb-5"
                style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}
              >
                Rooted in{" "}
                <span style={{ color: "var(--wood-light)" }}>craft</span>,<br />
                grown with purpose.
              </h2>
              <p
                className="text-base leading-relaxed mb-4"
                style={{ fontFamily: "var(--font-serif)", color: "rgba(245,239,230,0.7)" }}
              >
                {ABOUT.intro}
              </p>
              <p
                className="text-base leading-relaxed mb-8"
                style={{ fontFamily: "var(--font-serif)", color: "rgba(245,239,230,0.7)" }}
              >
                {ABOUT.body}
              </p>
              <a href="#contact" className="btn-primary">Work With Us</a>
            </motion.div>

            {/* Right images */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <div className="col-span-2 h-60 rounded-xl overflow-hidden">
                <img src={ABOUT.images.main} alt="Sawmill operations" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="h-40 rounded-xl overflow-hidden">
                <img src={ABOUT.images.sm1} alt="Wood crafting" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="h-40 rounded-xl overflow-hidden">
                <img src={ABOUT.images.sm2} alt="Timber yard" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </motion.div>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            {ABOUT.values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-6 rounded-xl transition-all duration-300 hover:bg-white/10"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div className="text-3xl mb-3">{v.icon}</div>
                <h4
                  className="text-lg font-bold mb-2"
                  style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}
                >
                  {v.title}
                </h4>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(245,239,230,0.6)", fontFamily: "var(--font-sans)" }}
                >
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section id="team" className="py-20 pb-24" style={{ background: "var(--wood-dark)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="pill-label-light mb-4">Meet the Crew</span>
            <h2
              className="text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight mt-1"
              style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}
            >
              Our <span style={{ color: "var(--wood-light)" }}>Professionals</span>
            </h2>
            <p
              className="text-base leading-relaxed mt-3 mx-auto"
              style={{
                fontFamily: "var(--font-serif)",
                color: "rgba(245,239,230,0.65)",
                maxWidth: "520px",
              }}
            >
              The people behind every beam, board, and bespoke piece. Skilled, passionate,
              and proud of every grain.
            </p>
          </div>

          {TEAM.map((emp, i) => (
            <EmployeeRow key={emp.id} employee={emp} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
