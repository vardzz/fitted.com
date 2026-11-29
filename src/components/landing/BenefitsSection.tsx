import React from "react";
import { SlidersHorizontal, Layers, ShieldCheck, RefreshCw } from "lucide-react";

export default function BenefitsSection() {
  const benefits = [
    {
      icon: RefreshCw,
      title: "Stop rewriting for every application",
      desc: "Maintain one comprehensive source CV. Whenever you apply for a new opportunity, tailor a dedicated version in under five seconds.",
    },
    {
      icon: SlidersHorizontal,
      title: "Put relevant experience first",
      desc: "Recruiters scan in six seconds. Fitted prioritizes the specific frameworks, metrics, and achievements that match your target role.",
    },
    {
      icon: Layers,
      title: "Strict 1-page Harvard layout",
      desc: "Mathematical 56-line budgeting guarantees your resume fits cleanly onto one page without font squishing or broken page margins.",
    },
    {
      icon: ShieldCheck,
      title: "Stay truthful — zero hallucinations",
      desc: "Unlike generic generative AI tools, Fitted uses deterministic ranking. Every single bullet and skill is verified verbatim from your input.",
    },
  ];

  return (
    <section id="benefits" className="landing-section">
      <div className="landing-section-header benefits-section-header">
        <div className="benefits-signature-badge">
          <span className="spec-bracket">[</span>
          <span className="spec-dot" aria-hidden="true" />
          <span className="spec-text">ENGINEERING RULES</span>
          <span className="spec-bracket">]</span>
        </div>

        <h2 className="benefits-signature-title">
          Built on strict rules,{" "}
          <span className="benefits-title-ruled">never hallucinations.</span>
        </h2>
        <p className="landing-section-subtitle">
          Fitted bridges the gap between what you have done and what hiring
          managers need to see — with zero fabricated claims.
        </p>
      </div>

      <div className="benefits-grid">
        {benefits.map((b, idx) => {
          const Icon = b.icon;
          return (
            <div key={idx} className="benefit-card">
              <div className="benefit-card-header">
                <div className="benefit-icon-box">
                  <Icon size={20} strokeWidth={2} />
                </div>
                <span className="benefit-pill">0{idx + 1}</span>
              </div>
              <h3 className="benefit-card-title">{b.title}</h3>
              <p className="benefit-card-desc">{b.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
