"use client";

import React, { useState } from "react";
import { SlidersHorizontal, Layers, ShieldCheck, RefreshCw, ArrowUpRight } from "lucide-react";

export default function BenefitsSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const pillars = [
    {
      num: "01",
      tag: "Pillar 01",
      icon: RefreshCw,
      title: "Stop rewriting for every application",
      desc: "Maintain one comprehensive source CV. Whenever you apply for a new opportunity, tailor a dedicated version in under five seconds.",
      highlight: "1 master CV → tailored roles",
    },
    {
      num: "02",
      tag: "Pillar 02",
      icon: SlidersHorizontal,
      title: "Put relevant experience first",
      desc: "Recruiters scan in six seconds. Fitted prioritizes the specific frameworks, metrics, and achievements that match your target role.",
      highlight: "Role-calibrated priority ranking",
    },
    {
      num: "03",
      tag: "Pillar 03",
      icon: Layers,
      title: "Strict 1-page Harvard layout",
      desc: "Mathematical 56-line budgeting guarantees your resume fits cleanly onto one page without font squishing or broken page margins.",
      highlight: "Guaranteed 56-line budget limit",
    },
    {
      num: "04",
      tag: "Pillar 04",
      icon: ShieldCheck,
      title: "Stay truthful — zero hallucinations",
      desc: "Unlike generic generative AI tools, Fitted uses deterministic ranking. Every single bullet and skill is verified verbatim from your input.",
      highlight: "100% verbatim source verification",
    },
  ];

  return (
    <section id="benefits" className="landing-section">
      <div className="landing-section-header">
        <h2 className="landing-section-title">
          Engineered for relevance. Grounded in truth.
        </h2>
        <p className="landing-section-subtitle">
          Fitted bridges the gap between what you have done and what hiring
          managers need to see.
        </p>
      </div>

      <div
        className="benefits-pillars-deck"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {pillars.map((pillar, idx) => {
          const Icon = pillar.icon;
          const isHovered = hoveredIdx === idx;

          return (
            <div
              key={pillar.num}
              className={`benefit-pillar ${isHovered ? "is-expanded" : "is-collapsed"}`}
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => setHoveredIdx(isHovered ? null : idx)}
              role="region"
              aria-expanded={isHovered}
            >
              {/* Unhovered State: Title with subtle number shadow */}
              <div className="pillar-collapsed-view" aria-hidden={isHovered}>
                <span className="pillar-solo-watermark" aria-hidden="true">
                  {pillar.num}
                </span>
                <h3 className="pillar-solo-title">{pillar.title}</h3>
              </div>

              {/* Hovered State: Full Details */}
              <div className="pillar-expanded-view" aria-hidden={!isHovered}>
                <div className="pillar-top">
                  <div className="pillar-icon-box">
                    <Icon size={19} strokeWidth={2} />
                  </div>
                  <span className="pillar-pill">{pillar.tag}</span>
                </div>

                <div className="pillar-body">
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-desc">{pillar.desc}</p>
                  <div className="pillar-highlight-tag">
                    <ArrowUpRight size={13} strokeWidth={2} />
                    <span>{pillar.highlight}</span>
                  </div>
                </div>

                <div className="pillar-footer">
                  <span className="pillar-number-watermark">{pillar.num}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
