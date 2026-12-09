export const site = {
  name: "MicAngel Global Inc",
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
export const nav = [["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/how-to-ship", "How to ship"], ["/contact", "Contact"]];
export const serviceId = (title) => title.toLowerCase().replace(/\s+/g, "-");

export const meta = (path, title, description) => ({
  title, description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: site.name, locale: "en_CA", type: "website", images: "/opengraph-image" },
});

// [title, what it is, when it helps, picture, smaller home-page picture]. The pictures are optional files in public/media.
export const services = [
  ["Air cargo", "Goods carried by air to international destinations.", "Useful when your shipment is going far or can't wait for slower transport.", { name: "plane-side", width: 831, height: 762 }],
  ["Freight forwarding", "We arrange the transport of your freight on your behalf.", "Useful when you'd rather deal with one company than organise each part of the journey yourself.", { name: "rig", width: 1200, height: 332 }, { name: "truck", width: 1000, height: 214 }],
  ["Worldwide shipping", "Shipping service for destinations around the globe.", "Tell us the city and country and ask what's possible.", { name: "container", width: 600, height: 654 }],
];

// Shared by the how-to-ship page and the road on the home page.
export const steps = [
  ["Request a quote", "Send the form or call with the contents, size, weight and destination."],
  ["Review and confirm", "Check the quote and ask about timing and paperwork before you agree."],
  ["Pack and hand over", "Agree with us how and when your goods will reach us."],
  ["Shipment travels", "Ask us for a shipment reference and how to follow its progress."],
];
