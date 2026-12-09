import Link from "next/link";
import { Actions, PageHead } from "@/components/Parts";
import { nav } from "@/lib/site";

export const metadata = { title: "Page not found | MicAngel Global" };

export default function NotFound() {
  return (
    <>
      <PageHead title="This page went astray">The address may be mistyped or the page may have moved.</PageHead>
      <section><div className="wrap">
        <ul>{nav.map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul>
        <Actions />
      </div></section>
    </>
  );
}
