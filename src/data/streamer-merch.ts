/** Shops that answered on 6 December 2026. Tips, codes, and parked domains are not here. */
export type MerchLink = { href: string; label: string };

export const STREAMER_MERCH: Record<string, MerchLink[]> = {
  "official-osrs": [
    { href: "https://runescapemerch.com/", label: "US and Canada" },
    { href: "https://www.runescapemerch.co/", label: "Rest of world" },
  ],
  "official-rs": [
    { href: "https://runescapemerch.com/", label: "US and Canada" },
    { href: "https://www.runescapemerch.co/", label: "Rest of world" },
  ],
  b0aty: [{ href: "https://shop.b0aty.com/", label: "Shop" }],
  faux: [{ href: "https://fauxosrs.com/", label: "Shop" }],
  gnomonkey: [{ href: "https://gnomonkey-shop.fourthwall.com/", label: "Shop" }],
  framed: [{ href: "https://framed-shop.fourthwall.com/", label: "Shop" }],
  j1mmy: [{ href: "https://j1mmy-shop.fourthwall.com/", label: "Shop" }],
  coxie: [{ href: "https://coxie-shop.fourthwall.com/", label: "Shop" }],
  mmorpg: [{ href: "https://mmorpg-shop.fourthwall.com/", label: "Shop" }],
  ditterbitter: [{ href: "https://ditterbitter-shop.fourthwall.com/", label: "Shop" }],
  kempq: [{ href: "https://kempq-shop.fourthwall.com/", label: "Shop" }],
  raikesy: [{ href: "https://raikesy-shop.fourthwall.com/", label: "Shop" }],
  jillyfish: [{ href: "https://jillyfish-shop.fourthwall.com/", label: "Shop" }],
  odablock: [{ href: "https://odablock.net/", label: "Shop" }],
  soup: [{ href: "https://souprs.gg/", label: "Shop" }],
  zizaran: [{ href: "https://shop.zizaran.com/", label: "Shop" }],
  itrolledu: [{ href: "https://itrolledu-shop.fourthwall.com/", label: "Shop" }],
  mukluk: [{ href: "https://mukluk-shop.fourthwall.com/", label: "Shop" }],
  sr_bigboaby: [{ href: "https://streamlabs.com/sr_bigboaby/merch", label: "Shop" }],
};
