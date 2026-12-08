import fs from "node:fs";
import path from "node:path";
import Globe from "@/components/Globe";
import { Actions } from "@/components/Parts";
import ScrollVideo from "@/components/ScrollVideo";

// Drop files into public/hero (see README) and rebuild; until then the hero is the drawn globe.
const has = (file) => fs.existsSync(path.join(process.cwd(), "public/hero", file));

function Copy() {
  return (
    <>
      <h1><small>Woodbridge to the world</small>Your items are in safe hands</h1>
      <p className="lead">Air cargo and freight forwarding from Woodbridge, Ontario to destinations worldwide.</p>
      <Actions />
    </>
  );
}

export default function Hero() {
  if (has("wide.mp4") && has("poster.jpg")) {
    const startPoster = has("poster-start.jpg");
    const portrait = has("poster-tall.jpg") && has("tall.mp4");
    return (
      <section className={`hero scrub${portrait ? " hero-portrait" : ""}`}>
        <div className="scrub-stage">
          <div className="hero-art">
            <picture>
              {portrait && <source media="(orientation: portrait)" srcSet="/hero/poster-tall.jpg" />}
              <img className="scrub-poster" src={startPoster ? "/hero/poster-start.jpg" : "/hero/poster.jpg"} alt="" fetchPriority="high" />
            </picture>
          </div>
          <ScrollVideo wide="/hero/wide.mp4" tall={portrait ? "/hero/tall.mp4" : undefined} />
          {startPoster && <span className="hero-origin" aria-hidden="true">Woodbridge, Ontario</span>}
          <div className="hero-copy wrap"><Copy /></div>
        </div>
      </section>
    );
  }
  return (
    <section className="hero">
      <Globe />
      <div className="hero-copy wrap"><Copy /></div>
    </section>
  );
}
