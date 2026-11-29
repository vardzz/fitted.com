import React from "react";
import { UploadCloud, Target, FileCheck } from "lucide-react";

export default function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      icon: UploadCloud,
      title: "Upload your CV",
      desc: "Start with the experience and history you already have. Upload your CV as a PDF or paste text directly.",
      badge: "PDF or Text",
    },
    {
      num: "02",
      icon: Target,
      title: "Choose your target role",
      desc: "Tell Fitted which job you are targeting. Choose from pre-calibrated engineering and data roles or enter a custom position.",
      badge: "Targeted Priority",
    },
    {
      num: "03",
      icon: FileCheck,
      title: "Get your one-page resume",
      desc: "Download a mathematically budgeted, academic Harvard-style one-page PDF ready for any applicant tracking system.",
      badge: "Strict 1-Page PDF",
    },
  ];

  return (
    <section id="how-it-works" className="landing-section">
      <div className="landing-section-header">
        <h2 className="landing-section-title">
          Three steps to a tailored resume.
        </h2>
        <p className="landing-section-subtitle">
          No complicated setup, no subscription walls, and no fabricated
          content. A predictable, deterministic pipeline from raw CV to
          job-ready resume.
        </p>
      </div>

      <div className="how-steps-grid">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.num} className="how-step-card">
              {/* Background Watermark Number */}
              <div className="how-step-bg-number" aria-hidden="true">
                {step.num}
              </div>

              <div className="how-step-card-content">
                <div className="how-step-card-top">
                  <div className="how-step-icon-wrapper">
                    <Icon size={20} className="how-step-icon" />
                  </div>
                  <span className="how-step-badge">{step.badge}</span>
                </div>

                <h3 className="how-step-title">{step.title}</h3>
                <p className="how-step-desc">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
