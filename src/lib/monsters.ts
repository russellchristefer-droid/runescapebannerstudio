import type { Edition } from "./locations";

export type Monster = {
  id: string;
  slug: string;
  name: string;
  edition: Edition;
  kind: "monster";
  slayer?: boolean;
  where: string;
  gate?: string;
  hunt: string;
  wiki: string;
  slayerWiki?: string;
  masters?: string;
  watch?: string;
  style?: string;
  still: string;
  placeId?: string;
};

export function monsterStillSrc(row: Pick<Monster, "edition" | "slug">) {
  const game = row.edition === "OSRS" ? "osrs" : "rs3";
  const slug = row.slug.replace(/-/g, "");
  const file = slug === "warpedterrobird" ? "warpedterrorbird" : slug;
  if (row.slug.includes("dragon")) return `/stills/${game}/beast-${file}.png?v=13`;
  return `/stills/${game}/beast-${file}.jpg?v=12`;
}

/** Quiet field colour behind the still. Dragons keep their own hue. */
export function isDragon(row: Pick<Monster, "slug" | "name">) {
  return `${row.slug} ${row.name}`.toLowerCase().includes("dragon");
}

/** The colour the dragon actually is. Same hue in both clients. */
export function dragonHue(row: Pick<Monster, "slug" | "name">) {
  const key = `${row.slug} ${row.name}`.toLowerCase();
  const table: [string, string][] = [
    ["brutal green", "#146b28"],
    ["baby green", "#3d9a48"],
    ["green dragon", "#1f8a34"],
    ["brutal blue", "#163e96"],
    ["baby blue", "#4a86f0"],
    ["blue dragon", "#1d5fe0"],
    ["brutal red", "#a31e12"],
    ["baby red", "#f05a3a"],
    ["red dragon", "#d62818"],
    ["brutal black", "#5c1818"],
    ["baby black", "#7a3a44"],
    ["black dragon", "#6a2228"],
    ["bronze", "#d4842a"],
    ["iron dragon", "#9aa3ad"],
    ["steel", "#4e6274"],
    ["mithril", "#2aa4cc"],
    ["adamant", "#12c46a"],
    ["rune dragon", "#3556e0"],
    ["lava", "#ff4d12"],
    ["frost", "#5ed4ef"],
    ["celestial", "#8aa6ff"],
    ["dragonstone", "#d45aee"],
    ["onyx", "#6a2844"],
    ["hydrix", "#e23a86"],
    ["orikalkum", "#e86a18"],
    ["gemstone", "#9a58d4"],
  ];
  for (const [needle, hue] of table) {
    if (key.includes(needle)) return hue;
  }
  return "#e07028";
}

export function monsterWash(row: Pick<Monster, "slug" | "name">) {
  if (isDragon(row)) return dragonHue(row);
  const key = `${row.slug} ${row.name}`.toLowerCase();
  if (key.includes("red dragon")) return "#2a1510";
  if (key.includes("blue dragon")) return "#101b2e";
  if (key.includes("green dragon")) return "#1b2814";
  if (key.includes("black dragon") || key.includes("king black")) return "#141311";
  if (key.includes("bronze dragon")) return "#2a2016";
  if (key.includes("steel dragon")) return "#282c30";
  if (key.includes("mithril dragon")) return "#182832";
  if (key.includes("lava dragon")) return "#301610";
  if (key.includes("orikalkum")) return "#301e10";
  if (key.includes("dragonstone")) return "#24182a";
  if (key.includes("onyx dragon")) return "#18141c";
  if (key.includes("hydrix")) return "#2a1018";
  if (key.includes("iron dragon") || key.includes("adamant dragon") || key.includes("rune dragon") || key.includes("metal"))
    return "#1a2228";
  if (key.includes("frost") || key.includes("ice ") || key.includes("glacor") || key.includes("skeletal wyvern") || key.includes("living wyvern"))
    return "#15242c";
  if (key.includes("celestial") || key.includes("gemstone")) return "#24182a";
  if (key.includes("abyssal") || key.includes("ripper") || key.includes("nihil") || key.includes("muspah")) return "#1c1224";
  if (key.includes("demon") || key.includes("hellhound") || key.includes("nechryael") || key.includes("tormented"))
    return "#2a1418";
  if (key.includes("dragon")) return "#241810";
  if (
    key.includes("ghost") ||
    key.includes("shade") ||
    key.includes("ankou") ||
    key.includes("skeleton") ||
    key.includes("zombie") ||
    key.includes("spectre") ||
    key.includes("banshee") ||
    key.includes("shadow warrior")
  )
    return "#1a2228";
  if (key.includes("gargoyle") || key.includes("bloodveld") || key.includes("crawling")) return "#1e2418";
  if (
    key.includes("spider") ||
    key.includes("scorpion") ||
    key.includes("cockroach") ||
    key.includes("flesh crawler") ||
    key.includes("kalphite") ||
    key.includes("araxyte")
  )
    return "#2a2210";
  if (key.includes("wyrm") || key.includes("hydra") || key.includes("drake") || key.includes("kurask") || key.includes("turoth"))
    return "#1c2418";
  if (key.includes("dinosaur") || key.includes("jadinko") || key.includes("airut") || key.includes("camel")) return "#1e2818";
  if (key.includes("minotaur") || key.includes("wolf") || key.includes("rat") || key.includes("cow") || key.includes("bat"))
    return "#241c14";
  if (key.includes("catablepon") || key.includes("goblin") || key.includes("troll") || key.includes("giant")) return "#241c14";
  if (key.includes("automaton") || key.includes("rorarius") || key.includes("gladius") || key.includes("capsarius") || key.includes("scutarius"))
    return "#1a2030";
  if (key.includes("edimmu") || key.includes("crystal") || key.includes("prif")) return "#14241e";
  return "#1c1812";
}

export function monsterHasStill(row: Pick<Monster, "edition" | "slug">) {
  return Boolean(monsterStillSrc(row));
}

export function monsterStillLine(row: Pick<Monster, "id" | "name" | "edition">) {
  return MONSTER_LINE[row.id] ?? "The creature. Not the room. Bosses have their own page.";
}

