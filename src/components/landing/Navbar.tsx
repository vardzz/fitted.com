import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="landing-navbar-wrapper stagger-1">
      <nav className="landing-navbar">
        <Link href="/" className="landing-nav-logo" aria-label="Fitted Home">
          <Image
            src="/fitted-name.png"
            alt="Fitted"
            width={70}
            height={21}
            priority
            sizes="70px"
          />
        </Link>

        <div className="landing-nav-links">
          <Link href="/#how-it-works" className="landing-nav-link">
            How it Works
          </Link>
          <Link href="/#benefits" className="landing-nav-link">
            Benefits
          </Link>
          <Link href="/#faq" className="landing-nav-link">
            FAQ
          </Link>
        </div>

        <a
          href="https://fitted-v1.vercel.app/app"
          target="_blank"
          rel="noopener noreferrer"
          className="landing-btn-launch"
        >
          Launch App
        </a>
      </nav>
    </header>
  );
}
