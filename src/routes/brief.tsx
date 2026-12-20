import { Link, createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/page-title";
import { BackLink } from "@/components/back-link";

export const Route = createFileRoute("/brief")({
  head: () => pageMeta("Brief", "What RuneScape Banner Studio is and is not. Independent fan desk. Not Jagex."),
  component: BriefPage,
});

function In({ to, children }: { to: string; children: string }) {
  return (
    <Link to={to} className="text-parchment">
      {children}
    </Link>
  );
}

function BriefPage() {
  return (
    <div className="min-h-dvh bg-bg text-fg">
      <header className="border-b border-line px-5 py-5 md:px-8">
        <BackLink />
        <h1 className="page-h1 site-title mt-1 text-center">Brief</h1>
        <p className="mt-2 text-center text-sm text-muted">What this desk is. What it stamps. What it will not pretend to be.</p>
        <span className="mx-auto mt-2 block h-px w-24 bg-[#c4a35a]/80" aria-hidden="true" />
      </header>
      <main
        id="content"
        className="prose-desk mx-auto mt-6 mb-8 flex max-w-[42rem] flex-col gap-6 border border-[#c4a35a] bg-[#0b0b0b] px-5 py-8 text-sm leading-[1.55] text-muted md:px-9"
        style={{ boxShadow: "inset 0 0 0 1px #0b0a08, 0 8px 24px rgba(0,0,0,.35)" }}
      >
        <ul className="list-disc space-y-2 pl-5 text-fg">
          <li>Twitch / YouTube / 9:16 plates from a town still</li>
          <li>Local clip bench · file stays on this machine</li>
          <li>Educational fan desk · not Jagex · not a school</li>
          <li>Studio for XDruid I [Alpha] · the game is not on this desk</li>
        </ul>
        <section>
          <h2 className="section-h2">What it is</h2>
          <p>
            RuneScape Banner Studio is an educational fan desk in the browser. It teaches identification and keeps a local clip bench. It is not Jagex®, not a game client, not a school, and not an official overlay. Old School RuneScape® and RuneScape® stay two games — two canons, two inventories, two streets. RuneScape: Dragonwilds™ is a third title in the same house, not a still well on this desk. Twitch® categories are Old School RuneScape and RuneScape. Wiki keeps the hour. This desk keeps the plate.
          </p>
        </section>
        <section>
          <h2 className="section-h2">What it does</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <In to="/">Banner Studio</In> — one plate. PlaceRail at the top is Towns / Gods / Bosses / PvP, then OSRS or RS3. Picture on a card opens that page. Use on banner writes that still onto the desk and stays in this chrome. Twelve-letter display name is yellow RS Chat Bold: drag it, wheel or +/− to resize. Click one skill or mark to move, scale, or Remove that one. Shift-drag slides the whole pack. Fit plate keeps the pack in a strip under the name. Twitch crop is 1200×480; YouTube crop is 1280×720. Look up Hiscores (Jagex first; Wise Old Man is Old School only). Save for clips pins the JPEG for the clip bench. One Download under Postie Pete.
            </li>
            <li>
              Sizes — 1200×480 Twitch profile banner, 1280×720 YouTube thumb, 1920×1080 offline / player banner, 1920×480 wide panel. The preview can look smaller. The file is those pixels.
            </li>
            <li>
              <In to="/towns">Towns</In> — one sheet per town and game: still, street line on a five-minute clock, wiki for that slug. On the desk the top plate turns every two minutes and three seconds. Bob’s quote sits under it. Use on banner stamps the picture. Cards are <code>/towns/:slug</code>.
            </li>
            <li>
              <In to="/gods">Gods</In> — two canons. Each still sits on that god’s prayer-book field, same idea as the dragon colours. Use on banner loads a home town for that god, not a statue as the whole plate.
            </li>
            <li>
              <In to="/bosses">Bosses</In> — one bible per fight: the room, grid, opener, wipe, three links. Click the card for <code>/bosses/:slug</code>. Live method stays on the wiki.
            </li>
            <li>
              <In to="/pvp">PvP</In> — two canons on one page, separate sheets. Old School is freeze then spec. RuneScape is Vala and reclaim. Official rules win. Not a cheat sheet.
            </li>
            <li>
              <In to="/skills">Skills</In> — Old School and RuneScape in sequence. Early, mid, late, what to wear, afk and fast. Sailing moves — confirm that page. Wiki keeps the hour.
            </li>
            <li>
              <In to="/quests">Quests</In> — the doors those skill pages already name. Where to start, what opens, when to leave. Diaries that change the hour sit on the same page.
            </li>
            <li>
              <In to="/monsters">Bestiary</In> — slayer and dungeon rooms. Not bosses. Pick Old School or RuneScape, then the room (dragons, Stronghold, Tower, Legends’ Guild). Where, task, hunt, wiki.
            </li>
            <li>
              <In to="/classic">Classic</In> — RuneScape Classic archive. Places and play shots. Official Classic worlds are not on this desk.
            </li>
            <li>
              <In to="/history">History</In> — one fan story of public memory. Myths' Guild
              (Feldip) keeps Golden Gnome winners; the name opens the film. Legends' Guild
              (Ardougne, first room on the left) keeps the kettle: Zezima, The Old Nite, 25
              Buttholes, and the hiscores firsts. Wizards' Guild (Yanille) keeps the Gowers
              who wrote the first client. <In to="/chronicle">Chronicle</In> — ages and
              doors, still two canons.
            </li>
            <li>
              <In to="/knowledge">Sites</In> — official Jagex first, then Jagex Launcher, RuneLite, Alt1, wikis. <In to="/jmods">Jagex directory</In> — official pages, not a staff login.
            </li>
            <li>
              <In to="/stream">Stream</In> — go-live notes. <In to="/x-live">X live</In> — hall of public X handles (Old School, RuneScape, Dragonwilds) plus Live Studio steps. No stream key on this origin. <In to="/streamers">Twitch Streamers</In> — one Twitch hall. <In to="/merch">Streamers Merch</In> — official Jagex store, then creator shops that answered. <In to="/youtubers">YouTube Streamers</In> — YouTube hall only. <In to="/discord">Discord</In> — official Jagex servers first, then wiki and tools. Not a clan dump.
            </li>
            <li>
              <In to="/edit">Clip Editor</In> — the other half of Banner Studio. Local video: Upload a clip you own, mark In / Out, mute, gain, fades, Save an MP4. Desk banner (from Save for clips on the home desk) sits top or bottom. The clip stays on this device. It does not go live.
            </li>
            <li>
              Alt1 and RuneLite sidecars live on GitHub only. Still compositor and clip bench are separate add-app / sideload plugins. They do not click. They are not Plugin Hub. Marks stay Jagex's.
            </li>
            <li>
              <In to="/legal">Legal</In> — educational fan desk. Fan Content Policy for the desk only. XDruid I [Alpha] is the studio’s original game, played at xdruidi.grok.me on a desktop browser. This desk does not host it. Public source: russellchristefer-droid/XDruidI--ALPHA-PUBLIC. Company: XDruid-I ALPHA LLC. Member: Christefer Lee Russell-Barnett. © 2026. Patent pending. No patent number is printed. XDruid I™. Legal correspondence: John Kiriakou. Product manager: Tory Voight. Co-founder: Lynn Everett. <In to="/donate">Donate</In> — optional Cash App tip. Not Jagex. Not a guild bank. Not a sale of the company’s rights.
            </li>
          </ul>
        </section>
        <section>
          <h2 className="section-h2">What it cannot do</h2>
          <p>
            Run RuneScape. Host XDruid I. Reset a PIN. Sell gold. Write the patch. Price the Grand Exchange. Host a stream like OBS. Licence stills or icons for merch. Print official Jagex logos. Invent a live world report for every street. Fake a Live badge.
          </p>
        </section>
        <section>
          <h2 className="section-h2">Truth</h2>
          <p>If this desk and official news disagree, official news wins. If this desk and the wiki disagree, the wiki keeps the hour.</p>
        </section>
        <p className="text-sm text-muted">Independent studio · not a Jagex® product</p>
        <p className="text-xs text-faint">
          RuneScape®, Old School RuneScape®, RuneScape: Dragonwilds™, and Jagex® are trademarks of Jagex Limited. Twitch®, YouTube®, and X belong to their owners. Fan Content Policy on Legal.
        </p>
        <p className="text-parchment">
          <Link to="/">Home</Link>
          {" · "}
          <Link to="/donate">Donate</Link>
          {" · "}
          <Link to="/knowledge">Sites</Link>
          {" · "}
          <a href="https://oldschool.runescape.wiki/" target="_blank" rel="noopener noreferrer">
            Old School wiki
          </a>
          {" · "}
          <a href="https://runescape.wiki/" target="_blank" rel="noopener noreferrer">
            RuneScape wiki
          </a>
          {" · "}
          <a href="https://support.jagex.com/" target="_blank" rel="noopener noreferrer">
            Jagex Support
          </a>
          {" · "}
          <a href="https://legal.jagex.com/docs/policies/fan-content-policy" target="_blank" rel="noopener noreferrer">
            Fan Content Policy
          </a>
        </p>
      </main>
    </div>
  );
}