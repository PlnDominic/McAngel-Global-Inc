import Link from "next/link";
import { Cta } from "@/components/Parts";
import { meta, steps } from "@/lib/site";

export const metadata = meta("/how-to-ship", "How to ship with us | MicAngel Global",
  "How to request a shipping quote, what details to have ready, and how to prepare goods for air cargo.");

export default function HowToShip() {
  return (
    <>
      <header className="pagehead dark">
        <div className="wrap">
          <h1>Getting your shipment ready</h1>
          <p className="lead">What to gather for a quote, what to check before packing, and what happens next.</p>
          <div className="actions"><Link href="/contact#quote" className="button">Get a quote</Link></div>
        </div>
      </header>
      <nav className="section-index" aria-label="In this guide">
        <ul className="wrap">
          <li><a href="#ready">Get ready for a quote<span aria-hidden="true">↓</span></a></li>
          <li><a href="#pack">Before you pack<span aria-hidden="true">↓</span></a></li>
          <li><a href="#steps">Follow the shipment steps<span aria-hidden="true">↓</span></a></li>
        </ul>
      </nav>
      <section className="tint" aria-label="Shipment preparation">
        <div className="wrap split guide-prep">
          <div id="ready" className="guide-topic">
            <h2>Get ready for a quote</h2>
            <ul>
              <li>List what you’re sending and its approximate value.</li>
              <li>Count the packages and measure the weight and dimensions of each.</li>
              <li>Have the destination city and country ready.</li>
              <li>Include any date the shipment needs to arrive by.</li>
            </ul>
            <p>Keep the recipient’s full address and contact details handy for when you confirm the shipment.</p>
          </div>
          <div id="pack" className="guide-topic">
            <h2>Before you pack</h2>
            <ul>
              <li>Use sturdy boxes and cushion anything fragile.</li>
              <li>Tell us about batteries, aerosols, liquids, perfumes or chemicals before packing.</li>
              <li>Ask about destination restrictions and who pays any duties or taxes on arrival.</li>
            </ul>
            <p><a href="https://tc.canada.ca/en/dangerous-goods/safety-awareness-materials-faq/industry/transporting-batteries">Transport Canada’s guidance on shipping batteries</a></p>
          </div>
        </div>
      </section>
      <section id="steps" className="guide-topic" aria-labelledby="guide-steps-title">
        <div className="wrap">
          <h2 id="guide-steps-title">From quote to departure</h2>
          <ol className="guide-steps">
            {steps.map(([title, description]) => (
              <li key={title}><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <Cta />
    </>
  );
}
