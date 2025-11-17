"use client";

import { useMemo, useState } from "react";

type Highlight = {
  title: string;
  description: string;
  metric: string;
};

type PlaybookStep = {
  title: string;
  copy: string;
};

const highlights: Highlight[] = [
  {
    title: "Agentic Interfaces",
    description: "Craft adaptive flows powered by server actions, streaming UIs, and contextual hints.",
    metric: "Adaptive UX"
  },
  {
    title: "Realtime Ready",
    description: "Plug into Supabase, Firebase, or your WebSocket fabric in minutes with composable hooks.",
    metric: "Streaming APIs"
  },
  {
    title: "Deploy in One Command",
    description: "Target Vercel for global delivery with zero-config image optimization and edge caching.",
    metric: "Global Edge"
  }
];

const playbook: PlaybookStep[] = [
  {
    title: "Define Your Persona",
    copy: "Sketch an assistant profile, tone, and guardrails to power consistent conversations."
  },
  {
    title: "Map Autonomy Levels",
    copy: "Describe which actions trigger automation, and where humans loop in for verification."
  },
  {
    title: "Ship & Iterate",
    copy: "Deploy with built-in observability, capture transcripts, and tune prompts with confidence."
  }
];

export default function HomePage() {
  const [selection, setSelection] = useState(playbook[0].title);

  const active = useMemo(
    () => playbook.find((item) => item.title === selection) ?? playbook[0],
    [selection]
  );

  return (
    <div className="app">
      <div className="noise" />
      <main className="main">
        <div className="shell">
          <section className="hero">
            <span className="badge">
              <span role="img" aria-label="sparkles">
                ✨
              </span>
              Agentic Launchpad
            </span>
            <h1>Design agent-first experiences without friction.</h1>
            <p>
              Launch a polished agentic workspace featuring orchestrated workflows, lightning-fast server
              actions, and responsive UI patterns ready for Vercel deployment.
            </p>
            <div className="cta-group">
              <a className="cta-primary" href="#playbook">
                Explore the playbook
              </a>
              <a className="cta-secondary" href="#highlights">
                View capabilities
              </a>
            </div>
          </section>

          <section id="highlights" className="grid" aria-label="Highlights">
            {highlights.map((item) => (
              <article key={item.title} className="tile">
                <header>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </header>
                <footer style={{ marginTop: "1.25rem", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {item.metric}
                </footer>
              </article>
            ))}
          </section>

          <section id="playbook" className="tile" style={{ display: "grid", gap: "1.8rem" }}>
            <header>
              <h3 style={{ marginBottom: "0.3rem" }}>Agent Playbook</h3>
              <p style={{ margin: 0, color: "var(--muted)", lineHeight: 1.55 }}>
                Toggle the steps to understand how to go from concept to deployable agent experiences.
              </p>
            </header>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              {playbook.map((step) => {
                const isActive = active.title === step.title;
                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => setSelection(step.title)}
                    style={{
                      textAlign: "left",
                      borderRadius: "16px",
                      border: isActive ? "1px solid rgba(88, 166, 255, 0.45)" : "1px solid rgba(240, 246, 252, 0.08)",
                      background: isActive ? "rgba(88, 166, 255, 0.16)" : "rgba(2, 12, 24, 0.85)",
                      padding: "1rem 1.2rem",
                      color: "inherit",
                      cursor: "pointer",
                      transition: "transform 0.18s ease, border-color 0.18s ease, background 0.18s ease",
                      boxShadow: isActive ? "0 18px 36px rgba(29, 155, 240, 0.3)" : "none"
                    }}
                    aria-pressed={isActive}
                  >
                    <div style={{ fontWeight: 600, marginBottom: "0.35rem" }}>{step.title}</div>
                    <div style={{ color: "var(--muted)", lineHeight: 1.55 }}>{step.copy}</div>
                  </button>
                );
              })}
            </div>
            <div
              style={{
                borderRadius: "18px",
                border: "1px solid rgba(88, 166, 255, 0.4)",
                background: "rgba(14, 25, 44, 0.65)",
                padding: "1.4rem 1.6rem",
                display: "grid",
                gap: "0.75rem"
              }}
            >
              <div style={{ fontSize: "0.8rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(88, 166, 255, 0.9)" }}>
                Focus
              </div>
              <div style={{ fontWeight: 600, fontSize: "1.1rem" }}>{active.title}</div>
              <div style={{ color: "var(--muted)", lineHeight: 1.6 }}>{active.copy}</div>
            </div>
          </section>
        </div>
      </main>
      <footer className="footer">Built for the next wave of agentic applications.</footer>
    </div>
  );
}