const MONSTER_LINE: Record<string, string> = {
  "osrs-goblin": "Yard fodder. Diplomacy is upstairs.",
  "osrs-cow": "Hide is the lesson. Leave the scythe home.",
  "osrs-gargoyle": "They do not die until the hammer.",
  "osrs-abyssal": "They teleport a few tiles. Do not plant.",
  "osrs-spectre": "Nose peg. Bare-faced is the wipe.",
  "osrs-banshee": "Earmuffs. The wipe is a bare ear.",
  "osrs-hellhound": "Protect Melee. Cerberus is on Bosses.",
  "osrs-hydra": "Task hydras. Alchemical is on Bosses.",
  "osrs-dustdevil": "Face mask. No mask, they drain.",
  "osrs-kurask": "Leaf-bladed or broad. Ordinary steel bounces.",
  "osrs-turoth": "Same gate as Kurask.",
  "osrs-cockatrice": "Mirror shield. That is the prayer.",
  "osrs-basilisk": "Same shield as Cockatrice.",
  "osrs-skeletalwyvern": "Elemental or mind shield. Breath is the wipe.",
  "osrs-araxyte": "Task spiders. Araxxor stays on Bosses.",
  "osrs-cavehorror": "Witchwood icon. Bare-neck is the wipe.",
  "osrs-greendragon": "Wilderness bones. Protect item.",
  "osrs-bluedragon": "Taverley lane. Antifire.",
  "osrs-blackdragon": "The task. KBD is on Bosses.",
  "osrs-reddragon": "Brimhaven and the isle. Antifire.",
  "osrs-babygreendragon": "The small green. Bones, not hide. They do not breathe fire.",
  "osrs-babybluedragon": "Taverley cubs. They do not breathe fire.",
  "osrs-babyreddragon": "Brimhaven cubs. They do not breathe fire.",
  "osrs-babyblackdragon": "The small black. They do not breathe fire. KBD stays on Bosses.",
  "osrs-bronzedragon": "First metal. Antifire. Brimhaven or Catacombs.",
  "osrs-irondragon": "Metal. Antifire. Brimhaven floor.",
  "osrs-steeldragon": "Heavier metal. Antifire. Same floors as iron.",
  "osrs-mithrildragon": "Ancient Cavern. Helm is the rumour. Antifire.",
  "osrs-adamantdragon": "Lithkren after Dragon Slayer II. Antifire.",
  "osrs-runedragon": "Lithkren late metal. QBD stays on Bosses.",
  "osrs-lavadragon": "Wilderness isle. Bones there are the hour. Protect item.",
  "osrs-brutalgreendragon": "Ancient Cavern. Not a green-dragon task.",
  "osrs-brutalbluedragon": "Catacombs. Heavier blue. Antifire.",
  "osrs-brutalreddragon": "Catacombs. Heavier red. Antifire.",
  "osrs-brutalblackdragon": "Catacombs top. The late brutal. KBD stays on Bosses.",
  "osrs-frostdragon": "Sailing isle. Icy fire. Not the RS3 resource dungeon.",
  "osrs-cavekraken": "The cove task. The boss is on Bosses.",
  "osrs-smokedevil": "The cave is not the Thermonuclear room.",
  "osrs-spiritualwarrior": "Kill count. Not Graardor.",
  "osrs-spiritualranger": "Kill count. Not Kree'arra.",
  "osrs-spiritualmage": "Kill count. Not a commander.",
  "rs3-gargoyle": "Finish them. They do not drop until that click.",
  "rs3-abyssal": "They teleport. Play the bar. No barrage paragraph.",
  "rs3-ripper": "RuneScape-only. Task-only door on some versions.",
  "rs3-edimmu": "Crystal dungeon. No Old School room.",
  "rs3-souldevourer": "Sophanem task. Amascut’s raid stays on Bosses.",
  "rs3-airut": "RuneScape-only. Heavy melee.",
  "rs3-camel": "The live page owns the clones.",
  "rs3-cow": "Rebuilt paddock. Leave the scythe home.",
  "rs3-muspah": "They change style. The ritual site is the room.",
  "rs3-nihil": "Four faces. Name the one on the assignment.",
  "rs3-frostdragon": "Bones and antifire. Resource dungeon.",
  "rs3-celestialdragon": "Not QBD. Dragontooth resource dungeon.",
  "rs3-gemstonedragon": "Several colours. The cavern is the room.",
  "rs3-irondragon": "Metal. Antifire. Brimhaven floor.",
  "rs3-reddragon": "Brimhaven and the isle. Antifire.",
  "rs3-bluedragon": "Taverley lane. Antifire.",
  "rs3-greendragon": "Wilderness bones. Protect item.",
  "rs3-blackdragontask": "The task. KBD is on Bosses.",
  "rs3-blackdemon": "Heavy demon. Commanders stay on Bosses.",
  "rs3-lavastrykewyrm": "Wildy mound. Protect item.",
  "rs3-icestrykewyrm": "Weak to fire. The cave wants a fire cape.",
  "rs3-mutatedjadinko": "Three sizes in the lair.",
  "rs3-seeker": "Stalker dungeon. Soulgazer is next.",
  "rs3-soulgazer": "Heavier seeker. Same dungeon.",
  "rs3-acheronmammoth": "They knock. The iceberg is the room.",
  "rs3-crystalshapeshifter": "Match the form. Tarddiad.",
  "rs3-vyrewatch": "Blisterwood. Darkmeyer street.",
  "rs3-dagannoth": "The shore task. Kings on Bosses.",
  "rs3-dustdevil": "Mask. Smoke Dungeon.",
  "rs3-spiritualwarrior": "Kill count. Not a commander.",
  "rs3-corruptedworker": "Sophanem Slayer Dungeon. Feather of Ma'at. Raid stays on Bosses.",
  "rs3-nightspider": "Polypore lane.",
  "rs3-rorarius": "Ascension floor. Legiones on Bosses.",
  "rs3-gladius": "Heavier than a rorarius. Keystones, not a legion.",
  "rs3-capsarius": "They heal the room. Kill the healer first.",
  "rs3-scutarius": "The shield of the order.",
  "rs3-adamantdragon": "Metal. Antifire. Heavier than iron.",
  "rs3-runedragon": "Late metal dragon. QBD stays on Bosses.",
  "rs3-bronzedragon": "First metal. Antifire. Brimhaven floor.",
  "rs3-steeldragon": "Heavier metal. Antifire. Same floors as iron.",
  "rs3-mithrildragon": "Ancient Cavern. Antifire. Play the bar.",
  "rs3-babygreendragon": "The small green. Manor Farm. They do not breathe fire.",
  "rs3-babybluedragon": "Taverley cubs. They do not breathe fire.",
  "rs3-babyreddragon": "Brimhaven cubs. They do not breathe fire.",
  "rs3-babyblackdragon": "The small black. They do not breathe fire. KBD stays on Bosses.",
  "rs3-dragonstonedragon": "Gemstone cavern. Slayer 95. Not QBD.",
  "rs3-onyxdragon": "Gemstone cavern. Heavier stone. Antifire.",
  "rs3-hydrixdragon": "Gemstone cavern. The late gem. Slayer 101.",
  "rs3-livingrock": "Living Rock Caverns. Remains are the hour.",
  "rs3-desertstryke": "Stomp the mound. Not the wildy cousin.",
  "rs3-junglestryke": "Jungle mound. Confirm the staff.",
  "rs3-abyssalsavage": "Heavier abyssal. They teleport.",
  "rs3-abyssallord": "The late abyssal. No barrage paragraph.",
  "rs3-brutishdino": "Anachronia. Heavy melee.",
  "rs3-feraldino": "The island pack. Learn the click.",
  "rs3-venomdino": "Poison on Anachronia. Sip first.",
  "rs3-mutatedbloodveld": "The later bloodveld. The lab is the room.",
  "rs3-tormenteddemon": "They swap prayer. Match the style.",
  "rs3-cockroach": "Stronghold cellar. Not a slayer task. Then leave.",
  "rs3-mightybanshee": "Heavier scream. Earmuffs.",
  "rs3-glacor": "The slayer glacor. Arch-Glacor stays on Bosses.",
  "osrs-ankou": "Sepulchre of Death. Catacombs is the other room.",
  "osrs-minotaur": "Vault of War. First floor.",
  "osrs-wolf": "Vault of War pack.",
  "osrs-rat": "Floor fodder. Then leave.",
  "osrs-giantrat": "Catacomb of Famine.",
  "osrs-fleshcrawler": "Second floor. They hit more than they look.",
  "osrs-zombie": "Second floor. Crumble if you have it.",
  "osrs-catablepon": "They drain Strength. That is the wipe.",
  "osrs-spider": "Pit of Pestilence fodder.",
  "osrs-giantspider": "Third floor. Confirm poison.",
  "osrs-scorpion": "Third floor. Not a pit scorpion.",
  "osrs-ghost": "Sepulchre. Salve if you have it.",
  "osrs-shade": "Fourth floor. Not Mort’ton.",
  "osrs-skeleton": "Fourth floor. Crush.",
  "rs3-ankou": "Sepulchre of Death. Play the bar.",
  "rs3-minotaur": "Vault of War. First floor.",
  "rs3-wolf": "Vault of War pack.",
  "rs3-rat": "Floor fodder. Then leave.",
  "rs3-giantrat": "Catacomb of Famine.",
  "rs3-fleshcrawler": "Second floor. They hit more than they look.",
  "rs3-zombie": "Second floor. Play the bar.",
  "rs3-catablepon": "They drain Strength. That is the wipe.",
  "rs3-spider": "Pit of Pestilence fodder.",
  "rs3-giantspider": "Third floor.",
  "rs3-scorpion": "Third floor. Not a pit scorpion.",
  "rs3-ghost": "Sepulchre. Salve if you have it.",
  "rs3-shade": "Fourth floor. Not Mort’ton.",
  "rs3-skeleton": "Fourth floor. Crush.",
  "rs3-giantbat": "First room under the guild.",
  "osrs-pitscorpion": "Poison in the basement. Sip first.",
  "osrs-shadowwarrior": "Deep under the guild. Left half is the old story.",
  "rs3-pitscorpion": "Poison in the basement. Sip first.",
  "rs3-shadowwarrior": "Deep under the guild. Left half is the old story.",
};

export function sisterMonster(row: Monster) {
  const other = row.edition === "OSRS" ? "RS3" : "OSRS";
  return MONSTERS.find((item) => item.slug === row.slug && item.edition === other);
}

function osrsWiki(page: string) {
  return `https://oldschool.runescape.wiki/w/${page}`;
}
function rs3Wiki(page: string) {
  return `https://runescape.wiki/w/${page}`;
}

