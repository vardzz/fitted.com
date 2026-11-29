import React from "react";
import { ArrowRight } from "lucide-react";

export default function ProofSection() {
  return (
    <section id="proof" className="landing-section">
      <div className="landing-section-header proof-section-header">
        <div className="proof-signature-badge">
          <span className="proof-badge-dot" aria-hidden="true" />
          <span>Transformation</span>
        </div>
        <h2 className="proof-signature-title">
          <span className="proof-title-from">Raw experience</span>
          <span className="proof-title-arrow" aria-hidden="true">→</span>
          <span className="proof-title-to">fitted precision.</span>
        </h2>
        <p className="landing-section-subtitle">
          Same authentic background. Reorganized, ranked, and budgeted onto a
          single page without fabricating a single fact.
        </p>
      </div>

      {/* Minimalist Two-Column Before / After Comparison */}
      <div className="proof-comparison-container">
        {/* Left Column: Original Multi-Page Sprawl */}
        <div className="proof-col proof-col-before">
          <div className="proof-col-header-clean">
            <span className="proof-col-label">Original CV</span>
            <span className="proof-col-sub">3 Pages • Unranked</span>
          </div>

          <div className="proof-document-preview before">
            <div className="proof-doc-line title">Alex Morgan</div>
            <div className="proof-doc-line sub">
              Software Developer & General Tech Enthusiast
            </div>

            <div className="proof-doc-divider" />

            <div className="proof-doc-section">
              <div className="proof-doc-sec-title">Work Experience</div>

              <div className="proof-doc-entry">
                <div className="proof-doc-entry-head">
                  <span className="entry-role">Software Associate</span>
                  <span className="entry-date">2021 – 2024</span>
                </div>
                <div className="proof-doc-bullet">
                  • Handled various ticket requests across customer databases and
                  legacy PHP services.
                </div>
                <div className="proof-doc-bullet">
                  • Attended weekly team standups and maintained Jira issue
                  backlogs.
                </div>
                <div className="proof-doc-bullet">
                  • Built dashboard prototypes using React, TypeScript, and
                  Tailwind CSS.
                </div>
                <div className="proof-doc-bullet">
                  • Wrote Python scripts to extract weekly analytics for business
                  intelligence reports.
                </div>
              </div>

              <div className="proof-doc-entry faded">
                <div className="proof-doc-entry-head">
                  <span className="entry-role">IT Operations Intern</span>
                  <span className="entry-date">2020 – 2021</span>
                </div>
                <div className="proof-doc-bullet">
                  • Configured office workstations and updated operating system
                  patches.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center Indicator Arrow */}
        <div className="proof-vs-arrow" aria-hidden="true">
          <ArrowRight size={18} strokeWidth={2} />
        </div>

        {/* Right Column: Tailored One-Page Harvard Result */}
        <div className="proof-col proof-col-after">
          <div className="proof-col-header-clean">
            <span className="proof-col-label active">Fitted Resume</span>
            <span className="proof-col-sub accent">Strict 1-Page • 56 Lines</span>
          </div>

          <div className="proof-document-preview after">
            <div className="proof-doc-line title serif">Alex Morgan</div>
            <div className="proof-doc-contact">
              alex.morgan@email.com • +1 (555) 019-2834 • San Francisco, CA
            </div>

            <div className="proof-doc-divider dark" />

            <div className="proof-doc-section">
              <div className="proof-doc-sec-title serif">
                TECHNICAL SKILLS
              </div>
              <div className="proof-doc-skills">
                <strong>Languages & Web:</strong> TypeScript, JavaScript, HTML5, CSS3, SQL
              </div>
              <div className="proof-doc-skills">
                <strong>Frameworks:</strong> React, Next.js, Redux Toolkit, Tailwind CSS
              </div>
            </div>

            <div className="proof-doc-section">
              <div className="proof-doc-sec-title serif">
                EXPERIENCE
              </div>
              <div className="proof-doc-entry">
                <div className="proof-doc-entry-head">
                  <span className="entry-role bold">Frontend Developer</span>
                  <span className="entry-date mono">2021 – 2024</span>
                </div>
                <div className="proof-doc-bullet highlight">
                  • Engineered core responsive web dashboards using React and TypeScript, reducing client-side load time by 42%.
                </div>
                <div className="proof-doc-bullet highlight">
                  • Architected reusable component design system adopted across 8 internal web applications.
                </div>
                <div className="proof-doc-bullet">
                  • Streamlined build pipelines and state orchestration, reducing bundle payload by 28%.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="proof-footnote">
        Authentic sample demonstration. Fitted organizes and budgets your real experience into academic Harvard formatting without inventing fake skills or achievements.
      </div>
    </section>
  );
}
