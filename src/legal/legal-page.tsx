import { type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BackLink } from "@/components/back-link";
import { NetworkMap } from "./network-map";

/** Bump when a Public record still is replaced so phones drop the old file. */
const RECORD = "20261205b";

export function LegalPage() {
  return (
    <div className="min-h-dvh bg-bg text-fg">
      <header className="border-b border-line px-5 py-5 md:px-8">
        <BackLink />
      </header>
      <main id="content" className="px-4 py-8 md:px-8">
        <article
          className="mx-auto max-w-[42rem] border border-[#c4a35a] bg-[#0b0b0b] px-5 py-8 text-base leading-relaxed text-[#e8d9a8] md:px-9"
          style={{ boxShadow: "inset 0 0 0 1px #0b0a08, 0 8px 24px rgba(0,0,0,.35)" }}
        >
          <h1 className="page-h1 m-0 text-left">Legal</h1>
          <p className="mt-2 text-xs tracking-[0.08em] text-[#c4a35a]">
            RuneScape Banner Studio · XDruid-I ALPHA LLC · XDruid I [Alpha]
          </p>
          <p className="mt-1 text-xs text-faint">Effective 5 December 2026</p>
          <p className="mt-4 text-sm text-muted">
            This page is a notice for an educational fan desk. It is not a contract for hire and not legal advice.
          </p>

          <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-base text-parchment">
            <a href="#operator">1. Operator</a>
            <a href="#company">2. Company</a>
            <a href="#nature">3. Nature</a>
            <a href="#xdruid">4. XDruid I</a>
            <a href="#jagex">5. Jagex</a>
            <a href="#marks">6. Marks</a>
            <a href="#data">7. Data</a>
            <a href="#warranty">8. Warranty</a>
            <a href="#liability">9. Liability</a>
            <a href="#takedown">10. Takedown</a>
            <a href="#record">11. Exhibits</a>
          </nav>

          <Clause id="operator" n="1" title="Operator">
            <p>
              The <Term>Operator</Term> of the <Term>Studio</Term> is <Term>XDruid-I ALPHA LLC</Term>.
              Christefer Lee Russell-Barnett is the member who runs this desk.
              The Studio operates this desk and develops XDruid I [Alpha]. The game is not served from this origin.
            </p>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              <Fact label="Company">XDruid-I ALPHA LLC</Fact>
              <Fact label="Mail (takedown)">
                <a className="font-semibold text-parchment" href="mailto:russell.christefer@gmail.com">
                  russell.christefer@gmail.com
                </a>
              </Fact>
              <Fact label="John Kiriakou">
                <a className="font-semibold text-parchment" href="mailto:jck307@hotmail.com">
                  jck307@hotmail.com
                </a>
                <span className="mt-1 block text-xs text-faint">
                  Legal correspondence for XDruid I [Alpha]. Founding team. Former CIA officer and author.
                </span>
              </Fact>
              <Fact label="Tory Voight">
                <a className="text-parchment" href="mailto:vvoight@gmail.com">
                  vvoight@gmail.com
                </a>
                <span className="mt-1 block text-xs text-faint">
                  Product manager, XDruid I [Alpha]. Founding team. Public work in augmented and virtual reality.
                </span>
              </Fact>
              <Fact label="Lynn Everett">
                <a className="text-parchment" href="mailto:lynneverett333@gmail.com">
                  lynneverett333@gmail.com
                </a>
                <span className="mt-1 block text-xs text-faint">
                  Co-founder, XDruid I [Alpha]. Founding team.
                </span>
              </Fact>
              <Fact label="Origin">
                <a
                  className="text-parchment"
                  href="https://runescapebannerstudio.grok.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://runescapebannerstudio.grok.me/
                </a>
              </Fact>
              <Fact label="XDruid I">
                <a
                  className="text-parchment"
                  href="https://xdruidi.grok.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://xdruidi.grok.me/
                </a>
              </Fact>
              <Fact label="Tips">
                <a
                  className="text-parchment"
                  href="https://cash.app/$takemymoneypleaseok"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://cash.app/$takemymoneypleaseok
                </a>
                <span className="mt-1 block text-xs text-faint">Optional. Not a sale of any third-party property.</span>
              </Fact>
            </dl>
            <p className="mt-4">
              Desk takedown and operator correspondence is to be sent to{" "}
              <strong className="font-semibold text-fg">russell.christefer@gmail.com</strong>.
            </p>
            <p className="mt-3">
              Mail about XDruid I [Alpha] goes to John Kiriakou at{" "}
              <a className="font-semibold text-parchment" href="mailto:jck307@hotmail.com">
                jck307@hotmail.com
              </a>
              , and is copied to Tory Voight at{" "}
              <a className="text-parchment" href="mailto:vvoight@gmail.com">
                vvoight@gmail.com
              </a>{" "}
              and Lynn Everett at{" "}
              <a className="text-parchment" href="mailto:lynneverett333@gmail.com">
                lynneverett333@gmail.com
              </a>
              .
            </p>
            <p className="mt-3">
              <Term>Tory Voight</Term> is the product manager of XDruid I [Alpha] and one of the founding team. She is
              copied on the game status and on the formation papers. Her mail is{" "}
              <a className="text-parchment" href="mailto:vvoight@gmail.com">
                vvoight@gmail.com
              </a>
              . Her public work is product and program work in augmented and virtual reality. Google’s own account
              describes her as an engineering program manager on the AR/VR team who built an artist-in-residence
              program, so creators could try the tools and say what should change. That work is not this desk and not a
              Jagex role. On this studio she is the product manager of the original game.
            </p>
            <p className="mt-3">
              <Term>John Kiriakou</Term> receives legal correspondence for XDruid I [Alpha]. He is on the founding
              team. His mail for this studio is{" "}
              <a className="text-parchment" href="mailto:jck307@hotmail.com">
                jck307@hotmail.com
              </a>
              . The public record is John Chris Kiriakou, born 9 August 1964, a former Central Intelligence Agency
              officer and an author. He joined the agency in 1990, worked counterterrorism, and after 11 September 2001
              was chief of counterterrorism operations in Pakistan. The team he led captured Abu Zubaydah. He left the
              CIA in 2004 and later served as a senior investigator for the Senate Foreign Relations Committee under
              Senator John Kerry. In December 2007 he was the first former CIA officer to say on television that the
              agency had waterboarded a detainee and that he regarded that as torture. He later wrote that he had not
              been in the room, and that the account was what he had heard inside the agency. In 2012 he pleaded guilty
              to disclosing the identity of a covert officer. That plea was not a conviction for the torture
              disclosure. He was sentenced to 30 months and released in 2015. His books include{" "}
              <span className="text-fg">The Reluctant Spy</span>. Mail to him is studio correspondence. This notice
              does not make him a retained law firm.
            </p>
            <p className="mt-3 text-xs text-faint">
              These are the people. Mail to them is studio correspondence. This notice does not state a law firm or a
              retainer. John Kiriakou is not described here as counsel of record, and this page is not a pleading.
            </p>
          </Clause>

          <Clause id="company" n="2" title="Company and reserved rights">
            <p>
              <Term>XDruid-I ALPHA LLC</Term> is the company. Christefer Lee Russell-Barnett is its member and the person
              who runs this desk. The company is a limited liability company. The formation the member relies on is a
              Michigan filing, not a sentence on a website. This page does not reprint an entity number, an employer
              identification number, a registered-office address, or a certificate of good standing. Those records stay
              off a public fan desk. A reader who needs the state file asks the State of Michigan, not this origin.
            </p>
            <p className="mt-3">
              Original code, original prose, original game art, and original design of the Studio tools and of XDruid I
              [Alpha] are claimed by XDruid-I ALPHA LLC. © 2026 XDruid-I ALPHA LLC. All rights reserved. Copyright in a
              fixed original work arises under 17 U.S.C. § 102. This notice is not a copyright registration, and it does
              not claim the benefits that only a registration gives.
            </p>
            <p className="mt-3">
              <Term>XDruid I</Term>™ and <Term>XDruid-I ALPHA</Term>™ are marks used by the company for the original game
              and the studio. The circle-R symbol is not used on this page. A circle-R is for a mark with a federal
              registration on the Principal Register. No registration number is printed here. If a registration later
              issues, the registration is the record, not this sentence. Jagex® marks in clause 5 are not these marks.
            </p>
            <p className="mt-3">
              Patent pending. The company marks patent pending on original systems of XDruid I [Alpha], including
              systems for an autonomously developing two-dimensional game. No United States patent has issued. This
              sentence is not a patent number, not a claim chart, and not a licence. An application number is not
              printed on this desk, because this desk does not publish prosecution files. “Patent pending” is not the
              word “patented.” A pending application, if one is on file, gives no right to exclude until a patent
              issues. 35 U.S.C. § 292 is the false-marking statute. This page does not invent a serial number to look
              more official.
            </p>
            <p className="mt-3">
              All rights not expressly granted are reserved. Nothing on this origin assigns the company’s copyright,
              trademark, or patent claim to a reader, a player, or a contributor. A tip is not a purchase of those
              rights. The Jagex Fan Content Policy covers identification use of Jagex material on this desk. It does not
              cover the company’s original game, and it is not a licence from the company.
            </p>
            <p className="mt-3 text-xs text-faint">
              This clause is the company’s notice. It is not a law firm’s opinion, not legal advice, and not a statement
              that a court has ruled on any of it.
            </p>
          </Clause>

          <Clause id="nature" n="3" title="Nature of the service">
            <p>
              This origin is an educational fan desk. It teaches identification: a town, a god, a boss, a skill, a
              plate size, and how a local clip is cut. The notes are drawn from public pages so a reader can learn the
              difference between Old School RuneScape and RuneScape, and can find the official page. It is free. It is
              not a school, not an accredited course, and not a substitute for the wiki or for official news. If this
              desk and those sources disagree, those sources win.
            </p>
            <p className="mt-3">
              “Educational” is a fact about the desk. It is not a magic word. United States copyright law, 17 U.S.C. §
              107, lists teaching, scholarship, and research among the purposes that may be fair use, and it asks
              whether a use is commercial or nonprofit educational. It also asks what kind of work it is, how much was
              used, and whether the use hurts the market for the work. A court weighs those points. This notice does
              not decide them. The desk shows a still and a name for identification. It does not ship a client, a
              cache, or a copy of a game.
            </p>
            <p className="mt-3">
              RuneScape Banner Studio is that desk, plus a local <Term>Clip bench</Term>. It is not a game, not a game
              client, not Jagex Support, not a bank, not a marketplace, and not a broadcast studio. It does not give
              legal, financial, or account advice. XDruid I [Alpha] is the Studio’s own game. It is not an educational
              use of Jagex property, and it is not taught on this origin.
            </p>
            <p className="mt-3">
              The Studio does not log into RuneScape, sell gold, or print official Jagex logos.
              Guides are notes drawn from public pages. Clips remain on the user’s device. Export
              only material the user has a right to use.
            </p>
          </Clause>

          <Clause id="xdruid" n="4" title="XDruid I [Alpha]">
            <p>
              XDruid I [Alpha] is the Studio’s original game. The public name is XDruid I. The stage is Alpha.
              It is a SNES-style homestead for a desktop browser on a personal computer. A phone or a tablet is asked
              to continue on a computer. It is not a phone application, not a RuneScape client, and not affiliated with,
              endorsed by, or connected to Jagex.
            </p>
            <p className="mt-3">
              This origin is the studio desk. It does not host the game, the save, the cartridge, or the Python window.
            </p>
            <p className="mt-3">
              The live game is{" "}
              <a className="text-parchment" href="https://xdruidi.grok.me/" target="_blank" rel="noopener noreferrer">
                https://xdruidi.grok.me/
              </a>
              . The public source is{" "}
              <a
                className="text-parchment"
                href="https://github.com/russellchristefer-droid/XDruidI--ALPHA-PUBLIC"
                target="_blank"
                rel="noopener noreferrer"
              >
                russellchristefer-droid/XDruidI--ALPHA-PUBLIC
              </a>
              . That repository holds the project legal note and the security note. Two companions ship with the source
              and are not the browser game: a 32 KB SNES LoROM cartridge, internal title XDRUID I ALPHA, and a Python
              desktop window titled XDruid I — Alpha. Neither is a port. Neither is a stable release. Cloudflare is the
              edge in front of the game host. It is not a Cloudflare Worker or Pages app, and it is not this desk.
            </p>
            <p className="mt-3">
              The game is a work in progress. Lands, gates, spells, days, and the save format can change between builds.
              There is no warranty and no promise that a save from one build will load in a later one. The homestead is
              stored in the browser on that device. Ordinary play does not require an account and does not upload the save.
              If a hosted copy offers sign-in, that session is separate from the yard save. Clearing site data wipes the
              homestead. Do not put passwords, recovery codes, or private facts in the yard, the pack notes, or the chat.
            </p>
            <p className="mt-3">
              The fish and fishing-rod icons in the game are third-party pixel art. They are used only inside the game:
              the rod in the farmer’s hand, and the fish from the pond. They are not a standalone pack and are not offered
              for reuse. Do not extract them and redistribute them. Other original game art, code, and design stay with
              XDruid-I ALPHA LLC. Patent pending, as stated in clause 2. No patent number is printed here.
            </p>
            <p className="mt-3">
              Security reports go to the repository owner in private. Do not post a working exploit in a public issue.
              Do not attack the host, other players, or the repository.
            </p>
          </Clause>

          <Clause id="jagex" n="5" title="Jagex intellectual property">
            <p>
              RuneScape®, Old School RuneScape®, RuneScape Classic, RuneScape: Dragonwilds™, Jagex®,
              Gielinor, skill icons, marks, partyhats, and in-game stills belong to Jagex Limited or
              its licensors. Shown here for identification.
            </p>
            <p className="mt-3">
              Banner Studio content is created using intellectual property belonging to Jagex Limited under the terms of
              Jagex's Fan Content Policy. This content is not endorsed by or affiliated with Jagex.
              The policy read for this notice is version 1.4 (29 September 2026). If Jagex changes the policy, the
              policy page wins. It covers the desk. It does not cover XDruid I [Alpha].
            </p>
            <p className="mt-3">
              The licence Jagex describes is non-commercial, with the exceptions written in the policy. This desk does
              not sell Jagex material, does not charge to read a page, and does not use the Jagex logo. A Cash App tip
              is a voluntary gift to the operator. It is not a price for a still, a guide, or a plate. A creator’s own
              YouTube or Twitch ads, and a sponsorship on those platforms, are that creator’s platform relationship,
              which the policy addresses on its own page. This origin does not run those programs. The desk does not
              imitate Jagex’s own site and does not say Jagex approved it. It does not ship a third-party client. If
              Jagex or a rights holder asks for a file to come down, it comes down.
            </p>
            <p className="mt-3">
              <a
                href="https://legal.jagex.com/docs/policies/fan-content-policy"
                className="text-parchment"
                target="_blank"
                rel="noopener noreferrer"
              >
                Jagex Fan Content Policy
              </a>
            </p>
          </Clause>

          <Clause id="marks" n="6" title="Other marks">
            <p>
              RuneLite (BSD-2-Clause) and Alt1 Toolkit are third-party tools. The Studio does not
              ship them. GitHub sidecars are fan add-ons: they do not click, they are not on Plugin
              Hub, and they are not official Jagex®, RuneLite, or Alt1 products. Twitch®, YouTube®, X,
              and Discord® remain with their owners. Halls are directories. This origin does not host
              Discord or take a login.
            </p>
          </Clause>

          <Clause id="data" n="7" title="Data and exports">
            <p>
              No account is required for the Banner Studio desk. Desk JPEGs and clip MP4s stay on the user’s device unless the
              user uploads them elsewhere. Do not export a Bank PIN.
            </p>
            <p className="mt-3">
              XDruid I [Alpha] saves stay in the browser on the player’s device. Ordinary play does not require an account
              and does not upload the save. This desk does not hold those saves.
            </p>
            <p className="mt-3">
              Hiscores are public Jagex boards and fail-soft. Live badges appear only if a key is
              configured. A missing key is not a Live badge. Name and stamps may sit in this browser.
              Wiki links go to the wiki projects. History rooms (Myths, Legends, Wizards) are public
              work only, not a paid endorsement. Alt1 and RuneLite sidecars on GitHub are the same
              two jobs (still compositor, clip bench); they are not this origin and they are not
              Plugin Hub.
            </p>
          </Clause>

          <Clause id="warranty" n="8" title="Warranty">
            <p>
              THE STUDIO AND XDRUID I [ALPHA] ARE PROVIDED “AS IS”. The Operator makes no warranty of uptime, accuracy,
              fitness for a particular purpose, save compatibility, or income.
            </p>
          </Clause>

          <Clause id="liability" n="9" title="Limitation of liability">
            <p>
              To the maximum extent permitted by law, the Operator is not liable for indirect or
              consequential loss arising from use of the free fan desk or the alpha game.
            </p>
          </Clause>

          <Clause id="takedown" n="10" title="Takedown">
            <p>
              Desk notices:{" "}
              <a className="font-semibold text-parchment" href="mailto:russell.christefer@gmail.com">
                russell.christefer@gmail.com
              </a>
              . XDruid I notices: John Kiriakou at{" "}
              <a className="font-semibold text-parchment" href="mailto:jck307@hotmail.com">
                jck307@hotmail.com
              </a>
              , copied to Tory Voight at{" "}
              <a className="text-parchment" href="mailto:vvoight@gmail.com">
                vvoight@gmail.com
              </a>{" "}
              and Lynn Everett at{" "}
              <a className="text-parchment" href="mailto:lynneverett333@gmail.com">
                lynneverett333@gmail.com
              </a>
              . A clear notice from Jagex, a rights holder, or the wiki projects is honoured. This origin is not a
              registered copyright agent and does not claim a host safe harbor. A useful notice still has the points in
              17 U.S.C. § 512(c)(3): who is writing, the work, where the material sits on this site, a good-faith
              statement, and a statement that the notice is accurate and that the writer is the owner or is allowed to
              act for the owner.
            </p>
          </Clause>

          <section id="record" className="mt-8 border-t border-[#c4a35a]/40 pt-6">
            <h2 className="mb-1 font-serif text-2xl tracking-wide text-fg">
              <span className="mr-2 font-serif text-sm text-[#c4a35a]">11.</span>
              Operator exhibits
            </h2>
            <p className="mb-4 text-base text-muted">
              Operator personal record. Not Jagex. Not part of the desk product. Not an endorsement.
            </p>
            <ul className="flex flex-col divide-y divide-line/40 overflow-hidden rounded-md border border-line">
              <RecordLink
                href="https://jmail.world"
                name="Jmail"
                note="Public Epstein-file archive. Official site."
                label="jmail.world"
              />
              <RecordLink
                href="https://trumpepsteinreadingroom.com"
                name="Trump & Epstein Memorial Reading Room"
                note="Institute for Primary Facts. Official site."
                label="trumpepsteinreadingroom.com"
              />
              <RecordLink
                href="https://worldcrimesyndicate.blogspot.com/2020/03/drumpf.html"
                name="World Crime Syndicate"
                note="Third-party essay, March 2020."
                label="blogspot"
              />
              <RecordLink
                href="https://commons.wikimedia.org/wiki/File:Elon_Musk_claims_Donald_Trump_is_in_the_Epstein_Files.png"
                name="Wikimedia Commons"
                note="Public-domain still of an X post, 5 June 2025."
                label="commons"
              />
            </ul>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <Exhibit
                mark="A"
                caption={
                  <>
                    Commons still. Source:{" "}
                    <a
                      className="text-parchment"
                      href="https://x.com/elonmusk/status/1930703865801810022"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @elonmusk
                    </a>
                    , 5 June 2025.
                  </>
                }
              >
                <a
                  href={`/legal/elon-musk-x-2025-06-05.png?v=${RECORD}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <img
                    src={`/legal/elon-musk-x-2025-06-05.png?v=${RECORD}`}
                    alt="Wikimedia Commons still of an X post by Elon Musk dated 5 June 2025."
                    width={1492}
                    height={802}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full max-w-full"
                  />
                </a>
              </Exhibit>
              <Exhibit mark="B" caption="Operator stamp, 5 June 2025. Screenshot_20250605_174900_Truth Social.png.">
                <a
                  href={`/legal/truth-social-2025-06-05.png?v=${RECORD}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <img
                    src={`/legal/truth-social-2025-06-05.png?v=${RECORD}`}
                    alt="Device stamp: 5 June 2025, 5:49 PM, Screenshot_20250605_174900_Truth Social.png."
                    width={640}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full max-w-full"
                  />
                </a>
              </Exhibit>
            </div>

            <div className="legal-map-break mt-4">
              <NetworkMap
                src={`/legal/epstein-network-map.jpg?v=${RECORD}`}
                href={`/legal/epstein-network-map.jpg?v=${RECORD}`}
              />
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Exhibit mark="D" caption="CIA threats. Operator still of an email, 14 September 2026.">
                <a
                  href={`/legal/cia-threats-2026-09-14.png?v=${RECORD}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <img
                    src={`/legal/cia-threats-2026-09-14.png?v=${RECORD}`}
                    alt="Operator still of an email dated 14 September 2026, labelled CIA threats."
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full max-w-full"
                  />
                </a>
              </Exhibit>
              <Exhibit mark="E" caption="Epstein Island. Operator clip from the water. Controls only — no autoplay.">
                <video
                  className="aspect-video w-full bg-black"
                  controls
                  playsInline
                  preload="metadata"
                  poster={`/legal/epstein-island.jpg?v=${RECORD}`}
                  src={`/legal/epstein-island.mp4?v=${RECORD}`}
                >
                  Your browser cannot play this clip.{" "}
                  <a className="text-parchment" href={`/legal/epstein-island.mp4?v=${RECORD}`}>
                    Download the file
                  </a>
                  .
                </video>
              </Exhibit>
            </div>

            <div className="mt-4 grid gap-4">
              <Exhibit
                mark="F"
                caption="The UPS Store #3585, 540 N Lapeer Road, Orion Township. Operator receipts: file editing and copies, 22 October 2026; postage and copies, 25 October 2026. Store shredding insert is in the same still."
              >
                <a
                  href={`/legal/ups-store-2026-10.jpg?v=${RECORD}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <img
                    src={`/legal/ups-store-2026-10.jpg?v=${RECORD}`}
                    alt="Three UPS Store receipts and a pink shredding insert on carpet. Store #3585, Orion Township. Dates 22 October 2026 and 25 October 2026."
                    width={2000}
                    height={1500}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full max-w-full"
                  />
                </a>
              </Exhibit>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Exhibit
                mark="G"
                caption="Operator still of a printed sheet: The Donald J. Trump and Jeffrey Epstein Memorial Reading Room. The Institute for Primary Facts, 2026."
              >
                <a
                  href={`/legal/reading-room-2026.jpg?v=${RECORD}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <img
                    src={`/legal/reading-room-2026.jpg?v=${RECORD}`}
                    alt="Printed sheet titled The Donald J. Trump and Jeffrey Epstein Memorial Reading Room, Institute for Primary Facts, 2026."
                    width={1500}
                    height={2000}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full max-w-full"
                  />
                </a>
              </Exhibit>
              <Exhibit
                mark="H"
                caption="Framed White House items. Oval Office photograph signed “With best wishes.” Two letters dated 7 December 2017 to Ms. Cathy Tompor, Oakland, Michigan. One is from Desiree Thompson, Special Assistant to the President and Director of Presidential Correspondence, returning an enclosure. The other is a letter of thanks. A two-dollar bill and a White House plaque sit below."
              >
                <a
                  href={`/legal/white-house-frame-2017.jpg?v=${RECORD}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <img
                    src={`/legal/white-house-frame-2017.jpg?v=${RECORD}`}
                    alt="Framed White House photograph of the Oval Office, two letters dated 7 December 2017 to Cathy Tompor of Oakland, Michigan, a two-dollar bill, and a plaque."
                    width={1759}
                    height={2000}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full max-w-full"
                  />
                </a>
              </Exhibit>
              <Exhibit
                mark="I"
                caption="Updated Formal Constitutional Defense Memorandum, page 1, 22 October 2026. From Christefer Lee Russell-Barnett. Subject: a further joint contact on 21 October 2026 by two police officers and one Secret Service agent. Marked for counsel review. Not a filed pleading."
              >
                <a
                  href={`/legal/memo-2026-10-22.jpg?v=${RECORD}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <img
                    src={`/legal/memo-2026-10-22.jpg?v=${RECORD}`}
                    alt="Page 1 of an Updated Formal Constitutional Defense Memorandum dated 22 October 2026 from Christefer Lee Russell-Barnett."
                    width={2000}
                    height={1500}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full max-w-full"
                  />
                </a>
              </Exhibit>
              <Exhibit
                mark="J"
                caption="Updated Formal Constitutional Defense Memorandum, page 1, 16 October 2026. From Christefer Lee Russell-Barnett. Subject: a further non-compliant police contact. Marked for counsel review. Not a filed pleading."
              >
                <a
                  href={`/legal/memo-2026-10-16.jpg?v=${RECORD}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <img
                    src={`/legal/memo-2026-10-16.jpg?v=${RECORD}`}
                    alt="Page 1 of an Updated Formal Constitutional Defense Memorandum dated 16 October 2026 from Christefer Lee Russell-Barnett."
                    width={2000}
                    height={1500}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full max-w-full"
                  />
                </a>
              </Exhibit>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Exhibit
                mark="K"
                caption="Operator still of a printed network chart at the Oakland County Sheriff’s Office entrance. The door sticker reads The Oakland County Sheriff’s Office app."
              >
                <a
                  href={`/legal/chart-oakland-sheriff.jpg?v=${RECORD}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <img
                    src={`/legal/chart-oakland-sheriff.jpg?v=${RECORD}`}
                    alt="A printed color network chart held outside a door marked The Oakland County Sheriff’s Office app."
                    width={815}
                    height={1027}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full max-w-full"
                  />
                </a>
              </Exhibit>
              <Exhibit
                mark="L"
                caption="Operator still of a printed network chart on an easel in front of the Orion Art Center sign."
              >
                <a
                  href={`/legal/chart-orion-art-center.jpg?v=${RECORD}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <img
                    src={`/legal/chart-orion-art-center.jpg?v=${RECORD}`}
                    alt="A printed color network chart on a small easel on the grass in front of the Orion Art Center sign."
                    width={806}
                    height={610}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full max-w-full"
                  />
                </a>
              </Exhibit>
            </div>

            <div className="mt-4 grid gap-4">
              <Exhibit
                mark="M"
                caption="Operator phone clip. File date 16 June 2026. A still of Donald J. Trump with a voice track laid over it. Controls only — no autoplay. The picture does not identify the voice."
              >
                <video
                  className="mx-auto w-full max-w-sm bg-black"
                  controls
                  playsInline
                  preload="metadata"
                  poster={`/legal/trump-still-voice-2026.jpg?v=${RECORD}`}
                  src={`/legal/trump-still-voice-2026.mp4?v=${RECORD}`}
                >
                  Your browser cannot play this clip.{" "}
                  <a className="text-parchment" href={`/legal/trump-still-voice-2026.mp4?v=${RECORD}`}>
                    Download the file
                  </a>
                  .
                </video>
              </Exhibit>
            </div>
          </section>

          <p className="mt-8 text-base text-muted">
            <a
              href="https://www.subgenius.com/"
              className="text-muted"
              target="_blank"
              rel="noopener noreferrer"
            >
              Church of the SubGenius
            </a>
          </p>
          <p className="mt-3 text-parchment">
            <Link to="/">Desk</Link>
            {" · "}
            <a href="https://xdruidi.grok.me/" target="_blank" rel="noopener noreferrer">
              XDruid I
            </a>
            {" · "}
            <a href="mailto:jck307@hotmail.com">Legal</a>
            {" · "}
            <a href="mailto:russell.christefer@gmail.com">russell.christefer@gmail.com</a>
          </p>
        </article>
      </main>
    </div>
  );
}

function Term({ children }: { children: ReactNode }) {
  return <span className="font-medium text-fg">{children}</span>;
}

function Clause({
  id,
  n,
  title,
  children,
}: {
  id: string;
  n: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mt-8 border-t border-[#c4a35a]/25 pt-6">
      <h2 className="mb-3 font-serif text-2xl tracking-wide text-fg">
        <span className="mr-2 font-serif text-sm text-[#c4a35a]">{n}.</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-sm tracking-[0.08em] text-faint uppercase">{label}</dt>
      <dd className="mt-1 break-all text-base">{children}</dd>
    </div>
  );
}

function RecordLink({
  href,
  name,
  note,
  label,
}: {
  href: string;
  name: string;
  note: string;
  label: string;
}) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-11 items-center justify-between gap-3 bg-bg/40 px-3 py-3"
      >
        <span>
          <span className="block text-base font-medium text-fg">{name}</span>
          <span className="text-base text-muted">{note}</span>
        </span>
        <span className="shrink-0 text-sm tracking-[0.06em] text-parchment uppercase">{label}</span>
      </a>
    </li>
  );
}

function Exhibit({
  mark,
  caption,
  children,
  className = "",
}: {
  mark: string;
  caption: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure className={`overflow-hidden rounded-md border border-line bg-bg ${className}`}>
      <div className="flex items-center justify-between border-b border-line px-3 py-1.5">
        <span className="text-sm tracking-[0.12em] text-parchment uppercase">Exhibit {mark}</span>
      </div>
      {children}
      <figcaption className="border-t border-line px-3 py-2 text-base text-muted">{caption}</figcaption>
    </figure>
  );
}
