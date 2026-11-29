import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function DocsPage() {
  return (
    <div className="landing-viewport">
      {/* Pill Navbar */}
      <header className="landing-navbar-wrapper">
        <nav className="landing-navbar">
          <Link href="/" className="landing-nav-logo">
            <Image
              src="/fitted-name.png"
              alt="Fitted"
              width={110}
              height={30}
              priority
            />
          </Link>

          <Link href="/app" className="landing-btn-launch">
            Launch App
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="legal-page-container">
        <Link href="/" className="legal-back-link">
          <svg
            width={14}
            height={14}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Overview
        </Link>

        <h1 className="legal-title">Documentation</h1>
        <p className="legal-date">Last updated: November 2026</p>

        <section className="legal-section">
          <h2>1. Introduction to Fitted</h2>
          <p>
            Fitted is a deterministic, non-LLM resume optimization engine designed
            to tailor engineering and technical CVs to target roles while enforcing
            a mathematical 56-line one-page budget.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. Zero-Hallucination Philosophy</h2>
          <p>
            Unlike generative AI tools that rewrite or invent claims, Fitted
            operates strictly on verbatim extraction. Every bullet point, metric,
            and skill in your output resume is sourced directly from your input CV
            without generative alteration.
          </p>
        </section>

        <section className="legal-section">
          <h2>3. Deterministic 56-Line Budget limit</h2>
          <p>
            Fitted computes typography metrics line-by-line using standard Harvard
            editorial formatting (10pt serif body text, 0.75in margins). If your
            content exceeds 56 lines, our deterministic scoring algorithm prioritizes
            the most relevant experiences for your target role and trims lower-priority
            items to guarantee a strict 1-page PDF.
          </p>
        </section>

        <section className="legal-section">
          <h2>4. Role Calibration</h2>
          <p>
            Fitted supports calibrated profiles including Frontend Developer,
            Data Analyst, AI / ML Engineer, and custom job target roles. Skills and
            experience bullets are ranked based on calibrated relevance vectors.
          </p>
        </section>

        <section className="legal-section">
          <h2>5. Privacy & Data Integrity</h2>
          <p>
            Your CV data is processed in memory and never stored, sold, or shared
            with third parties. For more details, consult our{" "}
            <Link href="/privacy" style={{ textDecoration: "underline" }}>
              Privacy Policy
            </Link>.
          </p>
        </section>
      </main>
    </div>
  );
}
