import { Cta, PageHead } from "@/components/Parts";
import { meta } from "@/lib/site";

export const metadata = meta("/how-to-ship", "How to ship with us | McAngel Global",
  "How to request a shipping quote, what details to have ready, and how to prepare goods for air cargo.");

const steps = [
  ["Request a quote", "Send the form or call with the contents, size, weight and destination."],
  ["Review and confirm", "Check the quote and ask about timing and paperwork before you agree."],
  ["Pack and hand over", "Agree with us how and when your goods will reach us."],
  ["Shipment travels", "Ask us for a shipment reference and how to follow its progress."],
];

export default function HowToShip() {
  return (
    <>
      <PageHead title="Getting your shipment ready">Four steps, and what to have ready before you start.</PageHead>
      <section>
        <div className="wrap">
          <h2>The steps</h2>
          <ol className="cards steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>
      <section className="tint">
        <div className="wrap split">
          <div>
            <h2>Have these ready</h2>
            <ul>
              <li>A list of the contents and their approximate value</li>
              <li>Number of pieces, with weight and dimensions of each</li>
              <li>Recipient&apos;s name, address and phone number</li>
              <li>When the shipment needs to arrive</li>
            </ul>
          </div>
          <div>
            <h2>Before you pack</h2>
            <ul>
              <li>Use sturdy boxes and cushion anything fragile.</li>
              <li>Ask first about batteries, aerosols, liquids, perfumes or chemicals. Air transport restricts many of them.</li>
              <li>Food, plants, medicine and high-value items may be limited by customs at the destination.</li>
              <li>Duties and taxes may apply on arrival. Ask who pays them before you ship.</li>
            </ul>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
