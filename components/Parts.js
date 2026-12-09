import Link from "next/link";
import { site, steps } from "@/lib/site";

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

const icons = {
  chat: "M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5",
  check: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.5l2.8 2.8L16.5 9.5",
  box: "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8",
  plane: "M3 13l18-8-6 15-3.5-5.5zM11.5 14.5L21 5",
  person: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM5 20c1-4 4-5 7-5s6 1 7 5",
  tag: "M4 4h8l8 8-8 8-8-8zM8.5 8.5h.01",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z",
  pin: "M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
};
export const Icon = ({ name }) => (
  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>
);

// The long straight of the road: the truck stays on screen while the four steps pass it.
export function Drive({ id, lead, title }) {
  return (
    <section id={id} className="drive" aria-labelledby={`${id}-h`}>
      <div className="drive-truck" aria-hidden="true"><img src="/media/truck.webp" width="1000" height="214" alt="" /></div>
      <div className="drive-title"><h2 id={`${id}-h`} className="twotone"><span>{lead}</span> {title}</h2></div>
      <ol className="wrap">
        {steps.map(([name, text], i) => <li key={name} className="reveal"><Icon name={["chat", "check", "box", "plane"][i]} /><b aria-hidden="true">0{i + 1}</b><h3>{name}</h3><p>{text}</p></li>)}
      </ol>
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
      <img className="cta-plane" src="/media/plane-side.webp" width="831" height="762" alt="" loading="lazy" />
      <div className="wrap">
        <h2 className="reveal">Ready to send it?</h2>
        <p className="reveal" style={{ "--d": 1 }}>Tell us what it is and where it&apos;s going.</p>
        <div className="reveal" style={{ "--d": 2 }}><Actions /></div>
      </div>
    </section>
  );
}