export const MONSTERS: Monster[] = [
  { id: "osrs-goblin", slug: "goblin", name: "Goblin", edition: "OSRS", kind: "monster", where: "Goblin Village", hunt: "Yard melee. Multi. Learn food on these, then leave. Diplomacy is the politics; this is the fodder.", wiki: osrsWiki("Goblin"), still: "/locations/osrsgob.jpg", placeId: "osrsgob" },
  { id: "osrs-cow", slug: "cow", name: "Cow", edition: "OSRS", kind: "monster", where: "Lumbridge east field", hunt: "Paddock melee. Hide is the lesson. Leave the scythe home.", wiki: osrsWiki("Cow"), still: "/stills/osrs/osrs-lumbridge-a.jpg", placeId: "osrslumbridge" },
  { id: "osrs-hillgiant", slug: "hill-giant", name: "Hill giant", edition: "OSRS", kind: "monster", slayer: true, where: "Edgeville dungeon", hunt: "Crush in multi. A brass key opens the hill-giant door. Big bones. Not a boss.", wiki: osrsWiki("Hill_Giant"), still: "/locations/osrsedge.jpg", placeId: "osrsedge" },
  { id: "osrs-lesserdemon", slug: "lesser-demon", name: "Lesser demon", edition: "OSRS", kind: "monster", slayer: true, where: "Taverley dungeon", hunt: "Magic and melee. Protect Magic if you idle. Taverley is a lane, not a raid.", wiki: osrsWiki("Lesser_demon"), still: "/locations/osrstav.jpg", placeId: "osrstav" },
  { id: "osrs-greaterdemon", slug: "greater-demon", name: "Greater demon", edition: "OSRS", kind: "monster", slayer: true, where: "Taverley dungeon, Chasm of Fire", hunt: "Heavier demon. Protect as the live page says. Chasm of Fire is the burst room when the task allows it.", wiki: osrsWiki("Greater_demon"), still: "/locations/osrstav.jpg", placeId: "osrstav" },
  { id: "osrs-blackdemon", slug: "black-demon", name: "Black demon", edition: "OSRS", kind: "monster", slayer: true, where: "Taverley dungeon, Catacombs", hunt: "Harder demon. Catacombs is multi — burst is common. Taverley is the long room. Leave a raid invocation home.", wiki: osrsWiki("Black_demon"), still: "/locations/osrstav.jpg", placeId: "osrstav" },
  { id: "osrs-hellhound", slug: "hellhound", name: "Hellhound", edition: "OSRS", kind: "monster", slayer: true, where: "Taverley dungeon, Wilderness", hunt: "Fast melee. Protect Melee. Taverley takes a cannon. Wilderness is a risk trip. Cerberus is on Bosses.", wiki: osrsWiki("Hellhound"), still: "/locations/osrstav.jpg", placeId: "osrstav" },
  { id: "osrs-crawlinghand", slug: "crawling-hand", name: "Crawling Hand", edition: "OSRS", kind: "monster", slayer: true, where: "Slayer Tower", gate: "Slayer", hunt: "Ground floor of the Tower. Melee. Stairs, then the floor they live on. Do not invent a scythe.", wiki: osrsWiki("Crawling_Hand"), still: "/locations/osrscani.jpg", placeId: "osrscani" },
  { id: "osrs-banshee", slug: "banshee", name: "Banshee", edition: "OSRS", kind: "monster", slayer: true, where: "Slayer Tower", gate: "Slayer — earmuffs", hunt: "They scream without cover. Earmuffs or a slayer helm. Protect Magic. The wipe is a bare ear.", wiki: osrsWiki("Banshee"), still: "/locations/osrscani.jpg", placeId: "osrscani" },
  { id: "osrs-infernalmage", slug: "infernal-mage", name: "Infernal Mage", edition: "OSRS", kind: "monster", slayer: true, where: "Slayer Tower", gate: "Slayer", hunt: "They cast. Protect Magic. Mid tower. Single-way. Click and pray.", wiki: osrsWiki("Infernal_Mage"), still: "/locations/osrscani.jpg", placeId: "osrscani" },
  { id: "osrs-bloodveld", slug: "bloodveld", name: "Bloodveld", edition: "OSRS", kind: "monster", slayer: true, where: "Slayer Tower, Catacombs", gate: "Slayer", hunt: "Melee. Tower is single. Catacombs is the burst room. Mutated variants stay on the wiki.", wiki: osrsWiki("Bloodveld"), still: "/locations/osrscani.jpg", placeId: "osrscani" },
  { id: "osrs-gargoyle", slug: "gargoyle", name: "Gargoyle", edition: "OSRS", kind: "monster", slayer: true, where: "Slayer Tower top", gate: "Slayer", hunt: "Rock melee. Protect Melee. They do not die until a rock hammer or the helm perk finishes them. That is the wipe.", wiki: osrsWiki("Gargoyle"), still: "/locations/osrscani.jpg", placeId: "osrscani" },
  { id: "osrs-nechryael", slug: "nechryael", name: "Nechryael", edition: "OSRS", kind: "monster", slayer: true, where: "Slayer Tower, Catacombs", gate: "Slayer", hunt: "Death spawn. Protect Melee. Tower is single. Catacombs is the burst room. Leave the spawn on the floor and the next pull is messy.", wiki: osrsWiki("Nechryael"), still: "/locations/osrscani.jpg", placeId: "osrscani" },
  { id: "osrs-abyssal", slug: "abyssal-demon", name: "Abyssal demon", edition: "OSRS", kind: "monster", slayer: true, where: "Slayer Tower, Catacombs", gate: "Slayer", hunt: "They melee and teleport a few tiles. Do not plant on the tile they just left. Protect Melee. Catacombs is the burst room. Cannon stays out of the Tower.", wiki: osrsWiki("Abyssal_demon"), still: "/locations/osrscani.jpg", placeId: "osrscani" },
  { id: "osrs-spectre", slug: "aberrant-spectre", name: "Aberrant spectre", edition: "OSRS", kind: "monster", slayer: true, where: "Slayer Tower", gate: "Slayer — nose peg or slayer helm", hunt: "They drain without a face cover. Nose peg or helm. Protect Magic. Bare-faced is the wipe.", wiki: osrsWiki("Aberrant_spectre"), still: "/locations/osrscani.jpg", placeId: "osrscani" },
  { id: "osrs-jelly", slug: "jelly", name: "Jelly", edition: "OSRS", kind: "monster", slayer: true, where: "Fremennik Slayer Dungeon", gate: "Slayer", hunt: "Magic hits. Protect Magic. The cave is a lane. Ordinary steel works.", wiki: osrsWiki("Jelly"), still: "/locations/osrsrel.jpg", placeId: "osrsrel" },
  { id: "osrs-turoth", slug: "turoth", name: "Turoth", edition: "OSRS", kind: "monster", slayer: true, where: "Fremennik Slayer Dungeon", gate: "Slayer, leaf-bladed or broad", hunt: "Ordinary steel bounces. Leaf-bladed or broad. That is the gate, not a suggestion.", wiki: osrsWiki("Turoth"), still: "/locations/osrsrel.jpg", placeId: "osrsrel" },
  { id: "osrs-kurask", slug: "kurask", name: "Kurask", edition: "OSRS", kind: "monster", slayer: true, where: "Fremennik Slayer Dungeon", gate: "Slayer, leaf-bladed or broad", hunt: "Same rule as Turoth. Protect Melee. Leave the whip home if it is not leaf-bladed.", wiki: osrsWiki("Kurask"), still: "/locations/osrsrel.jpg", placeId: "osrsrel" },
  { id: "osrs-cockatrice", slug: "cockatrice", name: "Cockatrice", edition: "OSRS", kind: "monster", slayer: true, where: "Fremennik Slayer Dungeon", gate: "Slayer — mirror shield", hunt: "They cut stats without a mirror shield. The shield is the prayer. Melee after that.", wiki: osrsWiki("Cockatrice"), still: "/locations/osrsrel.jpg", placeId: "osrsrel" },
  { id: "osrs-basilisk", slug: "basilisk", name: "Basilisk", edition: "OSRS", kind: "monster", slayer: true, where: "Fremennik Slayer Dungeon", gate: "Slayer — mirror shield", hunt: "Same shield as Cockatrice. Melee. Knights are a later room on the wiki — confirm the assignment.", wiki: osrsWiki("Basilisk"), still: "/locations/osrsrel.jpg", placeId: "osrsrel" },
  { id: "osrs-pyrefiend", slug: "pyrefiend", name: "Pyrefiend", edition: "OSRS", kind: "monster", slayer: true, where: "Fremennik Slayer Dungeon", gate: "Slayer", hunt: "Magic. Protect Magic. The cave is a lane.", wiki: osrsWiki("Pyrefiend"), still: "/locations/osrsrel.jpg", placeId: "osrsrel" },
  { id: "osrs-cavecrawler", slug: "cave-crawler", name: "Cave crawler", edition: "OSRS", kind: "monster", slayer: true, where: "Fremennik Slayer Dungeon", gate: "Slayer", hunt: "Poison. Antipoison before the first hit. The wipe is a stack you did not sip.", wiki: osrsWiki("Cave_crawler"), still: "/locations/osrsrel.jpg", placeId: "osrsrel" },
  { id: "osrs-dagannoth", slug: "dagannoth", name: "Dagannoth", edition: "OSRS", kind: "monster", slayer: true, where: "Lighthouse, Waterbirth", hunt: "Melee and ranged packs. Lighthouse is the task. Kings stay on Bosses. Leave the rex trip off this sheet.", wiki: osrsWiki("Dagannoth"), still: "/locations/osrsrel.jpg", placeId: "osrsrel" },
  { id: "osrs-dustdevil", slug: "dust-devil", name: "Dust devil", edition: "OSRS", kind: "monster", slayer: true, where: "Smoke Dungeon, Catacombs", gate: "Slayer — face mask", hunt: "Face mask or helm. No mask, they drain. Catacombs is the burst room. Smoke Dungeon is under Pollnivneach. Confirm the tile on the wiki.", wiki: osrsWiki("Dust_devil"), still: "", placeId: "osrspoll" },
  { id: "osrs-smokedevil", slug: "smoke-devil", name: "Smoke devil", edition: "OSRS", kind: "monster", slayer: true, where: "Smoke Devil Dungeon", gate: "Slayer — face mask", hunt: "Face mask. The dungeon sits south of Pollnivneach. The Thermonuclear fight is on Bosses. These are the task. Do not treat the cave as that room.", wiki: osrsWiki("Smoke_devil"), still: "", placeId: "osrspoll" },
  { id: "osrs-darkbeast", slug: "dark-beast", name: "Dark beast", edition: "OSRS", kind: "monster", slayer: true, where: "Mourner Tunnels, Iorwerth Dungeon", gate: "Slayer", hunt: "Heavy melee and a magic slap. Protect Melee. Mourner Tunnels after Mourning's End Part II. Iorwerth Dungeon after Song of the Elves. Catacombs does not have them.", wiki: osrsWiki("Dark_beast"), still: "", placeId: "osrsprif" },
  { id: "osrs-ankou", slug: "ankou", name: "Ankou", edition: "OSRS", kind: "monster", slayer: true, where: "Stronghold of Security, Catacombs", hunt: "Sepulchre of Death and the Catacombs. Melee. Stronghold is single. Catacombs is the burst room. Leave a raid title home.", wiki: osrsWiki("Ankou"), still: "", placeId: "osrsvarrock" },
  { id: "osrs-minotaur", slug: "minotaur", name: "Minotaur", edition: "OSRS", kind: "monster", slayer: true, where: "Stronghold of Security — Vault of War", hunt: "First floor. Melee. The strongbox is upstairs. Learn the click.", wiki: osrsWiki("Minotaur"), still: "" },
  { id: "osrs-wolf", slug: "wolf", name: "Wolf", edition: "OSRS", kind: "monster", slayer: true, where: "Stronghold of Security — Vault of War", hunt: "First floor pack. Melee. White wolves are a different hill.", wiki: osrsWiki("Wolf"), still: "" },
  { id: "osrs-rat", slug: "rat", name: "Rat", edition: "OSRS", kind: "monster", where: "Stronghold of Security — Vault of War", hunt: "First floor fodder, with the minotaurs and wolves. Learn food, then leave.", wiki: osrsWiki("Rat"), still: "" },
  { id: "osrs-giantrat", slug: "giant-rat", name: "Giant rat", edition: "OSRS", kind: "monster", slayer: true, where: "Stronghold of Security — Catacomb of Famine", hunt: "Second floor. Melee. Lumbridge sewers are the other room.", wiki: osrsWiki("Giant_rat"), still: "" },
  { id: "osrs-fleshcrawler", slug: "flesh-crawler", name: "Flesh crawler", edition: "OSRS", kind: "monster", slayer: true, where: "Stronghold of Security — Catacomb of Famine", hunt: "Second floor. Fast melee. They hit more than they look.", wiki: osrsWiki("Flesh_Crawler"), still: "" },
  { id: "osrs-zombie", slug: "zombie", name: "Zombie", edition: "OSRS", kind: "monster", slayer: true, where: "Stronghold of Security — Catacomb of Famine", hunt: "Second floor and a late shade-floor variant. Melee. Crumble Undead if you have it.", wiki: osrsWiki("Zombie"), still: "" },
  { id: "osrs-catablepon", slug: "catablepon", name: "Catablepon", edition: "OSRS", kind: "monster", slayer: true, where: "Stronghold of Security — Pit of Pestilence", hunt: "Third floor. They drain Strength. Protect as the page says. That is the wipe.", wiki: osrsWiki("Catablepon"), still: "" },
  { id: "osrs-spider", slug: "spider", name: "Spider", edition: "OSRS", kind: "monster", where: "Stronghold of Security — Pit of Pestilence", hunt: "Third floor fodder. Then the giant ones.", wiki: osrsWiki("Spider"), still: "" },
  { id: "osrs-giantspider", slug: "giant-spider", name: "Giant spider", edition: "OSRS", kind: "monster", slayer: true, where: "Stronghold of Security — Pit of Pestilence", hunt: "Third floor. Melee. Poison on some variants — confirm the page.", wiki: osrsWiki("Giant_spider"), still: "" },
  { id: "osrs-scorpion", slug: "scorpion", name: "Scorpion", edition: "OSRS", kind: "monster", slayer: true, where: "Stronghold of Security — Pit of Pestilence", hunt: "Third floor. Poison. Antipoison before the first hit. Pit scorpions under the Legends’ Guild are a different file.", wiki: osrsWiki("Scorpion"), still: "" },
  { id: "osrs-ghost", slug: "ghost", name: "Ghost", edition: "OSRS", kind: "monster", slayer: true, where: "Stronghold of Security — Sepulchre of Death", hunt: "Fourth floor. Salve if you have it. Crumble Undead.", wiki: osrsWiki("Ghost"), still: "" },
  { id: "osrs-shade", slug: "shade", name: "Shade", edition: "OSRS", kind: "monster", slayer: true, where: "Stronghold of Security — Sepulchre of Death", hunt: "Fourth floor. Heavy for the room. Not a Mort’ton shade.", wiki: osrsWiki("Shade"), still: "" },
  { id: "osrs-skeleton", slug: "skeleton", name: "Skeleton", edition: "OSRS", kind: "monster", slayer: true, where: "Stronghold of Security — Sepulchre of Death", hunt: "Fourth floor. Crush. Crumble Undead if you have it.", wiki: osrsWiki("Skeleton"), still: "" },
  { id: "osrs-lizardman", slug: "lizardman", name: "Lizardman", edition: "OSRS", kind: "monster", slayer: true, where: "Kebos Lowlands, Shayzien", hunt: "Ranged packs on the Kebos hill. Shamans that sit on Bosses stay there. This sheet is the fodder.", wiki: osrsWiki("Lizardman"), still: "", placeId: "shayzien" },
  { id: "osrs-wyrm", slug: "wyrm", name: "Wyrm", edition: "OSRS", kind: "monster", slayer: true, where: "Karuulm Slayer Dungeon", gate: "Slayer", hunt: "Boots for the floor. Task in the mountain. Not Alchemical Hydra. Leave that room on Bosses.", wiki: osrsWiki("Wyrm"), still: "" },
  { id: "osrs-drake", slug: "drake", name: "Drake", edition: "OSRS", kind: "monster", slayer: true, where: "Karuulm Slayer Dungeon", gate: "Slayer", hunt: "Heavier wyrm-kin. Boots for the floor. Protect as the live page says. Confirm the style on the wiki.", wiki: osrsWiki("Drake"), still: "" },
  { id: "osrs-hydra", slug: "hydra", name: "Hydra", edition: "OSRS", kind: "monster", slayer: true, where: "Karuulm Slayer Dungeon", gate: "Slayer", hunt: "The task hydras. Boots for the floor. Alchemical Hydra is on Bosses. Do not mix the two rooms.", wiki: osrsWiki("Hydra"), still: "" },
  { id: "osrs-deviantspectre", slug: "deviant-spectre", name: "Deviant spectre", edition: "OSRS", kind: "monster", slayer: true, where: "Catacombs of Kourend", gate: "Slayer — nose peg or helm", hunt: "Catacombs variant. Nose peg or helm. Protect Magic. Burst if the room is multi. Bare-faced is the wipe.", wiki: osrsWiki("Deviant_spectre"), still: "" },
  { id: "osrs-firegiant", slug: "fire-giant", name: "Fire giant", edition: "OSRS", kind: "monster", slayer: true, where: "Waterfall dungeon, Catacombs", hunt: "Melee. Waterfall is the old room. Catacombs is multi. Confirm cannon rules on the wiki.", wiki: osrsWiki("Fire_giant"), still: "", placeId: "osrstav" },
  { id: "osrs-icegiant", slug: "ice-giant", name: "Ice giant", edition: "OSRS", kind: "monster", slayer: true, where: "Asgarnian Ice Dungeon, Wilderness", hunt: "Crush. Protect Melee if you idle. Wilderness is a risk trip. Protect item.", wiki: osrsWiki("Ice_giant"), still: "" },
  { id: "osrs-mossgiant", slug: "moss-giant", name: "Moss giant", edition: "OSRS", kind: "monster", slayer: true, where: "Varrock sewers, Crandor", hunt: "Low crush. Multi in some rooms. Learn the click, then leave.", wiki: osrsWiki("Moss_giant"), still: "", placeId: "osrsvarrock" },
  { id: "osrs-troll", slug: "troll", name: "Troll", edition: "OSRS", kind: "monster", slayer: true, where: "Troll Stronghold", hunt: "Melee on the mountain. Ice trolls are a variant — confirm the assignment. Death Plateau is the road, not the wipe.", wiki: osrsWiki("Troll"), still: "", placeId: "osrstav" },
  { id: "osrs-suqah", slug: "suqah", name: "Suqah", edition: "OSRS", kind: "monster", slayer: true, where: "Lunar Isle", hunt: "Melee and mage. The isle is the room. Lunar Diplomacy is the door. Confirm pray on the wiki.", wiki: osrsWiki("Suqah"), still: "" },
  { id: "osrs-waterfiend", slug: "waterfiend", name: "Waterfiend", edition: "OSRS", kind: "monster", slayer: true, where: "Ancient Cavern, Kraken Cove", hunt: "Magic. Protect Magic. Crush helps. Ancient Cavern is the usual room. Kraken itself is on Bosses.", wiki: osrsWiki("Waterfiend"), still: "" },
  { id: "osrs-skeletalwyvern", slug: "skeletal-wyvern", name: "Skeletal wyvern", edition: "OSRS", kind: "monster", slayer: true, where: "Asgarnian Ice Dungeon", gate: "Slayer — elemental or mind shield", hunt: "Icy breath. Elemental or mind shield. Protect Missiles. Ancient wyverns are a separate file on the wiki if the task names them.", wiki: osrsWiki("Skeletal_Wyvern"), still: "" },
  { id: "osrs-spiritualwarrior", slug: "spiritual-warrior", name: "Spiritual warrior", edition: "OSRS", kind: "monster", slayer: true, where: "God Wars Dungeon", gate: "Slayer", hunt: "GWD task, not a commander. Protect Melee. Kill count is the door. Commanders sit on Bosses.", wiki: osrsWiki("Spiritual_warrior"), still: "" },
  { id: "osrs-spiritualranger", slug: "spiritual-ranger", name: "Spiritual ranger", edition: "OSRS", kind: "monster", slayer: true, where: "God Wars Dungeon", gate: "Slayer", hunt: "Protect Missiles. Not Kree'arra. Kill count is the door.", wiki: osrsWiki("Spiritual_ranger"), still: "" },
  { id: "osrs-spiritualmage", slug: "spiritual-mage", name: "Spiritual mage", edition: "OSRS", kind: "monster", slayer: true, where: "God Wars Dungeon", gate: "Slayer", hunt: "Protect Magic. Not a commander. Kill count is the door.", wiki: osrsWiki("Spiritual_mage"), still: "" },
  { id: "osrs-fossilwyvern", slug: "fossil-island-wyvern", name: "Fossil Island wyvern", edition: "OSRS", kind: "monster", slayer: true, where: "Wyvern Cave", gate: "Slayer", hunt: "Spitting, taloned, long-tailed. Shield as the live page says. Ancient wyvern if treated as a boss stays off this list.", wiki: osrsWiki("Fossil_Island_wyvern"), still: "" },
  { id: "osrs-araxyte", slug: "araxyte", name: "Araxyte", edition: "OSRS", kind: "monster", slayer: true, where: "Morytania Spider Cave, north-east of Darkmeyer", gate: "Slayer", hunt: "The task spiders. Araxxor stays on Bosses. Do not mix the nest with that room.", wiki: osrsWiki("Araxyte"), still: "", placeId: "osrscani" },
  { id: "osrs-warpedtb", slug: "warped-terrobird", name: "Warped terrorbird", edition: "OSRS", kind: "monster", slayer: true, where: "Poison Waste Dungeon", gate: "Slayer", hunt: "Poison Waste Dungeon. Path of Glouphrie is the door, not the plague quests. Confirm the style before you camp.", wiki: osrsWiki("Warped_terrobird"), still: "" },
  { id: "osrs-warpedto", slug: "warped-tortoise", name: "Warped tortoise", edition: "OSRS", kind: "monster", slayer: true, where: "Poison Waste Dungeon", gate: "Slayer", hunt: "Same dungeon as the birds. Path of Glouphrie is the door. Leave a raid title home.", wiki: osrsWiki("Warped_tortoise"), still: "" },
  { id: "osrs-cavehorror", slug: "cave-horror", name: "Cave horror", edition: "OSRS", kind: "monster", slayer: true, where: "Mos Le'Harmless cave", gate: "Slayer — witchwood icon", hunt: "Witchwood icon. No icon, they drain. Protect Melee. The cave is the task. Confirm the door on the wiki.", wiki: osrsWiki("Cave_horror"), still: "" },
  { id: "osrs-greendragon", slug: "green-dragon", name: "Green dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Wilderness", hunt: "Wilderness trip. Protect item. Antifire. Bones and hides. The ditch is the grammar.", wiki: osrsWiki("Green_dragon"), still: "" },
  { id: "osrs-bluedragon", slug: "blue-dragon", name: "Blue dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Taverley dungeon, Myths' Guild", hunt: "Antifire. Protect Magic if you idle. Taverley is the old room. Baby blues are a different assignment.", wiki: osrsWiki("Blue_dragon"), still: "", placeId: "osrstav" },
  { id: "osrs-blackdragon", slug: "black-dragon", name: "Black dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Taverley dungeon, Myths' Guild", hunt: "Heavier dragon. Antifire. KBD stays on Bosses. This sheet is the task.", wiki: osrsWiki("Black_dragon"), still: "", placeId: "osrstav" },
  { id: "osrs-reddragon", slug: "red-dragon", name: "Red dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Brimhaven dungeon, Myths' Guild", hunt: "Antifire. Protect Magic if you idle. Brimhaven is the old room. The isle is a trip. KBD stays on Bosses.", wiki: osrsWiki("Red_dragon"), still: "" },
  { id: "osrs-babygreendragon", slug: "baby-green-dragon", name: "Baby green dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Brimhaven Dungeon, Myths' Guild basement", hunt: "The small green. Baby bones, not hide. They do not breathe fire. Adults are a different assignment.", wiki: osrsWiki("Baby_green_dragon"), still: "" },
  { id: "osrs-babybluedragon", slug: "baby-blue-dragon", name: "Baby blue dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Taverley dungeon, Myths' Guild basement, Isle of Souls, Corsair Cove, Ruins of Tapoyauik", hunt: "Cubs. They do not breathe fire. Adults are the next assignment.", wiki: osrsWiki("Baby_blue_dragon"), still: "", placeId: "osrstav" },
  { id: "osrs-babyreddragon", slug: "baby-red-dragon", name: "Baby red dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Brimhaven Dungeon, Forthos Dungeon, Myths' Guild basement, Dragon Nest", hunt: "Cubs. They do not breathe fire. The adults are a different assignment. KBD stays on Bosses.", wiki: osrsWiki("Baby_red_dragon"), still: "" },
  { id: "osrs-babyblackdragon", slug: "baby-black-dragon", name: "Baby black dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Taverley dungeon, Charred Dungeon, Myths' Guild basement, Evil Chicken's Lair", hunt: "The small black. They do not breathe fire. KBD stays on Bosses. This sheet is the cub.", wiki: osrsWiki("Baby_black_dragon"), still: "", placeId: "osrstav" },
  { id: "osrs-bronzedragon", slug: "bronze-dragon", name: "Bronze dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Brimhaven dungeon, Catacombs of Kourend", hunt: "First metal. Antifire. Long-range fire. Brimhaven or Catacombs. They are never alone.", wiki: osrsWiki("Bronze_dragon"), still: "" },
  { id: "osrs-irondragon", slug: "iron-dragon", name: "Iron dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Brimhaven dungeon, Catacombs of Kourend", hunt: "Metal. Antifire. Brimhaven floor or Catacombs. Visage is a rumour, not a plan.", wiki: osrsWiki("Iron_dragon"), still: "" },
  { id: "osrs-steeldragon", slug: "steel-dragon", name: "Steel dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Brimhaven dungeon, Catacombs of Kourend", hunt: "Heavier metal. Antifire. Same floors as iron. Defence is the difference.", wiki: osrsWiki("Steel_dragon"), still: "" },
  { id: "osrs-mithrildragon", slug: "mithril-dragon", name: "Mithril dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Ancient Cavern", hunt: "Ancient Cavern after barbarian training. Magic, range, and fire. Dragon full helm is the rumour. Antifire.", wiki: osrsWiki("Mithril_dragon"), still: "" },
  { id: "osrs-adamantdragon", slug: "adamant-dragon", name: "Adamant dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Lithkren Vault", hunt: "After Dragon Slayer II. Lithkren. Slash, range, mage, fire. Antifire. QBD stays on Bosses.", wiki: osrsWiki("Adamant_dragon"), still: "" },
  { id: "osrs-runedragon", slug: "rune-dragon", name: "Rune dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Lithkren Vault", hunt: "The late metal. Lithkren after Dragon Slayer II. Antifire and prayer. Confirm the floor.", wiki: osrsWiki("Rune_dragon"), still: "" },
  { id: "osrs-lavadragon", slug: "lava-dragon", name: "Lava dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Lava Dragon Isle", hunt: "Wilderness 36–42. Protect item. Antifire. Bones buried on the isle are the hour. Not a black-dragon task.", wiki: osrsWiki("Lava_dragon"), still: "" },
  { id: "osrs-brutalgreendragon", slug: "brutal-green-dragon", name: "Brutal green dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Ancient Cavern", hunt: "Ancient Cavern. Not a green-dragon task — they sit outside the wild. Antifire. Barbarian training is the door.", wiki: osrsWiki("Brutal_green_dragon"), still: "" },
  { id: "osrs-brutalbluedragon", slug: "brutal-blue-dragon", name: "Brutal blue dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Catacombs of Kourend", hunt: "Catacombs. Heavier blue. Antifire. Protect as the page says. Adults in Taverley are a different file.", wiki: osrsWiki("Brutal_blue_dragon"), still: "" },
  { id: "osrs-brutalreddragon", slug: "brutal-red-dragon", name: "Brutal red dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Catacombs of Kourend", hunt: "Catacombs. Heavier red. Antifire. Brimhaven adults are a different file.", wiki: osrsWiki("Brutal_red_dragon"), still: "" },
  { id: "osrs-brutalblackdragon", slug: "brutal-black-dragon", name: "Brutal black dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Catacombs of Kourend", hunt: "Catacombs top. The late brutal. Antifire. KBD stays on Bosses.", wiki: osrsWiki("Brutal_black_dragon"), still: "" },
  { id: "osrs-frostdragon", slug: "frost-dragon", name: "Frost dragon", edition: "OSRS", kind: "monster", slayer: true, where: "Grimstone Dungeon, north of Weiss", hunt: "Old School frost. Sailing door, not the RS3 resource dungeon. Icy fire. Bones are the camp. Confirm the live cavern.", wiki: osrsWiki("Frost_dragon"), still: "" },
  { id: "osrs-cavekraken", slug: "cave-kraken", name: "Cave kraken", edition: "OSRS", kind: "monster", slayer: true, where: "Kraken Cove", gate: "Slayer", hunt: "The task tentacles. The boss Kraken is on Bosses. Do not mix the two rooms.", wiki: osrsWiki("Cave_kraken"), still: "" },
  { id: "osrs-giantbat", slug: "giant-bat", name: "Giant bat", edition: "OSRS", kind: "monster", where: "Legends' Guild dungeon", hunt: "First room under the guild. Melee. Cape of legends is the door. Learn the click, then the scorpions.", wiki: osrsWiki("Giant_bat"), still: "" },
  { id: "osrs-pitscorpion", slug: "pit-scorpion", name: "Pit scorpion", edition: "OSRS", kind: "monster", where: "Legends' Guild dungeon", hunt: "Poison in the basement. Antipoison before the first hit. Not a slayer assignment.", wiki: osrsWiki("Pit_Scorpion"), still: "" },
  { id: "osrs-shadowwarrior", slug: "shadow-warrior", name: "Shadow warrior", edition: "OSRS", kind: "monster", slayer: true, where: "Legends' Guild dungeon", hunt: "The deep room under the guild. Left half of the shield is the old story. Confirm the live drop. Melee. Protect as the page says.", wiki: osrsWiki("Shadow_warrior"), still: "" },

  { id: "rs3-goblin", slug: "goblin", name: "Goblin", edition: "RS3", kind: "monster", where: "Goblin Village", hunt: "Yard melee on the RuneScape client. Learn the click. Then leave.", wiki: rs3Wiki("Goblin"), still: "/locations/goblin.jpg", placeId: "goblin" },
  { id: "rs3-cow", slug: "cow", name: "Cow", edition: "RS3", kind: "monster", where: "Lumbridge field", hunt: "Melee in the rebuilt paddock. Hide is still the lesson. Leave the scythe home.", wiki: rs3Wiki("Cow"), still: "/stills/rs3/rs3-lumbridge-a.jpg", placeId: "lumbridge" },
  { id: "rs3-hillgiant", slug: "hill-giant", name: "Hill giant", edition: "RS3", kind: "monster", slayer: true, where: "Edgeville dungeon", hunt: "Crush in the later dungeon. Multi. Big bones. Not a commander.", wiki: rs3Wiki("Hill_giant"), still: "/locations/edgeville.jpg", placeId: "edgeville" },
  { id: "rs3-lesserdemon", slug: "lesser-demon", name: "Lesser demon", edition: "RS3", kind: "monster", slayer: true, where: "Taverley dungeon", hunt: "Magic and melee. Play the bar. Taverley is a lane.", wiki: rs3Wiki("Lesser_demon"), still: "/locations/taverley.jpg", placeId: "taverley" },
  { id: "rs3-greaterdemon", slug: "greater-demon", name: "Greater demon", edition: "RS3", kind: "monster", slayer: true, where: "Taverley dungeon", hunt: "Heavier demon. Protect as the RuneScape page says. Ability lines live on the wiki.", wiki: rs3Wiki("Greater_demon"), still: "/locations/taverley.jpg", placeId: "taverley" },
  { id: "rs3-hellhound", slug: "hellhound", name: "Hellhound", edition: "RS3", kind: "monster", slayer: true, where: "Taverley dungeon", hunt: "Fast melee. Protect Melee. Not a God Wars commander.", wiki: rs3Wiki("Hellhound"), still: "/locations/taverley.jpg", placeId: "taverley" },
  { id: "rs3-abyssal", slug: "abyssal-demon", name: "Abyssal demon", edition: "RS3", kind: "monster", slayer: true, where: "Slayer Tower, Abyss", gate: "Slayer", hunt: "They melee and teleport. Protect Melee. Play your bar. Weakness is slashing as a type. Do not paste an Old School barrage paragraph here.", wiki: rs3Wiki("Abyssal_demon"), still: "/locations/canifis.jpg", placeId: "canifis" },
  { id: "rs3-gargoyle", slug: "gargoyle", name: "Gargoyle", edition: "RS3", kind: "monster", slayer: true, where: "Slayer Tower", gate: "Slayer", hunt: "Stone melee. Finish them as the RuneScape page says. They do not drop until that finish. That is the wipe.", wiki: rs3Wiki("Gargoyle"), still: "/locations/canifis.jpg", placeId: "canifis" },
  { id: "rs3-spectre", slug: "aberrant-spectre", name: "Aberrant spectre", edition: "RS3", kind: "monster", slayer: true, where: "Slayer Tower", gate: "Slayer — nose peg or equivalent", hunt: "They drain without a cover. Nose peg or the live equivalent. Protect Magic. Bare-faced is the wipe.", wiki: rs3Wiki("Aberrant_spectre"), still: "/locations/canifis.jpg", placeId: "canifis" },
  { id: "rs3-nechryael", slug: "nechryael", name: "Nechryael", edition: "RS3", kind: "monster", slayer: true, where: "Slayer Tower", gate: "Slayer", hunt: "Death spawn. Protect Melee. Play the bar. Leave the spawn on the floor and the next pull is messy.", wiki: rs3Wiki("Nechryael"), still: "/locations/canifis.jpg", placeId: "canifis" },
  { id: "rs3-bloodveld", slug: "bloodveld", name: "Bloodveld", edition: "RS3", kind: "monster", slayer: true, where: "Slayer Tower", gate: "Slayer", hunt: "Melee task. Mutated variants on the wiki. Confirm the room before you camp.", wiki: rs3Wiki("Bloodveld"), still: "/locations/canifis.jpg", placeId: "canifis" },
  { id: "rs3-banshee", slug: "banshee", name: "Banshee", edition: "RS3", kind: "monster", slayer: true, where: "Slayer Tower", gate: "Slayer — earmuffs", hunt: "They scream without cover. Earmuffs. Protect Magic. The wipe is a bare ear.", wiki: rs3Wiki("Banshee"), still: "/locations/canifis.jpg", placeId: "canifis" },
  { id: "rs3-darkbeast", slug: "dark-beast", name: "Dark beast", edition: "RS3", kind: "monster", slayer: true, where: "Temple of Light tunnels", gate: "Slayer", hunt: "Heavy hits. Prayer and food. Temple of Light tunnels after the west work. Confirm the live page.", wiki: rs3Wiki("Dark_beast"), still: "/locations/prifddinas.jpg", placeId: "prifddinas" },
  { id: "rs3-kurask", slug: "kurask", name: "Kurask", edition: "RS3", kind: "monster", slayer: true, where: "Fremennik Slayer Dungeon, Pollnivneach Slayer Dungeon", gate: "Slayer, leaf-bladed or broad", hunt: "Ordinary weapons bounce. Leaf-bladed or broad. That is the gate.", wiki: rs3Wiki("Kurask"), still: "", placeId: "pollnivneach" },
  { id: "rs3-turoth", slug: "turoth", name: "Turoth", edition: "RS3", kind: "monster", slayer: true, where: "Pollnivneach Slayer Dungeon", gate: "Slayer", hunt: "Leaf-bladed or broad. Same gate as Kurask. Confirm the dungeon on the wiki.", wiki: rs3Wiki("Turoth"), still: "", placeId: "pollnivneach" },
  { id: "rs3-jelly", slug: "jelly", name: "Jelly", edition: "RS3", kind: "monster", slayer: true, where: "Fremennik slayer dungeon", gate: "Slayer", hunt: "Protect Magic. Play the bar. The cave is a lane.", wiki: rs3Wiki("Jelly"), still: "" },
  { id: "rs3-firegiant", slug: "fire-giant", name: "Fire giant", edition: "RS3", kind: "monster", slayer: true, where: "Waterfall dungeon, Brimhaven", hunt: "Melee task. Waterfall or Brimhaven. Confirm the room. Leave a raid title home.", wiki: rs3Wiki("Fire_giant"), still: "" },
  { id: "rs3-waterfiend", slug: "waterfiend", name: "Waterfiend", edition: "RS3", kind: "monster", slayer: true, where: "Ancient Cavern", hunt: "Magic. Protect Magic. Crush helps. Ancient Cavern is the room.", wiki: rs3Wiki("Waterfiend"), still: "" },
  { id: "rs3-edimmu", slug: "edimmu", name: "Edimmu", edition: "RS3", kind: "monster", slayer: true, where: "Edimmu resource dungeon, east Prifddinas", gate: "Slayer, Prifddinas", hunt: "RuneScape-only. Crystal dungeon after the city stands. The live page owns the hour. Do not invent an Old School room.", wiki: rs3Wiki("Edimmu"), still: "/locations/prifddinas.jpg", placeId: "prifddinas" },
  { id: "rs3-ripper", slug: "ripper-demon", name: "Ripper Demon", edition: "RS3", kind: "monster", slayer: true, where: "Wilderness cave, south of the Demonic Ruins", gate: "Slayer", hunt: "RuneScape-only. Fast melee. Ability lines on the wiki. Task-only door on some versions. Confirm before you camp.", wiki: rs3Wiki("Ripper_Demon"), still: "/locations/edgeville.jpg", placeId: "edgeville" },
  { id: "rs3-aquanite", slug: "aquanite", name: "Aquanite", edition: "RS3", kind: "monster", slayer: true, where: "Fremennik slayer dungeon", gate: "Slayer", hunt: "RuneScape slayer. Protect as the live page says. Leave an Old School barrage paragraph home.", wiki: rs3Wiki("Aquanite"), still: "" },
  { id: "rs3-ganodermic", slug: "ganodermic-beast", name: "Ganodermic beast", edition: "RS3", kind: "monster", slayer: true, where: "Polypore Dungeon", gate: "Slayer", hunt: "Magic task in the polypore. Not a raid. Confirm weakness on the wiki.", wiki: rs3Wiki("Ganodermic_beast"), still: "" },
  { id: "rs3-airut", slug: "airut", name: "Airut", edition: "RS3", kind: "monster", slayer: true, where: "Airut cave", gate: "Slayer", hunt: "RuneScape-only. Heavy melee. Play the bar. Confirm the cave on the wiki.", wiki: rs3Wiki("Airut"), still: "" },
  { id: "rs3-camel", slug: "camel-warrior", name: "Camel Warrior", edition: "RS3", kind: "monster", slayer: true, where: "Sophanem slayer dungeon", gate: "Slayer", hunt: "RuneScape-only. The live page owns the clones. Confirm the mechanic before the first pull.", wiki: rs3Wiki("Camel_Warrior"), still: "", placeId: "sophanem" },
  { id: "rs3-automaton", slug: "automaton", name: "Automaton", edition: "RS3", kind: "monster", slayer: true, where: "Guthixian temple", gate: "Slayer", hunt: "Melee, ranged, or mage body. Not a world boss. The World Wakes temple is the room. Confirm the style on the wiki.", wiki: rs3Wiki("Automaton"), still: "", placeId: "taverley" },
  { id: "rs3-souldevourer", slug: "soul-devourer", name: "Soul devourer", edition: "RS3", kind: "monster", slayer: true, where: "Sophanem slayer dungeon", gate: "Slayer", hunt: "Several faces in the Sophanem dungeon. Amascut’s raid stays on Bosses. Do not mix the two rooms.", wiki: rs3Wiki("Soul_devourer"), still: "", placeId: "sophanem" },
  { id: "rs3-livingwyvern", slug: "living-wyvern", name: "Living wyvern", edition: "RS3", kind: "monster", slayer: true, where: "Wyvern cave", gate: "Slayer", hunt: "Icy breath. Shield as the live page says. Confirm the cave. Leave an Old School Fossil Island paragraph home.", wiki: rs3Wiki("Living_wyvern"), still: "" },
  { id: "rs3-muspah", slug: "muspah", name: "Muspah", edition: "RS3", kind: "monster", slayer: true, where: "Mahjarrat Ritual Site", gate: "Slayer", hunt: "RuneScape-only. They change style. Play the bar. The live page owns the hour.", wiki: rs3Wiki("Muspah"), still: "", placeId: "senntisten" },
  { id: "rs3-nihil", slug: "nihil", name: "Nihil", edition: "RS3", kind: "monster", slayer: true, where: "Freneskae", gate: "Slayer", hunt: "Four faces. Pick the one the assignment named. Leave a world-boss title home.", wiki: rs3Wiki("Nihil"), still: "" },
  { id: "rs3-frostdragon", slug: "frost-dragon", name: "Frost dragon", edition: "RS3", kind: "monster", slayer: true, where: "Asgarnian Ice Dungeon resource dungeon", hunt: "Antifire and prayer. Bones are the reason people camp. Confirm the resource dungeon.", wiki: rs3Wiki("Frost_dragon"), still: "" },
  { id: "rs3-celestialdragon", slug: "celestial-dragon", name: "Celestial dragon", edition: "RS3", kind: "monster", slayer: true, where: "Dragontooth Island resource dungeon", hunt: "RuneScape-only. Magic and prayer as the page says. Not QBD.", wiki: rs3Wiki("Celestial_dragon"), still: "" },
  { id: "rs3-gemstonedragon", slug: "gemstone-dragon", name: "Gemstone dragon", edition: "RS3", kind: "monster", slayer: true, where: "Gemstone cavern, under the Shilo Village mine", hunt: "Several colours. Antifire. The cavern is the room. QBD stays on Bosses.", wiki: rs3Wiki("Gemstone_dragon"), still: "" },
  { id: "rs3-irondragon", slug: "iron-dragon", name: "Iron dragon", edition: "RS3", kind: "monster", slayer: true, where: "Brimhaven Dungeon", hunt: "Antifire. Metal dragons hit. Confirm the floor.", wiki: rs3Wiki("Iron_dragon"), still: "" },
  { id: "rs3-reddragon", slug: "red-dragon", name: "Red dragon", edition: "RS3", kind: "monster", slayer: true, where: "Brimhaven Dungeon, Red Dragon Isle", hunt: "Antifire. Protect as the page says. KBD stays on Bosses.", wiki: rs3Wiki("Red_dragon"), still: "" },
  { id: "rs3-bluedragon", slug: "blue-dragon", name: "Blue dragon", edition: "RS3", kind: "monster", slayer: true, where: "Taverley dungeon", hunt: "Antifire. Taverley is the old room. Baby blues are a different assignment.", wiki: rs3Wiki("Blue_dragon"), still: "", placeId: "taverley" },
  { id: "rs3-greendragon", slug: "green-dragon", name: "Green dragon", edition: "RS3", kind: "monster", slayer: true, where: "Wilderness", hunt: "Wilderness trip. Protect item. Antifire. The ditch is the grammar.", wiki: rs3Wiki("Green_dragon"), still: "" },
  { id: "rs3-blackdragontask", slug: "black-dragon", name: "Black dragon", edition: "RS3", kind: "monster", slayer: true, where: "Taverley dungeon", hunt: "Heavier dragon. Antifire. KBD stays on Bosses. This sheet is the task.", wiki: rs3Wiki("Black_dragon"), still: "", placeId: "taverley" },
  { id: "rs3-blackdemon", slug: "black-demon", name: "Black demon", edition: "RS3", kind: "monster", slayer: true, where: "Taverley dungeon, Chaos Tunnels", hunt: "Heavy demon. Protect as the page says. K’ril stays on Bosses.", wiki: rs3Wiki("Black_demon"), still: "", placeId: "taverley" },
  { id: "rs3-lavastrykewyrm", slug: "lava-strykewyrm", name: "Lava strykewyrm", edition: "RS3", kind: "monster", slayer: true, where: "Wilderness", gate: "Slayer", hunt: "Wildy task. Protect item. The live page owns the mound.", wiki: rs3Wiki("Lava_strykewyrm"), still: "" },
  { id: "rs3-icestrykewyrm", slug: "ice-strykewyrm", name: "Ice strykewyrm", edition: "RS3", kind: "monster", slayer: true, where: "Ice strykewyrm cave east of Rellekka; Frozen Waste Plateau", gate: "Slayer", hunt: "Weak to fire. The cave needs Tale of the Muspah and a fire cape, TokHaar-Kal, or the point unlock. Wilderness mounds do not.", wiki: rs3Wiki("Ice_strykewyrm"), still: "" },
  { id: "rs3-mutatedjadinko", slug: "mutated-jadinko", name: "Mutated jadinko", edition: "RS3", kind: "monster", slayer: true, where: "Jadinko lair", gate: "Slayer", hunt: "Three sizes. Whips if the page still drops them. Confirm the lair.", wiki: rs3Wiki("Mutated_jadinko"), still: "" },
  { id: "rs3-seeker", slug: "seeker", name: "Seeker", edition: "RS3", kind: "monster", slayer: true, where: "Stalker dungeon", gate: "Slayer", hunt: "RuneScape-only. The dungeon is the room. Soulgazer is the next sentence.", wiki: rs3Wiki("Seeker"), still: "" },
  { id: "rs3-soulgazer", slug: "soulgazer", name: "Soulgazer", edition: "RS3", kind: "monster", slayer: true, where: "Stalker dungeon", gate: "Slayer", hunt: "Heavier seeker. Play the bar. Confirm the floor.", wiki: rs3Wiki("Soulgazer"), still: "" },
  { id: "rs3-acheronmammoth", slug: "acheron-mammoth", name: "Acheron mammoth", edition: "RS3", kind: "monster", slayer: true, where: "Iceberg", gate: "Slayer", hunt: "Heavy melee. They knock. The iceberg is the room.", wiki: rs3Wiki("Acheron_mammoth"), still: "" },
  { id: "rs3-crystalshapeshifter", slug: "crystal-shapeshifter", name: "Crystal shapeshifter", edition: "RS3", kind: "monster", slayer: true, where: "Tarddiad", gate: "Slayer", hunt: "They change style. Match the form. Tarddiad is the room. Prif is the later city, not this fight.", wiki: rs3Wiki("Crystal_Shapeshifter"), still: "" },
  { id: "rs3-vyrewatch", slug: "vyrewatch", name: "Vyrewatch", edition: "RS3", kind: "monster", slayer: true, where: "Darkmeyer, Meiyerditch", hunt: "Blisterwood as the page says. Darkmeyer is the street. Leave a raid title home.", wiki: rs3Wiki("Vyrewatch"), still: "", placeId: "darkmeyer" },
  { id: "rs3-dagannoth", slug: "dagannoth", name: "Dagannoth", edition: "RS3", kind: "monster", slayer: true, where: "Waterbirth, Lighthouse", hunt: "The shore task. Kings stay on Bosses.", wiki: rs3Wiki("Dagannoth"), still: "" },
  { id: "rs3-dustdevil", slug: "dust-devil", name: "Dust devil", edition: "RS3", kind: "monster", slayer: true, where: "Smoke Dungeon", gate: "Slayer — face mask", hunt: "Mask or helm. Smoke Dungeon is hot. Confirm the live page.", wiki: rs3Wiki("Dust_devil"), still: "" },
  { id: "rs3-spiritualwarrior", slug: "spiritual-warrior", name: "Spiritual warrior", edition: "RS3", kind: "monster", slayer: true, where: "God Wars Dungeon", hunt: "Kill count. Not a commander. Bandos room is one door.", wiki: rs3Wiki("Spiritual_warrior"), still: "" },
  { id: "rs3-corruptedworker", slug: "corrupted-worker", name: "Corrupted worker", edition: "RS3", kind: "monster", slayer: true, where: "Sophanem Slayer Dungeon", gate: "Slayer", hunt: "Feather of Ma'at finishes the kill. Sophanem Slayer Dungeon, not a person's name. Amascut’s raid stays on Bosses.", wiki: rs3Wiki("Corrupted_worker"), still: "", placeId: "sophanem" },
  { id: "rs3-nightspider", slug: "night-spider", name: "Night spider", edition: "RS3", kind: "monster", slayer: true, where: "Polypore Dungeon", hunt: "The polypore lane. Ganodermic is the heavier sentence.", wiki: rs3Wiki("Night_spider"), still: "" },
  { id: "rs3-rorarius", slug: "rorarius", name: "Rorarius", edition: "RS3", kind: "monster", slayer: true, where: "Monastery of Ascension", gate: "Slayer", hunt: "Order of Ascension. Keystones on the wiki. Legiones stay on Bosses.", wiki: rs3Wiki("Rorarius"), still: "" },
  { id: "rs3-gladius", slug: "gladius", name: "Gladius", edition: "RS3", kind: "monster", slayer: true, where: "Monastery of Ascension", gate: "Slayer", hunt: "Heavier than a rorarius. Keystones still drop. Legiones stay on Bosses.", wiki: rs3Wiki("Gladius"), still: "" },
  { id: "rs3-capsarius", slug: "capsarius", name: "Capsarius", edition: "RS3", kind: "monster", slayer: true, where: "Monastery of Ascension", gate: "Slayer", hunt: "They heal the room. Kill the healer first or the pull resets. Legiones stay on Bosses.", wiki: rs3Wiki("Capsarius"), still: "" },
  { id: "rs3-scutarius", slug: "scutarius", name: "Scutarius", edition: "RS3", kind: "monster", slayer: true, where: "Monastery of Ascension", gate: "Slayer", hunt: "The shield of the order. Play the bar. Confirm weakness on the wiki.", wiki: rs3Wiki("Scutarius"), still: "" },
  { id: "rs3-adamantdragon", slug: "adamant-dragon", name: "Adamant dragon", edition: "RS3", kind: "monster", slayer: true, where: "Brimhaven Dungeon resource dungeon", hunt: "Metal dragon. Antifire. Heavier than iron. QBD stays on Bosses.", wiki: rs3Wiki("Adamant_dragon"), still: "" },
  { id: "rs3-runedragon", slug: "rune-dragon", name: "Rune dragon", edition: "RS3", kind: "monster", slayer: true, where: "Brimhaven Dungeon resource dungeon", hunt: "The late metal dragon. Antifire and prayer. Confirm the floor.", wiki: rs3Wiki("Rune_dragon"), still: "" },
  { id: "rs3-bronzedragon", slug: "bronze-dragon", name: "Bronze dragon", edition: "RS3", kind: "monster", slayer: true, where: "Brimhaven Dungeon", hunt: "First metal. Antifire. Play the bar. They are never alone.", wiki: rs3Wiki("Bronze_dragon"), still: "" },
  { id: "rs3-steeldragon", slug: "steel-dragon", name: "Steel dragon", edition: "RS3", kind: "monster", slayer: true, where: "Brimhaven Dungeon", hunt: "Heavier metal. Antifire. Same floors as iron. Defence is the difference.", wiki: rs3Wiki("Steel_dragon"), still: "" },
  { id: "rs3-mithrildragon", slug: "mithril-dragon", name: "Mithril dragon", edition: "RS3", kind: "monster", slayer: true, where: "Ancient Cavern", hunt: "Ancient Cavern. Magic, range, and fire. Antifire. Play the bar.", wiki: rs3Wiki("Mithril_dragon"), still: "" },
  { id: "rs3-babygreendragon", slug: "baby-green-dragon", name: "Baby green dragon", edition: "RS3", kind: "monster", where: "Manor Farm", hunt: "Not a dungeon. They do not breathe fire. The combat greens are the adults.", wiki: rs3Wiki("Baby_green_dragon"), still: "" },
  { id: "rs3-babybluedragon", slug: "baby-blue-dragon", name: "Baby blue dragon", edition: "RS3", kind: "monster", slayer: true, where: "Taverley dungeon", hunt: "Taverley cubs. They attack with magic. They do not breathe fire. Adults are the next assignment.", wiki: rs3Wiki("Baby_blue_dragon"), still: "", placeId: "taverley" },
  { id: "rs3-babyreddragon", slug: "baby-red-dragon", name: "Baby red dragon", edition: "RS3", kind: "monster", slayer: true, where: "Brimhaven Dungeon", hunt: "Brimhaven cubs. They do not breathe fire. The adults are next. KBD stays on Bosses.", wiki: rs3Wiki("Baby_red_dragon"), still: "" },
  { id: "rs3-babyblackdragon", slug: "baby-black-dragon", name: "Baby black dragon", edition: "RS3", kind: "monster", slayer: true, where: "Chaos Tunnels, Evil Chicken's Lair", hunt: "They do not breathe fire. Not the Taverley adults. KBD stays on Bosses.", wiki: rs3Wiki("Baby_black_dragon"), still: "" },
  { id: "rs3-dragonstonedragon", slug: "dragonstone-dragon", name: "Dragonstone dragon", edition: "RS3", kind: "monster", slayer: true, where: "Gemstone cavern, under the Shilo Village mine", hunt: "Slayer 95. Antifire. The special eats your potion timer. QBD stays on Bosses.", wiki: rs3Wiki("Dragonstone_dragon"), still: "" },
  { id: "rs3-onyxdragon", slug: "onyx-dragon", name: "Onyx dragon", edition: "RS3", kind: "monster", slayer: true, where: "Gemstone cavern, under the Shilo Village mine", hunt: "Heavier gem. Antifire. Wilderness cousins sit south-east of Red Dragon Isle. Confirm the live page.", wiki: rs3Wiki("Onyx_dragon"), still: "" },
  { id: "rs3-hydrixdragon", slug: "hydrix-dragon", name: "Hydrix dragon", edition: "RS3", kind: "monster", slayer: true, where: "Gemstone cavern, under the Shilo Village mine", hunt: "Slayer 101. The late gem. Stay in melee or the spikes dump adrenaline. Black stone dragon is on Bosses.", wiki: rs3Wiki("Hydrix_dragon"), still: "" },
  { id: "rs3-livingrock", slug: "living-rock-patriarch", name: "Living rock patriarch", edition: "RS3", kind: "monster", slayer: true, where: "Living Rock Caverns", hunt: "The cavern task. Living rock remains are the reason people sit. Confirm the spawn.", wiki: rs3Wiki("Living_rock_patriarch"), still: "" },
  { id: "rs3-desertstryke", slug: "desert-strykewyrm", name: "Desert strykewyrm", edition: "RS3", kind: "monster", slayer: true, where: "Al Kharid desert", gate: "Slayer", hunt: "Stomp the mound. Protect as the page says. Lava wyrms are the wildy cousin.", wiki: rs3Wiki("Desert_strykewyrm"), still: "", placeId: "alkharid" },
  { id: "rs3-junglestryke", slug: "jungle-strykewyrm", name: "Jungle strykewyrm", edition: "RS3", kind: "monster", slayer: true, where: "South of Shilo", gate: "Slayer", hunt: "Stomp the mound. The jungle is the room. Confirm the staff on the wiki.", wiki: rs3Wiki("Jungle_strykewyrm"), still: "" },
  { id: "rs3-abyssalsavage", slug: "abyssal-savage", name: "Abyssal savage", edition: "RS3", kind: "monster", slayer: true, where: "Abyssal Area", gate: "Slayer", hunt: "Heavier abyssal. They teleport. Play the bar. Lords are the next sentence.", wiki: rs3Wiki("Abyssal_savage"), still: "" },
  { id: "rs3-abyssallord", slug: "abyssal-lord", name: "Abyssal lord", edition: "RS3", kind: "monster", slayer: true, where: "Abyssal Area", gate: "Slayer", hunt: "The late abyssal. Confirm the floor. Do not paste an Old School barrage paragraph here.", wiki: rs3Wiki("Abyssal_lord"), still: "" },
  { id: "rs3-brutishdino", slug: "brutish-dinosaur", name: "Brutish dinosaur", edition: "RS3", kind: "monster", slayer: true, where: "Anachronia", hunt: "Anachronia slayer. Heavy melee. The island is the room. Confirm the live page.", wiki: rs3Wiki("Brutish_dinosaur"), still: "", placeId: "anachronia" },
  { id: "rs3-feraldino", slug: "feral-dinosaur", name: "Feral dinosaur", edition: "RS3", kind: "monster", slayer: true, where: "Anachronia", hunt: "The common island pack. Learn the click. Then leave.", wiki: rs3Wiki("Feral_dinosaur"), still: "", placeId: "anachronia" },
  { id: "rs3-venomdino", slug: "venomous-dinosaur", name: "Venomous dinosaur", edition: "RS3", kind: "monster", slayer: true, where: "Anachronia", hunt: "Poison on the island. Antipoison before the first hit. Confirm the live page.", wiki: rs3Wiki("Venomous_dinosaur"), still: "", placeId: "anachronia" },
  { id: "rs3-mutatedbloodveld", slug: "mutated-bloodveld", name: "Mutated bloodveld", edition: "RS3", kind: "monster", slayer: true, where: "Meiyerditch Laboratories", hunt: "The later bloodveld. Play the bar. The lab is under Meiyerditch, not the Canifis tower.", wiki: rs3Wiki("Mutated_bloodveld"), still: "", placeId: "meiyerditch" },
  { id: "rs3-tormenteddemon", slug: "tormented-demon", name: "Tormented demon", edition: "RS3", kind: "monster", slayer: true, where: "Ghorrock / Ancient Guthix Temple", hunt: "They swap prayer. Match the style. Not a world boss. Confirm the live cave.", wiki: rs3Wiki("Tormented_demon"), still: "" },
  { id: "rs3-cockroach", slug: "cockroach-soldier", name: "Cockroach soldier", edition: "RS3", kind: "monster", where: "Stronghold of Player Safety", hunt: "The cellar under the stronghold. Not a slayer assignment. Learn the click, then leave.", wiki: rs3Wiki("Cockroach_soldier"), still: "" },
  { id: "rs3-mightybanshee", slug: "mighty-banshee", name: "Mighty banshee", edition: "RS3", kind: "monster", slayer: true, where: "Pollnivneach Slayer Dungeon", gate: "Slayer — earmuffs", hunt: "Heavier scream. Earmuffs. Protect Magic. The wipe is a bare ear.", wiki: rs3Wiki("Mighty_banshee"), still: "" },
  { id: "rs3-glacor", slug: "glacor", name: "Glacor", edition: "RS3", kind: "monster", slayer: true, where: "Land of Snow", hunt: "The slayer glacor. Arch-Glacor stays on Bosses. Do not mix the two rooms.", wiki: rs3Wiki("Glacor"), still: "" },
  { id: "rs3-giantbat", slug: "giant-bat", name: "Giant bat", edition: "RS3", kind: "monster", where: "Legends' Guild dungeon", hunt: "First room under the guild. Melee. Cape of legends is the door.", wiki: rs3Wiki("Giant_bat"), still: "" },
  { id: "rs3-pitscorpion", slug: "pit-scorpion", name: "Pit scorpion", edition: "RS3", kind: "monster", where: "Legends' Guild dungeon", hunt: "Poison in the basement. Antipoison before the first hit.", wiki: rs3Wiki("Pit_Scorpion"), still: "" },
  { id: "rs3-shadowwarrior", slug: "shadow-warrior", name: "Shadow warrior", edition: "RS3", kind: "monster", slayer: true, where: "Legends' Guild dungeon", hunt: "The deep room under the guild. Left half of the shield is the old story. Confirm the live drop.", wiki: rs3Wiki("Shadow_warrior"), still: "" },
  { id: "rs3-ankou", slug: "ankou", name: "Ankou", edition: "RS3", kind: "monster", slayer: true, where: "Stronghold of Security — Sepulchre of Death", hunt: "Fourth floor. Melee. Play the bar. Leave a raid title home.", wiki: rs3Wiki("Ankou"), still: "" },
  { id: "rs3-minotaur", slug: "minotaur", name: "Minotaur", edition: "RS3", kind: "monster", slayer: true, where: "Stronghold of Security — Vault of War", hunt: "First floor. Melee. The strongbox is upstairs.", wiki: rs3Wiki("Minotaur"), still: "" },
  { id: "rs3-wolf", slug: "wolf", name: "Wolf", edition: "RS3", kind: "monster", slayer: true, where: "Stronghold of Security — Vault of War", hunt: "First floor pack. Melee. White wolves are a different hill.", wiki: rs3Wiki("Wolf"), still: "" },
  { id: "rs3-rat", slug: "rat", name: "Rat", edition: "RS3", kind: "monster", where: "Stronghold of Security", hunt: "Floor fodder. Learn the click, then leave.", wiki: rs3Wiki("Rat"), still: "" },
  { id: "rs3-giantrat", slug: "giant-rat", name: "Giant rat", edition: "RS3", kind: "monster", slayer: true, where: "Stronghold of Security — Catacomb of Famine", hunt: "Second floor. Melee.", wiki: rs3Wiki("Giant_rat"), still: "" },
  { id: "rs3-fleshcrawler", slug: "flesh-crawler", name: "Flesh crawler", edition: "RS3", kind: "monster", slayer: true, where: "Stronghold of Security — Catacomb of Famine", hunt: "Second floor. Fast melee. They hit more than they look.", wiki: rs3Wiki("Flesh_Crawler"), still: "" },
  { id: "rs3-zombie", slug: "zombie", name: "Zombie", edition: "RS3", kind: "monster", slayer: true, where: "Stronghold of Security — Catacomb of Famine", hunt: "Second floor. Melee. Play the bar.", wiki: rs3Wiki("Zombie"), still: "" },
  { id: "rs3-catablepon", slug: "catablepon", name: "Catablepon", edition: "RS3", kind: "monster", slayer: true, where: "Stronghold of Security — Pit of Pestilence", hunt: "Third floor. They drain Strength. That is the wipe.", wiki: rs3Wiki("Catablepon"), still: "" },
  { id: "rs3-spider", slug: "spider", name: "Spider", edition: "RS3", kind: "monster", where: "Stronghold of Security — Pit of Pestilence", hunt: "Third floor fodder. Then the giant ones.", wiki: rs3Wiki("Spider"), still: "" },
  { id: "rs3-giantspider", slug: "giant-spider", name: "Giant spider", edition: "RS3", kind: "monster", slayer: true, where: "Stronghold of Security — Pit of Pestilence", hunt: "Third floor. Melee.", wiki: rs3Wiki("Giant_spider"), still: "" },
  { id: "rs3-scorpion", slug: "scorpion", name: "Scorpion", edition: "RS3", kind: "monster", slayer: true, where: "Stronghold of Security — Pit of Pestilence", hunt: "Third floor. Poison. Pit scorpions under the Legends’ Guild are a different file.", wiki: rs3Wiki("Scorpion"), still: "" },
  { id: "rs3-ghost", slug: "ghost", name: "Ghost", edition: "RS3", kind: "monster", slayer: true, where: "Stronghold of Security — Sepulchre of Death", hunt: "Fourth floor. Salve if you have it.", wiki: rs3Wiki("Ghost"), still: "" },
  { id: "rs3-shade", slug: "shade", name: "Shade", edition: "RS3", kind: "monster", slayer: true, where: "Stronghold of Security — Sepulchre of Death", hunt: "Fourth floor. Not a Mort’ton shade.", wiki: rs3Wiki("Shade"), still: "" },
  { id: "rs3-skeleton", slug: "skeleton", name: "Skeleton", edition: "RS3", kind: "monster", slayer: true, where: "Stronghold of Security — Sepulchre of Death", hunt: "Fourth floor. Crush. Play the bar.", wiki: rs3Wiki("Skeleton"), still: "" },
];

