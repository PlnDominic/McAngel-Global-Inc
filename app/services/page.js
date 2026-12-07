import { Cta, PageHead } from "@/components/Parts";
import { meta, services } from "@/lib/site";

export const metadata = meta("/services", "Services: air cargo and freight forwarding | McAngel Global",
  "Air cargo, freight forwarding and worldwide shipping arranged from Woodbridge, Ontario.");

export default function Services() {
  return (
    <>
      <PageHead title="Shipping and freight forwarding">Worldwide air cargo, arranged from Woodbridge, Ontario.</PageHead>
      <section>
        <div className="wrap">
          <ul className="cards">
            {services.map(([title, what, when]) => <li key={title}><h2>{title}</h2><p>{what}</p><p>{when}</p></li>)}
          </ul>
          <h2>Not sure what you need?</h2>
          <p>Describe the goods and the destination in a quote request. Price and timing depend on your shipment, so ask for a quote.</p>
        </div>
      </section>
      <Cta />
    </>
  );
}
