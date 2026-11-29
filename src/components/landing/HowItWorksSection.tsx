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
        <span className="landing-section-tag">03 — How It Works</span>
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
              <div className="how-step-card-top">
                <span className="how-step-number">{step.num}</span>
                <span className="how-step-badge">{step.badge}</span>
              </div>

              <div className="how-step-icon-wrapper">
                <Icon size={22} className="how-step-icon" />
              </div>

              <h3 className="how-step-title">{step.title}</h3>
              <p className="how-step-desc">{step.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