const NOTES: Record<string, { masters?: string; style?: string; watch?: string; slayerWiki?: string }> = {
  "osrs-abyssal": {
    masters: "Chaeldar, Konar, Nieve/Steve, Duradel.",
    style:
      "Slayer Tower floor or Catacombs multi. They melee and teleport a few tiles — do not plant on the tile they just left. Protect Melee. Tower is single; Catacombs is the burst room. Cannon stays out of the Tower. Slayer helm on task.",
    watch: "They teleport a few tiles.",
    slayerWiki: "https://oldschool.runescape.wiki/w/Abyssal_demon#Slayer_task",
  },
  "rs3-abyssal": {
    masters: "RuneScape slayer masters. Laniakea’s list on the live page.",
    style:
      "RuneScape slayer dungeon. They melee and teleport. Protect Melee. Play the bar. Weakness is slashing as a type. No Old School barrage paragraph belongs here.",
    watch: "They teleport.",
  },
  "osrs-gargoyle": {
    masters: "Chaeldar, Konar, Nieve/Steve, Duradel.",
    style: "Protect Melee. They do not die until a rock hammer or the slayer helm perk finishes them. Tower is single.",
    watch: "They do not die until you finish them.",
  },
  "osrs-spectre": {
    masters: "Chaeldar, Konar, Nieve/Steve, Duradel.",
    style: "Protect Magic. Nose peg or slayer helm. Burst in Catacombs if the assignment allows it.",
    watch: "Bare-faced they drain you.",
  },
  "osrs-hellhound": {
    masters: "Chaeldar, Konar, Nieve/Steve, Duradel.",
    style: "Protect Melee. Taverley can take a cannon. Wilderness is a risk trip. Protect item.",
    watch: "Cerberus is on Bosses.",
  },
  "osrs-dustdevil": {
    masters: "Chaeldar, Konar, Nieve/Steve, Duradel.",
    style: "Face mask or helm. Burst in Catacombs. Smoke Dungeon is hot.",
    watch: "No mask, they drain.",
  },
  "rs3-ripper": {
    masters: "High RuneScape slayer masters. Live page lists who.",
    style: "Fast melee. Ability lines on the wiki. Task-only door on some versions.",
    watch: "Task-only door on some versions.",
  },
  "osrs-banshee": {
    masters: "Turael through Chaeldar. Live page lists who.",
    style: "Earmuffs or slayer helm. Protect Magic.",
    watch: "They scream without cover.",
  },
  "osrs-kurask": {
    masters: "Chaeldar, Konar, Nieve/Steve, Duradel.",
    style: "Leaf-bladed or broad. Ordinary steel bounces. Protect Melee.",
    watch: "Ordinary steel bounces.",
  },
  "osrs-skeletalwyvern": {
    masters: "Chaeldar, Konar, Nieve/Steve, Duradel.",
    style: "Elemental or mind shield. Protect Missiles. Icy breath is the wipe.",
    watch: "Icy breath without a shield.",
  },
};

