import React from "react";

export default function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://fitted-v1.vercel.app/#website",
        "url": "https://fitted-v1.vercel.app",
        "name": "Fitted",
        "description": "One-page Harvard-style tailored resume generated from your CV. No fluff, no fiction. 100% ATS-compliant.",
        "publisher": {
          "@type": "Person",
          "name": "Jericho Varde",
          "url": "https://www.vardz.dev",
        },
      },
      {
        "@type": "WebApplication",
        "@id": "https://fitted-v1.vercel.app/#application",
        "name": "Fitted",
        "url": "https://fitted-v1.vercel.app",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "All",
        "browserRequirements": "Requires JavaScript. Requires HTML5.",
        "description": "Fitted bridges the gap between what you have done and what hiring managers need to see. A mathematical 56-line budget engine guarantees your resume fits exactly one Harvard-style A4 page with 100% ATS compliance and zero hallucinations.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
        },
        "featureList": [
          "1-Page Harvard Academic Layout",
          "Deterministic 56-line Budget Calculation",
          "100% Verbatim Source Verification (Zero AI Hallucinations)",
          "ATS-Compliant Vector PDF Generation",
          "Role-Based Keyword and Achievement Prioritization",
          "Confidential Zero-Retention Document Processing",
        ],
        "author": {
          "@type": "Person",
          "name": "Jericho Varde",
          "url": "https://www.vardz.dev",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://fitted-v1.vercel.app/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is my CV stored or shared with third parties?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. Your CV is parsed and processed in real time purely to generate your tailored resume. We do not sell your personal data, train public generative models on your work history, or store permanent document archives without your explicit consent.",
            },
          },
          {
            "@type": "Question",
            "name": "Does Fitted make up experience, metrics, or skills?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Never. Fitted is built on deterministic token-level extraction and mathematical line-budgeting. Unlike generative AI chatbots that fabricate metrics and invent libraries, every bullet point and credential in your generated resume is sourced verbatim from your uploaded document.",
            },
          },
          {
            "@type": "Question",
            "name": "What file types can I upload?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can upload your current CV directly as a standard PDF document (.pdf) or copy and paste plain text directly into the builder.",
            },
          },
          {
            "@type": "Question",
            "name": "How does role selection work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can select from calibrated tech, engineering, and data roles (such as Frontend Developer, Full Stack Engineer, Data Analyst, AI/ML Engineer) or type in a target job title. Fitted dynamically recalibrates priority scores to highlight your most relevant projects, tools, and achievements.",
            },
          },
          {
            "@type": "Question",
            "name": "Is Fitted free to use?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. You can upload your CV, select your target role, review the tailored preview, and download your academic Harvard-standard 1-page PDF for free with no credit card required.",
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
