"use client";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      style={{
        background: "linear-gradient(175deg, #0d1f3c 0%, #112240 50%, #0a1628 100%)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient glows */}
      <div
        className="blob"
        style={{ width: 500, height: 500, top: -100, left: "20%", background: "rgba(36,82,160,0.12)" }}
      />
      <div
        className="blob"
        style={{ width: 300, height: 300, bottom: 0, right: "10%", background: "rgba(233,168,32,0.08)" }}
      />

      {/* Top glossy accent bar */}
      <div
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.12) 40%, rgba(233,168,32,0.30) 50%, rgba(255,255,255,0.12) 60%, transparent)",
        }}
      />

      {/* Main Footer */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "5rem 1.5rem 4rem", position: "relative", zIndex: 1 }}>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "3rem" }}>

          {/* Branding */}
          <div style={{ gridColumn: "span 1" }}>
            <h2 style={{ fontSize: "1.9rem", fontWeight: 900, color: "#ffffff", letterSpacing: "-0.02em" }}>
              GVSVRM{" "}
              <span style={{ color: "#e9a820", textShadow: "0 0 20px rgba(233,168,32,0.4)" }}>
                School
              </span>
            </h2>

            <p style={{ marginTop: "1.25rem", color: "#94a3b8", lineHeight: 1.75, fontSize: "0.9rem", fontWeight: 400, maxWidth: "260px" }}>
              Empowering young minds through creativity, discipline, innovation, and quality education since 1920.
            </p>

            {/* Social Icons */}
            <div style={{ display: "flex", gap: "12px", marginTop: "2rem" }}>
              {[
                { icon: <FaFacebookF size={13} />, color: "#1877f2", label: "Facebook" },
                { icon: <FaInstagram size={13} />, color: "#e1306c", label: "Instagram" },
                { icon: <FaYoutube size={13} />, color: "#ff0000", label: "YouTube" },
              ].map((social, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={social.label}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "linear-gradient(145deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))",
                    border: "1px solid rgba(255,255,255,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#94a3b8",
                    textDecoration: "none",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
                    transition: "all 300ms ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.color = social.color;
                    el.style.borderColor = social.color;
                    el.style.boxShadow = `0 4px 16px ${social.color}40`;
                    el.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.color = "#94a3b8";
                    el.style.borderColor = "rgba(255,255,255,0.12)";
                    el.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.08)";
                    el.style.transform = "translateY(0)";
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#ffffff", marginBottom: "1.5rem", letterSpacing: "0.04em", textTransform: "uppercase", fontSize: "0.78rem" }}>
              Quick Links
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                { label: "About Us", href: "#about" },
                { label: "Facilities", href: "#facilities" },
                { label: "Gallery", href: "#gallery" },
                { label: "Notices", href: "#notices" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  style={{
                    color: "#94a3b8",
                    textDecoration: "none",
                    fontSize: "0.9rem",
                    fontWeight: 500,
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    transition: "all 250ms ease",
                    width: "fit-content",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.color = "#e9a820";
                    el.style.transform = "translateX(4px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.color = "#94a3b8";
                    el.style.transform = "translateX(0)";
                  }}
                >
                  <span style={{ color: "#e9a820", fontSize: "0.6rem" }}>▶</span>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 style={{ fontSize: "0.78rem", fontWeight: 700, color: "#ffffff", marginBottom: "1.5rem", letterSpacing: "0.04em", textTransform: "uppercase" }}>
              Contact Info
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { icon: <FaMapMarkerAlt />, text: "Palakollu, Andhra Pradesh" },
                { icon: <FaPhoneAlt />, text: "+91 9493474484" },
                { icon: <FaEnvelope />, text: "gvsvrmschool@gmail.com" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <div
                    style={{
                      color: "#e9a820",
                      marginTop: "2px",
                      flexShrink: 0,
                      fontSize: "0.85rem",
                    }}
                  >
                    {item.icon}
                  </div>
                  <span style={{ color: "#94a3b8", fontSize: "0.9rem", lineHeight: 1.6 }}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Admissions CTA */}
          <div>
            <div
              style={{
                background: "linear-gradient(145deg, rgba(36,82,160,0.25), rgba(27,58,107,0.15))",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: "24px",
                padding: "1.75rem",
                position: "relative",
                overflow: "hidden",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
              }}
            >
              {/* Inner gloss */}
              <div
                style={{
                  position: "absolute",
                  top: 0, left: 0, right: 0,
                  height: "50%",
                  background: "linear-gradient(180deg, rgba(255,255,255,0.07) 0%, transparent 100%)",
                  borderRadius: "24px 24px 0 0",
                  pointerEvents: "none",
                }}
              />
              <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "#ffffff" }}>
                Admissions Open
              </h3>
              <p style={{ marginTop: "0.75rem", color: "#94a3b8", lineHeight: 1.65, fontSize: "0.875rem" }}>
                Join our inspiring educational journey and shape a brighter future for your child.
              </p>
              <button
                className="btn-primary"
                style={{ marginTop: "1.25rem", width: "100%", padding: "12px 24px", fontSize: "0.9rem" }}
              >
                Apply Now
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "1.5rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span style={{ color: "#475569", fontSize: "0.82rem", fontWeight: 500 }}>
            © {new Date().getFullYear()} GVSVRM Municipal Model Primary School. All Rights Reserved.
          </span>
          <span
            style={{
              color: "#475569",
              fontSize: "0.82rem",
              fontWeight: 500,
            }}
          >
            Designed with ❤️ for education
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;