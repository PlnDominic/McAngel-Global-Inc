import Link from "next/link";
import { site } from "@/lib/site";

export function PageHead({ title, children }) {
  return (
    <section className="dark pagehead">
      <div className="wrap">
        <h1>{title}</h1>
        <p className="lead">{children}</p>
      </div>
    </section>
  );
}

export function Actions() {
  return (
    <p className="actions">
      <Link className="button" href="/contact#quote">Get a quote</Link>
      <a className="button ghost" href={site.tel}>Call {site.phone}</a>
    </p>
  );
}

export function Cta() {
  return (
    <section className="dark cta">
      <div className="wrap">
        <h2>Ready to send it?</h2>
        <p>Tell us what it is and where it&apos;s going.</p>
        <Actions />
      </div>
    </section>
  );
}
