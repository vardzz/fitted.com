"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      q: "Is my CV stored or shared with third parties?",
      a: "No. Your CV is parsed and processed in real time purely to generate your tailored resume. We do not sell your personal data, train public generative models on your work history, or store permanent document archives without your explicit consent.",
    },
    {
      q: "Does Fitted make up experience, metrics, or skills?",
      a: "Never. Fitted is built on deterministic token-level extraction and mathematical line-budgeting. Unlike generative AI chatbots that fabricate metrics and invent libraries, every bullet point and credential in your generated resume is sourced verbatim from your uploaded document.",
    },
    {
      q: "What file types can I upload?",
      a: "You can upload your current CV directly as a standard PDF document (.pdf) or copy and paste plain text directly into the builder.",
    },
    {
      q: "How does role selection work?",
      a: "You can select from calibrated tech, engineering, and data roles (such as Frontend Developer, Full Stack Engineer, Data Analyst, AI/ML Engineer) or type in a target job title. Fitted dynamically recalibrates priority scores to highlight your most relevant projects, tools, and achievements.",
    },
    {
      q: "Is Fitted free to use?",
      a: "Yes. You can upload your CV, select your target role, review the tailored preview, and download your academic Harvard-standard 1-page PDF for free with no credit card required.",
    },
  ];

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="landing-section">
      <div className="landing-section-header faq-section-header">
        <div className="faq-signature-badge">
          <span className="faq-q-indicator" aria-hidden="true">?</span>
          <span>Clear Answers</span>
        </div>

        <h2 className="faq-signature-title">
          Everything you need{" "}
          <span className="faq-title-highlight">to know upfront.</span>
        </h2>
        <p className="landing-section-subtitle">
          Direct, transparent answers about your data, ATS compatibility, and
          how Fitted shapes your resume.
        </p>
      </div>

      <div className="faq-accordion-container">
        {faqs.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className={`faq-item ${isOpen ? "open" : ""}`}>
              <button
                type="button"
                className="faq-question-btn"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
              >
                <span className="faq-question-text">{item.q}</span>
                <span className={`faq-chevron ${isOpen ? "rotated" : ""}`}>
                  <ChevronDown size={18} />
                </span>
              </button>
              {isOpen && (
                <div className="faq-answer-pane">
                  <p className="faq-answer-text">{item.a}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
