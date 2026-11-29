"use client";

import React, { useState } from "react";
import { SlidersHorizontal, Layers, ShieldCheck, RefreshCw, ArrowUpRight } from "lucide-react";

// Diagonal precision stripes matching the user reference design
function PillarStripes({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg
          className="pillar-stripes-svg"
          viewBox="0 0 200 320"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g transform="translate(100, 155) rotate(-34)">
            {/* Top thin line */}
            <line className="pillar-stripe-line" x1="-300" y1="-28" x2="300" y2="-28" strokeWidth="2.5" />
            {/* Center thick band */}
            <line className="pillar-stripe-line" x1="-300" y1="0" x2="300" y2="0" strokeWidth="26" />
            {/* Bottom thin line */}
            <line className="pillar-stripe-line" x1="-300" y1="28" x2="300" y2="28" strokeWidth="2.5" />
          </g>
        </svg>
      );
    case 1:
      return (
        <svg
          className="pillar-stripes-svg"
          viewBox="0 0 200 320"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g transform="translate(100, 148) rotate(-34)">
            {/* Top thin line 1 */}
            <line className="pillar-stripe-line" x1="-300" y1="-42" x2="300" y2="-42" strokeWidth="2" />
            {/* Top thin line 2 */}
            <line className="pillar-stripe-line" x1="-300" y1="-30" x2="300" y2="-30" strokeWidth="2" />
            {/* Center very thick band */}
            <line className="pillar-stripe-line" x1="-300" y1="0" x2="300" y2="0" strokeWidth="38" />
            {/* Bottom line 1 */}
            <line className="pillar-stripe-line" x1="-300" y1="32" x2="300" y2="32" strokeWidth="3.5" />
            {/* Bottom thin line 2 */}
            <line className="pillar-stripe-line" x1="-300" y1="44" x2="300" y2="44" strokeWidth="2" />
          </g>
        </svg>
      );
    case 2:
      return (
        <svg
          className="pillar-stripes-svg"
          viewBox="0 0 200 320"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g transform="translate(100, 142) rotate(-34)">
            {/* Top thin line 1 */}
            <line className="pillar-stripe-line" x1="-300" y1="-38" x2="300" y2="-38" strokeWidth="2" />
            {/* Top thin line 2 */}
            <line className="pillar-stripe-line" x1="-300" y1="-26" x2="300" y2="-26" strokeWidth="2" />
            {/* Center thick band */}
            <line className="pillar-stripe-line" x1="-300" y1="0" x2="300" y2="0" strokeWidth="34" />
            {/* Bottom line */}
            <line className="pillar-stripe-line" x1="-300" y1="30" x2="300" y2="30" strokeWidth="3.5" />
          </g>
        </svg>
      );
    case 3:
    default:
      return (
        <svg
          className="pillar-stripes-svg"
          viewBox="0 0 200 320"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g transform="translate(100, 155) rotate(-34)">
            {/* Top thin line 1 */}
            <line className="pillar-stripe-line" x1="-300" y1="-34" x2="300" y2="-34" strokeWidth="2" />
            {/* Top thin line 2 */}
            <line className="pillar-stripe-line" x1="-300" y1="-23" x2="300" y2="-23" strokeWidth="2" />
            {/* Center thick band */}
            <line className="pillar-stripe-line" x1="-300" y1="0" x2="300" y2="0" strokeWidth="28" />
            {/* Bottom line 1 */}
            <line className="pillar-stripe-line" x1="-300" y1="27" x2="300" y2="27" strokeWidth="2.5" />
            {/* Bottom line 2 */}
            <line className="pillar-stripe-line" x1="-300" y1="38" x2="300" y2="38" strokeWidth="2" />
          </g>
        </svg>
      );
  }
}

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
          const isOtherCollapsed = hoveredIdx !== null && !isHovered;

          return (
            <div
              key={pillar.num}
              className={`benefit-pillar ${isHovered ? "is-expanded" : "is-collapsed"} ${isOtherCollapsed ? "is-other-blue" : ""}`}
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => setHoveredIdx(isHovered ? null : idx)}
              role="region"
              aria-expanded={isHovered}
            >
              {/* Unhovered State: Signature diagonal stripes + bottom watermark number */}
              <div className="pillar-collapsed-view" aria-hidden={isHovered}>
                <PillarStripes index={idx} />
                <span className="pillar-bottom-number" aria-hidden="true">
                  {pillar.num}
                </span>
              </div>

              {/* Hovered State: Full Details (Pre-sized to eliminate line wrapping reflow) */}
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
