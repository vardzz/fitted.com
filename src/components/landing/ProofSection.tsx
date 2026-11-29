import React from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export default function ProofSection() {
  return (
    <section id="proof" className="landing-section">
      <div id="problem" style={{ position: "relative", top: "-86px" }} aria-hidden="true" />
      <div className="landing-section-header">
        <h2 className="landing-section-title">
          See the transformation in action.
        </h2>
        <p className="landing-section-subtitle">
          Fitted reorganizes, ranks, and fits your real achievements onto a
          single page tailored to the exact role you want — without fabricating a
          single fact.
        </p>
      </div>

      {/* Two-Column Before / After Comparison */}
      <div className="proof-comparison-container">
        {/* Left Column: Original Multi-Page Sprawl */}
        <div className="proof-col proof-col-before">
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

            <div className="proof-doc-tagline warning">
              <AlertCircle size={13} />
              <span>Critical achievements buried under low-signal bullet points</span>
            </div>
          </div>
        </div>

        {/* Center Indicator Arrow */}
        <div className="proof-vs-arrow" aria-hidden="true">
          <ArrowRight size={20} />
        </div>

        {/* Right Column: Tailored One-Page Harvard Result */}
        <div className="proof-col proof-col-after">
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

            <div className="proof-doc-tagline success">
              <CheckCircle2 size={13} />
              <span>Verbatim sourced from your CV • 100% Zero AI Hallucination</span>
            </div>
          </div>
        </div>
      </div>

      <div className="proof-footnote">
        Illustrative sample. Fitted evaluates, ranks, and budgets your authentic experience into academic Harvard formatting without inventing fake skills or companies.
      </div>
    </section>
  );
}
