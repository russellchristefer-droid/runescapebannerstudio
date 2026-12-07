import { useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { BackLink } from "@/components/back-link";
import { CHANNELS, twitchUrl, type Channel } from "@/data/channels";
import { STREAMER_MERCH } from "@/data/streamer-merch";
import { pageMeta } from "@/lib/page-title";

export const Route = createFileRoute("/merch")({
  head: () =>
    pageMeta(
      "Streamers Merch",
      "Shops the hall publishes. Official Jagex store, then the creator shops that answered.",
    ),
  component: MerchPage,
});

function gameLabel(game: Channel["game"]) {
  if (game === "rs3") return "RuneScape";
  if (game === "dw") return "Dragonwilds";
  return "Old School";
}

function MerchPage() {
  const [q, setQ] = useState("");
  const [openOnly, setOpenOnly] = useState(true);
  const needle = q.trim().toLowerCase();
  const rows = useMemo(() => {
    return CHANNELS.filter((row) => {
      const shops = STREAMER_MERCH[row.id];
      if (openOnly && !shops?.length) return false;
      if (!needle) return true;
      const shopText = (shops ?? []).map((shop) => `${shop.label} ${shop.href}`).join(" ").toLowerCase();
      return (
        row.name.toLowerCase().includes(needle) ||
        (row.twitch ?? "").toLowerCase().includes(needle) ||
        shopText.includes(needle)
      );
    }).sort(
      (a, b) =>
        Number(Boolean(b.official)) - Number(Boolean(a.official)) ||
        Number(Boolean(STREAMER_MERCH[b.id])) - Number(Boolean(STREAMER_MERCH[a.id])) ||
        a.name.localeCompare(b.name),
    );
  }, [needle, openOnly]);
  const openCount = CHANNELS.filter((row) => STREAMER_MERCH[row.id]?.length && !row.official).length;

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <header className="border-b border-line px-5 py-5 md:px-8">
        <BackLink />
        <h1 className="page-h1 mt-1">Streamers Merch</h1>
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-muted">
          The shops, not the tip jars. Jagex’s store first, then the creator shops that opened with their own goods. Checked 6 December 2026. This desk does not sell the shirts and does not take a cut.
        </p>
        <p className="mt-1 text-center text-[11px] text-faint">{openCount} creator shops in the hall.</p>
        <span className="mx-auto mt-2 block h-px w-24 bg-[#c4a35a]/80" aria-hidden="true" />
        <div className="mx-auto mt-3 flex max-w-md flex-wrap items-end justify-center gap-2">
          <label className="block min-w-48 flex-1 text-[10px] text-muted">
            Search
            <input
              value={q}
              onChange={(event) => setQ(event.target.value)}
              className="mt-1 min-h-11 w-full rounded-md border border-line bg-raised px-3 text-base text-fg"
              placeholder="Name or shop"
              spellCheck={false}
              autoComplete="off"
            />
          </label>
          <button
            type="button"
            aria-pressed={!openOnly}
            className={`rs-chip min-h-11 text-xs ${!openOnly ? "rs-chip-on" : ""}`}
            onClick={() => setOpenOnly((on) => !on)}
          >
            Whole hall
          </button>
        </div>
      </header>
      <main id="content" className="mx-auto flex max-w-3xl flex-col gap-8 px-5 py-6 md:px-8">
        <section>
          <h2 className="mb-3 text-sm font-semibold text-parchment">Official</h2>
          <ul className="flex flex-col gap-2">
            <li className="rs-panel flex flex-col gap-1 px-3 py-2 sm:flex-row sm:items-start sm:justify-between">
              <span className="text-sm">
                Jagex
                <span className="ml-2 text-[10px] text-faint">Official</span>
                <span className="mt-1 block text-[12px] text-muted">Old School and RuneScape</span>
              </span>
              <span className="flex flex-wrap gap-3 text-sm text-parchment">
                <a href="https://runescapemerch.com/" target="_blank" rel="noopener noreferrer">
                  US and Canada
                </a>
                <a href="https://runescapemerch.co/" target="_blank" rel="noopener noreferrer">
                  Rest of world
                </a>
              </span>
            </li>
          </ul>
        </section>
        <section>
          <h2 className="mb-3 text-sm font-semibold text-parchment">Creator shops</h2>
          {rows.filter((row) => !row.official).length ? (
            <ul className="flex flex-col gap-2">
              {rows
                .filter((row) => !row.official)
                .map((row) => {
                  const shops = STREAMER_MERCH[row.id] ?? [];
                  return (
                    <li key={row.id} className="rs-panel flex flex-col gap-1 px-3 py-2 sm:flex-row sm:items-start sm:justify-between">
                      <span className="text-sm">
                        {row.name}
                        <span className="mt-1 block text-[12px] text-muted">{gameLabel(row.game)}</span>
                      </span>
                      <span className="flex flex-wrap gap-3 text-sm text-parchment">
                        {shops.length ? (
                          shops.map((shop) => (
                            <a key={shop.href} href={shop.href} target="_blank" rel="noopener noreferrer">
                              {shop.label}
                            </a>
                          ))
                        ) : (
                          <span className="text-faint">No public shop</span>
                        )}
                        {row.twitch ? (
                          <a href={twitchUrl(row.twitch)} target="_blank" rel="noopener noreferrer">
                            Twitch
                          </a>
                        ) : null}
                      </span>
                    </li>
                  );
                })}
            </ul>
          ) : (
            <p className="text-sm text-muted">No names match.</p>
          )}
        </section>
        <p className="text-sm text-muted">
          A tip jar, a sponsor code, a parked domain, and a password-locked store are not a shop. Whole hall shows the names with no public store. Creator shops are theirs. Jagex’s store is the official one.
        </p>
        <p className="text-sm text-parchment">
          <Link to="/streamers">Twitch Streamers</Link>
          {" · "}
          <Link to="/youtubers">YouTube</Link>
          {" · "}
          <Link to="/legal">Legal</Link>
        </p>
      </main>
    </div>
  );
}
