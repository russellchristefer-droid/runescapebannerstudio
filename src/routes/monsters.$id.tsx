import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { BackLink } from "@/components/back-link";
import { StillPhoto } from "@/components/still-photo";
import { monsterById, monsterHuntLine, monsterKillLine, monsterSlayerLink, monsterSlayerReq, monsterStillLine, monsterStillSrc, monsterTaskLine, monsterWatchLine, monsterWash, isDragon, sisterMonster } from "@/lib/monsters";
import { monsterLead, monsterLore } from "@/lib/monster-lore";
import { monsterSpot } from "@/lib/monster-spots";
import { UseOnBanner } from "@/components/use-on-banner";
import { OfficialPulse } from "@/components/official-pulse";
import { pageMeta } from "@/lib/page-title";

export const Route = createFileRoute("/monsters/$id")({
  head: ({ params }) => pageMeta(monsterById(params.id)?.name ?? "Bestiary", "Hunt notes. The wiki keeps the hour."),
  component: MonsterPage,
});

function MonsterPage() {
  const { id } = Route.useParams();
  const row = monsterById(id);
  if (!row) throw notFound();
  const game = row.edition === "OSRS" ? "Old School RuneScape" : "RuneScape";
  const src = monsterStillSrc(row);
  const sister = sisterMonster(row);
  const note = monsterLead(row);
  const lore = monsterLore(row);
  const spot = monsterSpot(row.id, row.where);
  const dragon = isDragon(row);
  const hue = monsterWash(row);
  return (
    <div
      className={dragon ? "monster-page dragon-den min-h-dvh" : "monster-page min-h-dvh"}
      style={dragon ? ({ "--dragon": hue } as CSSProperties) : undefined}
    >
      <header className="border-b border-line px-5 py-5 md:px-8">
        <BackLink />
        <p className="eyebrow text-center text-[10px] uppercase tracking-[0.18em] text-muted">
          Bestiary · {row.slayer ? "Slayer" : "Monster"} · {game}
        </p>
        <h1 className="page-h1 site-title mt-1">{row.name}</h1>
        {row.slayer ? (
          <p className="slayer-badge">{monsterSlayerReq(row) ? `Slayer ${monsterSlayerReq(row)}` : "Slayer"}</p>
        ) : null}
        <span className="mx-auto mt-2 block h-px w-24 bg-[#c4a35a]/80" aria-hidden="true" />
      </header>
      <main className="mx-auto max-w-3xl px-5 py-6 md:px-8">
        <OfficialPulse
          note="Official wiki for this creature. Official news wins."
          links={[{ label: `${row.name} · ${game} wiki`, href: row.wiki }]}
        />
        {src && dragon ? (
          <span className="dragon-stage block aspect-[21/9] w-full overflow-hidden border border-[color:var(--dragon)]" style={{ "--dragon": hue } as CSSProperties}>
            <StillPhoto src={src} alt={`${row.name} in ${game}`} className="aspect-[21/9] w-full object-contain" />
          </span>
        ) : src ? (
          <StillPhoto
            src={src}
            alt={`${row.name} in ${game}`}
            className="aspect-[21/9] w-full border border-[#c4a35a] bg-surface object-cover"
            style={{ boxShadow: `inset 0 3px 0 0 ${hue}` }}
          />
        ) : (
          <p className="border border-[#c4a35a] bg-surface px-3 py-10 text-center text-sm text-muted">Even the beast declined to appear.</p>
        )}
        <p className="mt-2 text-center font-[Fondamento] text-lg text-parchment">{note}</p>
        <p className="mt-1 text-center text-[11px] text-muted">{monsterStillLine(row)}</p>
        <p className="mt-1 text-center text-[11px] text-muted">{row.slayer ? "Slayer" : "Monster"} · {game}</p>
        {lore ? (
          <section className="mt-6">
            <h2 className="section-h2">Lore</h2>
            <p className="text-sm text-muted">{lore}</p>
          </section>
        ) : null}
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <section>
            <h2 className="section-h2">Where</h2>
            <p className="text-sm text-muted">{row.where}</p>
            {spot !== row.where ? <p className="mt-2 text-sm text-muted">{spot}</p> : null}
            {row.gate ? <p className="mt-2 text-sm text-muted">{row.gate}</p> : null}
            <p className="mt-2 text-sm text-muted">{monsterTaskLine(row)}</p>
          </section>
          <section>
            <h2 className="section-h2">Hunt</h2>
            <p className="text-sm text-muted">{monsterHuntLine(row)}</p>
          </section>
        </div>
        <section className="mt-6">
          <h2 className="section-h2">Watch</h2>
          <p className="text-sm text-muted">{monsterWatchLine(row)}</p>
        </section>
        <section className="mt-6">
          <h2 className="section-h2">Kill</h2>
          <p className="text-sm text-muted">{monsterKillLine(row)}</p>
        </section>
        <p className="mt-6 text-sm text-muted">
          <a href={row.wiki} target="_blank" rel="noopener noreferrer" className="text-parchment">
            Live wiki
          </a>
          {row.slayer && monsterSlayerLink(row) ? (
            <>
              {" · "}
              <a href={monsterSlayerLink(row)} target="_blank" rel="noopener noreferrer" className="text-parchment">
                Slayer task
              </a>
            </>
          ) : null}
          {sister ? (
            <>
              {" · "}
              <Link to="/monsters/$id" params={{ id: sister.id }} className="text-parchment">
                Same name in the other game
              </Link>
            </>
          ) : null}
          {row.placeId ? (
            <>
              {" · "}
              <UseOnBanner src={src} edition={row.edition} placeId={row.placeId} />
            </>
          ) : null}
        </p>
      </main>
    </div>
  );
}