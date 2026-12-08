// Visit counting with PostHog (EU cloud), without cookies.
// The project token is meant to be public. Leave it empty to turn analytics off.
export const analytics = {
  token: "phc_u5pxTJzpTHRrLlXLkHWDUiW5U1Ip4BXj1s6IYRTpD9s",
  host: "https://eu.i.posthog.com",
  // Only these addresses are counted, so local previews don't add visits.
  hostnames: ["hasanrihavi.dev", "www.hasanrihavi.dev", "hasanrihawi.github.io"],
};
