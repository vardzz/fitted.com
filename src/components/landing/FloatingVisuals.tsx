import React from "react";

export default function FloatingVisuals() {
  return (
    <div className="hero-visuals-container" aria-hidden="true">
      {/* 1. Right Tilted Harvard Resume (John Doe, Blurred Depth of Field) */}
      <div className="hero-sheet hero-sheet-right">
        <div className="hero-sheet-inner">
          <div className="hero-sheet-header">
            <span className="hero-sheet-name">John Doe</span>
            <div className="hero-sheet-divider" />
          </div>

          <div className="hero-sheet-section">
            <div className="hero-sheet-section-head">
              <span className="hero-sheet-section-title">Experience</span>
              <span className="hero-sheet-date">2019 - 2022</span>
            </div>
            <div className="hero-sheet-bullets">
              <div className="hero-sheet-bullet-row">
                <span className="hero-skeleton-bar bar-full" />
              </div>
              <div className="hero-sheet-bullet-row">
                <span className="hero-skeleton-bar bar-lg" />
              </div>
              <div className="hero-sheet-bullet-row">
                <span className="hero-skeleton-bar bar-md" />
              </div>
            </div>
          </div>

          <div className="hero-sheet-section">
            <div className="hero-sheet-section-head">
              <span className="hero-sheet-section-title">Education</span>
              <span className="hero-sheet-date">2015 - 2019</span>
            </div>
            <div className="hero-sheet-bullets">
              <div className="hero-sheet-bullet-row">
                <span className="hero-skeleton-bar bar-md" />
              </div>
              <div className="hero-sheet-bullet-row">
                <span className="hero-skeleton-bar bar-sm" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Left Top Blurred Sheet (Depth of Field) */}
      <div className="hero-sheet hero-sheet-left-top">
        <div className="hero-sheet-inner">
          <div className="hero-sheet-header">
            <span className="hero-sheet-name">Alex Taylor</span>
            <div className="hero-sheet-divider" />
          </div>
          <div className="hero-sheet-section">
            <div className="hero-sheet-bullets">
              <span className="hero-skeleton-bar bar-full" />
              <span className="hero-skeleton-bar bar-lg" />
              <span className="hero-skeleton-bar bar-md" />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Left Bottom Blurred Sheet (Depth of Field) */}
      <div className="hero-sheet hero-sheet-left-bottom">
        <div className="hero-sheet-inner">
          <div className="hero-sheet-header">
            <span className="hero-sheet-name">Sarah Chen</span>
            <div className="hero-sheet-divider" />
          </div>
          <div className="hero-sheet-section">
            <div className="hero-sheet-bullets">
              <span className="hero-skeleton-bar bar-lg" />
              <span className="hero-skeleton-bar bar-md" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
