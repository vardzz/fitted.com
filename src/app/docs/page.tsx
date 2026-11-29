import React from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/landing/Footer";

export default function DocsPage() {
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
            <Link href="/privacy" className="landing-nav-link">
              Privacy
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
      <main className="legal-page-container" style={{ maxWidth: "780px" }}>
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

        <h1 className="legal-title">Fitted Documentation & Technical Guide</h1>
        <p className="legal-updated">Engine Specification v2.4 • November 2026</p>

        <div>
          {/* Section 1 */}
          <section className="legal-section">
            <h2 className="legal-section-title">1. Architecture Overview: Deterministic vs. Generative</h2>
            <p className="legal-section-text">
              Fitted is built on a non-LLM, mathematical engine designed to solve the two biggest failure modes of modern resume builders: <strong>hallucination</strong> and <strong>layout spillover</strong>.
            </p>
            <p className="legal-section-text" style={{ marginTop: "10px" }}>
              Most AI resume tools pass your CV through generative models that fabricate metrics, embellish responsibilities, and rewrite bullet points into generic corporate jargon. Fitted replaces generative AI with a <em>deterministic token pipeline</em>. We parse your source text, measure exact character widths against Harvard typography matrices, and apply calibrated priority ranking—guaranteeing 100% token-level faithfulness.
            </p>
          </section>

          {/* Section 2 */}
          <section className="legal-section">
            <h2 className="legal-section-title">2. The Mathematical 56-Line Budget Rule</h2>
            <p className="legal-section-text">
              Recruiters spend an average of six seconds reviewing a candidate&rsquo;s resume. Research demonstrates that multi-page resumes for individual contributors correlate with higher drop-off rates.
            </p>
            <p className="legal-section-text" style={{ marginTop: "10px" }}>
              Standard Harvard formatting defines:
            </p>
            <ul style={{ paddingLeft: "20px", marginTop: "8px", fontSize: "14px", color: "#666666", lineHeight: "1.7" }}>
              <li><strong>Physical Canvas:</strong> 8.5 &times; 11 in (US Letter) with 0.75 in perimeter margins.</li>
              <li><strong>Typeface:</strong> Times New Roman / Garamond serif body text (10 pt), 11.5 pt leading.</li>
              <li><strong>Budget Limit:</strong> Exactly 56 physical vertical lines allocated across Header, Skills, Experience, Projects, and Education.</li>
            </ul>
            <p className="legal-section-text" style={{ marginTop: "10px" }}>
              If your master CV exceeds 56 lines, Fitted calculates the exact line cost of each bullet point (including word-wrap breaks) and selectively prioritizes high-impact experiences matched to your target role, ensuring zero second-page spillover without font squishing or artificial margin hacks.
            </p>
          </section>

          {/* Section 3 */}
          <section className="legal-section">
            <h2 className="legal-section-title">3. Eight Rules of ATS Compliance</h2>
            <p className="legal-section-text">
              Applicant Tracking Systems (such as Workday, Greenhouse, and Lever) parse resumes using plain-text stream readers. Fitted strictly adheres to 8 programmatic rules validated across automated test suites:
            </p>
            <ol style={{ paddingLeft: "20px", marginTop: "8px", fontSize: "14px", color: "#666666", lineHeight: "1.7" }}>
              <li><strong>Strict Single-Page PDF:</strong> The output PDF always contains exactly 1 page.</li>
              <li><strong>Standardized Section Headings:</strong> Uses recognizable headers: Skills, Experience, Projects, Education, Certifications.</li>
              <li><strong>Deterministic Section Ordering:</strong> Ordered hierarchically for fast human and machine scanning.</li>
              <li><strong>Clean Contact Metadata:</strong> Email, phone, location, and portfolio links are parsed into plain, un-masked text streams.</li>
              <li><strong>Zero Glyphs or Icon Fonts:</strong> Font-based icon fonts that render as corrupted private-use unicode symbols in ATS parsers are prohibited.</li>
              <li><strong>Standard ASCII Bullets:</strong> Employs standard bullet characters (<code>•</code>) recognized universally by text extraction pipelines.</li>
              <li><strong>Single-Column Layout:</strong> Multi-column tables and text boxes that scramble reading order in ATS parsers are excluded.</li>
              <li><strong>Token Faithfulness:</strong> Every bullet point in the rendered PDF exists verbatim in your source CV text.</li>
            </ol>
          </section>

          {/* Section 4 */}
          <section className="legal-section">
            <h2 className="legal-section-title">4. Role-Calibrated Priority Ranking</h2>
            <p className="legal-section-text">
              Fitted includes pre-calibrated relevance profiles across core engineering and data disciplines:
            </p>
            <ul style={{ paddingLeft: "20px", marginTop: "8px", fontSize: "14px", color: "#666666", lineHeight: "1.7" }}>
              <li><strong>Frontend Developer:</strong> Prioritizes UI architecture, component state management, TypeScript, React, Next.js, and core web vitals.</li>
              <li><strong>Data Analyst:</strong> Elevates SQL optimization, data modeling, BI dashboards, ETL pipelines, and statistical analysis.</li>
              <li><strong>AI / ML Engineer:</strong> Emphasizes model training, inference latency, PyTorch, evaluation pipelines, and vector databases.</li>
              <li><strong>Custom Job Role:</strong> Computes keyword relevance vectors dynamically from any custom job title or job specification you provide.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="legal-section">
            <h2 className="legal-section-title">5. Structuring Your Master CV for Maximum Score</h2>
            <p className="legal-section-text">
              To achieve the highest relevance ranking and cleanest formatting from Fitted, follow these structural conventions in your source input:
            </p>
            <ul style={{ paddingLeft: "20px", marginTop: "8px", fontSize: "14px", color: "#666666", lineHeight: "1.7" }}>
              <li><strong>Action-Metric-Impact Format:</strong> Begin bullets with active verbs followed by quantifiable metrics (e.g., &ldquo;Reduced API latency by 42% through Redis cache cluster...&rdquo;).</li>
              <li><strong>Explicit Date Ranges:</strong> Use clear chronological formats (e.g., &ldquo;Aug 2024 &ndash; Present&rdquo; or &ldquo;06/2023 &ndash; 12/2023&rdquo;).</li>
              <li><strong>Categorized Skills:</strong> Group your skills with clear category prefixes (e.g., &ldquo;Languages:&rdquo;, &ldquo;Frameworks:&rdquo;, &ldquo;Tools:&rdquo;).</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="legal-section">
            <h2 className="legal-section-title">6. Need Help or Have Questions?</h2>
            <p className="legal-section-text">
              Fitted is actively maintained. If you encounter an edge-case CV format or want to request a new role calibration, reach out directly:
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
