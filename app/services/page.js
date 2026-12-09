import Link from "next/link";
import Image from "next/image";
import { Cta } from "@/components/Parts";
import { meta, serviceId, services } from "@/lib/site";

export const metadata = meta("/services", "Services: air cargo and freight forwarding | MicAngel Global",
  "Air cargo, freight forwarding and worldwide shipping arranged from Woodbridge, Ontario.");

export default function Services() {
  return (
    <>
      <header className="pagehead services-head dark">
        <div className="wrap">
          <h1>Shipping and freight forwarding</h1>
          <p className="big">International shipments arranged from Woodbridge, Ontario.</p>
          <div className="actions">
            <Link href="/contact#quote" className="button">Get a quote</Link>
            <a href="#service-list" className="button ghost">Explore services</a>
          </div>
        </div>
      </header>
      <nav id="service-list" className="section-index" aria-label="On this page">
        <ul className="wrap">
          {services.map(([title]) => (
            <li key={title}><a href={`#${serviceId(title)}`}>{title}<span aria-hidden="true">↓</span></a></li>
          ))}
        </ul>
      </nav>
      <section className="services-content" aria-label="Freight services">
        <div className="wrap">
          <ul className="showcase">
            {services.map(([title, what, when, picture], i) => (
              <li key={title} id={serviceId(title)}>
                <div>
                  <h2>{title}</h2>
                  <p className="big">{what}</p>
                  <p>{when}</p>
                  <Link className="service-quote" href="/contact#quote" aria-label={`Get a quote for ${title.toLowerCase()}`}>
                    Get a quote <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                {picture && <Image src={`/media/${picture.name}.webp`} width={picture.width} height={picture.height} sizes="(min-width: 56rem) 40vw, 75vw" alt="" loading={i === 0 ? "eager" : "lazy"} />}
              </li>
            ))}
          </ul>
          <div className="service-prep">
            <div>
              <h2>What to have ready for a quote</h2>
              <p>Tell us what you’re sending, its weight and dimensions, and the destination city and country. Include any deadline you’re working toward.</p>
            </div>
            <Link href="/how-to-ship#ready" className="button">How to prepare your shipment</Link>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
