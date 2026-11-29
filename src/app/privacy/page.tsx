import React from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/landing/Footer";

export default function PrivacyPage() {
  return (
    <div className="landing-viewport">
      {/* Navigation */}
      <header className="landing-navbar-wrapper">
        <nav className="landing-navbar">
          <Link href="/" className="landing-nav-logo" aria-label="Fitted Home">
            <Image
              src="/fitted-name.png"
              alt="Fitted"
              width={70}
              height={21}
              priority
            />
          </Link>

          <div className="landing-nav-links">
            <Link href="/docs" className="landing-nav-link">
              Docs
            </Link>
            <Link href="/terms" className="landing-nav-link">
              Terms
            </Link>
          </div>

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
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back to Home</span>
        </Link>

        <h1 className="legal-title">Privacy Policy</h1>
        <p className="legal-updated">Effective Date: November 2026</p>

        <div>
          <section className="legal-section">
            <h2 className="legal-section-title">1. Introduction & Core Privacy Guarantee</h2>
            <p className="legal-section-text">
              At Fitted (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), we believe that your career history is personal, sensitive, and strictly your own. Fitted is built on a client-first, deterministic processing philosophy. We do not operate ad networks, sell user profiles, or commoditize candidate data.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">2. Zero Cloud Retention of Candidate CVs</h2>
            <p className="legal-section-text">
              When you upload or paste your source CV into Fitted, the text parsing, line-budget calculations, and deterministic role prioritization happen ephemerally in volatile memory. Your resume documents, employment history, metrics, and personal credentials are never stored in a permanent cloud database. Once your session ends or you refresh the application, your raw CV data is discarded.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">3. No AI Model Training on Your Credentials</h2>
            <p className="legal-section-text">
              Unlike generic generative AI tools, Fitted uses deterministic ranking algorithms rather than generative machine learning models. Your resume bullet points, company names, project descriptions, and contact information are <strong>never</strong> transmitted to third-party AI companies to train, fine-tune, or evaluate foundation models.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">4. Local Client-Side PDF Generation</h2>
            <p className="legal-section-text">
              Fitted compiles and formats your Harvard-layout one-page resume directly on the client side using vector rendering. The resulting PDF file is assembled in real-time in memory and downloaded directly to your device without intermediate cloud storage.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">5. Information We Process</h2>
            <p className="legal-section-text">
              We process only the minimum information necessary to produce your tailored resume:
            </p>
            <ul style={{ paddingLeft: "20px", marginTop: "8px", fontSize: "14px", color: "#666666", lineHeight: "1.7" }}>
              <li><strong>Source CV Content:</strong> Experience bullets, skill keywords, education entries, and project highlights provided directly by you.</li>
              <li><strong>Target Role Selection:</strong> The calibrated job profile or target position you select for line-budget prioritization.</li>
              <li><strong>Technical Metadata:</strong> Standard, non-identifying browser telemetry (such as viewport dimensions and error logs) used strictly to diagnose client-side rendering crashes.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">6. Cookies & Tracking Technologies</h2>
            <p className="legal-section-text">
              Fitted does not use third-party advertising trackers, cross-site profiling cookies, or tracking pixels. We may utilize standard browser local storage solely to preserve your active editing draft on your local machine so your progress is not lost upon accidental tab reloads.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">7. Data Security & Encryption</h2>
            <p className="legal-section-text">
              All communications between your browser and our hosting infrastructure are encrypted using modern Transport Layer Security (TLS 1.3). Access to our runtime environments is strictly restricted, and continuous automated scans ensure zero data leakage across network boundaries.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">8. Your Rights (GDPR & CCPA Compliance)</h2>
            <p className="legal-section-text">
              Because Fitted does not retain personal records or user databases, there is no persistent profile stored on our servers. You maintain complete control over your data at all times: clearing your browser cache immediately wipes all local draft state. If you have questions regarding your data privacy rights, we are fully committed to assisting you.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">9. Contact & Inquiries</h2>
            <p className="legal-section-text">
              For any questions, concerns, or inquiries regarding this Privacy Policy, please reach out directly:
            </p>
            <p style={{ marginTop: "8px", fontSize: "14px", color: "#111111", fontWeight: 600 }}>
              Email:{" "}
              <a href="mailto:vardz.dev@gmail.com" style={{ textDecoration: "underline", color: "#111111" }}>
                vardz.dev@gmail.com
              </a>
            </p>
          </section>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
