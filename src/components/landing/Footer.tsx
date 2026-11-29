import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="landing-footer">
      <div>
        © {new Date().getFullYear()} Fitted by{" "}
        <a
          href="https://www.vardz.dev/"
          target="_blank"
          rel="noopener noreferrer"
          className="landing-footer-author-link"
        >
          Jericho Varde
        </a>
      </div>
      <div className="landing-footer-links">
        <Link href="/privacy" className="landing-footer-link">
          Privacy
        </Link>
        <Link href="/terms" className="landing-footer-link">
          Terms
        </Link>
        <Link href="/docs" className="landing-footer-link">
          Docs
        </Link>
        <a
          href="https://fitted-v1.vercel.app/app"
          target="_blank"
          rel="noopener noreferrer"
          className="landing-footer-link"
        >
          App
        </a>
        <a href="mailto:vardz.dev@gmail.com" className="landing-footer-link">
          Contact
        </a>
      </div>
    </footer>
  );
}
