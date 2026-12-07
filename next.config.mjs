const config = {
  poweredByHeader: false,
  headers: async () => [{
    // Fonts and hero media aren't renamed on change, so cache a week rather than forever.
    source: "/:dir(fonts|hero)/:file*",
    headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
  }, {
    source: "/(.*)",
    headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ],
  }],
};
export default config;
