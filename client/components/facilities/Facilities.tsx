"use client";

import { motion } from "framer-motion";
import { FaBookOpen, FaChalkboardTeacher, FaLaptopCode, FaFutbol, FaFlask, FaMusic } from "react-icons/fa";

const facilities = [
  {
    icon: <FaBookOpen />,
    title: "Modern Learning",
    description: "Interactive classrooms designed to inspire creativity and engagement.",
    gradient: "linear-gradient(145deg, #dbeafe, #bfdbfe)",
    iconColor: "#1d4ed8",
    glow: "rgba(29,78,216,0.18)",
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Expert Teachers",
    description: "Dedicated educators focused on every student's academic growth.",
    gradient: "linear-gradient(145deg, #fef3c7, #fde68a)",
    iconColor: "#d97706",
    glow: "rgba(217,119,6,0.18)",
  },
  {
    icon: <FaLaptopCode />,
    title: "Digital Education",
    description: "Technology-enabled learning for future-ready students.",
    gradient: "linear-gradient(145deg, #dcfce7, #bbf7d0)",
    iconColor: "#16a34a",
    glow: "rgba(22,163,74,0.18)",
  },
  {
    icon: <FaFutbol />,
    title: "Sports & Activities",
    description: "Physical fitness, teamwork, and extracurricular excellence.",
    gradient: "linear-gradient(145deg, #fce7f3, #fbcfe8)",
    iconColor: "#db2777",
    glow: "rgba(219,39,119,0.18)",
  },
  {
    icon: <FaFlask />,
    title: "Science Lab",
    description: "Hands-on experiments that spark curiosity and discovery.",
    gradient: "linear-gradient(145deg, #ede9fe, #ddd6fe)",
    iconColor: "#7c3aed",
    glow: "rgba(124,58,237,0.18)",
  },
  {
    icon: <FaMusic />,
    title: "Arts & Culture",
    description: "Music, dance, and arts programs for creative expression.",
    gradient: "linear-gradient(145deg, #fff7ed, #fed7aa)",
    iconColor: "#ea580c",
    glow: "rgba(234,88,12,0.18)",
  },
];

const Facilities = () => {
  return (
    <section
      id="facilities"
      className="section-light"
      style={{
        padding: "8rem 1.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient blobs */}
      <div className="blob" style={{ width: 500, height: 500, top: -80, right: -80, background: "rgba(36,82,160,0.05)" }} />
      <div className="blob" style={{ width: 400, height: 400, bottom: -60, left: -60, background: "rgba(233,168,32,0.06)" }} />

      <div className="section-divider" style={{ marginBottom: "0" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Heading */}
        <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 5rem" }}>
          <div className="section-label" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>
            Our Facilities
          </div>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 900,
              color: "#0a0f1e",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            Creating a Modern{" "}
            <span className="heading-accent" style={{ fontWeight: 400 }}>Learning Environment</span>
          </h2>
          <p style={{ marginTop: "1.25rem", fontSize: "1rem", color: "#64748b", lineHeight: 1.75, fontWeight: 400 }}>
            We provide students with an inspiring, engaging, and future-focused educational
            atmosphere designed for holistic growth.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {facilities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true, margin: "-40px" }}
              className="card"
              style={{
                borderRadius: "28px",
                padding: "2.25rem",
                textAlign: "center",
                cursor: "default",
              }}
              whileHover={{ y: -8 }}
            >
              {/* Glossy Icon */}
              <div
                className="icon-glossy"
                style={{
                  width: "72px",
                  height: "72px",
                  margin: "0 auto",
                  background: item.gradient,
                  color: item.iconColor,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.65rem",
                  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.8), 0 6px 20px ${item.glow}`,
                }}
              >
                {item.icon}
              </div>

              {/* Title */}
              <h3
                style={{
                  marginTop: "1.5rem",
                  fontSize: "1.1rem",
                  fontWeight: 800,
                  color: "#0a0f1e",
                  letterSpacing: "-0.01em",
                }}
              >
                {item.title}
              </h3>

              {/* Desc */}
              <p
                style={{
                  marginTop: "0.6rem",
                  fontSize: "0.875rem",
                  color: "#64748b",
                  lineHeight: 1.7,
                  fontWeight: 400,
                }}
              >
                {item.description}
              </p>

              {/* Colored bottom accent */}
              <div
                style={{
                  marginTop: "1.5rem",
                  height: "2px",
                  width: "40px",
                  borderRadius: "999px",
                  background: item.gradient,
                  margin: "1.5rem auto 0",
                  boxShadow: `0 2px 8px ${item.glow}`,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;