import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BannerSection() {
  return (
    <section className="landing-banner">
      {/* Signature diagonal precision stripe graphic */}
      <div className="landing-banner-stripe-accent" aria-hidden="true">
        <svg
          viewBox="0 0 280 280"
          className="banner-stripes-svg"
          preserveAspectRatio="none"
        >
          <g transform="translate(185, 95) rotate(-36)">
            {/* Top thin line 1 */}
            <line x1="-400" y1="-34" x2="400" y2="-34" stroke="#111111" strokeWidth="2.5" />
            {/* Top thin line 2 */}
            <line x1="-400" y1="-22" x2="400" y2="-22" stroke="#111111" strokeWidth="2" />
            {/* Central bold solid stripe */}
            <line x1="-400" y1="0" x2="400" y2="0" stroke="#111111" strokeWidth="30" />
            {/* Bottom thin line 1 */}
            <line x1="-400" y1="22" x2="400" y2="22" stroke="#111111" strokeWidth="2" />
            {/* Bottom thin line 2 */}
            <line x1="-400" y1="34" x2="400" y2="34" stroke="#111111" strokeWidth="2.5" />
          </g>
        </svg>
      </div>

      <div className="landing-banner-content">
        <h2 className="landing-banner-title">
          Make your next application count.
        </h2>
        <p className="landing-banner-desc">
          Start with your CV. Leave with a tailored, academic Harvard-style resume
          built around the role you want — in seconds.
        </p>
        <div className="landing-banner-actions">
          <Link href="/app" className="landing-btn-primary">
            <span>Try Fitted for Free</span>
            <ArrowRight size={15} strokeWidth={2} className="landing-btn-arrow" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
