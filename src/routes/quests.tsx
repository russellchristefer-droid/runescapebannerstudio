import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BackLink } from "@/components/back-link";
import {
  OSRS_FREE_QUESTS,
  OSRS_MEMBER_QUESTS,
  OSRS_MINIQUESTS,
  RS3_MINIQUESTS,
  RS3_QUESTS,
} from "@/data/quest-catalog";
import { DIARY_DOORS, OSRS_DOORS, RS3_DOORS, type QuestDoor } from "@/lib/quest-doors";
import { QUEST_VIDEOS } from "@/data/quest-videos";
import { pageMeta } from "@/lib/page-title";

export const Route = createFileRoute("/quests")({
  head: () =>
    pageMeta(
      "Quests",
      "Every quest on the Old School and RuneScape lists, in quest-cape colours. Wiki for the items. YouTube for a video guide.",
    ),
  component: QuestsPage,
});

const GAMES = [
  {
    id: "osrs" as const,
    title: "Old School RuneScape",
    note: "Free, members, and miniquests. One list.",
    rows: combine(OSRS_FREE_QUESTS, OSRS_MEMBER_QUESTS, OSRS_MINIQUESTS),
  },
  {
    id: "rs3" as const,
    title: "RuneScape",
    note: "Quests and miniquests. One list.",
    rows: combine(RS3_QUESTS, RS3_MINIQUESTS),
  },
];

function combine(...lists: readonly (readonly string[])[]) {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const list of lists) {
    for (const name of list) {
      if (seen.has(name)) continue;
      seen.add(name);
      out.push(name);
    }
  }
  return out.sort((a, b) => sortName(a).localeCompare(sortName(b)));
}

function sortName(name: string) {
  return showName(name).replace(/^(The |A |An )/i, "").toLowerCase();
}

function wikiHref(game: "osrs" | "rs3", name: string) {
  const base = game === "osrs" ? "https://oldschool.runescape.wiki/w/" : "https://runescape.wiki/w/";
  const path = name
    .split("/")
    .map((part) => encodeURIComponent(part.replace(/ /g, "_")))
    .join("/");
  return base + path;
}

