import React from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/landing/Footer";

export default function TermsPage() {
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
            <Link href="/privacy" className="landing-nav-link">
              Privacy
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

        <h1 className="legal-title">Terms of Service</h1>
        <p className="legal-updated">Effective Date: November 2026</p>

        <div>
          <section className="legal-section">
            <h2 className="legal-section-title">1. Acceptance of Terms</h2>
            <p className="legal-section-text">
              By accessing, browsing, or utilizing the services provided by Fitted (&ldquo;Service,&rdquo; &ldquo;we,&rdquo; or &ldquo;us&rdquo;), you acknowledge that you have read, understood, and agreed to be bound by these Terms of Service. If you do not agree to these terms, you must discontinue use of the Service immediately.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">2. Scope of Service & Mathematical Budgeting</h2>
            <p className="legal-section-text">
              Fitted provides software tools designed to structure, calibrate, and format technical CVs into a standardized 1-page Harvard layout enforcing a strict mathematical 56-line budget limit. Fitted is an editorial productivity tool, not an employment agency, headhunter, or career placement service. We make no guarantee of employment, job interviews, or hiring outcomes.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">3. The &ldquo;Copy, Never Compose&rdquo; Standard</h2>
            <p className="legal-section-text">
              Fitted operates under a strict verbatim standard. The Service parses, measures, and prioritizes the content you supply; it does not fabricate, hallucinate, or invent work experience. You remain solely and exclusively responsible for the factual accuracy, truthfulness, and authenticity of the credentials, metrics, titles, and dates included in your resume.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">4. Intellectual Property & Ownership of Career Content</h2>
            <p className="legal-section-text">
              You retain full, unencumbered ownership of all resume text, professional experiences, and personal data you input into Fitted, as well as all resulting PDF resumes generated. Fitted claims zero ownership or licensing rights over your career artifacts. Fitted&rsquo;s logos, website design, deterministic ranking algorithms, and typography budget software remain the exclusive intellectual property of Fitted.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">5. Acceptable Use Policy</h2>
            <p className="legal-section-text">
              You agree to use Fitted solely for lawful, legitimate career advancement purposes. You must not:
            </p>
            <ul style={{ paddingLeft: "20px", marginTop: "8px", fontSize: "14px", color: "#666666", lineHeight: "1.7" }}>
              <li>Submit fraudulent, deceptive, or maliciously fabricated identity credentials.</li>
              <li>Reverse engineer, decompile, scrape, or automate high-volume API requests against Fitted&rsquo;s infrastructure.</li>
              <li>Attempt to bypass security boundaries, rate limits, or sandbox constraints.</li>
              <li>Transmit malware, malicious payloads, or corrupted document structures into our parsing engine.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">6. Disclaimer of Warranties</h2>
            <p className="legal-section-text">
              The Service is provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis without warranties of any kind, whether express or implied. While Fitted is engineered to produce clean, ATS-compliant documents adhering to standard typography guidelines, we do not guarantee that third-party applicant tracking systems or hiring software will parse every custom character or formatting choice identically.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">7. Limitation of Liability</h2>
            <p className="legal-section-text">
              To the fullest extent permitted by applicable law, in no event shall Fitted, its developer, or affiliates be liable for any direct, indirect, incidental, special, consequential, or punitive damages resulting from your use or inability to use the Service, including but not limited to lost job opportunities or business interruption.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">8. Modifications & Severability</h2>
            <p className="legal-section-text">
              We reserve the right to modify these Terms at any time. Material changes will be reflected by the &ldquo;Effective Date&rdquo; posted above. If any provision of these Terms is determined to be unlawful or unenforceable, the remaining provisions will continue in full force and effect.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-title">9. Contact & Inquiries</h2>
            <p className="legal-section-text">
              For any questions, legal notices, or feedback regarding these Terms, please reach out directly:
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
