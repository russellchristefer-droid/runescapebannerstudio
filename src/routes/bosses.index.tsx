import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BackLink } from "@/components/back-link";
import { PlaceCard, PlaceGrid } from "@/components/place-card";
import { PlaceRail, usePlaceFilter } from "@/components/place-rail";
import { BOSS_NOTES, bossWash } from "@/lib/boss-notes";
import { LOCATIONS } from "@/lib/locations";
import { pageMeta } from "@/lib/page-title";

export const Route = createFileRoute("/bosses/")({
  head: () => pageMeta("Bosses", "Boss arenas for Old School RuneScape and RuneScape. Wiki keeps the hour."),
  component: BossIndex,
});

const HALLS: { title: string; line: string; ids: string[] }[] = [
  {
    title: "God Wars",
    line: "Four generals, then Nex. The other client is a sister, not this room.",
    ids: ["graardor", "kril", "zilyana", "kree", "nex", "rs3graardor", "rs3kril", "rs3zilyana", "rs3kree", "rs3nex", "aod"],
  },
  {
    title: "Heart of Gielinor",
    line: "RuneScape commanders. Not the four generals.",
    ids: ["helwyr", "vindicta", "gregorovic", "furies"],
  },
  {
    title: "Elder God Wars",
    line: "RuneScape only. Not the old dungeon.",
    ids: ["kerapac", "glacor", "croesus", "zamorakboss"],
  },
  {
    title: "Desert & Kalphites",
    line: "Kalphite Queen and King, then the path bosses.",
    ids: ["kq", "rs3kq", "kk", "zebak", "kephri", "akkha", "baba", "toa"],
  },
  {
    title: "Wilderness",
    line: "King Black Dragon lives in this block. Protect item past the ditch.",
    ids: ["kbd", "rs3kbd", "chaosel", "vetion", "calvarion", "callisto", "artio", "venenatis", "spindel", "scorpia", "crazyarch", "fanatic", "revmale", "rs3corp"],
  },
  {
    title: "Slayer halls",
    line: "The boss of the task. The small ones stay in the Bestiary.",
    ids: ["kraken", "cerberus", "sire", "guardians", "hydra", "smoke", "skotizo", "osrsaraxxor", "araxxor"],
  },
  {
    title: "Dragon and wyrm",
    line: "Vorkath, Zulrah, Muspah. Queen Black Dragon is the RuneScape dragon.",
    ids: ["vorkath", "zulrah", "muspah", "qbd", "galvek", "wrathmaw"],
  },
  {
    title: "Raids",
    line: "Chambers, Theatre, Tombs, and the RuneScape raids. The wiki keeps the method.",
    ids: ["cox", "tob", "toa", "vorago", "solak", "bm", "yaka", "sanctum", "archive"],
  },
  {
    title: "Desert Treasure II",
    line: "Four bosses. One quest. Not God Wars.",
    ids: ["duke", "leviathan", "whisperer", "vardorvis"],
  },
  {
    title: "Isle and cave",
    line: "The Gauntlet is a prep, not a wilderness walk.",
    ids: ["gauntlet"],
  },
  {
    title: "Infernal",
    line: "Jad, then Zuk. Fight Pits stay on Clan Wars.",
    ids: ["jad", "inferno", "zuk", "colosseum"],
  },
  {
    title: "Skilling bosses",
    line: "Wintertodt, Tempoross, Zalcano and the rest. Methods on the wiki.",
    ids: ["wintertodt", "tempoross", "zalcano", "hespori"],
  },
  {
    title: "Barrows & Kings",
    line: "Six brothers and three kings. The chest and the pile.",
    ids: ["barrows", "dks", "rs3dks", "rot6"],
  },
  {
    title: "Free & starter",
    line: "Obor, Bryophyta, Brutus and the early doors.",
    ids: ["obor", "bryophyta", "brutus", "mole", "scurrius"],
  },
  {
    title: "Other named fights",
    line: "The rest of the hall. Stills where we have them; the name and the wiki either way.",
    ids: ["sarachnis", "corp", "nightmare", "phosani", "royal", "yama", "huey", "amox", "telos", "raksha", "rasial", "ambassador", "moons", "doom", "mimic", "fragment", "gryphon", "crab", "maggot", "madangel", "deranged", "amascut", "bsd", "magister", "seiryu", "hermod", "nakatra", "ivar", "silverquill", "mhekar", "ghrazi", "gate", "zemvork", "masuta", "crassian", "verak", "taraket", "astellarn", "osseous", "rexmat", "sanctguard", "kezalam", "vermyx", "legiones"],
  },
];

