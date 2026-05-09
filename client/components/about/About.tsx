"use client";

import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="section-light"
      style={{
        padding: "8rem 1.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient blobs */}
      <div
        className="blob"
        style={{ width: 500, height: 500, top: -80, right: -80, background: "rgba(36,82,160,0.06)" }}
      />
      <div
        className="blob"
        style={{ width: 400, height: 400, bottom: -60, left: -60, background: "rgba(233,168,32,0.05)" }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "5rem",
            alignItems: "center",
          }}
        >
          {/* Left — Image */}
          <motion.div
            initial={{ opacity: 0, x: -48 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: "-80px" }}
            style={{ position: "relative" }}
          >
            <div
              style={{
                borderRadius: "36px",
                overflow: "hidden",
                boxShadow: "0 24px 80px rgba(0,0,0,0.12)",
                position: "relative",
              }}
            >
              <img
                src="/about/school.jpg"
                alt="GVSVRM School Building"
                style={{
                  width: "100%",
                  height: "600px",
                  objectFit: "cover",
                  display: "block",
                  transition: "transform 700ms ease",
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.04)")}
                onMouseLeave={e => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")}
              />
              {/* Subtle gradient over image */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(27,58,107,0.5) 0%, transparent 55%)",
                }}
              />
            </div>

            {/* Floating glossy badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true }}
              style={{
                position: "absolute",
                bottom: "-20px",
                right: "-20px",
                background: "linear-gradient(160deg, rgba(255,255,255,0.95) 0%, rgba(240,244,252,0.90) 100%)",
                backdropFilter: "blur(20px) saturate(180%)",
                WebkitBackdropFilter: "blur(20px) saturate(180%)",
                border: "1px solid rgba(255,255,255,0.92)",
                borderRadius: "24px",
                padding: "24px 28px",
                maxWidth: "240px",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,1), 0 12px 40px rgba(27,58,107,0.14)",
                position: "absolute",
                overflow: "hidden",
              }}
            >
              {/* Inner gloss */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, transparent 100%)", borderRadius: "24px 24px 0 0", pointerEvents: "none" }} />
              <div style={{ fontSize: "2.2rem", fontWeight: 900, color: "#1b3a6b", letterSpacing: "-0.03em", position: "relative" }}>
                Since 1920
              </div>
              <div style={{ marginTop: "6px", fontSize: "0.85rem", color: "#64748b", fontWeight: 500, lineHeight: 1.5, position: "relative" }}>
                Building future leaders through excellence in education
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 48 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: "-80px" }}
          >
            <div className="section-label" style={{ marginBottom: "1.5rem" }}>
              About Our School
            </div>

            <h2
              style={{
                fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
                fontWeight: 900,
                color: "#0a0f1e",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
              }}
            >
              Inspiring Young Minds
              <br />
              <span className="heading-accent" style={{ fontWeight: 400 }}>
                Through Modern Education
              </span>
            </h2>

            <p
              style={{
                marginTop: "1.75rem",
                fontSize: "1.05rem",
                color: "#475569",
                lineHeight: 1.85,
                fontWeight: 400,
                maxWidth: "560px",
              }}
            >
              GVSVRM Municipal Model Primary School is dedicated to nurturing
              creativity, confidence, discipline, and academic excellence in every child.
              We believe education should empower students intellectually, socially,
              emotionally, and morally for the future.
            </p>

            {/* Feature cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
                marginTop: "2.5rem",
              }}
            >
              {[
                {
                  icon: "💡",
                  title: "Smart Learning",
                  desc: "Interactive methods designed for modern education.",
                },
                {
                  icon: "📈",
                  title: "Student Growth",
                  desc: "Confidence, creativity, and personality development.",
                },
                {
                  icon: "🤝",
                  title: "Community Values",
                  desc: "Respect, discipline, and teamwork at every step.",
                },
                {
                  icon: "🌟",
                  title: "Academic Excellence",
                  desc: "Consistent results through dedicated guidance.",
                },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="card-gradient-border"
                  style={{
                    borderRadius: "20px",
                    padding: "1.4rem",
                    cursor: "default",
                    background: "linear-gradient(160deg, #ffffff, #f5f8ff)",
                    boxShadow: "0 2px 12px rgba(27,58,107,0.06)",
                    transition: "transform 300ms ease, box-shadow 300ms ease",
                  }}
                  whileHover={{ y: -4 }}
                >
                  <div style={{ fontSize: "1.5rem", marginBottom: "10px" }}>{card.icon}</div>
                  <div style={{ fontWeight: 700, color: "#0a0f1e", fontSize: "0.95rem" }}>{card.title}</div>
                  <div style={{ marginTop: "5px", fontSize: "0.82rem", color: "#64748b", lineHeight: 1.6 }}>{card.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
