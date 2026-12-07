import Link from "next/link";
import Hero from "@/components/Hero";
import { Cta } from "@/components/Parts";
import { services, site } from "@/lib/site";

const business = {
  "@context": "https://schema.org", "@type": "LocalBusiness",
  name: site.name, slogan: site.tagline, url: site.url, telephone: "+1-416-457-1174", email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.street, addressLocality: site.city, addressRegion: site.region, postalCode: site.postal, addressCountry: "CA" },
};

// Placeholders: real figures the company still has to supply.
const figures = [["00+", "Years in business"], ["00+", "Destinations shipped to"], ["00h", "Usual time to reply with a quote"]];

const reasons = [
  ["One point of contact", "We arrange your freight's journey, so you're not coordinating each part yourself."],
  ["Quoted for your shipment", "We price yours from its contents, size, weight and destination."],
  ["A person on the phone", "Ask your questions before you commit to anything."],
  ["Based in Woodbridge", `${site.street}. Call ahead before dropping by.`],
];

const faqs = [
  ["What can you ship?", "We handle air cargo and freight forwarding to destinations worldwide. Describe your goods in a quote request and ask what's possible."],
  ["How much will it cost?", "It depends on the weight, size, contents, destination and how soon it needs to arrive."],
  ["How long will it take?", "Timing depends on the destination and route. Ask when you request a quote."],
  ["Can I send batteries, liquids, aerosols or perfume?", "Many of these are restricted on aircraft. Ask us before you pack them."],
  ["Will the recipient have to pay duties or taxes?", "Duties and taxes may apply on arrival and are set by the destination country. Ask who pays them before you ship."],
  ["Do you pick up from my address?", <span key="p" className="placeholder">[Placeholder: say whether pickup is offered, and where.]</span>],
  ["Do you also ship by sea?", <span key="s" className="placeholder">[Placeholder: confirm whether sea freight is offered.]</span>],
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      <Hero />
      <div className="atmosphere" aria-hidden="true" />

      <section>
        <div className="wrap statement">
          <h2 className="twotone"><span>We carry it.</span> You can count on it.</h2>
          <div>
            <p className="big">McAngel Global arranges shipping and freight forwarding for people and businesses sending goods abroad. One company to call, from Woodbridge to the destination.</p>
            <p><Link className="button outline" href="/how-to-ship">How shipping works</Link></p>
            <dl className="figures">
              {figures.map(([value, label]) => <div key={label}><dt>{label} <em>(placeholder)</em></dt><dd>{value}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="tint">
        <div className="wrap">
          <h2 className="center">Everything your shipment needs</h2>
          <ol className="stack">
            {services.map(([title, what, when]) => <li key={title}><h3>{title}</h3><p>{what} {when}</p></li>)}
          </ol>
          <p className="center"><Link className="button outline" href="/services">Our services</Link></p>
        </div>
      </section>

      <section className="dark sky">
        <div className="wrap">
          <h2 className="center">Shipping that works as hard as you do</h2>
          <ul className="route">{reasons.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>
        </div>
      </section>

      <section>
        <div className="wrap faq">
          <div>
            <h2>F.A.Q</h2>
            <p>Plain answers before you pack.</p>
          </div>
          <div className="rows">
            {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
          <p className="aside">Still have a question?<br /><a href={`mailto:${site.email}`}>Email us</a></p>
        </div>
      </section>
      <Cta />
    </>
  );
}
