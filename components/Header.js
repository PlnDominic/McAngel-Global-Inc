"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState(null); // path the menu was opened on, so navigating closes it
  const open = openOn === path;
  const button = useRef(null);
  const close = () => setOpenOn(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") { close(); button.current.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={open ? "header open" : "header"}>
      <div className="wrap topbar">
        <p>Air cargo and freight forwarding</p>
        <a href={site.tel}>{site.phone}</a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
      <div className="wrap bar">
        <Link href="/" className="logo" onClick={close}>McAngel<span>Global Inc</span></Link>
        <nav id="nav" aria-label="Main">
          {nav.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={close}>{label}</Link>
          ))}
        </nav>
        <Link href="/contact#quote" className="button quote" onClick={close}>Get a quote</Link>
        <button ref={button} type="button" className="menu" aria-expanded={open} aria-controls="nav"
          onClick={() => setOpenOn(open ? null : path)}>{open ? "Close" : "Menu"}</button>
      </div>
      <noscript><style>{`#nav{display:flex!important}.menu{display:none!important}`}</style></noscript>
    </header>
  );
}
