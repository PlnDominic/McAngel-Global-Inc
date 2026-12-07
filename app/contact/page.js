import { PageHead } from "@/components/Parts";
import QuoteForm from "@/components/QuoteForm";
import { mapUrl, meta, site } from "@/lib/site";

export const metadata = meta("/contact", "Contact and quote request | McAngel Global",
  "Request a shipping quote, call 416-457-1174, or visit McAngel Global at 610 Hanlan Rd, Woodbridge, Ontario.");

export default function Contact() {
  return (
    <>
      <PageHead title="Get in touch">Send us your shipment details, or reach us directly.</PageHead>
      <section className="facts">
        <dl className="wrap">
          <div><dt>Cell</dt><dd><a href={site.tel}>{site.phone}</a></dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt>Address</dt><dd>{site.street}, {site.city}, {site.region} {site.postal}<br /><a href={mapUrl}>Directions</a></dd></div>
          <div><dt>Hours</dt><dd className="placeholder">[Placeholder: opening hours. Please call before visiting.]</dd></div>
        </dl>
      </section>
      <section>
        <div className="wrap booking" id="quote">
          <div>
            <h2>Request a quote</h2>
            <p>Tell us what you&apos;re sending and where it needs to go.</p>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
