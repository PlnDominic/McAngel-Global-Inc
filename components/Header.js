"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, serviceId, services, site } from "@/lib/site";

export default function Header() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState(null); // path the menu was opened on, so navigating closes it
  const open = openOn === path;
  const button = useRef(null);
  const firstLink = useRef(null);
  const close = () => setOpenOn(null);

  useEffect(() => {
    // Past the first screen the bar shrinks and gets a backdrop.
    const onScroll = () => document.documentElement.classList.toggle("scrolled", scrollY > 80);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") { close(); button.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={open ? "header open" : "header"} onBlur={(event) => {
      if (open && !event.currentTarget.contains(event.relatedTarget)) close();
    }}>
      <div className="wrap topbar">
        <ul>{services.map(([title]) => <li key={title}><Link href={`/services#${serviceId(title)}`} onClick={close}>{title}</Link></li>)}</ul>
        <a href={site.tel}>{site.phone}</a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
      <div className="wrap bar">
        <Link href="/" className="logo" onClick={close}>MicAngel<span>Global Inc</span></Link>
        <nav id="nav" aria-label="Main">
          {nav.map(([href, label], index) => (
            <Link key={href} ref={index === 0 ? firstLink : undefined} href={href} aria-current={path === href ? "page" : undefined} onClick={close}>{label}</Link>
          ))}
        </nav>
        <Link href="/contact#quote" className="button quote" aria-label="Get a quote" onClick={close}>
          <span className="quote-full">Get a quote</span><span className="quote-short">Quote</span>
        </Link>
        <button ref={button} type="button" className="menu" aria-expanded={open} aria-controls="nav"
          aria-label={open ? "Close menu" : "Menu"} onClick={() => setOpenOn(open ? null : path)}><span className="bars" aria-hidden="true" /></button>
      </div>
      <noscript><style>{`#nav{display:flex!important}.menu{display:none!important}`}</style></noscript>
    </header>
  );
}
