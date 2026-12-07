export const site = {
  name: "McAngel Global Inc",
  tagline: "Your items are in safe hands",
  phone: "416-457-1174",
  tel: "tel:+14164571174",
  email: "Angel54@rogers.com",
  street: "610 Hanlan Rd, Unit 2",
  city: "Woodbridge",
  region: "ON",
  postal: "L4L 4Y1",
  url: process.env.NEXT_PUBLIC_SITE_URL
    || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
    || "http://localhost:3000",
};
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.street}, ${site.city}, ${site.region} ${site.postal}`)}`;
export const nav = [["/", "Home"], ["/services", "Services"], ["/how-to-ship", "How to ship"], ["/contact", "Contact"]];

export const meta = (path, title, description) => ({
  title, description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: site.name, locale: "en_CA", type: "website", images: "/opengraph-image" },
});

// [title, what it is, when it helps]. Shared by the services page, home and footer.
export const services = [
  ["Air cargo", "Goods carried by air to international destinations.", "Useful when your shipment is going far or can't wait for slower transport."],
  ["Freight forwarding", "We arrange the transport of your freight on your behalf.", "Useful when you'd rather deal with one company than organise each part of the journey yourself."],
  ["Worldwide shipping", "Shipping service for destinations around the globe.", "Tell us the city and country and ask what's possible."],
];
