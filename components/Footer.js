import Link from "next/link";
import { mapUrl, nav, serviceId, services, site } from "@/lib/site";

export default function Footer() {
  const titles = services.map(([title]) => title);
  return (
    <footer className="footer">
      <div className="wrap cols">
        <div>
          <p className="motto">{site.tagline}.</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="footer-photo" src="/media/highway-sm.webp" width="720" height="402" alt="" loading="lazy" />
        </div>
        <nav aria-labelledby="f-company">
          <h2 id="f-company">Company</h2>
          {[...nav, ["/privacy", "Privacy"]].map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <nav aria-labelledby="f-services">
          <h2 id="f-services">Services</h2>
          {titles.map((title) => <Link key={title} href={`/services#${serviceId(title)}`}>{title}</Link>)}
        </nav>
      </div>
      <div className="marquee" aria-hidden="true">
        <p>{[...titles, ...titles, ...titles, ...titles].map((title, i) => <span key={i}>{title}</span>)}</p>
      </div>
      <div className="wrap cols">
        <address>
          <h2>Our address</h2>
          {site.street}<br />{site.city}, {site.region} {site.postal}<br />
          <a href={mapUrl}>Directions on Google Maps</a>
        </address>
        <address>
          <h2>Talk to us</h2>
          <a href={site.tel}>{site.phone}</a><br />
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </address>
        {/* A small static SVG gains nothing from image optimisation. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/map.svg" width="360" height="142" alt="World map marking Woodbridge, Ontario" loading="lazy" />
      </div>
      <p className="wrap small">© {new Date().getFullYear()} {site.name} · Developed By: <a href="https://www.ecstasytechnologies.com">Ecstasy Technologies</a></p>
      <div className="dots" aria-hidden="true" />
    </footer>
  );
}
