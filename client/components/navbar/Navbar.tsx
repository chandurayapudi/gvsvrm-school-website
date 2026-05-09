"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Notices", href: "#notices" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Floating Navbar Wrapper */}
      <div
        className="fixed top-0 left-0 w-full z-50 flex justify-center pointer-events-none"
        style={{ padding: scrolled ? "10px 20px" : "18px 20px", transition: "padding 400ms ease" }}
      >
        <motion.nav
          initial={false}
          animate={
            scrolled
              ? { boxShadow: "0 8px 40px rgba(27,58,107,0.12), 0 2px 0 rgba(255,255,255,0.6) inset" }
              : { boxShadow: "0 0px 0px rgba(0,0,0,0)" }
          }
          className="w-full max-w-7xl pointer-events-auto transition-all duration-500"
          style={{
            borderRadius: "999px",
            background: scrolled
              ? "linear-gradient(160deg, rgba(255,255,255,0.88) 0%, rgba(240,244,252,0.82) 100%)"
              : "transparent",
            backdropFilter: scrolled ? "blur(28px) saturate(200%)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(28px) saturate(200%)" : "none",
            border: scrolled ? "1px solid rgba(255,255,255,0.92)" : "1px solid transparent",
          }}
        >
          {/* Specular highlight on scrolled navbar */}
          {scrolled && (
            <div
              style={{
                position: "absolute",
                top: 0, left: 0, right: 0,
                height: "50%",
                background: "linear-gradient(180deg, rgba(255,255,255,0.55) 0%, transparent 100%)",
                borderRadius: "999px 999px 0 0",
                pointerEvents: "none",
              }}
            />
          )}

          <div className="flex justify-between items-center px-6 py-3" style={{ position: "relative", zIndex: 1 }}>
            {/* Logo */}
            <Link
              href="/"
              style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}
            >
              <Image
                src="/logo.png"
                alt="GVSVRM School Logo"
                width={38}
                height={38}
                style={{ borderRadius: "50%", filter: "drop-shadow(0 2px 6px rgba(27,58,107,0.25))" }}
                priority
              />
              <span
                className="text-2xl font-extrabold tracking-tight"
                style={{ color: "#1b3a6b" }}
              >
                GVSVRM <span style={{ color: "#e9a820", textShadow: "0 0 20px rgba(233,168,32,0.3)" }}>School</span>
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold tracking-wide"
                  style={{
                    color: "#374151",
                    textDecoration: "none",
                    position: "relative",
                    padding: "4px 0",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "#1b3a6b";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "#374151";
                  }}
                >
                  {link.label}
                </a>
              ))}

              {/* Glossy Admin Button */}
              <a
                href="/login"
                style={{
                  padding: "10px 24px",
                  textDecoration: "none",
                  background: "linear-gradient(160deg, #2452a0 0%, #1b3a6b 100%)",
                  color: "#ffffff",
                  borderRadius: "999px",
                  fontWeight: 700,
                  fontSize: "0.875rem",
                  position: "relative",
                  overflow: "hidden",
                  display: "inline-flex",
                  alignItems: "center",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.22), 0 4px 14px rgba(27,58,107,0.35)",
                  letterSpacing: "0.01em",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: 0, left: 0, right: 0,
                    height: "50%",
                    background: "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, transparent 100%)",
                    borderRadius: "999px 999px 0 0",
                    pointerEvents: "none",
                  }}
                />
                Admin Login
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-2xl"
              style={{ color: "#1b3a6b", background: "none", border: "none", cursor: "pointer" }}
            >
              {menuOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden fixed z-40"
            style={{
              top: "84px",
              left: "16px",
              right: "16px",
              borderRadius: "28px",
              padding: "24px",
              background: "linear-gradient(160deg, rgba(255,255,255,0.96) 0%, rgba(240,244,252,0.95) 100%)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.9)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.95), 0 20px 60px rgba(27,58,107,0.14)",
            }}
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    padding: "12px 16px",
                    borderRadius: "12px",
                    color: "#374151",
                    fontWeight: 600,
                    textDecoration: "none",
                    borderBottom: "1px solid rgba(203,213,225,0.35)",
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/login"
                style={{
                  marginTop: "12px",
                  display: "block",
                  textAlign: "center",
                  background: "linear-gradient(160deg, #2452a0 0%, #1b3a6b 100%)",
                  color: "white",
                  padding: "14px",
                  borderRadius: "14px",
                  fontWeight: 700,
                  textDecoration: "none",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2), 0 4px 14px rgba(27,58,107,0.30)",
                }}
              >
                Admin Login
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
