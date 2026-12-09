import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import { mapUrl, meta, site } from "@/lib/site";

export const metadata = meta("/contact", "Contact and quote request | MicAngel Global",
  "Request a shipping quote, call 416-457-1174, or visit MicAngel Global at 610 Hanlan Rd, Woodbridge, Ontario.");

export default function Contact() {
  return (
    <>
      <header className="dark pagehead contact-head">
        <div className="wrap">
          <h1>Get in touch</h1>
          <p className="lead">Talk to our Woodbridge team about your next shipment.</p>
          <div className="actions">
            <a className="button" href="#quote">Request a quote</a>
            <a className="button ghost" href={site.tel}>Call {site.phone}</a>
          </div>
        </div>
      </header>
      <section className="facts" aria-label="Contact details">
        <dl className="wrap">
          <div><dt>Phone</dt><dd><a href={site.tel}>{site.phone}</a></dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div>
            <dt>Woodbridge office</dt>
            <dd>{site.street}<br />{site.city}, {site.region} {site.postal}</dd>
            <dd>Please call before visiting. <a href={mapUrl}>Get directions</a></dd>
          </div>
        </dl>
      </section>
      <section className="contact-quote" aria-labelledby="quote-title">
        <div className="wrap booking" id="quote">
          <div>
            <h2 id="quote-title">Request a quote</h2>
            <p className="lead">Let us know what you’re sending and where it needs to go.</p>
            <ul>
              <li>Contents and number of packages</li>
              <li>Weight and dimensions, if available</li>
              <li>Destination city and country</li>
            </ul>
            <Link href="/how-to-ship#ready">Read the shipping checklist</Link>
          </div>
          <div className="quote-card"><QuoteForm /></div>
        </div>
      </section>
    </>
  );
}
