import { useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { BackLink } from "@/components/back-link";
import { CHANNELS, twitchUrl, type Channel } from "@/data/channels";
import { STREAMER_MERCH, type MerchLink } from "@/data/streamer-merch";
import { FACES } from "@/data/faces";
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

function faceFor(login?: string) {
  if (!login) return undefined;
  return FACES[login.toLowerCase()];
}

function Stall({
  name,
  note,
  mark,
  shops,
  twitch,
  face,
  banner,
}: {
  name: string;
  note: string;
  mark?: string;
  shops: MerchLink[];
  face?: string;
  twitch?: string;
  banner?: boolean;
}) {
  const shut = shops.length === 0;
  return (
    <li className={`merch-stall ${banner ? "merch-stall-banner" : ""} ${shut ? "merch-stall-shut" : ""}`}>
      <div className="merch-stall-head">
        {face ? <img src={face} alt="" width={banner ? 64 : 52} height={banner ? 64 : 52} className="merch-face" /> : null}
        <span className="min-w-0">
          <span className="merch-name">
            {name}
            {mark ? <span className="merch-mark">{mark}</span> : null}
          </span>
          <span className="merch-note">{note}</span>
        </span>
      </div>
      <div className={`merch-actions ${banner ? "merch-actions-banner" : ""}`}>
        {shops.length ? (
          shops.map((shop) => (
            <a key={shop.href} className="merch-hem" href={shop.href} target="_blank" rel="noopener noreferrer">
              {shop.label}
            </a>
          ))
        ) : (
          <span className="merch-shut">No public shop</span>
        )}
        {twitch ? (
          <span className="merch-side">
            <a href={twitchUrl(twitch)} target="_blank" rel="noopener noreferrer">
              Twitch
            </a>
          </span>
        ) : null}
      </div>
    </li>
  );
}

function MerchPage() {
  const [q, setQ] = useState("");
  const [openOnly, setOpenOnly] = useState(true);
  const needle = q.trim().toLowerCase();
  const rows = useMemo(() => {
    return CHANNELS.filter((row) => {
      const shops = STREAMER_MERCH[row.id];
      if (row.official) return false;
      if (openOnly && !shops?.length) return false;
      if (!needle) return true;
      const shopText = (shops ?? []).map((shop) => `${shop.label} ${shop.href}`).join(" ").toLowerCase();
      return (
        row.name.toLowerCase().includes(needle) ||
        (row.twitch ?? "").toLowerCase().includes(needle) ||
        shopText.includes(needle)
      );
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [needle, openOnly]);
  const openCount = CHANNELS.filter((row) => STREAMER_MERCH[row.id]?.length && !row.official).length;
  const showOfficial =
    !needle ||
    ["jagex", "official", "old school", "runescape", "merch", "canada", "world"].some(
      (word) => word.includes(needle) || needle.includes(word),
    );

  const groups = (["osrs", "rs3", "dw"] as const)
    .map((game) => ({ game, label: gameLabel(game), rows: rows.filter((row) => row.game === game) }))
    .filter((group) => group.rows.length);

  return (
    <div className="merch-hall min-h-dvh text-fg">
      <header className="merch-mast">
        <div className="merch-wrap">
          <BackLink />
          <div className="merch-mast-row">
            <div className="merch-intro">
              <p className="merch-kicker">Cloth hall</p>
              <h1 className="page-h1 merch-title">Streamers Merch</h1>
              <p className="merch-lede">
                The shops, not the tip jars. Jagex’s store first, then the creator shops that opened with their own goods. Checked 9 December 2026. This desk does not sell the shirts and does not take a cut.
              </p>
            </div>
            <div className="merch-tools">
              <p className="merch-count">
                <strong>{openCount}</strong>
                <span>open shops</span>
              </p>
              <label className="merch-search-label">
                Search
                <input
                  value={q}
                  onChange={(event) => setQ(event.target.value)}
                  className="merch-search"
                  placeholder="Name or shop"
                  spellCheck={false}
                  autoComplete="off"
                />
              </label>
              <button
                type="button"
                aria-pressed={!openOnly}
                className={`rs-chip merch-chip ${!openOnly ? "rs-chip-on" : ""}`}
                onClick={() => setOpenOnly((on) => !on)}
              >
                Whole hall
              </button>
            </div>
          </div>
        </div>
      </header>
      <main id="content" className="merch-wrap merch-main">
        {showOfficial ? (
          <section>
            <h2 className="merch-section">Official</h2>
            <ul className="merch-racks merch-racks-official">
              <Stall
                banner
                name="Jagex"
                note="Old School and RuneScape"
                mark="Official"
                face={FACES.runescape}
                shops={[
                  { href: "https://runescapemerch.com/", label: "US and Canada" },
                  { href: "https://runescapemerch.co/", label: "Rest of world" },
                  { href: "https://epicdesk.shop/collections/runescape", label: "Deskmats" },
                ]}
              />
            </ul>
          </section>
        ) : null}
        {groups.length ? (
          groups.map((group) => (
            <section key={group.game}>
              <h2 className="merch-section">
                {group.label}
                <span>{group.rows.length}</span>
              </h2>
              <ul className="merch-racks">
                {group.rows.map((row) => (
                  <Stall
                    key={row.id}
                    name={row.name}
                    note={row.twitch ? `@${row.twitch}` : group.label}
                    shops={STREAMER_MERCH[row.id] ?? []}
                    twitch={row.twitch}
                    face={faceFor(row.twitch)}
                  />
                ))}
              </ul>
            </section>
          ))
        ) : (
          <p className="merch-empty">No names match.</p>
        )}
        <footer className="merch-colophon">
          <p>
            A tip jar, a sponsor code, a parked domain, and a password-locked store are not a shop. Whole hall shows the names with no public store. Creator shops are theirs. Jagex’s store is the official one.
          </p>
          <p className="merch-foot">
            <Link to="/streamers">Twitch Streamers</Link>
            <Link to="/youtubers">YouTube</Link>
            <Link to="/legal">Legal</Link>
          </p>
        </footer>
      </main>
    </div>
  );
}
