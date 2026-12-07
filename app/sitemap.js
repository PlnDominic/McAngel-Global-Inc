import { nav, site } from "@/lib/site";
export default function sitemap() {
  return [...nav, ["/privacy"]].map(([path]) => ({ url: new URL(path, site.url).href }));
}
