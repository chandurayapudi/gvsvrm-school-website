"use client";

import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      className="relative h-screen w-full overflow-hidden"
      style={{ background: "#f0f4fc" }}
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
        style={{ transform: "scale(1.04)" }}
      >
        <source src="/videos/school.mp4" type="video/mp4" />
      </video>

      {/* Premium dual-layer overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(240,244,252,0.35) 0%, rgba(240,244,252,0.25) 50%, rgba(240,244,252,0.88) 88%, #f0f4fc 100%)",
          backdropFilter: "blur(2px)",
        }}
      />

      {/* Ambient glows */}
      <div className="blob" style={{ width: 700, height: 700, top: -120, right: -120, background: "rgba(36, 82, 160, 0.10)" }} />
      <div className="blob" style={{ width: 500, height: 500, bottom: -80, left: -80, background: "rgba(233,168,32,0.07)" }} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          {/* Glossy Tag */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="hero-tag mb-8 mx-auto"
            style={{ width: "fit-content" }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #e9a820, #f5d060)",
                display: "inline-block",
                boxShadow: "0 0 8px rgba(233,168,32,0.6)",
                animation: "pulse-glow 2s ease-in-out infinite",
              }}
            />
            <span style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.18em", color: "#1b3a6b" }}>
              ADMISSIONS OPEN 2025–26
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            style={{
              fontSize: "clamp(2.8rem, 8vw, 6.5rem)",
              fontWeight: 900,
              color: "#0a0f1e",
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            Empowering
            <br />
            <span className="heading-accent">Young Minds</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            style={{
              marginTop: "1.75rem",
              fontSize: "clamp(1rem, 2vw, 1.2rem)",
              color: "#475569",
              fontWeight: 500,
              lineHeight: 1.7,
              maxWidth: "580px",
              marginInline: "auto",
            }}
          >
            GVSVRM Municipal Model Primary School — nurturing creativity,
            confidence, leadership, and lifelong learning for future generations.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7 }}
            style={{ display: "flex", gap: "16px", justifyContent: "center", marginTop: "2.5rem", flexWrap: "wrap" }}
          >
            <a href="#contact" className="btn-primary" style={{ textDecoration: "none" }}>Admissions Open</a>
            <a href="#facilities" className="btn-outline" style={{ textDecoration: "none" }}>Explore School</a>
          </motion.div>

          {/* Trust badges row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            style={{ display: "flex", gap: "24px", justifyContent: "center", marginTop: "2.5rem", flexWrap: "wrap" }}
          >
            {[
              { icon: "🏆", label: "Est. 1920" },
              { icon: "📚", label: "75+ Students" },
              { icon: "⭐", label: "5+ Teachers" },
            ].map((badge, i) => (
              <div
                key={i}
                className="hero-tag"
                style={{ gap: 6, padding: "6px 14px" }}
              >
                <span style={{ fontSize: "0.9rem" }}>{badge.icon}</span>
                <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#374151" }}>{badge.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="absolute bottom-10"
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}
        >
          <span style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.22em", color: "#94a3b8" }}>
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            style={{ width: 1.5, height: 30, background: "linear-gradient(to bottom, #94a3b8, transparent)" }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
