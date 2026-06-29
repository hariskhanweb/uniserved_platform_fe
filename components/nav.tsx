"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Arrow } from "@/components/shared";

export function Nav({ onCTA }: { onCTA: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["solutions", "services", "platform", "industries", "ecosystem", "global", "work", "company"];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const link = (id: string, label: string) => (
    <a className={"nav__link" + (active === id ? " nav__link--active" : "")} href={"/#" + id}>{label}</a>
  );

  const mobileLink = (id: string, label: string) => (
    <Link href={"/#" + id} className="nav__mobile-link" onClick={() => setMenuOpen(false)}>
      {label}
    </Link>
  );

  return (
    <>
      <nav className={"nav" + (scrolled ? " nav--scrolled" : "")} data-comment-anchor="nav">
        <div className="container nav__inner">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/#top" className="nav__logo" style={{ display: "flex", alignItems: "center" }}>
            <img src="/logo_dark.png" alt="Uniserved" style={{ height: "30px", width: "auto" }} />
          </a>
          <div className="nav__links">
            {link("solutions", "Solutions")}
            {link("services", "Services")}
            {link("platform", "Platform")}
            {link("industries", "Industries")}
            {link("ecosystem", "Ecosystem")}
            {link("work", "Work")}
            {link("company", "Company")}
            <Link href="/compliances" className={"nav__link" + (pathname === "/compliances" ? " nav__link--active" : "")}>
              Compliances
            </Link>
          </div>
          <div className="nav__cta">
            <a className="nav__link nav__client-login" href="https://matrix.uniserved.com/signin?type=customer">Client login</a>
            <button className="btn btn--primary btn--sm nav__cta-btn" onClick={onCTA}>Request demo <Arrow/></button>
            <button 
              className="nav__burger" 
              onClick={() => setMenuOpen(!menuOpen)} 
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="4" y1="12" x2="20" y2="12"></line>
                  <line x1="4" y1="6" x2="20" y2="6"></line>
                  <line x1="4" y1="18" x2="20" y2="18"></line>
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div className={"nav__mobile-menu" + (menuOpen ? " nav__mobile-menu--open" : "")}>
        <div className="nav__mobile-links">
          {mobileLink("solutions", "Solutions")}
          {mobileLink("services", "Services")}
          {mobileLink("platform", "Platform")}
          {mobileLink("industries", "Industries")}
          {mobileLink("ecosystem", "Ecosystem")}
          {mobileLink("work", "Work")}
          {mobileLink("company", "Company")}
          <Link href="/compliances" className={"nav__mobile-link" + (pathname === "/compliances" ? " nav__mobile-link--active" : "")} onClick={() => setMenuOpen(false)}>
            Compliances
          </Link>
          <a className="nav__mobile-link nav__mobile-link--login" href="https://matrix.uniserved.com/signin?type=customer" onClick={() => setMenuOpen(false)}>
            Client login
          </a>
          <button 
            className="btn btn--primary" 
            style={{ marginTop: "16px", width: "100%", justifyContent: "center" }}
            onClick={() => {
              setMenuOpen(false);
              onCTA();
            }}
          >
            Request demo <Arrow/>
          </button>
        </div>
      </div>
    </>
  );
}

export function Footer() {
  const cols: { h: string; links: { label: string; href: string; external?: boolean }[] }[] = [
    {
      h: "Solutions",
      links: [
        { label: "For OEMs", href: "/#solutions" },
        { label: "For Systems Integrators", href: "/#solutions" },
        { label: "For Service Providers", href: "/#solutions" },
        { label: "Joint GTM", href: "/#contact" },
      ],
    },
    {
      h: "Services",
      links: [
        { label: "On-demand field services", href: "/#services" },
        { label: "Project delivery", href: "/#services" },
        { label: "Warranty & lifecycle", href: "/#services" },
        { label: "Staff augmentation", href: "/#services" },
        { label: "Helpdesk & NOC/SOC", href: "/#services" },
      ],
    },
    {
      h: "Platform",
      links: [
        { label: "Uniserved Matrix™ FSM", href: "/#platform" },
        { label: "Crowdsource API", href: "/#platform" },
        { label: "Supply Intelligence", href: "/#platform" },
        { label: "Governance framework", href: "/#ai-framework" },
        { label: "API docs", href: "/#platform" },
      ],
    },
    {
      h: "Ecosystem",
      links: [
        { label: "TechLocal.in", href: "https://techlocal.in", external: true },
        { label: "SkillFactory.in", href: "https://skillfactory.in", external: true },
        { label: "Kavach warranty", href: "https://kavach.techlocal.in", external: true },
        { label: "Spare parts", href: "https://techlocal.in", external: true },
        { label: "Partner portal", href: "https://matrix.uniserved.com/partner-login", external: true },
      ],
    },
    {
      h: "Company",
      links: [
        { label: "About Uniserved", href: "/#company" },
        { label: "Leadership", href: "/#company" },
        { label: "Compliances", href: "/compliances" },
        { label: "Contact", href: "/#contact" },
      ],
    },
  ];
  return (
    <footer className="footer" data-comment-anchor="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <img src="/logo_dark.png" alt="Uniserved" style={{ height: "36px", width: "auto" }} />
            <p style={{ marginTop: "16px" }}>India's field services backbone — assembled on demand, delivered with SLA ownership. Independent · founder-run · Mumbai HQ.</p>
          </div>
          {cols.map((c, i) => (
            <div className="footer__col" key={i}>
              <h5>{c.h}</h5>
              <ul>
                {c.links.map((link, j) => {
                  const isHash = link.href.includes("#");
                  return (
                    <li key={j}>
                      {link.external || isHash ? (
                        <a
                          href={link.href}
                          {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href}>{link.label}</Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer__bottom">
          <div>© 2026 Uniserved Tech Solutions Pvt Ltd. All rights reserved.</div>
          <div style={{display: "flex", gap: 24}}>
            <Link href="https://www.uniserved.com/privacy">Privacy Policy</Link>
            <Link href="https://www.uniserved.com/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

