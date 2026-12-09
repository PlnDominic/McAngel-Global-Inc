import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/Parts";
import { mapUrl, meta, site } from "@/lib/site";

export const metadata = meta("/about", "About MicAngel Global | Freight forwarding in Woodbridge",
  "Learn how MicAngel Global arranges air cargo and international shipments for people and businesses from Woodbridge, Ontario.");

export default function About() {
  return (
    <>
      <header className="pagehead dark">
        <div className="wrap">
          <h1>About MicAngel Global</h1>
          <p className="lead">Air cargo and freight forwarding from Woodbridge, Ontario.</p>
          <div className="actions"><Link href="/services" className="button">Explore our services</Link></div>
        </div>
      </header>
      <section aria-labelledby="about-approach">
        <div className="wrap about-grid">
          <h2 id="about-approach" className="twotone">One point of contact <span>for your shipment.</span></h2>
          <div>
            <p className="big">We arrange international shipments for people and businesses, from a single parcel to commercial freight.</p>
            <p>Start with what you’re sending, where it’s going, and when it needs to arrive. We’ll use those details to discuss shipping options, paperwork, and when to hand over your goods.</p>
            <p>Once your shipment is on its way, ask us for a shipment reference and how to follow its progress.</p>
            <Link href="/how-to-ship#steps" className="button outline">See how shipping works</Link>
          </div>
        </div>
      </section>
      <section className="about-office" aria-labelledby="about-office">
        <div className="wrap about-grid">
          <div>
            <h2 id="about-office">Based in Woodbridge</h2>
            <address>{site.street}<br />{site.city}, {site.region} {site.postal}</address>
            <p>Call <a href={site.tel}>{site.phone}</a> before visiting.</p>
            <a href={mapUrl}>Get directions</a>
          </div>
          <Image src="/loading/mcangel-rig.webp" width={1200} height={340} sizes="(min-width: 56rem) 47vw, 90vw" alt="" />
        </div>
      </section>
      <Cta />
    </>
  );
}
