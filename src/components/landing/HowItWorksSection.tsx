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
      desc: "Tell Fitted which job you want your resume to focus on. Select an engineering or data role or input a custom position.",
      badge: "Role Focused",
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
      <div className="landing-section-header how-section-header">
        <div className="how-signature-stepper" aria-hidden="true">
          <span className="how-step-node">
            <span className="node-num">01</span>
            <span className="node-text">Upload</span>
          </span>
          <span className="how-step-connector" />
          <span className="how-step-node">
            <span className="node-num">02</span>
            <span className="node-text">Target</span>
          </span>
          <span className="how-step-connector" />
          <span className="how-step-node">
            <span className="node-num">03</span>
            <span className="node-text">Download</span>
          </span>
        </div>

        <h2 className="how-signature-title">
          Three steps. <span className="how-title-box">Zero guesswork.</span>
        </h2>
        <p className="landing-section-subtitle">
          No complicated setup or subscription walls. A predictable, deterministic
          pipeline from raw CV to job-ready resume.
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
                <Icon size={20} strokeWidth={2} />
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
