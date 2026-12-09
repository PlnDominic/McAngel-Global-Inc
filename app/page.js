import Link from "next/link";
import Hero from "@/components/Hero";
import LoadingScene from "@/components/LoadingScene";
import RoadTruck from "@/components/RoadTruck";
import Speed from "@/components/Speed";
import { Cta, Drive, Icon } from "@/components/Parts";
import { services, site, steps } from "@/lib/site";

const business = {
  "@context": "https://schema.org", "@type": "LocalBusiness",
  name: site.name, slogan: site.tagline, url: site.url, telephone: "+1-416-457-1174", email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.street, addressLocality: site.city, addressRegion: site.region, postalCode: site.postal, addressCountry: "CA" },
};

const figures = [
  [1, "Point of contact"],
  [services.length, "Shipping services to explore"],
  [steps.length, "Steps from quote to departure"],
];

const reasons = [
  ["One point of contact", "We arrange your freight's journey, so you're not coordinating each part yourself."],
  ["Quoted for your shipment", "We price yours from its contents, size, weight and destination."],
  ["A person on the phone", "Ask your questions before you commit to anything."],
  ["Based in Woodbridge", `${site.street}. Call ahead before dropping by.`],
];

const reading = [
  ["/how-to-ship#ready", "What to have ready for a quote"],
  ["/how-to-ship#pack", "Before you pack: items air transport restricts"],
  ["/how-to-ship#steps", "How shipping works, step by step"],
];

const faqs = [
  ["What can you ship?", "We handle air cargo and freight forwarding to destinations worldwide. Describe your goods in a quote request and ask what's possible."],
  ["How much will it cost?", "It depends on the weight, size, contents, destination and how soon it needs to arrive."],
  ["How long will it take?", "Timing depends on the destination and route. Ask when you request a quote."],
  ["Can I send batteries, liquids, aerosols or perfume?", "Many of these are restricted on aircraft. Ask us before you pack them."],
  ["Will the recipient have to pay duties or taxes?", "Duties and taxes may apply on arrival and are set by the destination country. Ask who pays them before you ship."],
  ["Do you pick up from my address?", "Include your pickup address, package count and dimensions when you contact us. We’ll confirm the handover options for your shipment."],
  ["Do you also ship by sea?", "Tell us what you’re sending, where it needs to go and what timing you’re working with. We’ll discuss which shipping options are available for that shipment."],
];

const Art = ({ name, width, height, className }) =>
  <img className={className} src={`/media/${name}.webp`} width={width} height={height} alt="" loading="lazy" />;

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      <Hero />
      <Speed />
      <div className="atmosphere" aria-hidden="true">
        <Art name="cloud" width={1200} height={900} className="puff far" />
        <Art name="plane" width={754} height={691} className="flyer" />
        <Art name="cloud" width={1200} height={900} className="puff near" />
      </div>

      <section>
        <div className="wrap statement">
          <div className="lede">
            <Art name="highway-sm" width={720} height={402} className="thumb reveal" />
            <h2 className="twotone reveal"><span>We carry it.</span> You can count on it.</h2>
          </div>
          <div>
            <p className="big reveal">MicAngel Global arranges shipping and freight forwarding for people and businesses sending goods abroad. One company to call, from Woodbridge to the destination.</p>
            <p className="reveal" style={{ "--d": 1 }}><Link className="button outline" href="/how-to-ship">How shipping works</Link></p>
            <dl className="figures">
              {figures.map(([value, label], i) => <div key={label} className="reveal" style={{ "--d": i }}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="scrub loading">
        <div className="scrub-stage">
          <img className="scrub-poster" src="/loading/lift/lg/01.webp" width="1280" height="720" alt="" loading="lazy" />
          <LoadingScene />
          <img className="loading-exit" src="/loading/mcangel-rig.webp" width="1200" height="340" alt="" loading="lazy" />
        </div>
      </section>

      {/* Top-down road: one bend into a long straight that carries the four steps. */}
      <section className="road" aria-hidden="true">
        <div className="road-stage">
          <div className="road-line" />
          <svg className="road-centerline" viewBox="0 0 100 100" focusable="false">
            <path d="M-4000 0H0A100 100 0 0 1 100 100V4000" vectorEffect="non-scaling-stroke" />
          </svg>
          <RoadTruck />
        </div>
      </section>
      <Drive id="drive" lead="Four steps," title="from quote to departure" />

      {/* Open water: the ship holds the middle while the reasons surface in pairs. */}
      <section id="ocean" className="ocean" aria-labelledby="ocean-h">
        <div className="ocean-stage">
          <Art name="ship-sea" width={1600} height={1600} className="sea" />
          <Art name="plane" width={754} height={691} className="overflight" />
          <Art name="cloud" width={1200} height={900} className="haze" />
          <h2 id="ocean-h">Shipping that works as hard as you do</h2>
          <ul className="wrap">{reasons.map(([title, text], i) => <li key={title}><Icon name={["person", "tag", "phone", "pin"][i]} /><h3>{title}</h3><p>{text}</p></li>)}</ul>
        </div>
      </section>

      <section className="dark reading" aria-labelledby="reading-h">
        <div className="wrap">
          <h2 id="reading-h" className="twotone reveal"><span>Know first.</span> Before you ship</h2>
          <div className="split">
            <ul>{reading.map(([href, title], i) => <li key={href} className="reveal" style={{ "--d": i }}><Link href={href}>{title}</Link></li>)}</ul>
            <div className="reveal">
              <div className="window"><Art name="ship" width={1376} height={768} /></div>
              <p><Link className="button" href="/how-to-ship">How to ship</Link></p>
            </div>
          </div>
        </div>
      </section>

      {/* Dark panel with the truck on its top edge; the columns travel sideways as you scroll. */}
      <section id="freight" className="freight" aria-labelledby="freight-h">
        <div className="freight-stage">
          <div className="yard">
            <p className="ghost-word" aria-hidden="true">Our services</p>
            <img className="rig" src="/loading/mcangel-rig.webp" width="1200" height="340" alt="" loading="lazy" />
          </div>
          <div className="panel">
            <div className="rail">
              <div className="intro">
                <h2 id="freight-h" className="twotone">Everything your shipment needs. <span>One company to call.</span></h2>
                <p>From one box to commercial freight, tell us where it has to go.</p>
              </div>
              <div className="freight-cards" role="group" aria-label="Freight services" tabIndex={0}>
                {services.map(([title, what, when, picture, small = picture]) => (
                  <article key={title}>
                    {small && <Art {...small} />}
                    <h3>{title}</h3>
                    <p>{what} {when}</p>
                  </article>
                ))}
              </div>
            </div>
            <p className="center"><Link className="button ghost" href="/services">Our services</Link></p>
          </div>
        </div>
      </section>

      <Cta />

      <section id="faq" aria-labelledby="faq-title">
        <div className="wrap faq">
          <div>
            <h2 id="faq-title" className="reveal">F.A.Q</h2>
            <p className="reveal" style={{ "--d": 1 }}>Plain answers before you pack.</p>
          </div>
          <div className="rows">
            {faqs.map(([question, answer], i) => (
              <details key={question} className="reveal" style={{ "--d": i }}>
                <summary>
                  <span className="faq-number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {question}
                  <span className="faq-indicator" aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <p className="aside">Still have a question?<br /><a href={`mailto:${site.email}`}>Email us</a></p>
        </div>
      </section>
    </>
  );
}
