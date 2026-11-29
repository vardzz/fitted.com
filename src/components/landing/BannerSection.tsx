import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BannerSection() {
  return (
    <section className="landing-banner">
      <div className="landing-banner-stripes" />
      <span className="landing-banner-tag">06 — Get Fitted</span>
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
    </section>
  );
}