function guideHref(game: "osrs" | "rs3", name: string) {
  const id = QUEST_VIDEOS[`${game}:${name}`];
  if (id) return `https://www.youtube.com/watch?v=${id}`;
  const query = `RuneScape 3 "${showName(name)}" quest guide`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function showName(name: string) {
  return name.replace(/ \(miniquest\)$/i, "").replace(/ \(saga\)$/i, "");
}

function indexLetter(name: string) {
  const bare = showName(name).replace(/^(The |A |An )/i, "");
  const ch = bare[0]?.toUpperCase() ?? "#";
  return /[A-Z]/.test(ch) ? ch : "#";
}

function QuestsPage() {
  const [q, setQ] = useState("");
  const [game, setGame] = useState<(typeof GAMES)[number]["id"]>("osrs");
  const needle = q.trim().toLowerCase();
  const current = GAMES.find((row) => row.id === game) ?? GAMES[0];
  const rows = useMemo(
    () => current.rows.filter((name) => !needle || showName(name).toLowerCase().includes(needle)),
    [current, needle],
  );
  const otherHas = needle
    ? GAMES.some((row) => row.id !== game && row.rows.some((name) => showName(name).toLowerCase().includes(needle)))
    : false;
  return (
    <div className="quest-cape min-h-dvh">
      <header className="px-5 pt-2 md:px-8">
        <BackLink />
        <p className="qc-kicker mt-2 text-center">Quest cape</p>
        <h1 className="page-h1 site-title mt-1">Quests</h1>
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-[#d9cba8]">
          Navy and gold, the cape cloth. The name opens the wiki. Guide opens that quest’s video. Old School keeps
          the gold braid. RuneScape keeps the blue. Two RuneScape names have no guide video under their own title,
          so those open the search: Archaeology 101, and Curse of the Empty Lord.
        </p>
        <div className="mt-3 flex justify-center">
          <input
            type="search"
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="Search by name"
            aria-label="Search quests"
            className="qc-search"
          />
        </div>
      </header>
      <nav className="qc-jump" aria-label="Choose a game">
        {GAMES.map((row) => (
          <button
            key={row.id}
            type="button"
            data-cape={row.id}
            aria-pressed={game === row.id}
            onClick={() => setGame(row.id)}
          >
            {row.title}
          </button>
        ))}
      </nav>
      <main id="content" className="mx-auto mb-8 mt-6 flex max-w-5xl flex-col gap-8 px-5 md:px-8">
        {rows.length ? (
          <QuestList id={current.id} title={current.title} game={current.id} rows={rows} note={current.note} />
        ) : (
          <p className="text-center text-sm text-[#d9cba8]">
            Nothing by that name on {current.title}.{otherHas ? " It is on the other game." : " Clear the search."}
          </p>
        )}
        {needle ? null : current.id === "osrs" ? (
          <div className="flex flex-col gap-8">
            <DoorList title="Doors the skill pages use" cape="osrs" note="Where it starts, what it opens, when to leave." rows={OSRS_DOORS} />
            <DoorList title="Diaries that change the hour" cape="osrs" note="A diary is not a quest. The tier is the unlock." rows={DIARY_DOORS} />
          </div>
        ) : (
          <DoorList title="Doors the skill pages use" cape="rs3" note="Do not start these in Old School and expect the same city." rows={RS3_DOORS} />
        )}
      </main>
    </div>
  );
}

function QuestList({
  id,
  title,
  game,
  rows,
  note,
}: {
  id: string;
  title: string;
  game: "osrs" | "rs3";
  rows: readonly string[];
  note: string;
}) {
  const groups = new Map<string, string[]>();
  for (const name of rows) {
    const letter = indexLetter(name);
    const bucket = groups.get(letter) ?? [];
    bucket.push(name);
    groups.set(letter, bucket);
  }
  const letters = [...groups.keys()];
  return (
    <section id={id} className="qc-panel px-4 py-5 md:px-6" data-cape={game}>
      <h2 className="section-h2 text-center">
        {title}
        <span className="ml-2 text-[11px] font-normal text-[#d9cba8]">{rows.length}</span>
      </h2>
      <p className="mt-2 text-center text-sm text-[#d9cba8]">{note}</p>
      <nav className="qc-letters" aria-label={`${title} letters`}>
        {letters.map((letter) => (
          <a key={letter} href={`#${id}-${letter}`}>
            {letter}
          </a>
        ))}
      </nav>
      {letters.map((letter) => (
        <div key={letter}>
          <h3 id={`${id}-${letter}`} className="qc-letter">
            {letter}
          </h3>
          <ul>
            {groups.get(letter)?.map((name) => (
              <li key={name} className="qc-row">
                <a className="qc-name" href={wikiHref(game, name)} target="_blank" rel="noopener noreferrer">
                  {showName(name)}
                </a>
                <a
                  className="qc-guide"
                  href={guideHref(game, name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`YouTube video guides for ${showName(name)}`}
                >
                  Guide
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

function DoorList({
  title,
  note,
  rows,
  cape,
}: {
  title: string;
  note: string;
  rows: QuestDoor[];
  cape: "osrs" | "rs3";
}) {
  return (
    <section className="qc-panel px-4 py-5 md:px-6" data-cape={cape}>
      <h2 className="section-h2 text-center">{title}</h2>
      <p className="mb-2 mt-2 text-center text-sm text-[#d9cba8]">{note}</p>
      <div className="flex flex-col gap-4">
        {rows.map((door) => (
          <article key={door.name} className="border-t border-[#c6a85a]/30 pt-4">
            <h3 className="text-base">
              <a className="qc-name" href={door.href} target="_blank" rel="noopener noreferrer">
                {door.name}
              </a>
            </h3>
            <p className="mt-2 text-sm text-[#d9cba8]">
              <span className="text-[#e0c36a]">Start. </span>
              {door.start}
            </p>
            <p className="mt-1 text-sm text-[#d9cba8]">
              <span className="text-[#e0c36a]">Opens. </span>
              {door.opens}
            </p>
            <p className="mt-1 text-sm text-[#d9cba8]">
              <span className="text-[#e0c36a]">Leave. </span>
              {door.leave}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