export function monsterSlayerReq(row: Pick<Monster, "id">): number | null {
  return SLAYER_REQ[row.id] ?? null;
}

/** Level required to harm them. Assignments with no level stay null. */
const SLAYER_REQ: Record<string, number> = {
  "osrs-crawlinghand": 5,
  "osrs-cavecrawler": 10,
  "osrs-banshee": 15,
  "osrs-cockatrice": 25,
  "osrs-pyrefiend": 30,
  "osrs-basilisk": 40,
  "osrs-infernalmage": 45,
  "osrs-bloodveld": 50,
  "osrs-jelly": 52,
  "osrs-turoth": 55,
  "osrs-warpedtb": 56,
  "osrs-warpedto": 56,
  "osrs-cavehorror": 58,
  "osrs-spectre": 60,
  "osrs-deviantspectre": 60,
  "osrs-wyrm": 62,
  "osrs-spiritualranger": 63,
  "osrs-dustdevil": 65,
  "osrs-fossilwyvern": 66,
  "osrs-spiritualwarrior": 68,
  "osrs-kurask": 70,
  "osrs-skeletalwyvern": 72,
  "osrs-gargoyle": 75,
  "osrs-brutalblackdragon": 77,
  "osrs-nechryael": 80,
  "osrs-spiritualmage": 83,
  "osrs-drake": 84,
  "osrs-abyssal": 85,
  "osrs-cavekraken": 87,
  "osrs-darkbeast": 90,
  "osrs-araxyte": 92,
  "osrs-smokedevil": 93,
  "osrs-hydra": 95,
  "rs3-banshee": 15,
  "rs3-bloodveld": 50,
  "rs3-jelly": 52,
  "rs3-turoth": 55,
  "rs3-spectre": 60,
  "rs3-dustdevil": 65,
  "rs3-kurask": 70,
  "rs3-gargoyle": 75,
  "rs3-aquanite": 78,
  "rs3-nechryael": 80,
  "rs3-crystalshapeshifter": 80,
  "rs3-rorarius": 81,
  "rs3-gladius": 81,
  "rs3-capsarius": 81,
  "rs3-scutarius": 81,
  "rs3-abyssal": 85,
  "rs3-darkbeast": 90,
  "rs3-edimmu": 90,
  "rs3-airut": 92,
  "rs3-icestrykewyrm": 93,
  "rs3-lavastrykewyrm": 94,
  "rs3-ganodermic": 95,
  "rs3-dragonstonedragon": 95,
  "rs3-ripper": 96,
  "rs3-camel": 96,
  "rs3-livingwyvern": 96,
  "rs3-acheronmammoth": 96,
  "rs3-onyxdragon": 98,
  "rs3-corruptedworker": 103,
  "rs3-hydrixdragon": 101,
  "rs3-junglestryke": 73,
  "rs3-desertstryke": 77,
  "rs3-muspah": 76,
  "rs3-nihil": 76,
  "rs3-glacor": 84,
  "rs3-soulgazer": 99,
  "rs3-abyssalsavage": 95,
  "rs3-abyssallord": 115,
};

