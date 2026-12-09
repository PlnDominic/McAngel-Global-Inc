import { PageHead } from "@/components/Parts";
import { meta, site } from "@/lib/site";

export const metadata = meta("/privacy", "Privacy notice | MicAngel Global", "What MicAngel Global collects through this website and how it is used.");

export default function Privacy() {
  return (
    <>
      <PageHead title="Privacy notice">What this website collects and why.</PageHead>
      <section>
        <div className="wrap prose">
          <h2>What we collect</h2>
          <p>When you send a quote request we collect the type of help you need, your name, email, destination and shipment details and, if you give them, your company name and phone number.</p>
          <h2>How we use it</h2>
          <p>To answer your request and arrange your shipment. We don&apos;t sell it. This website sets no advertising or analytics cookies.</p>
          <h2>Where it is kept</h2>
          <p>Requests are stored in a database provided by Supabase, and the website is run by a hosting provider. They may process data outside Canada.</p>
          <h2>How long we keep it</h2>
          <p className="placeholder">[Placeholder: retention period to be decided by {site.name}.]</p>
          <h2>Your choices</h2>
          <p>To see, correct or delete your information, email <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={site.tel}>{site.phone}</a>.</p>
        </div>
      </section>
    </>
  );
}
