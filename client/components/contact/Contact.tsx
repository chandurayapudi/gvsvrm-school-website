"use client";

import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const Contact = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post("http://localhost:5000/api/contact", { name, phone, message });
      setSent(true);
      setName("");
      setPhone("");
      setMessage("");
      setTimeout(() => setSent(false), 4000);
    } catch (error) {
      console.log(error);
    } finally {
      setSending(false);
    }
  };

  const inputStyle = {
    width: "100%",
    background: "linear-gradient(160deg, rgba(255,255,255,0.9) 0%, rgba(240,244,252,0.8) 100%)",
    border: "1px solid rgba(203,213,225,0.6)",
    borderRadius: "14px",
    padding: "12px 16px",
    fontSize: "0.9rem",
    color: "#0a0f1e",
    outline: "none",
    boxSizing: "border-box" as const,
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8), 0 1px 4px rgba(27,58,107,0.06)",
    transition: "border-color 250ms ease, box-shadow 250ms ease",
    fontFamily: "inherit",
  };

  return (
    <section
      id="contact"
      className="section-light"
      style={{ padding: "8rem 1.5rem", position: "relative", overflow: "hidden" }}
    >
      {/* Ambient blobs */}
      <div className="blob" style={{ width: 500, height: 500, top: -80, right: -80, background: "rgba(36,82,160,0.06)" }} />
      <div className="blob" style={{ width: 350, height: 350, bottom: -60, left: -60, background: "rgba(233,168,32,0.06)" }} />

      <div className="section-divider" />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div className="section-label" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>
            Contact Us
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 900, color: "#0a0f1e", lineHeight: 1.1, letterSpacing: "-0.03em" }}>
            Let&apos;s Connect{" "}
            <span className="heading-accent" style={{ fontWeight: 400 }}>With Our School</span>
          </h2>
          <p style={{ marginTop: "1rem", fontSize: "1rem", color: "#64748b", maxWidth: "480px", margin: "1rem auto 0", lineHeight: 1.7 }}>
            Reach out for admissions, inquiries, and school-related information.
          </p>
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", alignItems: "start" }}>

          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
          >
            {/* Info card */}
            <div
              className="card-gradient-border"
              style={{
                borderRadius: "24px",
                padding: "2rem",
                background: "linear-gradient(160deg, #ffffff, #f5f8ff)",
                boxShadow: "0 4px 20px rgba(27,58,107,0.08)",
              }}
            >
              <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "#0a0f1e", marginBottom: "1.5rem" }}>
                School Information
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  { icon: "📍", label: "Palakollu, Andhra Pradesh" },
                  { icon: "📞", label: "+91 9493474484" },
                  { icon: "✉️", label: "gvsvrmschool@gmail.com" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div
                      className="icon-glossy"
                      style={{
                        width: 40, height: 40, flexShrink: 0,
                        background: "linear-gradient(145deg, rgba(36,82,160,0.10), rgba(27,58,107,0.06))",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "1rem",
                      }}
                    >
                      {item.icon}
                    </div>
                    <span style={{ fontSize: "0.9rem", color: "#475569", fontWeight: 500 }}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Admissions CTA card */}
            <div
              style={{
                borderRadius: "24px",
                padding: "2rem",
                background: "linear-gradient(145deg, #1b3a6b, #2452a0)",
                position: "relative",
                overflow: "hidden",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.15), 0 8px 32px rgba(27,58,107,0.30)",
              }}
            >
              {/* Inner gloss */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(180deg, rgba(255,255,255,0.10) 0%, transparent 100%)", borderRadius: "24px 24px 0 0", pointerEvents: "none" }} />
              <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, background: "rgba(255,255,255,0.06)", borderRadius: "50%", filter: "blur(20px)" }} />
              <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "#ffffff", position: "relative" }}>
                🎓 Admissions Open
              </h3>
              <p style={{ marginTop: "0.75rem", color: "rgba(255,255,255,0.75)", fontSize: "0.875rem", lineHeight: 1.65, position: "relative" }}>
                Empower your child with quality education, creativity, and future-ready learning.
              </p>
              <div style={{ marginTop: "1.25rem", height: "2px", width: "40px", borderRadius: "999px", background: "linear-gradient(90deg, #e9a820, #f5d060)" }} />
            </div>
          </motion.div>

          {/* Right — Glossy Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            style={{
              background: "linear-gradient(160deg, rgba(255,255,255,0.95) 0%, rgba(240,244,252,0.90) 100%)",
              backdropFilter: "blur(24px) saturate(180%)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
              border: "1px solid rgba(255,255,255,0.92)",
              borderRadius: "28px",
              padding: "2rem",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,1), 0 8px 40px rgba(27,58,107,0.10)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Specular gloss */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "45%", background: "linear-gradient(180deg, rgba(255,255,255,0.55) 0%, transparent 100%)", borderRadius: "28px 28px 0 0", pointerEvents: "none" }} />

            <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "#0a0f1e", marginBottom: "1.5rem", position: "relative" }}>
              Send a Message
            </h3>

            {/* Name + Phone side by side */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem", position: "relative" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "#475569", marginBottom: "6px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  style={inputStyle}
                  required
                  suppressHydrationWarning
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "rgba(27,58,107,0.40)";
                    e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.9), 0 0 0 3px rgba(27,58,107,0.08)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "rgba(203,213,225,0.6)";
                    e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.8), 0 1px 4px rgba(27,58,107,0.06)";
                  }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "#475569", marginBottom: "6px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                  Phone
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  style={inputStyle}
                  required
                  suppressHydrationWarning
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "rgba(27,58,107,0.40)";
                    e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.9), 0 0 0 3px rgba(27,58,107,0.08)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "rgba(203,213,225,0.6)";
                    e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.8), 0 1px 4px rgba(27,58,107,0.06)";
                  }}
                />
              </div>
            </div>

            {/* Message */}
            <div style={{ marginBottom: "1.25rem", position: "relative" }}>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "#475569", marginBottom: "6px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                Message
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help you?"
                style={{ ...inputStyle, resize: "none", lineHeight: 1.6 }}
                required
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "rgba(27,58,107,0.40)";
                  e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.9), 0 0 0 3px rgba(27,58,107,0.08)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "rgba(203,213,225,0.6)";
                  e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.8), 0 1px 4px rgba(27,58,107,0.06)";
                }}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn-primary"
              suppressHydrationWarning
              style={{ width: "100%", padding: "13px 24px", fontSize: "0.95rem", opacity: sending ? 0.7 : 1, cursor: sending ? "not-allowed" : "pointer", position: "relative" }}
              disabled={sending}
            >
              {sending ? "Sending…" : sent ? "✓ Message Sent!" : "Send Message"}
            </button>

            {sent && (
              <p style={{ textAlign: "center", marginTop: "0.75rem", fontSize: "0.82rem", color: "#16a34a", fontWeight: 600 }}>
                We&apos;ll get back to you soon! 🎉
              </p>
            )}
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default Contact;