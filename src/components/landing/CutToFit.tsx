import React from "react";

export default function CutToFit() {
  return (
    <span className="cut-to-fit-lockup">
      <span className="cut-to-fit-prefix">Cut to</span>
      <span className="cut-to-fit-sliced">
        {/* Ghost text establishes exact inline dimensions */}
        <span className="cut-to-fit-ghost">Fit.</span>

        {/* Top half of 'Fit.' severed above diagonal blade cut */}
        <span className="cut-slice-top" aria-hidden="true">
          Fit.
        </span>

        {/* Bottom half of 'Fit.' severed below blade cut with paper shift */}
        <span className="cut-slice-bottom" aria-hidden="true">
          Fit.
        </span>

        {/* Diagonal razor incision slit & soft paper drop shadow */}
        <span className="cut-blade-svg-wrap" aria-hidden="true">
          <svg
            className="cut-blade-svg"
            viewBox="0 0 240 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="cut-blade-shadow" x="-30%" y="-40%" width="160%" height="220%">
                <feDropShadow dx="0" dy="3.2" stdDeviation="2.2" floodColor="#000000" floodOpacity="0.32" />
              </filter>
            </defs>
            {/* Soft downward drop shadow from upper paper edge */}
            <path
              d="M 10 52 Q 120 30 232 8"
              stroke="#000000"
              strokeOpacity="0.25"
              strokeWidth="2.2"
              filter="url(#cut-blade-shadow)"
            />
            {/* Clean razor incision slit matching the canvas */}
            <path
              d="M 12 51 Q 120 30 232 8"
              stroke="#f6f6f6"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </span>
    </span>
  );
}