export function monsterTaskLine(row: Monster) {
  if (!row.slayer) return "Not a slayer assignment. Learn the room, then leave.";
  const note = NOTES[row.id];
  if (note?.masters) return note.masters;
  return row.edition === "OSRS"
    ? "Assigned by Old School slayer masters (Chaeldar through Duradel, and Konar). The live page lists who."
    : "Assigned by RuneScape slayer masters. The live page lists who.";
}

export function monsterHuntLine(row: Monster) {
  const note = NOTES[row.id];
  if (note?.style) return `${note.style} ${row.hunt}`.trim();
  return row.hunt;
}

export function monsterKillLine(row: Monster) {
  const gameWiki = row.edition === "OSRS" ? "Old School wiki" : "RuneScape wiki";
  return [
    `A kill ends when ${row.name.toLowerCase()} drops. Walk the room if you pulled extras. Reset at the door when the task is done.`,
    "Wrong prayer or the wrong tile is the wipe. That is the whole file.",
    row.edition === "OSRS"
      ? "Do not treat a slayer floor as a raid invocation."
      : "Do not treat this as an enrage boss. Those sheets live under Bosses.",
    `Counts, drops, and the living method: the ${gameWiki} for this hour.`,
  ].join(" ");
}

export function monsterWatchLine(row: Monster) {
  return NOTES[row.id]?.watch ?? row.watch ?? "Task-only doors, face covers, and cannon-blocks are on the live page. Confirm on the wiki.";
}

export function monsterSlayerLink(row: Monster) {
  return NOTES[row.id]?.slayerWiki;
}

export function monsterById(id: string) {
  return MONSTERS.find((row) => row.id === id);
}
