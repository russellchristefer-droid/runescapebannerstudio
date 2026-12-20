export type TownNotice = {
  slug: string;
  game: "osrs" | "rs3";
  date: string;
  line: string;
  url: string;
  kind: "news" | "wiki";
};

/** Dated official or wiki notes only. Add a row when Jagex or the wiki names the street. */
export const TOWN_NOTICES: TownNotice[] = [
  {
    slug: "osrsvarrock",
    game: "osrs",
    date: "16 December 2026",
    line: "Christmas 2026. Anti-Santa is in the square until 13 January.",
    url: "https://secure.runescape.com/m=news/christmas-2026--native-mobile-ge-notifications?oldschool=1",
    kind: "news",
  },
];

export function noticeFor(slug: string, game: "osrs" | "rs3") {
  return TOWN_NOTICES.find((row) => row.slug === slug && row.game === game);
}
