"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

const stats = [
  { value: "75+", label: "Students", desc: "Enrolled & growing every year", icon: "👨‍🎓" },
  { value: "5+", label: "Expert Teachers", desc: "Passionate, dedicated educators", icon: "👩‍🏫" },
  { value: "100%", label: "Learning Focus", desc: "Holistic development approach", icon: "🎯" },
];

const Stats = () => {
  return (
    <section
      className="relative z-20 section-white"
      style={{
        paddingTop: "9rem",
        paddingBottom: "6rem",
        paddingInline: "1.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle ambient */}
      <div className="blob" style={{ width: 400, height: 400, top: -60, left: "50%", transform: "translateX(-50%)", background: "rgba(36,82,160,0.04)" }} />

      {/* Top divider */}
      <div className="section-divider" />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          marginTop: "4rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {stats.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.13, duration: 0.65, ease: "easeOut" }}
            viewport={{ once: true }}
            className="card-gradient-border"
            style={{
              borderRadius: "28px",
              padding: "2.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              cursor: "default",
              transition: "transform 350ms ease, box-shadow 350ms ease",
              boxShadow: "0 2px 12px rgba(27,58,107,0.06), 0 16px 40px rgba(27,58,107,0.05)",
            }}
            whileHover={{
              y: -8,
              boxShadow: "0 8px 30px rgba(27,58,107,0.14), 0 30px 60px rgba(27,58,107,0.08)",
            }}
          >
            {/* Icon */}
            <div
              className="icon-glossy"
              style={{
                width: 56,
                height: 56,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.5rem",
                background: "linear-gradient(145deg, rgba(36,82,160,0.10), rgba(27,58,107,0.06))",
                marginBottom: "4px",
              }}
            >
              {item.icon}
            </div>

            {/* Number */}
            <span className="stat-number">{item.value}</span>

            {/* Label */}
            <span style={{ fontSize: "1.05rem", fontWeight: 700, color: "#0a0f1e", marginTop: "2px" }}>
              {item.label}
            </span>

            {/* Desc */}
            <span style={{ fontSize: "0.875rem", color: "#94a3b8", fontWeight: 500, lineHeight: 1.6 }}>
              {item.desc}
            </span>

            {/* Glossy gold accent bar */}
            <div
              style={{
                marginTop: "1.25rem",
                height: "3px",
                width: "48px",
                borderRadius: "999px",
                background: "linear-gradient(90deg, #e9a820, #f5d060, #e9a820)",
                backgroundSize: "200% auto",
                animation: "shimmer 3s linear infinite",
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
