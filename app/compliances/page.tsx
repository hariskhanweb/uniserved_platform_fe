"use client";

import React from "react";
import { Nav, Footer } from "@/components/nav";

function AwardIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  );
}

function CheckCircleIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function ShieldCheckIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 13c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4 8 4v7z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function FileTextIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  );
}

function DownloadIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}

const complianceCategories = [
  {
    title: "ISO Certifications",
    icon: AwardIcon,
    items: [
      {
        name: "ISO 9001:2015 Quality Management System",
        description: "Certification for quality management systems ensuring consistent quality in our services.",
        fileType: "PDF",
        fileSize: "2 MB",
        downloadUrl: "/Uniserved-ISO-certificate.pdf",
        downloadFileName: "Uniserved-ISO-certificate.pdf",
      }
    ],
  },
  {
    title: "Annual Reports",
    icon: CheckCircleIcon,
    items: [
      {
        name: "Annual Report 20-21",
        description: "Uniserved annual report for financial year 2020-2021.",
        fileType: "PDF",
        fileSize: "1.3 MB",
        downloadUrl: "/annual_2021.pdf",
        downloadFileName: "Annual-Report-20-21.pdf",
      },
      {
        name: "Annual Report 21-22",
        description: "Uniserved annual report for financial year 2021-2022.",
        fileType: "PDF",
        fileSize: "1.4 MB",
        downloadUrl: "/annual_2022.pdf",
        downloadFileName: "Annual-Report-21-22.pdf",
      },
    ],
  },
];

export default function CompliancesPage() {
  const handleCTA = () => {
    window.location.href = "/#contact";
  };

  return (
    <>
      <Nav onCTA={handleCTA} />
      <main className="section" style={{ minHeight: "80vh", paddingTop: "120px" }}>
        <div className="container">
          {/* Header */}
          <div className="sec-head" style={{ marginBottom: "64px" }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: "20px" }}>Legal & Trust</div>
              <h1 style={{ fontSize: "clamp(36px, 4.5vw, 64px)", fontWeight: "600", lineHeight: "1.1", letterSpacing: "-0.02em" }}>
                Compliances
              </h1>
            </div>
            <p className="sec-head__sub">
              Access our comprehensive compliance documentation, certifications, and regulatory reports. All documents are available for download to ensure transparency and trust.
            </p>
          </div>

          {/* Compliance Categories */}
          <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            {complianceCategories.map((category) => (
              <div key={category.title} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ 
                    padding: "8px", 
                    background: "var(--accent-soft)", 
                    color: "var(--accent)", 
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <category.icon style={{ width: "24px", height: "24px" }} />
                  </div>
                  <h2 style={{ fontSize: "28px", color: "var(--ink)", fontWeight: "600", letterSpacing: "-0.015em" }}>
                    {category.title}
                  </h2>
                </div>
                
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                  gap: "24px"
                }}>
                  {category.items.map((item, index) => (
                    <div
                      key={index}
                      className="ai-feat"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        minHeight: "200px"
                      }}
                    >
                      <div>
                        <h3 className="ai-feat__title" style={{ marginTop: "0", fontSize: "18px" }}>
                          {item.name}
                        </h3>
                        <p className="ai-feat__desc" style={{ color: "var(--ink-2)", fontSize: "14px", marginTop: "8px" }}>
                          {item.description}
                        </p>
                      </div>
                      
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: "24px",
                        paddingTop: "16px",
                        borderTop: "1px solid var(--line)"
                      }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "var(--ink-3)", fontFamily: "var(--font-mono)" }}>
                          <FileTextIcon style={{ width: "14px", height: "14px" }} />
                          <span>{item.fileType}</span>
                          <span>•</span>
                          <span>{item.fileSize}</span>
                        </div>
                        <a
                          href={item.downloadUrl}
                          {...(item.downloadUrl.endsWith(".pdf")
                            ? { download: item.downloadFileName ?? true }
                            : { target: "_blank", rel: "noopener noreferrer" })}
                          className="btn btn--primary btn--sm"
                          style={{ fontSize: "12px", padding: "6px 14px" }}
                        >
                          <DownloadIcon style={{ width: "12px", height: "12px" }} />
                          {item.downloadUrl.endsWith(".pdf") ? "Download" : "Request Copy"}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Compliance Commitment */}
          <div className="ai-feat" style={{ marginTop: "64px", padding: "40px", cursor: "default" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <ShieldCheckIcon style={{ width: "24px", height: "24px", color: "var(--accent)" }} />
              <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", margin: 0, letterSpacing: "-0.015em" }}>
                Compliance Commitment
              </h2>
            </div>
            
            <p style={{ color: "var(--ink-2)", fontSize: "16px", lineHeight: "1.6", marginBottom: "32px", maxWidth: "80ch" }}>
              At Uniserved, we are committed to maintaining the highest standards of compliance, security, and quality. Our certifications and compliance documentation demonstrate our dedication to protecting your data and ensuring reliable service delivery.
            </p>
            
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "32px",
              paddingTop: "24px",
              borderTop: "1px solid var(--line)"
            }}>
              <div style={{ display: "flex", gap: "12px" }}>
                <CheckCircleIcon style={{ width: "20px", height: "20px", color: "var(--accent)", flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: "600", color: "var(--ink)", marginBottom: "4px" }}>Regular Audits</h3>
                  <p style={{ fontSize: "14px", color: "var(--ink-2)", margin: 0, lineHeight: "1.5" }}>Annual third-party audits ensure continuous compliance.</p>
                </div>
              </div>
              
              <div style={{ display: "flex", gap: "12px" }}>
                <CheckCircleIcon style={{ width: "20px", height: "20px", color: "var(--accent)", flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: "600", color: "var(--ink)", marginBottom: "4px" }}>Transparent Documentation</h3>
                  <p style={{ fontSize: "14px", color: "var(--ink-2)", margin: 0, lineHeight: "1.5" }}>All compliance documents are publicly available for review.</p>
                </div>
              </div>
              
              <div style={{ display: "flex", gap: "12px" }}>
                <CheckCircleIcon style={{ width: "20px", height: "20px", color: "var(--accent)", flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: "600", color: "var(--ink)", marginBottom: "4px" }}>Continuous Improvement</h3>
                  <p style={{ fontSize: "14px", color: "var(--ink-2)", margin: 0, lineHeight: "1.5" }}>We continuously update our processes to meet evolving standards.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div style={{
            marginTop: "64px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            padding: "48px 0"
          }}>
            <h2 style={{ fontSize: "32px", fontWeight: "600", color: "var(--ink)", letterSpacing: "-0.02em" }}>
              Need more information?
            </h2>
            <p style={{ fontSize: "16px", color: "var(--ink-2)", maxWidth: "600px", lineHeight: "1.6", margin: "0 auto 12px" }}>
              If you need additional compliance documentation or have questions about our certifications, please contact our compliance team.
            </p>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
              <a href="mailto:compliance@uniserved.com" className="btn btn--accent">
                Contact Compliance Team
              </a>
              <a href="mailto:contact@uniserved.com" className="btn btn--ghost">
                General Inquiry
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
