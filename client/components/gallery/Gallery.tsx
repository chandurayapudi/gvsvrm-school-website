"use client";

import { motion } from "framer-motion";

const images = [
  "/gallery/1.jpg",
  "/gallery/2.jpg",
  "/gallery/3.jpg",
  "/gallery/4.jpg",
  "/gallery/5.jpg",
  "/gallery/6.jpg",
];

const Gallery = () => {
  return (
    <section
      id="gallery"
      style={{
        padding: "8rem 1.5rem",
        background: "#f7f8fc",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 5rem" }}>
          <div className="section-label" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>
            School Gallery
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
            Capturing Moments{" "}
            <br/>
            <span className="heading-accent" style={{ fontWeight: 400 }}>Of Learning & Growth</span>
          </h2>
          <p style={{ marginTop: "1.25rem", fontSize: "1rem", color: "#64748b", lineHeight: 1.75, fontWeight: 400 }}>
            A glimpse into our vibrant classrooms, student activities, celebrations,
            and memorable school experiences.
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.08, duration: 0.55, ease: "easeOut" }}
              viewport={{ once: true }}
              style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "24px",
                cursor: "pointer",
                /* Alternate card heights for visual interest */
                height: index % 3 === 0 ? "420px" : "320px",
                boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                transition: "transform 400ms ease, box-shadow 400ms ease",
              }}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={image}
                alt={`School Gallery ${index + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 700ms ease",
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.07)")}
                onMouseLeave={e => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")}
              />

              {/* Hover overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(27,58,107,0.7) 0%, transparent 50%)",
                  opacity: 0,
                  transition: "opacity 400ms ease",
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.opacity = "1")}
                onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.opacity = "0")}
              />

              {/* Caption */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "24px 20px 20px",
                  background: "linear-gradient(to top, rgba(27,58,107,0.72) 0%, transparent 100%)",
                  transform: "translateY(8px)",
                  opacity: 0,
                  transition: "transform 400ms ease, opacity 400ms ease",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.opacity = "1";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(8px)";
                  (e.currentTarget as HTMLDivElement).style.opacity = "0";
                }}
              >
                <p style={{ color: "white", fontWeight: 700, fontSize: "1rem" }}>School Moments</p>
                <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.8rem", marginTop: "2px" }}>
                  Inspiring creativity and learning
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;