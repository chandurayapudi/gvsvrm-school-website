"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

interface Notice {
  _id: string;
  title: string;
  content: string;
  date?: string;
}

const Notices = () => {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/notices");
      setNotices(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="notices"
      className="section-light"
      style={{
        padding: "8rem 1.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="section-divider" />

      <div style={{ maxWidth: "1280px", margin: "4rem auto 0" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 5rem" }}>
          <div className="section-label" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>
            Latest Updates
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
            School Notices &{" "}
            <br />
            <span className="heading-accent" style={{ fontWeight: 400 }}>Announcements</span>
          </h2>
          <p style={{ marginTop: "1.25rem", fontSize: "1rem", color: "#64748b", lineHeight: 1.75, fontWeight: 400 }}>
            Stay informed with the latest school activities, announcements, and updates.
          </p>
        </div>

        {/* Notice Grid */}
        {loading ? (
          /* Skeleton loaders */
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "1.5rem" }}>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  borderRadius: "28px",
                  padding: "2.5rem",
                  background: "linear-gradient(160deg, #f5f8ff, #f0f4fc)",
                  border: "1px solid rgba(203,213,225,0.4)",
                  height: "200px",
                  animation: "pulse 2s ease-in-out infinite",
                }}
              />
            ))}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "1.5rem" }}>
            {notices.map((notice, index) => (
              <motion.div
                key={notice._id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true, margin: "-40px" }}
                className="card"
                style={{
                  borderRadius: "28px",
                  padding: "2.25rem",
                  position: "relative",
                  overflow: "hidden",
                  cursor: "default",
                  transition: "transform 300ms ease, box-shadow 300ms ease",
                }}
              >
                {/* Top accent */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "3px",
                    background: "linear-gradient(90deg, #1b3a6b, #2452a0)",
                    borderRadius: "999px",
                  }}
                />

                {/* Glossy number badge */}
                <div className="notice-badge" style={{ marginBottom: "1.25rem" }}>
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 800,
                    color: "#0a0f1e",
                    lineHeight: 1.3,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {notice.title}
                </h3>

                <p
                  style={{
                    marginTop: "0.75rem",
                    fontSize: "0.9rem",
                    color: "#64748b",
                    lineHeight: 1.75,
                    fontWeight: 400,
                  }}
                >
                  {notice.content}
                </p>
              </motion.div>
            ))}

            {notices.length === 0 && !loading && (
              <div
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "4rem",
                  color: "#94a3b8",
                  fontWeight: 500,
                }}
              >
                No notices at the moment. Check back soon!
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Notices;