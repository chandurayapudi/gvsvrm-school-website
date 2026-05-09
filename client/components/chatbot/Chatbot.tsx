"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  from: "bot" | "user";
  text: string;
}

const QA: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["admission", "apply", "enroll", "join", "registration"],
    answer: "📋 Admissions for 2025–26 are open! Please visit the Contact section or call us at +91 9493474484 to start the process.",
  },
  {
    keywords: ["fee", "fees", "cost", "charges", "price"],
    answer: "💰 Our school is a government-aided municipal school with very affordable fees. Please contact us at +91 9493474484 for the exact fee structure.",
  },
  {
    keywords: ["class", "grade", "standard", "classes"],
    answer: "🏫 We offer classes from Grade 1 to Grade 7 (Primary). Each class has dedicated, experienced teachers.",
  },
  {
    keywords: ["timing", "time", "hours", "schedule", "open"],
    answer: "⏰ School hours are 9:00 AM – 4:30 PM, Monday to Saturday. Gates open at 8:45 AM.",
  },
  {
    keywords: ["location", "address", "where", "place", "directions"],
    answer: "📍 We are located at:\n\nWeavers Colony, beside Lavanya Hospital,\nPalakollu, Andhra Pradesh.\n\nFor more help call us at +91 9493474484.",
  },
  {
    keywords: ["teacher", "staff", "faculty"],
    answer: "👩‍🏫 We have 5+ expert, dedicated teachers committed to holistic development and academic excellence.",
  },
  {
    keywords: ["facility", "facilities", "lab", "library", "sport", "sports", "digital"],
    answer: "🏟️ Our facilities include smart classrooms, a digital lab, science lab, sports ground, arts programs, and a library.",
  },
  {
    keywords: ["contact", "phone", "call", "email", "reach"],
    answer: "📞 You can reach us at:\n• Phone: +91 9493474484\n• Email: gvsvrmschool@gmail.com\n• Location: Palakollu, Andhra Pradesh",
  },
  {
    keywords: ["about", "history", "established", "founded", "since"],
    answer: "🏛️ GVSVRM Municipal Model Primary School was established in 1920. With over 100 years of excellence, we are one of the most trusted schools in the region.",
  },
  {
    keywords: ["result", "performance", "achievement", "exam"],
    answer: "📈 Our students consistently achieve 100% pass rates. We focus on holistic development — academic, social, and emotional.",
  },
  {
    keywords: ["uniform", "dress"],
    answer: "👕 Students are required to wear the school uniform. Details are provided at the time of admission.",
  },
  {
    keywords: ["holiday", "vacation", "break"],
    answer: "📅 We follow the Andhra Pradesh state government academic calendar. Holidays are announced at the start of each term.",
  },
];

const GREETINGS = ["hi", "hello", "hey", "good morning", "good afternoon", "namaste"];
const THANKS = ["thank", "thanks", "thank you", "ok", "okay", "great", "got it"];

function getBotReply(input: string): string {
  const lower = input.toLowerCase().trim();

  if (GREETINGS.some((g) => lower.includes(g))) {
    return "👋 Hello! Welcome to GVSVRM School. How can I help you today?\n\nYou can ask me about:\n• Admissions\n• Fees & classes\n• School timings\n• Facilities\n• Contact info";
  }

  if (THANKS.some((t) => lower.includes(t))) {
    return "😊 You're welcome! Feel free to ask anything else, or reach us at +91 9493474484.";
  }

  for (const qa of QA) {
    if (qa.keywords.some((k) => lower.includes(k))) {
      return qa.answer;
    }
  }

  return "🤔 I'm not sure about that. You can contact us directly:\n• 📞 +91 9493474484\n• ✉️ gvsvrmschool@gmail.com\n\nOr try asking about admissions, fees, timings, or facilities!";
}

