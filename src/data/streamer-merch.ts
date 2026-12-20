/** Creator shops with their own goods, checked 9 December 2026. Tips, codes, parked domains, and password stores are not here. */
export type MerchLink = { href: string; label: string };

const JAGEX: MerchLink[] = [
  { href: "https://runescapemerch.com/", label: "US and Canada" },
  { href: "https://runescapemerch.co/", label: "Rest of world" },
  { href: "https://epicdesk.shop/collections/runescape", label: "Deskmats" },
];

export const STREAMER_MERCH: Record<string, MerchLink[]> = {
  "official-osrs": JAGEX,
  "official-rs": JAGEX,
  b0aty: [{ href: "https://b0aty-shop.fourthwall.com/", label: "Shop" }],
  faux: [{ href: "https://fauxosrs.com/", label: "Shop" }],
  gnomonkey: [{ href: "https://gnomonkey-shop.fourthwall.com/", label: "Shop" }],
  framed: [
    { href: "https://framed-shop.fourthwall.com/", label: "Shop" },
    { href: "https://wallfriends.shop/", label: "Wall Friends" },
  ],
  j1mmy: [
    { href: "https://j1mmy-shop.fourthwall.com/", label: "Shop" },
    { href: "https://wallfriends.shop/", label: "Wall Friends" },
  ],
  coxie: [{ href: "https://shop.coxie.live/", label: "Shop" }],
  ditter: [{ href: "https://ditterbitter-shop.fourthwall.com/", label: "Shop" }],
  kempq: [{ href: "https://kempq-shop.fourthwall.com/", label: "Shop" }],
  raikesy: [{ href: "https://raikesy-shop.fourthwall.com/", label: "Shop" }],
  jillyfish: [{ href: "https://fishpondmerch.com/", label: "Shop" }],
  odablock: [{ href: "https://odablock.net/", label: "Shop" }],
  soup: [{ href: "https://souprs.gg/", label: "Shop" }],
  settled: [{ href: "https://swampletics.com/", label: "Shop" }],
  mr_mammal: [{ href: "https://mr-mammal-shop.fourthwall.com/", label: "Shop" }],
  zizaran: [{ href: "https://shop.zizaran.com/", label: "Shop" }],
  itrolledu: [{ href: "https://itrolledu-shop.fourthwall.com/", label: "Shop" }],
  mukluk: [{ href: "https://mukluk-shop.fourthwall.com/", label: "Shop" }],
  hanarisu: [{ href: "https://uwumarket.us/collections/hanarisu", label: "Shop" }],
  mmorpg: [{ href: "https://mmorpg-shop.fourthwall.com/", label: "Shop" }],
  theoatrix: [{ href: "https://theoatrix.shop/", label: "Shop" }],
  cloverbug69: [{ href: "https://cloverbug69-1-shop.fourthwall.com/", label: "Shop" }],
  only_trails: [{ href: "https://only-trails-shop.fourthwall.com/", label: "Shop" }],
};
