import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function BannerSection() {
  return (
    <section className="landing-banner">
      {/* Top-Left Diagonal Stripe Motif */}
      <div className="banner-stripes-left" aria-hidden="true">
        <svg
          viewBox="0 0 280 260"
          className="banner-stripes-svg"
          preserveAspectRatio="none"
        >
          <g transform="translate(100, 110) rotate(-42)">
            {/* Top thin line */}
            <line x1="-350" y1="-28" x2="350" y2="-28" stroke="#111111" strokeWidth="2.5" />
            {/* Center thick band */}
            <line x1="-350" y1="0" x2="350" y2="0" stroke="#111111" strokeWidth="30" />
            {/* Bottom thin line */}
            <line x1="-350" y1="28" x2="350" y2="28" stroke="#111111" strokeWidth="2.5" />
          </g>
        </svg>
      </div>

      {/* Bottom-Right Diagonal Stripe Motif */}
      <div className="banner-stripes-right" aria-hidden="true">
        <svg
          viewBox="0 0 280 260"
          className="banner-stripes-svg"
          preserveAspectRatio="none"
        >
          <g transform="translate(180, 150) rotate(-42)">
            {/* Top thin line */}
            <line x1="-350" y1="-28" x2="350" y2="-28" stroke="#111111" strokeWidth="2.5" />
            {/* Center thick band */}
            <line x1="-350" y1="0" x2="350" y2="0" stroke="#111111" strokeWidth="30" />
            {/* Bottom thin line */}
            <line x1="-350" y1="28" x2="350" y2="28" stroke="#111111" strokeWidth="2.5" />
          </g>
        </svg>
      </div>

      {/* Center Content */}
      <div className="landing-banner-content">
        <h2 className="landing-banner-title">
          Make your next application count.
        </h2>
        <p className="landing-banner-desc">
          Build, launch, and grow with a clean and focused experience.
        </p>
        <div className="landing-banner-actions">
          <a
            href="https://fitted-v1.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="landing-banner-pill-btn"
          >
            <span>Try Fitted for free</span>
            <ChevronRight size={14} strokeWidth={2.5} className="landing-btn-chevron" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