function BossIndex() {
  const { edition, setEdition } = usePlaceFilter("OSRS");
  const [query, setQuery] = useState("");
  const game = edition === "OSRS" ? "Old School RuneScape" : "RuneScape";
  const q = query.trim().toLowerCase();
  const ready = new Set(
    Object.values(BOSS_NOTES)
      .filter((note) => {
        if (note.edition !== edition) return false;
        if (!q) return true;
        return (
          note.title.toLowerCase().includes(q) ||
          note.role.toLowerCase().includes(q) ||
          note.id.toLowerCase().includes(q)
        );
      })
      .map((note) => note.id),
  );
  const halls = HALLS.map((hall) => ({
    ...hall,
    ids: hall.ids.filter((id) => ready.has(id)),
  })).filter((hall) => hall.ids.length > 0);
  return (
    <div className="bosses-atlas min-h-dvh">
      <header className="section-head px-5 pt-2 md:px-8">
        <BackLink />
        <h1 className="page-h1 mt-1">Bosses</h1>
        <p className="mt-2 max-w-2xl text-center text-sm text-muted">
          Two clients. Same card. Every named fight on the desk. A still where we have one; the name, the wipe line and the wiki either way.
          God Wars is a hall, not a footnote.{" "}
          <a
            className="text-parchment"
            href="https://oldschool.runescape.wiki/w/Boss"
            target="_blank"
            rel="noopener noreferrer"
          >
            OSRS wiki
          </a>
          {" · "}
          <a
            className="text-parchment"
            href="https://runescape.wiki/w/Bosses"
            target="_blank"
            rel="noopener noreferrer"
          >
            RuneScape wiki
          </a>
          .
        </p>
        <span className="mx-auto mt-2 block h-px w-24 bg-[#8a3030]" aria-hidden="true" />
        <div className="mt-3">
          <PlaceRail section="bosses" edition={edition} onEdition={setEdition} />
        </div>
        <div className="mt-3 flex justify-center">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bosses…"
            className="w-full max-w-sm rounded border border-[#8a3030] bg-[#1a1416] px-3 py-1.5 text-sm text-[#f0d9c8] placeholder:text-[#8a7060] outline-none focus:border-[#c45a1a]"
            aria-label="Search bosses"
          />
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-[72rem] flex-col px-5 py-2 md:px-8">
        {halls.length ? (
          halls.map((hall) => (
            <section key={hall.title} className="boss-hall">
              <h2 className="boss-hall-title">{hall.title}</h2>
              <p className="boss-hall-line">{hall.line}</p>
              <PlaceGrid className="boss-grid">
                {hall.ids.map((id) => {
                  const note = BOSS_NOTES[id];
                  const loc = LOCATIONS.find((item) => item.id === id);
                  if (!note) return null;
                  return (
                    <PlaceCard
                      key={note.id}
                      to="/bosses/$id"
                      params={{ id: note.id }}
                      src={loc?.viewA}
                      name={note.title}
                      kind="Boss"
                      game={game}
                      god={loc?.god}
                      region={loc?.region}
                      caption={note.wipe ?? note.role}
                      wash={bossWash(note.id, loc?.god)}
                      edition={loc?.edition ?? note.edition}
                      placeId={loc?.id ?? note.id}
                    />
                  );
                })}
              </PlaceGrid>
            </section>
          ))
        ) : (
          <p className="text-center text-sm text-muted">Nothing on that filter.</p>
        )}
      </main>
    </div>
  );
}