const SUGGESTIONS = ["Admissions", "Location", "Timings", "Facilities", "Contact"];

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "👋 Hi! I'm the GVSVRM School assistant.\n\nAsk me about admissions, fees, timings, facilities, or anything else!" },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: Message = { from: "user", text: trimmed };
    const botReply: Message = { from: "bot", text: getBotReply(trimmed) };

    setMessages((prev) => [...prev, userMsg, botReply]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <>
      {/* Chat panel */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "160px",
            right: "24px",
            width: "320px",
            maxHeight: "460px",
            zIndex: 49,
            borderRadius: "24px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            background: "linear-gradient(160deg, rgba(255,255,255,0.97) 0%, rgba(240,244,252,0.95) 100%)",
            backdropFilter: "blur(24px) saturate(180%)",
            WebkitBackdropFilter: "blur(24px) saturate(180%)",
            border: "1px solid rgba(255,255,255,0.92)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,1), 0 20px 60px rgba(27,58,107,0.20), 0 4px 16px rgba(0,0,0,0.08)",
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "linear-gradient(135deg, #1b3a6b, #2452a0)",
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(180deg, rgba(255,255,255,0.15) 0%, transparent 100%)", pointerEvents: "none" }} />
            <div
              style={{
                width: 36, height: 36, borderRadius: "50%",
                background: "rgba(255,255,255,0.15)",
                border: "1.5px solid rgba(255,255,255,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.1rem", flexShrink: 0,
              }}
            >
              🎓
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: "0.9rem" }}>GVSVRM Assistant</div>
              <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.72rem", marginTop: "1px", display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#4ade80", display: "inline-block" }} />
                Online
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "#fff", width: 28, height: 28, borderRadius: "50%", cursor: "pointer", fontSize: "0.9rem", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "14px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              scrollbarWidth: "thin",
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: msg.from === "user" ? "flex-end" : "flex-start",
                }}
              >
                <div
                  style={{
                    maxWidth: "82%",
                    padding: "9px 13px",
                    borderRadius: msg.from === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                    background: msg.from === "user"
                      ? "linear-gradient(135deg, #2452a0, #1b3a6b)"
                      : "rgba(255,255,255,0.9)",
                    color: msg.from === "user" ? "#fff" : "#1e293b",
                    fontSize: "0.82rem",
                    lineHeight: 1.55,
                    fontWeight: msg.from === "user" ? 500 : 400,
                    border: msg.from === "bot" ? "1px solid rgba(203,213,225,0.4)" : "none",
                    boxShadow: msg.from === "user"
                      ? "inset 0 1px 0 rgba(255,255,255,0.15), 0 3px 10px rgba(27,58,107,0.25)"
                      : "0 1px 4px rgba(0,0,0,0.05)",
                    whiteSpace: "pre-line",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Quick suggestions */}
          <div style={{ padding: "0 14px 10px", display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  padding: "5px 10px",
                  borderRadius: "999px",
                  border: "1px solid rgba(27,58,107,0.20)",
                  background: "rgba(36,82,160,0.06)",
                  color: "#2452a0",
                  cursor: "pointer",
                  transition: "all 200ms ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#1b3a6b";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(36,82,160,0.06)";
                  e.currentTarget.style.color = "#2452a0";
                }}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            style={{
              borderTop: "1px solid rgba(203,213,225,0.4)",
              padding: "10px 14px",
              display: "flex",
              gap: "8px",
              alignItems: "center",
              background: "rgba(255,255,255,0.6)",
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something…"
              suppressHydrationWarning
              style={{
                flex: 1,
                border: "1px solid rgba(203,213,225,0.5)",
                borderRadius: "12px",
                padding: "8px 12px",
                fontSize: "0.82rem",
                background: "rgba(255,255,255,0.85)",
                color: "#0a0f1e",
                outline: "none",
                fontFamily: "inherit",
              }}
            />
            <button
              type="submit"
              style={{
                width: 34, height: 34,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #2452a0, #1b3a6b)",
                border: "none",
                color: "#fff",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.9rem",
                flexShrink: 0,
                boxShadow: "0 2px 8px rgba(27,58,107,0.30)",
              }}
              suppressHydrationWarning
            >
              ➤
            </button>
          </form>
        </div>
      )}

      {/* Floating trigger button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open school chatbot"
        style={{
          position: "fixed",
          bottom: "104px",
          right: "24px",
          width: 52,
          height: 52,
          borderRadius: "50%",
          background: "linear-gradient(145deg, #2452a0, #1b3a6b)",
          border: "2px solid rgba(255,255,255,0.85)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25), 0 6px 20px rgba(27,58,107,0.40)",
          color: "#fff",
          fontSize: "1.3rem",
          cursor: "pointer",
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "transform 300ms ease, box-shadow 300ms ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.1) translateY(-2px)";
          e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.3), 0 10px 28px rgba(27,58,107,0.50)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1) translateY(0)";
          e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.25), 0 6px 20px rgba(27,58,107,0.40)";
        }}
      >
        {open ? "✕" : "💬"}
      </button>
    </>
  );
};

export default Chatbot;
