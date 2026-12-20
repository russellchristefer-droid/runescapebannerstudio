import { godWash } from "./gods";
import type { God } from "./locations";

export function bossWash(id: string, god?: God | string) {
  const key = id.toLowerCase();
  if (key.includes("inferno") || key.includes("zuk")) return "#2a1410";
  if (key.includes("colosseum")) return "#2a2010";
  if (key.includes("tob") || key.includes("maiden") || key.includes("verzik")) return "#2a1218";
  if (key.includes("cox") || key.includes("olm")) return "#1c2418";
  if (key.includes("toa") || key.includes("warden")) return "#2a2010";
  if (key.includes("kbd") || key.includes("vetion") || key.includes("callisto") || key.includes("venenatis")) return "#241810";
  if (god) return godWash(god);
  return "#1c1812";
}

export type BossNote = {
  id: string;
  title: string;
  edition: "OSRS" | "RS3";
  role: string;
  style: string;
  pray: string;
  start: string[];
  kit: string[];
  route: string[];
  method: string[];
  wipe?: string;
  wiki?: string;
};

export function bossWiki(note: BossNote) {
  if (note.wiki) return note.wiki;
  const page = note.title.replace(/ /g, "_");
  return note.edition === "OSRS"
    ? `https://oldschool.runescape.wiki/w/${page}`
    : `https://runescape.wiki/w/${page}`;
}

export function bossStrategy(note: BossNote) {
  const live = bossWiki(note);
  if (note.edition === "OSRS") return `${live}/Strategies`;
  return live;
}

export function bossPvme(note: BossNote) {
  if (note.edition !== "RS3") return null;
  return "https://pvme.io/";
}

export function bossWipe(note: BossNote) {
  return note.wipe ?? note.method[0] ?? "Confirm the wipe on the wiki for this hour.";
}

function brief(
  id: string,
  title: string,
  edition: "OSRS" | "RS3",
  role: string,
  wipe: string,
  wiki: string,
): BossNote {
  return {
    id,
    title,
    edition,
    role,
    style: "Confirm the live style on the wiki.",
    pray: "Confirm the prayer on the wiki for this hour.",
    start: ["The wiki keeps the door."],
    kit: ["What the live page lists."],
    route: ["Wiki for the hour."],
    method: ["This card is the name. The wiki keeps the method."],
    wipe,
    wiki,
  };
}

const EXTRA_NOTES: Record<string, BossNote> = {
  barrows: {
    id: "barrows",
    title: "Barrows",
    edition: "OSRS",
    role: "Six brothers, one chest",
    style: "Magic or melee. Pray the brother you are on.",
    pray: "Ahrim: Protect Magic. Karil: Protect Missiles. The four melee brothers: Protect Melee.",
    start: [
      "Morytania. Spade, food, prayer potions. Mort'ton teleport or the fairy ring.",
      "Kill the brothers in any order. The tunnel is the last room.",
    ],
    kit: [
      "Trident or the live mage weapon. Rune or better armour. Prayer potions.",
      "Leave the scythe for later. This is a learning chest.",
    ],
    route: [
      "Six mounds. Kill the brother, open the chest in the tunnel, run.",
      "Do not stand in the tunnel while a brother is still up outside.",
    ],
    method: [
      "Pray the style the brother uses. One wrong prayer is a wipe on the early trips.",
      "The chest is the reward. The brothers are the door.",
    ],
    wipe: "A brother you prayed the wrong style for.",
    wiki: "https://oldschool.runescape.wiki/w/Barrows",
  },
  dks: {
    id: "dks",
    title: "Dagannoth Kings",
    edition: "OSRS",
    role: "Three kings, one cave",
    style: "All three. Rex is melee, Prime is mage, Supreme is ranged.",
    pray: "Rex: Protect Melee. Prime: Protect Magic. Supreme: Protect Missiles. Switch when the spin starts.",
    start: [
      "Waterbirth Island. Fremennik trials done. Rock crabs on the way.",
      "Bring a style for each king or a hybrid.",
    ],
    kit: [
      "Whip or the live melee. Trident. Blowpipe or the live ranged.",
      "Prayer potions. Food. Leave the scythe for the spin practice.",
    ],
    route: [
      "Rex first if you are learning. Then Prime. Supreme last.",
      "Do not pile all three. One spin you did not pray is the wipe.",
    ],
    method: [
      "The cave is the fight. The kings are the styles. Switch before the spin lands.",
    ],
    wipe: "A spin you did not pray, or a king you left on the pile.",
    wiki: "https://oldschool.runescape.wiki/w/Dagannoth_Kings",
  },
  wintertodt: {
    id: "wintertodt",
    title: "Wintertodt",
    edition: "OSRS",
    role: "Firemaking boss",
    style: "Skilling. Firemaking is the bar.",
    pray: "None. Warm clothing and food.",
    start: [
      "Northern Tundras of Kourend. Warm clothing or the pyro outfit.",
      "Food or the bruma torch method. The wiki keeps the current meta.",
    ],
    kit: [
      "Warm clothing. Tinderbox. Food or cakes. Leave the combat gear home.",
    ],
    route: [
      "Light the braziers. Feed them. Repair when they break.",
      "Do not stand in the cold when the health is low.",
    ],
    method: [
      "This is a firemaking exam. The points are the reward. The cold is the wipe.",
    ],
    wipe: "A brazier you left, or cold you did not eat through.",
    wiki: "https://oldschool.runescape.wiki/w/Wintertodt",
  },
  tempoross: {
    id: "tempoross",
    title: "Tempoross",
    edition: "OSRS",
    role: "Fishing boss",
    style: "Skilling. Fishing is the bar.",
    pray: "None. The fires and the waves are the damage.",
    start: [
      "The fishing platform. Harpoon or the live tool. Rope and hammer.",
      "The wiki keeps the current solo or group method.",
    ],
    kit: [
      "Fishing tool. Rope. Hammer. Food if you are learning.",
    ],
    route: [
      "Fish the pools. Load the cannons. Put out the fires.",
      "Do not stand in the wave when the energy is high.",
    ],
    method: [
      "This is a fishing exam. The points are the reward. The fires and the wave are the wipe.",
    ],
    wipe: "A fire you left, or a wave you stood in.",
    wiki: "https://oldschool.runescape.wiki/w/Tempoross",
  },
  zalcano: {
    id: "zalcano",
    title: "Zalcano",
    edition: "OSRS",
    role: "Mining boss",
    style: "Skilling. Mining and smithing.",
    pray: "None. The rocks and the glow are the damage.",
    start: [
      "Prifddinas. Song of the Elves done. Pickaxe and the live tool.",
      "The wiki keeps the current method.",
    ],
    kit: [
      "Pickaxe. The tool the page lists. Food if you are learning.",
    ],
    route: [
      "Mine the rocks. Throw them. Avoid the glow.",
      "Do not stand in the damage tiles.",
    ],
    method: [
      "This is a mining exam. The points are the reward. The rocks and the glow are the wipe.",
    ],
    wipe: "A rock you did not throw, or a glow you stood in.",
    wiki: "https://oldschool.runescape.wiki/w/Zalcano",
  },
  skotizo: {
    id: "skotizo",
    title: "Skotizo",
    edition: "OSRS",
    role: "Catacombs altar",
    style: "Melee or the live style.",
    pray: "Protect Melee. The altars are the mechanic.",
    start: [
      "Catacombs of Kourend. Dark totem pieces. The altar is the fight.",
    ],
    kit: [
      "Arclight or the live weapon. Food. Prayer potions.",
    ],
    route: [
      "Kill the altars. Then the boss. Do not leave an altar up.",
    ],
    method: [
      "The altars are the door. Skotizo is the chest. One altar left is the wipe.",
    ],
    wipe: "An altar you left up.",
    wiki: "https://oldschool.runescape.wiki/w/Skotizo",
  },
  hespori: {
    id: "hespori",
    title: "Hespori",
    edition: "OSRS",
    role: "Farming boss",
    style: "Any. The flowers are the mechanic.",
    pray: "Protect the style the page lists.",
    start: [
      "The farming guild. A seed. The patch is the door.",
    ],
    kit: [
      "The weapon you train with. Food. The seed.",
    ],
    route: [
      "Plant the seed. Fight the plant. Walk the flowers.",
    ],
    method: [
      "This is a farming exam. The seed is the reward. The flowers are the wipe.",
    ],
    wipe: "A flower you did not walk.",
    wiki: "https://oldschool.runescape.wiki/w/Hespori",
  },
  galvek: {
    id: "galvek",
    title: "Galvek",
    edition: "OSRS",
    role: "Dragon Slayer II",
    style: "All three. Phase by phase.",
    pray: "Phase by phase. Confirm the order on the wiki.",
    start: [
      "Dragon Slayer II. The island. Antifire.",
    ],
    kit: [
      "Antifire. The styles the page lists. Food. Prayer potions.",
    ],
    route: [
      "Phase by phase. Do not stay on the wrong style.",
    ],
    method: [
      "This is a quest boss with phases. The wiki keeps the order. One wrong phase is the wipe.",
    ],
    wipe: "A phase you stayed in the wrong style for.",
    wiki: "https://oldschool.runescape.wiki/w/Galvek",
  },
  phosani: {
    id: "phosani",
    title: "Phosani's Nightmare",
    edition: "OSRS",
    role: "Solo nightmare",
    style: "Melee or the live style.",
    pray: "Protect the style. The parasites are the mechanic.",
    start: [
      "The nightmare lair. The solo version. Supplies for a long fight.",
    ],
    kit: [
      "The weapon the page lists. Food. Prayer potions. The parasites are the tax.",
    ],
    route: [
      "Kill the parasites. Then the boss. Do not ignore them.",
    ],
    method: [
      "This is the solo version. The parasites are the door. One ignored is the wipe.",
    ],
    wipe: "A parasite you ignored.",
    wiki: "https://oldschool.runescape.wiki/w/Phosani%27s_Nightmare",
  },
  moons: {
    id: "moons",
    title: "Moons of Peril",
    edition: "OSRS",
    role: "Three moons, one chest",
    style: "All three. One moon per style.",
    pray: "Blood: Protect Melee. Blue: Protect Magic. Eclipse: Protect Missiles. Confirm on the wiki.",
    start: [
      "Varlamore. The temples. Supplies for three fights.",
    ],
    kit: [
      "The styles the page lists. Food. Prayer potions.",
    ],
    route: [
      "Three temples. One moon each. The chest is the reward.",
    ],
    method: [
      "Three moons. Three styles. One wrong prayer is the wipe on the early trips.",
    ],
    wipe: "A moon you treated as the wrong style.",
    wiki: "https://oldschool.runescape.wiki/w/Moons_of_Peril",
  },
  obor: brief("obor", "Obor", "OSRS", "Free hill-giant boss", "A rock you stood under.", "https://oldschool.runescape.wiki/w/Obor"),
  fragment: {
    id: "fragment",
    title: "Fragment of Seren",
    edition: "OSRS",
    role: "Song of the Elves",
    style: "Magic or the live style.",
    pray: "Protect the style the page lists. The special is the mechanic.",
    start: [
      "Song of the Elves. Prifddinas. The chamber.",
    ],
    kit: [
      "The weapon the page lists. Food. Prayer potions.",
    ],
    route: [
      "Walk the special. Do not stand in it.",
    ],
    method: [
      "This is a quest boss. The wiki keeps the special. One missed walk is the wipe.",
    ],
    wipe: "A special you did not walk.",
    wiki: "https://oldschool.runescape.wiki/w/Fragment_of_Seren",
  },
  amascut: {
    id: "amascut",
    title: "Amascut, the Devourer",
    edition: "RS3",
    role: "Enrage boss",
    style: "The live style. Enrage changes the fight.",
    pray: "Soul Split. Deflect the style the page lists.",
    start: [
      "The desert. The temple. Enrage is the bar.",
    ],
    kit: [
      "Best gear for the style. Supplies for the enrage.",
    ],
    route: [
      "Phase by phase. Enrage adds mechanics. Confirm on the wiki.",
    ],
    method: [
      "This is an enrage boss. The wiki keeps the phases. One missed mechanic is the wipe.",
    ],
    wipe: "An enrage mechanic you treated as the last phase.",
    wiki: "https://runescape.wiki/w/Amascut,_the_Devourer",
  },
  seiryu: {
    id: "seiryu",
    title: "Seiryu the Azure Serpent",
    edition: "RS3",
    role: "Elite Dungeon 1",
    style: "The live style.",
    pray: "Soul Split. Deflect the breath.",
    start: [
      "Elite Dungeon 1. The temple. The crystals are the mechanic.",
    ],
    kit: [
      "Best gear. Supplies. The crystals are the door.",
    ],
    route: [
      "Clear the crystals. Walk the breath. Do not leave a crystal up.",
    ],
    method: [
      "This is an elite dungeon boss. The crystals are the tax. One left is the wipe.",
    ],
    wipe: "A crystal you left, or a breath you stood in.",
    wiki: "https://runescape.wiki/w/Seiryu",
  },
  bsd: {
    id: "bsd",
    title: "Black Stone Dragon",
    edition: "RS3",
    role: "Elite Dungeon 2",
    style: "The live style.",
    pray: "Soul Split. Deflect the shadow and the breath.",
    start: [
      "Elite Dungeon 2. Anachronia. The shadow is the mechanic.",
    ],
    kit: [
      "Best gear. Supplies. Antifire if the page lists it.",
    ],
    route: [
      "Walk the shadow. Walk the breath. Do not stand in either.",
    ],
    method: [
      "This is an elite dungeon boss. The shadow and the breath are the tax.",
    ],
    wipe: "A shadow or a breath you stood in.",
    wiki: "https://runescape.wiki/w/Black_stone_dragon",
  },
  furies: {
    id: "furies",
    title: "Twin Furies",
    edition: "RS3",
    role: "Heart of Gielinor",
    style: "The live style.",
    pray: "Soul Split. Deflect the style the page lists.",
    start: [
      "Heart of Gielinor. The corner. Two furies.",
    ],
    kit: [
      "Best gear. Supplies. The two are the fight.",
    ],
    route: [
      "Kill one, then the other. Do not treat them as the same.",
    ],
    method: [
      "Two furies. Two mechanics. One wrong target is the wipe.",
    ],
    wipe: "A fury you treated as the other.",
    wiki: "https://runescape.wiki/w/Twin_Furies",
  },
  revmale: brief("revmale", "Revenant maledictus", "OSRS", "Wilderness revenant", "A skull, or a player on the walk in.", "https://oldschool.runescape.wiki/w/Revenant_maledictus"),
  gryphon: brief("gryphon", "Shellbane gryphon", "OSRS", "Slayer boss", "A style the live page names. Confirm it.", "https://oldschool.runescape.wiki/w/Shellbane_gryphon"),
  crab: brief("crab", "Gemstone Crab", "OSRS", "World boss", "A gem phase you treated as a normal hit.", "https://oldschool.runescape.wiki/w/Gemstone_Crab"),
  maggot: brief("maggot", "Maggot King", "OSRS", "Instanced boss", "A mechanic the live page names. Confirm it.", "https://oldschool.runescape.wiki/w/Maggot_King"),
  madangel: brief("madangel", "Mad Angel", "OSRS", "Instanced boss", "A mechanic the live page names. Confirm it.", "https://oldschool.runescape.wiki/w/Mad_Angel"),
  osrsaraxxor: brief("osrsaraxxor", "Araxxor", "OSRS", "Slayer boss", "An acid tile, or a spider you left up.", "https://oldschool.runescape.wiki/w/Araxxor"),
  deranged: brief("deranged", "Deranged Archaeologist", "OSRS", "Fossil Island", "A special you stood in.", "https://oldschool.runescape.wiki/w/Deranged_Archaeologist"),
  archive: brief("archive", "The Fractured Archive", "OSRS", "Raid · Chasm of Tears", "A room you treated as the last one.", "https://oldschool.runescape.wiki/w/The_Fractured_Archive"),
  wrathmaw: brief("wrathmaw", "Wrathmaw", "OSRS", "Wyrm boss", "A telegraph you did not walk.", "https://oldschool.runescape.wiki/w/Wrathmaw"),
  rs3corp: brief("rs3corp", "Corporeal Beast", "RS3", "Cave boss", "A core you did not clear.", "https://runescape.wiki/w/Corporeal_Beast"),
  rs3dks: brief("rs3dks", "Dagannoth Kings", "RS3", "Three kings", "A spin you did not pray.", "https://runescape.wiki/w/Dagannoth_Kings"),
  rot6: brief("rot6", "Rise of the Six", "RS3", "Barrows team", "A brother you left on the wrong player.", "https://runescape.wiki/w/The_Barrows:_Rise_of_the_Six"),
  magister: brief("magister", "The Magister", "RS3", "Sophanem dungeon", "A mechanic the live page names. Confirm it.", "https://runescape.wiki/w/The_Magister"),
  hermod: brief("hermod", "Hermod, the Spirit of War", "RS3", "Rasial's hall", "A spirit you left up.", "https://runescape.wiki/w/Hermod,_the_Spirit_of_War"),
  nakatra: brief("nakatra", "Nakatra, Devourer Eternal", "RS3", "Sanctum", "An enrage call you missed.", "https://runescape.wiki/w/Nakatra"),
  ivar: brief("ivar", "Ivar, King of Bones", "RS3", "2026 boss", "A mechanic the live page names. Confirm it.", "https://runescape.wiki/w/Ivar,_King_of_Bones"),
  silverquill: brief("silverquill", "Silverquill, the Dreadhog", "RS3", "2026 boss", "A mechanic the live page names. Confirm it.", "https://runescape.wiki/w/Silverquill"),
  mhekar: brief("mhekar", "Flesh-hatcher Mhekarnahz", "RS3", "2025 boss", "A hatch you left up.", "https://runescape.wiki/w/Flesh-hatcher_Mhekarnahz"),
  ghrazi: brief("ghrazi", "The Ghrazi Blood Knights", "RS3", "2026 duo", "A knight you treated as the other.", "https://runescape.wiki/w/The_Ghrazi_Blood_Knights"),
  gate: brief("gate", "The Gate of Elidinis", "RS3", "Skilling boss", "A node you left, or a timer you ignored.", "https://runescape.wiki/w/The_Gate_of_Elidinis"),
  zemvork: brief("zemvork", "Zemouregal & Vorkath", "RS3", "Fort Forinthry", "A phase you stayed on the wrong target for.", "https://runescape.wiki/w/Zemouregal_%26_Vorkath"),
  masuta: brief("masuta", "Masuta the Ascended", "RS3", "Elite Dungeon 1", "A wave you stood in.", "https://runescape.wiki/w/Masuta_the_Ascended"),
  crassian: brief("crassian", "Crassian Leviathan", "RS3", "Elite Dungeon 2", "A tentacle or a breath you stood in.", "https://runescape.wiki/w/Crassian_Leviathan"),
  verak: brief("verak", "Verak Lith", "RS3", "Elite Dungeon 3", "A mechanic the live page names. Confirm it.", "https://runescape.wiki/w/Verak_Lith"),
  taraket: brief("taraket", "Taraket the Necromancer", "RS3", "Elite Dungeon 3", "A summon you left up.", "https://runescape.wiki/w/Taraket_the_Necromancer"),
  astellarn: brief("astellarn", "Astellarn", "RS3", "Elite Dungeon 2", "A mechanic the live page names. Confirm it.", "https://runescape.wiki/w/Astellarn"),
  osseous: brief("osseous", "Osseous", "RS3", "Rex Matriarch", "A matriarch mechanic you treated as Rex.", "https://runescape.wiki/w/Osseous"),
  rexmat: brief("rexmat", "Rex Matriarchs", "RS3", "Anachronia", "A matriarch you treated as a king.", "https://runescape.wiki/w/Rex_Matriarchs"),
  sanctguard: brief("sanctguard", "The Sanctum Guardian", "RS3", "Sanctum of Rebirth", "A guardian you treated as the last room.", "https://runescape.wiki/w/The_Sanctum_Guardian"),
  kezalam: brief("kezalam", "Kezalam, the Wanderer", "RS3", "Wanderer", "A mechanic the live page names. Confirm it.", "https://runescape.wiki/w/Kezalam"),
  vermyx: brief("vermyx", "Vermyx, Brood Mother", "RS3", "Brood", "A brood you left up.", "https://runescape.wiki/w/Vermyx"),
  legiones: brief("legiones", "Legiones", "RS3", "Ascension", "A legio you treated as the last one.", "https://runescape.wiki/w/Legiones"),
};

export const BOSS_NOTES: Record<string, BossNote> = {
  toa: {
    id: "toa",
    title: "Tombs of Amascut",
    edition: "OSRS",
    role: "Raid · 1–8",
    style: "All three. Yellow Keris on path bosses. Wardens take the skull he is charging.",
    pray: "Room by room. Akkha: the style he just used. Zebak: missiles, then mage on the roar. Wardens: the charging skull.",
    start: [
      "You already know the lobby. 0 invocation until every room has a name.",
      "Solo or a quiet two. A 300 with no room notes is a bank tax.",
      "Two wipes on the same mechanic: that room is the night. Next pull waits.",
    ],
    kit: [
      "Learner: swamp trident, blowpipe, bandos or blessed, yellow Keris, lightbearer if it is already in the bank.",
      "Desk: Tumeken's shadow or sang, masori / ancestral swaps, saturated heart, thralls.",
      "Stamina and restore before Wardens. Food is a missed tile, not a rotation.",
    ],
    route: [
      "Name the path. Akkha: memory tiles, then the boss. Baba: boulder line, then the monkey. Kephri: dunk dung, swarms down. Zebak: jugs on waves, walk the acid.",
      "Wardens: tiles, then the core. Last phase walks the slam. A charged skull is a leave.",
      "Kephri dung and Zebak waves end more raids than Wardens HP.",
    ],
    method: [
      "One invocation rack after a clean raid. A clean 50 teaches more than a wipe 200.",
      "One talker. Time the raid. Cut one minute, not five.",
    ],
    wipe: "Kephri dung still on the floor, or a Zebak wave nobody jugged. Wardens is the exam you sit after you pass the rooms.",
    wiki: "https://oldschool.runescape.wiki/w/Tombs_of_Amascut",
  },
  vorkath: {
    id: "vorkath",
    title: "Vorkath",
    edition: "OSRS",
    role: "Solo slayer / money",
    style: "Ranged (Zaryte, tbow, blowpipe) or melee lance. Pick one. Stay on it for the trip.",
    pray: "Protect Missiles plus Rigour or Piety. Walk the pink fireball. Never tank it.",
    start: [
      "Super antifire plus a dragonfire ward. Salve (ei) if it is already on the neck.",
      "Six autos, then the special. Acid or spawn — count it, do not guess it.",
      "Bank the trip with two deaths already in the plan. Pools before kills/hr.",
    ],
    kit: [
      "Learner: void or blessed, blowpipe or rune cbow, ruby then diamond, extended antifire.",
      "Desk: masori, Zaryte or tbow, slayer staff for Crumble, divine ranging.",
    ],
    route: [
      "Pool, bank, boat. Spec the first grounded hits.",
      "Acid: one straight line, one-tile path. The pool is not a panic click.",
      "Spawn: Crumble Undead or a golden pool before the next fireball. Resume the six-count.",
    ],
    method: [
      "Woox walk is extra kills after the six-count is muscle. It is not hour one.",
      "A death on acid is a count error. Slow the next kill. Speed comes back.",
    ],
  },
  tob: {
    id: "tob",
    title: "Theatre of Blood",
    edition: "OSRS",
    role: "Raid · 3–5",
    style: "Scythe is the room. Range and mage for Maiden nylos and Xarpus. Hasta plus void still clears Entry.",
    pray: "Maiden mage. Bloat missiles, walk the stomp. Nylos mix. Sotetseg mage. Xarpus range. Verzik mix — call the swap.",
    start: [
      "You already know the lobby. Entry until Maiden crabs are a call, not a surprise.",
      "One new seat per raid. Notes after the room, not mid-cast.",
    ],
    kit: [
      "Learner: hasta or whip, trident, blowpipe, avernic if it is already in the bank.",
      "Desk: scythe, tbow, sang, avernic, justiciar only if you are the Verzik tank.",
    ],
    route: [
      "Five rooms, then Verzik. Maiden crabs die on their side. A leak is her heal. That is the first room.",
      "Bloat sleeps, then stomps. Walk the stomp. Planted feet are the wipe.",
      "Nylos: the pillar you were given. A missed pillar dumps the room on the team.",
      "Sotetseg: one maze voice. Wrong tile is a death.",
      "Xarpus: poison splash on the walk, range when he is exposed.",
      "Verzik P1 is crabs. P2 is yellow — leave the tile. P3 is tornadoes and one talker.",
    ],
    method: [
      "A 4:30 Maiden does not save a 12-minute Verzik. Film the seat.",
      "Hard mode is another night. First purple stays on Entry.",
    ],
    wipe: "A Maiden crab on the wrong side, or a Sotetseg maze tile nobody called.",
    wiki: "https://oldschool.runescape.wiki/w/Theatre_of_Blood",
  },
  corp: {
    id: "corp",
    title: "Corporeal Beast",
    edition: "OSRS",
    role: "Mass or 2–6 spear",
    style: "Spears only for a real split. Everything else feeds the core.",
    pray: "Protect Mage if you are on the dark core. Protect Melee on the stomp if you are stacked.",
    start: [
      "Games necklace. Do not walk from the ditch with a spear out.",
      "No spear: you are a core soak. Say that before the pull.",
    ],
    kit: [
      "Learner: hasta if you must. Zamorakian / dragon hunter lance is the ticket.",
      "Desk: crystal halberd specs, slayer helm on task, divine super combat.",
    ],
    route: [
      "Stack the core. A dark core left on one person is the wipe.",
      "Stomp: step out, then back in. A sigil drop is not a reason to stand middle.",
    ],
    method: [
      "Mass is a lottery. Spear teams are a job. Name which night this is.",
    ],
  },
  nex: {
    id: "nex",
    title: "Nex",
    edition: "OSRS",
    role: "5-man or mass",
    style: "Magic on smoke and Zaros. Range or mage on shadow. Melee on blood if the team called it.",
    pray: "Smoke mage. Shadow missiles. Blood mage. Ice mage. Zaros: the auto she is using.",
    start: [
      "Four wings as a list: smoke, shadow, blood, ice, then Zaros.",
      "Blood siphon is not a first-night seat.",
    ],
    kit: [
      "Learner: trident, blessed, one tank piece.",
      "Desk: ancestral, sang or shadow, tbow for shadow if the team uses it.",
    ],
    route: [
      "Smoke: clear minions, walk the cough. Shadow: off the line. Blood: leave the siphon. Ice: break icicles. Zaros: pray the auto.",
    ],
    method: [
      "A 5-man with a caller beats a 20-man with no plan. One VOD per wing.",
    ],
  },
  zulrah: {
    id: "zulrah",
    title: "Zulrah",
    edition: "OSRS",
    role: "Solo",
    style: "Mage and range. Swap on the colour, not on HP.",
    pray: "Green: missiles. Red: mage. Blue: mage. Jad: the hit that is about to land.",
    start: [
      "Pin a rotation. First ten kills are the rotation. The boss is later.",
      "Diary cape or scroll for the boat. Fairy ring every death is wasted time.",
    ],
    kit: [
      "Learner: trident, blowpipe, void or ahrim / blessed swaps.",
      "Desk: ancestral, sang or shadow, tbow, toxic blowpipe for green.",
    ],
    route: [
      "Stand the tile that rotation marked. Jad: prayer first, click second.",
      "Snakelings: kill or ignore on the note you brought. No third plan mid-kill.",
    ],
    method: [
      "Kill time drops when the rotation is memory. Film one kill. Fix one tile.",
    ],
  },
  inferno: {
    id: "inferno",
    title: "The Inferno",
    edition: "OSRS",
    role: "Solo cape",
    style: "Range camp. Mage on blobs and Jad. Zuk is a prayer exam.",
    pray: "Every tick is an overhead. Zuk: the shield setter plus the Jad healers.",
    start: [
      "You already know the lobby. Fight Caves until Jad is boring. Inferno is the second exam.",
      "Nibbler pathing in a dummy world or a guide that uses the spawn set you will see.",
    ],
    kit: [
      "First cape: bowfa or tbow, ancestral, sang, justiciar optional, 3–4 brews you can count.",
      "Desk: tbow, ancestral, lightbearer, the exact bag you practiced.",
    ],
    route: [
      "Waves: solve the stack in front of you. Wave 12 is not Zuk.",
      "Jad: healers one at a time. Zuk: set, walk, Jad, healers, set again.",
    ],
    method: [
      "A 60-wave attempt with notes beats ten 20-wave panics. Write the wipe. Change one thing.",
    ],
    wipe: "A blob you stacked on a ranger you left alive. Zuk Jad healers into the next set is how a cape becomes a story.",
    wiki: "https://oldschool.runescape.wiki/w/Inferno",
  },
  nightmare: {
    id: "nightmare",
    title: "The Nightmare",
    edition: "OSRS",
    role: "Mass or small team",
    style: "Melee on the boss. Range the totems. Mage the parasites if that is the seat.",
    pray: "The attack she is using. Husk: the style of the husk.",
    start: [
      "Mass first so every special has a name before you own the room.",
      "Phosani is another exam. Not first night.",
    ],
    kit: [
      "Learner: hasta, blowpipe for totems.",
      "Desk: scythe, tbow, the parasite mage switch.",
    ],
    route: [
      "Spores: walk. Husks: pray. Totems: charge, then the boss. Parasites: the seat that owns them clicks them.",
    ],
    method: [
      "Small team is a totem job. Mass is a prayer job. Name which night this is.",
    ],
  },
  graardor: {
    id: "graardor",
    title: "General Graardor",
    edition: "OSRS",
    role: "Duo or trio GWD",
    style: "Melee. Range only if the tank asked for it.",
    pray: "Protect Melee on Graardor. Switch for the minions when they are on you.",
    start: [
      "Kc first. Five kc and a scythe screenshot is still five kc.",
      "Tank tile is a contract. Do not stand it unless you are the tank.",
    ],
    kit: [
      "Learner: bandos, hasta, super combats.",
      "Desk: scythe, inquisitor if it is already in the bank, blood fury.",
    ],
    route: [
      "Minions then boss, or the order the tank called. No third order.",
    ],
    method: [
      "A trip is kc plus a door. Loot talk is after the last kill.",
    ],
  },
  kree: {
    id: "kree",
    title: "Kree'arra",
    edition: "OSRS",
    role: "Duo or trio GWD",
    style: "Ranged. Magic only if the team brought it on purpose.",
    pray: "Protect Missiles. Switch for the melee minion if it is on you.",
    start: [
      "Kc. Armadyl is a knockback room. Stand the tiles the tank uses.",
    ],
    kit: [
      "Learner: blessed, bowfa or crossbow.",
      "Desk: masori, tbow, anguish.",
    ],
    route: [
      "Do not stand under Kree. Minions on the call.",
    ],
    method: [
      "Knockback deaths are tile errors. Slow the next kill.",
    ],
  },
  muspah: {
    id: "muspah",
    title: "Phantom Muspah",
    edition: "OSRS",
    role: "Solo DT2",
    style: "Ranged on the body. Mage or melee on the prayer-shield phase.",
    pray: "Protect the style it is using. Walk the spike.",
    start: [
      "Ghorrock after DT2. Three forms as a list before you chase a time.",
    ],
    kit: [
      "Learner: bowfa, trident, a melee swap.",
      "Desk: tbow, shadow or sang, scythe on the last form if that is the note.",
    ],
    route: [
      "Spikes: walk. Shield: swap style. Teleport smash: step out.",
    ],
    method: [
      "A death on spikes is a walk error. Film one kill.",
    ],
  },
  hydra: {
    id: "hydra",
    title: "Alchemical Hydra",
    edition: "OSRS",
    role: "Solo slayer",
    style: "Ranged. The colour of the vent is the mechanic.",
    pray: "Protect the head that is attacking. Swap on the animation.",
    start: [
      "Konar or slayer task. Off-task first kill if you care about the claw is a different night.",
    ],
    kit: [
      "Learner: blowpipe or bowfa, antipoison.",
      "Desk: tbow, masori, thralls.",
    ],
    route: [
      "Lure to the correct vent. Poison walk. Enrage: keep the prayer swap.",
    ],
    method: [
      "Vent order is the fight. DPS is second.",
    ],
  },
  telos: {
    id: "telos",
    title: "Telos, the Warden",
    edition: "RS3",
    role: "Solo enrage",
    style: "Necromancy is the current desk. Magic and melee still work if that is your log.",
    pray: "Soul Split. Deflect the font style. 100%+ is a prayer exam.",
    start: [
      "0–100% until fonts and anima are boring. A 200% VOD is not this pull.",
      "War's Retreat. One preset. One familiar. Write the % on screen.",
    ],
    kit: [
      "Learner: best necro or mage you own, vuln bomb, a stun that lands.",
      "Desk: the PvME page for this hour. Do not mix three discords.",
    ],
    route: [
      "Three phases at every enrage. Fonts are the wipe: matching colour, or the room ends you.",
      "Anima is spent on purpose. Dumping it late is how a clean first minute still dies.",
      "Gogoa’l is a walk. Tendrils are a cut. Do not eat both at once.",
      "Hold Soul Split. Deflect the style the current font is teaching.",
      "At 100% the rooms keep their names and lose their time.",
      "At 200%+ one missed font is the kill. Add % only after two clean kills.",
    ],
    method: [
      "Add 25% after two clean kills. A wipe streak is a note problem.",
    ],
    wipe: "Wrong font colour. The room ends the pull. The HP bar is commentary.",
    wiki: "https://runescape.wiki/w/Telos,_the_Warden",
  },
  raksha: {
    id: "raksha",
    title: "Raksha",
    edition: "RS3",
    role: "Solo or duo",
    style: "Magic or necro. Poison and shadow walks.",
    pray: "Soul Split. Deflect mage on the beam.",
    start: [
      "Anachronia. Poison pools have names before you chase a time.",
    ],
    kit: [
      "Learner: best mage, poison purge if you use it.",
      "Desk: PvME necro or mage page.",
    ],
    route: [
      "Pools: walk. Shadow: the tile. P4: do not channel into a beam.",
    ],
    method: [
      "A pool death is a walk error. Slow the next kill.",
    ],
  },
  vorago: {
    id: "vorago",
    title: "Vorago",
    edition: "RS3",
    role: "5–10 man borehole",
    style: "Team sheet. Usually melee bombs and a mage.",
    pray: "Soul Split. Deflect melee on the smash.",
    start: [
      "Week rotation is public. Read it before you type inv.",
      "Base is not a first-night seat. Watch this week's mechanic.",
    ],
    kit: [
      "What the lead pinned. No surprise scythe if they asked for a bomb.",
    ],
    route: [
      "P5 bleed: stack only on the called tile. One talker. Extra voice on bomb is the wipe.",
    ],
    method: [
      "On time, week note open. Gear flex is not a role.",
    ],
  },
  solak: {
    id: "solak",
    title: "Solak",
    edition: "RS3",
    role: "7-man",
    style: "Base and bombs melee. One mage on the core if the sheet says so.",
    pray: "Soul Split. Deflect on the cleanse.",
    start: [
      "Arms and legs die on the call. Do not pad an arm that is already dead.",
    ],
    kit: [
      "Team sheet first. Best melee unless the lead parked you on core.",
    ],
    route: [
      "Mindscape: stand your colour. Blight: cleanse when the base says. One talker in the mindscape.",
    ],
    method: [
      "A quiet 7-man outruns a loud 7-man with better weapons.",
    ],
  },
  glacor: {
    id: "glacor",
    title: "Arch-Glacor",
    edition: "RS3",
    role: "Solo streaks",
    style: "Necro or mage. The mechanic you ticked is the fight.",
    pray: "Soul Split. Deflect the mechanic you enabled.",
    start: [
      "0 mechanic until the kill is clean. Add one mechanic at a time.",
    ],
    kit: [
      "Best necro or mage. The stun you will actually press.",
    ],
    route: [
      "The mechanic you ticked is the fight. Five ticks on a first night is a different exam.",
    ],
    method: [
      "Streaks pay. A wipe on mechanic three is a note you skipped.",
    ],
  },
  rasial: {
    id: "rasial",
    title: "Rasial",
    edition: "RS3",
    role: "Solo necromancy exam",
    style: "Necromancy. This is the necro log.",
    pray: "Soul Split. Deflect the volley.",
    start: [
      "City of Um. Conjure cycle has a name before you chase a time.",
    ],
    kit: [
      "Best necro. The PvME Rasial page for this hour.",
    ],
    route: [
      "Conjures up. Volley is a walk. Living Death does not sit on that volley.",
    ],
    method: [
      "A missed conjure is a reset. The HP bar follows the cycle.",
    ],
    wipe: "Living Death window dropped on a volley. The cycle is the fight.",
    wiki: "https://runescape.wiki/w/Rasial,_the_First_Necromancer",
  },
  araxxor: {
    id: "araxxor",
    title: "Araxxor / Araxxi",
    edition: "RS3",
    role: "Solo or duo",
    style: "The path that is open this week. Melee or range usually.",
    pray: "Soul Split. Deflect the swipe.",
    start: [
      "Week path is public. Acid, minions, or darkness — read which two are open.",
    ],
    kit: [
      "Path kit. Do not bring a mage preset to a melee path.",
    ],
    route: [
      "P1–2 on the path. P3 Araxxi: walk the acid, click the minion if that is the week.",
    ],
    method: [
      "Path knowledge is the money. Enrage later.",
    ],
  },
  kerapac: {
    id: "kerapac",
    title: "Kerapac",
    edition: "RS3",
    role: "Solo or duo",
    style: "Magic or necro.",
    pray: "Soul Split. Deflect mage.",
    start: [
      "Anachronia lab. Time-stop walk before 100% enrage.",
    ],
    kit: [
      "Best mage or necro. A stun that lands.",
    ],
    route: [
      "Clones: the real one. Time-stop: walk. P4: do not channel into a slam.",
    ],
    method: [
      "Add enrage after two clean kills. A slam death is a greed.",
    ],
  },
  qbd: {
    id: "qbd",
    title: "Queen Black Dragon",
    edition: "RS3",
    role: "Solo money / logs",
    style: "Magic or necro. Artifacts in the correct order.",
    pray: "Soul Split. Deflect mage on the fire.",
    start: [
      "Artifacts first. The dragon is a timer around the artifacts.",
    ],
    kit: [
      "Best mage. Super antifire. The four artifacts in inventory order.",
    ],
    route: [
      "Click artifacts on the order you practiced. Walk the fire walls. Kill the coffins if they are up.",
    ],
    method: [
      "A death on artifacts is an order error. Slow the next kill.",
    ],
  },
  zamorakboss: {
    id: "zamorakboss",
    title: "Zamorak, Lord of Chaos",
    edition: "RS3",
    role: "Solo or group enrage",
    style: "Team or solo sheet. Necro and mage are common.",
    pray: "Soul Split. Deflect the current special.",
    start: [
      "Infernal Source. 0–100% until the map is memory.",
    ],
    kit: [
      "PvME page for this hour. Do not mix two discords.",
    ],
    route: [
      "Map first. Specials on the call. High enrage is a prayer exam.",
    ],
    method: [
      "Add 50% after two clean kills. A wipe streak is a map problem.",
    ],
  },
  helwyr: {
    id: "helwyr",
    title: "Helwyr",
    edition: "RS3",
    role: "Duo GWD2",
    style: "Melee or range.",
    pray: "Soul Split. Deflect melee on the leap.",
    start: [
      "Mushrooms and howls. Walk the fungus.",
    ],
    kit: [
      "Best melee or range. One person on the add if it is called.",
    ],
    route: [
      "Howl: walk. Mushrooms: do not stand in them.",
    ],
    method: [
      "GWD2 is practice for the next raid. Treat the walk like one.",
    ],
  },
  vindicta: {
    id: "vindicta",
    title: "Vindicta",
    edition: "RS3",
    role: "Duo GWD2",
    style: "Melee or range.",
    pray: "Soul Split. Deflect melee on the charge.",
    start: [
      "Hurricane: walk out. Do not stand in front of a charge.",
    ],
    kit: [
      "Melee or range camp. Resonate if you brought it.",
    ],
    route: [
      "Dragon phase: kill Gorvek fire, not only the rider.",
    ],
    method: [
      "Charge walk is the trip. The HP bar follows.",
    ],
  },
  cox: {
    id: "cox",
    title: "Chambers of Xeric",
    edition: "OSRS",
    role: "Raid · 1–15",
    style: "All three. Olm: melee left claw, mage right claw, range the head in last phase.",
    pray: "Head: the style he is using. Hands: stay off the wrong claw.",
    start: [
      "Learn one layout. First Olm is not a 15-man.",
      "Points come from rooms, not only the head.",
    ],
    kit: [
      "Learner: hasta, trident, blowpipe, dwh or bgs.",
      "Desk: scythe, shadow or sang, tbow, elder maul.",
    ],
    route: [
      "Clear rooms clean. Olm: spec the mage claw, melee the left, range the head when he stands.",
      "A teleport crystal in the middle of the room is a leave.",
    ],
    method: [
      "A clean trio teaches more than a messy mass. Add scale after Olm is boring.",
    ],
    wipe: "Teleport crystal in the middle, or a claw you hit while praying the head.",
    wiki: "https://oldschool.runescape.wiki/w/Chambers_of_Xeric",
  },
  colosseum: {
    id: "colosseum",
    title: "Fortis Colosseum",
    edition: "OSRS",
    role: "Solo waves then Sol Heredit",
    style: "Melee or the style the modifier asks.",
    pray: "Sol: the overhead he is about to throw. Waves: flick the spawn.",
    start: [
      "Clear waves with one modifier off until Sol is a known fight.",
    ],
    kit: [
      "Learner: hasta or scythe, brews you can count.",
      "Desk: the invos you practiced, not a random stack.",
    ],
    route: [
      "Waves first. Sol: walk the shockwave. Do not eat into a combo.",
    ],
    method: [
      "A cape is a wave exam plus a boss. Notes beat extra food.",
    ],
  },
  duke: {
    id: "duke",
    title: "Duke Sucellus",
    edition: "OSRS",
    role: "Solo DT2",
    style: "Magic or melee. Stun the eyes.",
    pray: "Protect Mage on the volley. Walk the gas.",
    start: [
      "Open the vents. Do not sit in the first gas.",
    ],
    kit: [
      "Best mage or melee. Thralls. Restore for the enrage.",
    ],
    route: [
      "Eyes down, then boss. Enrage: keep moving.",
    ],
    method: [
      "A missed vent is a reset. The HP bar is not the puzzle.",
    ],
  },
  whisperer: {
    id: "whisperer",
    title: "The Whisperer",
    edition: "OSRS",
    role: "Solo DT2",
    style: "Magic. Sanity is the mechanic.",
    pray: "Protect Mage. Walk the silence tiles.",
    start: [
      "Sanity food and a corridor plan. Enrage is not first kill.",
    ],
    kit: [
      "Best mage. Saturated heart. The sanity supplies the wiki lists this hour.",
    ],
    route: [
      "Keep sanity up. Enrage is a tile test.",
    ],
    method: [
      "A wipe on sanity is a supply error. Slow the next kill.",
    ],
  },
  leviathan: {
    id: "leviathan",
    title: "The Leviathan",
    edition: "OSRS",
    role: "Solo DT2",
    style: "Ranged.",
    pray: "Protect Missiles. Walk the tail and the abyss.",
    start: [
      "The path around the arena has a name before you chase a time.",
    ],
    kit: [
      "Bowfa or tbow. Stams.",
    ],
    route: [
      "Abyss: do the path. Do not skip a tile to greed a hit.",
    ],
    method: [
      "Path first. DPS second.",
    ],
  },
  vardorvis: {
    id: "vardorvis",
    title: "Vardorvis",
    edition: "OSRS",
    role: "Solo DT2",
    style: "Melee.",
    pray: "Protect Melee. Walk the axes.",
    start: [
      "Axes are the fight. The boss is the timer.",
    ],
    kit: [
      "Scythe or hasta. Blood fury if you wear it.",
    ],
    route: [
      "Do not stand in an axe line. Enrage: keep the walk.",
    ],
    method: [
      "An axe death is a tile error. Slow the next kill.",
    ],
  },
  gauntlet: {
    id: "gauntlet",
    title: "The Gauntlet",
    edition: "OSRS",
    role: "Solo",
    style: "The weapon you crafted. Hunllef wants the other two styles in rotation.",
    pray: "Pray the style Hunllef is using. Swap on the animation.",
    start: [
      "Perfected weapons and armour before the door. Corrupted is another exam.",
    ],
    kit: [
      "What you built. The door is not a shortcut.",
    ],
    route: [
      "Hunllef: tornado walk, prayer swap, damage the right style.",
    ],
    method: [
      "Prep time is the raid. The boss is the test of the prep.",
    ],
  },
  kril: {
    id: "kril",
    title: "K'ril Tsutsaroth",
    edition: "OSRS",
    role: "Duo or trio GWD",
    style: "Melee. Poison protection.",
    pray: "Protect Melee on K'ril. Switch for minions.",
    start: [
      "Antipoison on. Tank tile in the pin.",
    ],
    kit: [
      "Bandos, hasta or scythe. Super combats.",
    ],
    route: [
      "Minions then boss, or the order the tank called.",
    ],
    method: [
      "Kc before loot talk.",
    ],
  },
  zilyana: {
    id: "zilyana",
    title: "Commander Zilyana",
    edition: "OSRS",
    role: "Duo or trio GWD",
    style: "Melee or range.",
    pray: "Protect Mage on Zilyana.",
    start: [
      "Do not stand the tank's tile. Minion prayer swaps.",
    ],
    kit: [
      "Bandos or arma. The style the tank listed.",
    ],
    route: [
      "Kill the minions that are hitting you.",
    ],
    method: [
      "A trip is kc. Screenshots come after the door.",
    ],
  },
  kq: {
    id: "kq",
    title: "Kalphite Queen",
    edition: "OSRS",
    role: "Solo or duo",
    style: "Form 1 crush or range. Form 2 the other style.",
    pray: "Protect the form she is in.",
    start: [
      "Keris if you have it. Two styles in the bag.",
    ],
    kit: [
      "Crush or range, then the swap. Antipoison.",
    ],
    route: [
      "Form change: swap gear before you greed the last hits.",
    ],
    method: [
      "The second form is a new fight. Treat it like one.",
    ],
  },
  scurrius: {
    id: "scurrius",
    title: "Scurrius",
    edition: "OSRS",
    role: "Solo learner",
    style: "Any. This is a first boss.",
    pray: "Protect Melee. Walk the falling rocks.",
    start: [
      "Varrock sewers. Food you can afford to lose.",
    ],
    kit: [
      "Whatever you train with. Leave the scythe home.",
    ],
    route: [
      "Click the rats if they pile. Walk the debris.",
    ],
    method: [
      "Learn prayer swaps here. The next boss will use them.",
    ],
  },
  cerberus: {
    id: "cerberus",
    title: "Cerberus",
    edition: "OSRS",
    role: "Solo slayer",
    style: "Melee or ranged. Pick one and stay on it.",
    pray: "Protect Magic on the first special if that is the live order. Confirm the three ghosts on the wiki.",
    start: [
      "Taverley hellhound task or the key. Antifire is not this room.",
      "Two deaths already in the plan. Pools before kills/hr.",
    ],
    kit: [
      "Slayer helm on task. Spectre or hasta. Protect item if you brought risk.",
    ],
    route: [
      "Three heads. Walk the lava. Ghosts: pray the style they named.",
      "Do not plant in the middle when the pool drops.",
    ],
    method: [
      "Task first. Off-task is a tax unless the live page still pays.",
    ],
    wipe: "A ghost you did not pray, or a lava tile you stood in.",
    wiki: "https://oldschool.runescape.wiki/w/Cerberus",
  },
  kraken: {
    id: "kraken",
    title: "Kraken",
    edition: "OSRS",
    role: "Solo slayer",
    style: "Magic. Trident or the live equivalent.",
    pray: "Protect Missiles. The tentacles hit first.",
    start: [
      "Cave kraken task. Disturb the large whirlpool last.",
    ],
    kit: [
      "Trident, slayer helm on task, ranging potion if the page still says so.",
    ],
    route: [
      "Tentacles first. Then the boss. Do not idle on a tentacle you left up.",
    ],
    method: [
      "This is not the cove task sheet. Cave kraken stays on Bestiary.",
    ],
    wipe: "A tentacle left alive while you chase the boss.",
    wiki: "https://oldschool.runescape.wiki/w/Kraken",
  },
  kbd: {
    id: "kbd",
    title: "King Black Dragon",
    edition: "OSRS",
    role: "Solo / small team",
    style: "Melee, ranged, or magic. Antifire is the tax.",
    pray: "Protect Magic. Super antifire plus a dragonfire ward.",
    start: [
      "Wilderness lair. Protect item. The lever is a risk tile.",
    ],
    kit: [
      "Antifire. Ward. Food you can laugh off. Leave the bank home.",
    ],
    route: [
      "Walk poison. Count the heads. Do not stand in the breath.",
    ],
    method: [
      "A trip is a risk number. Black dragons on a task stay on Bestiary.",
    ],
    wipe: "Dragonfire without antifire, or a PKer on the lever.",
    wiki: "https://oldschool.runescape.wiki/w/King_Black_Dragon",
  },
  zuk: {
    id: "zuk",
    title: "TzKal-Zuk",
    edition: "RS3",
    role: "Solo kiln",
    style: "Necro or magic at the current meta.",
    pray: "Soul Split. Deflect the wave style. Zuk: the shield call.",
    start: [
      "Waves are the exam. Zuk is the last question.",
    ],
    kit: [
      "Best necro or mage. Supplies you can count.",
    ],
    route: [
      "Clear waves. Zuk: one healer at a time. Do not panic eat into a Jad.",
    ],
    method: [
      "Open PvME the morning you push. A cape is a wave log.",
    ],
  },
  ambassador: {
    id: "ambassador",
    title: "The Ambassador",
    edition: "RS3",
    role: "Solo or duo ED3",
    style: "Magic or necro.",
    pray: "Soul Split. Deflect the current blast.",
    start: [
      "Black hole walk before you chase enrage.",
    ],
    kit: [
      "Best mage or necro. The stun you will press.",
    ],
    route: [
      "Holes: walk. Crystals: click early.",
    ],
    method: [
      "A late stun is a reset. Walk instead of greed.",
    ],
  },
  croesus: {
    id: "croesus",
    title: "Croesus",
    edition: "RS3",
    role: "4-man skilling boss",
    style: "Skilling. Combat is not the point.",
    pray: "None. Eat the fungus, not a prayer flick.",
    start: [
      "Roles: wood, mining, hunter, fishing. One person per node set.",
    ],
    kit: [
      "Skilling outfit and the tool the role needs. Leave the scythe home.",
    ],
    route: [
      "Call the fungus. Four people on one node is the wipe.",
    ],
    method: [
      "A quiet four-man beats a loud four-man with better picks.",
    ],
  },
  aod: {
    id: "aod",
    title: "Nex: Angel of Death",
    edition: "RS3",
    role: "7-man",
    style: "Team sheet. Usually melee bombs and a mage.",
    pray: "Soul Split. Deflect the element she is on.",
    start: [
      "Roles before the door. This is not mass Nex.",
    ],
    kit: [
      "What the lead listed. No flex piece they did not call.",
    ],
    route: [
      "Elements in order. Minions on the call. One talker.",
    ],
    method: [
      "On time, week note open. Gear flex is not a role.",
    ],
  },
  kk: {
    id: "kk",
    title: "Kalphite King",
    edition: "RS3",
    role: "Duo or small",
    style: "The colour he is not immune to.",
    pray: "Soul Split. Deflect the incoming style.",
    start: [
      "Swap when he changes colour. One-style camp is the wipe.",
    ],
    kit: [
      "Two styles in the bag. Drygores plus mage or range.",
    ],
    route: [
      "Colour swap is the fight. Incite if the team uses it.",
    ],
    method: [
      "A missed colour is a death. Swap on the animation.",
    ],
  },
  gregorovic: {
    id: "gregorovic",
    title: "Gregorovic",
    edition: "RS3",
    role: "Duo GWD2",
    style: "Range or necro.",
    pray: "Soul Split. Deflect range on the knives.",
    start: [
      "Knives and shadows. Walk the clock.",
    ],
    kit: [
      "Range camp. One person on the add if it is called.",
    ],
    route: [
      "Do not stand in a knife line.",
    ],
    method: [
      "GWD2 is practice for the next raid. Treat the walk like one.",
    ],
  },
  sanctum: {
    id: "sanctum",
    title: "Sanctum of Rebirth",
    edition: "RS3",
    role: "Group underworld raid",
    style: "Team sheet. Necro is common.",
    pray: "Soul Split. Deflect the current boss.",
    start: [
      "Learn the wing you were given. Every wing in one night is a different exam.",
    ],
    kit: [
      "What the lead listed.",
    ],
    route: [
      "Wings first. Last boss last. One talker.",
    ],
    method: [
      "Open the wiki the morning of. The instance is the exam.",
    ],
    wipe: "A wing mechanic you did not own. Last boss is not the first wipe.",
    wiki: "https://runescape.wiki/w/Sanctum_of_Rebirth",
  },
  bm: {
    id: "bm",
    title: "Beastmaster Durzag",
    edition: "RS3",
    role: "10-man Liberation of Mazcab",
    style: "Team sheet.",
    pray: "Soul Split. Deflect melee on the smash.",
    start: [
      "Pets and charges are the wipe. Roles before the pull.",
    ],
    kit: [
      "What the raid lead pinned.",
    ],
    route: [
      "Pets down on the call. Charges walked.",
    ],
    method: [
      "A quiet ten-man outruns a loud ten-man.",
    ],
  },
  yaka: {
    id: "yaka",
    title: "Yakamaru",
    edition: "RS3",
    role: "10-man after Durzag",
    style: "Team sheet. Stun and poison roles.",
    pray: "Soul Split. Deflect the pool you are in.",
    start: [
      "Yaka is not the same night as first Durzag.",
    ],
    kit: [
      "Raid sheet.",
    ],
    route: [
      "Pools on the call. Stun when the base says.",
    ],
    method: [
      "Durzag clean first. Yaka is a different exam.",
    ],
  },
  jad: {
    id: "jad",
    title: "TzTok-Jad",
    edition: "OSRS",
    role: "Solo Fight Caves",
    style: "Ranged. One prayer swap.",
    pray: "Protect from the attack he is using. Mage is the sound you switch first.",
    start: ["Fight Caves. Wave 63 is Jad. The caves are not the Inferno."],
    kit: ["Blowpipe or a crossbow", "Restores", "A healer plan"],
    route: ["Tag the healers. Do not lose the prayer swap while you do it."],
    method: ["One Jad. The Inferno is a different cave."],
    wipe: "A missed prayer, or healers left on him.",
    wiki: "https://oldschool.runescape.wiki/w/TzTok-Jad",
  },
  mole: {
    id: "mole",
    title: "Giant Mole",
    edition: "OSRS",
    role: "Solo",
    style: "Melee. Falador hard diary if you want the private lair.",
    pray: "Protect from Melee if you stand in.",
    start: ["Falador park, under the hill. Light source. Dig when she burrows."],
    kit: ["A crush or stab weapon", "Food", "A light source"],
    route: ["Hit, dig when she leaves, repeat. Do not chase the whole hill."],
    method: ["A short trip under the park. Not a raid."],
    wipe: "No light, or you chase the burrow until the food is gone.",
    wiki: "https://oldschool.runescape.wiki/w/Giant_Mole",
  },
  chaosel: {
    id: "chaosel",
    title: "Chaos Elemental",
    edition: "OSRS",
    role: "Wilderness solo",
    style: "Ranged. It unequips you.",
    pray: "Protect from Magic.",
    start: ["Deep Wilderness. Protect item. The teleport is the exit."],
    kit: ["Three items you can stand to lose", "Food", "A restore"],
    route: ["Hit, re-equip what it strips, leave if a player arrives."],
    method: ["A risk number, then the elemental. Not a safe boss."],
    wipe: "A stripped weapon and a PKer, or you stayed for one more hit.",
    wiki: "https://oldschool.runescape.wiki/w/Chaos_Elemental",
  },
  vetion: {
    id: "vetion",
    title: "Vet'ion",
    edition: "OSRS",
    role: "Wilderness",
    style: "Melee or crush. Dogs, then the second form.",
    pray: "Protect from Melee. The lightning is a step.",
    start: ["Vet'ion's rest. Multi. Protect item."],
    kit: ["A crush weapon", "Food you will laugh off", "A teleport"],
    route: ["Kill the dogs. Step the lightning. Leave if the pile arrives."],
    method: ["Calvar'ion is the singles version. This is the multi one."],
    wipe: "Lightning, dogs, or a team that was already there.",
    wiki: "https://oldschool.runescape.wiki/w/Vet%27ion",
  },
  calvarion: {
    id: "calvarion",
    title: "Calvar'ion",
    edition: "OSRS",
    role: "Wilderness singles",
    style: "The same fight as Vet'ion, in singles.",
    pray: "Protect from Melee.",
    start: ["Singles. Protect item. A teleport you can click."],
    kit: ["Crush weapon", "Food", "A restore"],
    route: ["Dogs, lightning, second form. Same rules. Smaller crowd."],
    method: ["Learn the fight here before you walk into Vet'ion."],
    wipe: "Lightning, or a singles PKer you did not see.",
    wiki: "https://oldschool.runescape.wiki/w/Calvar%27ion",
  },
  callisto: {
    id: "callisto",
    title: "Callisto",
    edition: "OSRS",
    role: "Wilderness multi",
    style: "Melee. Freeze and step.",
    pray: "Protect from Melee.",
    start: ["Callisto's den. Multi. Protect item."],
    kit: ["A melee weapon", "Food", "A teleport"],
    route: ["Step the roar. Do not stand in the trap. Leave if you are the loot."],
    method: ["Artio is the singles bear. This is the multi one."],
    wipe: "The roar, or a pile.",
    wiki: "https://oldschool.runescape.wiki/w/Callisto",
  },
  artio: {
    id: "artio",
    title: "Artio",
    edition: "OSRS",
    role: "Wilderness singles",
    style: "The bear, in singles.",
    pray: "Protect from Melee.",
    start: ["Singles den. Protect item."],
    kit: ["Melee weapon", "Food", "A teleport you trust"],
    route: ["Step the roar. Same bear. Fewer people."],
    method: ["Learn Artio before Callisto."],
    wipe: "Standing in the roar, or one PKer.",
    wiki: "https://oldschool.runescape.wiki/w/Artio",
  },
  venenatis: {
    id: "venenatis",
    title: "Venenatis",
    edition: "OSRS",
    role: "Wilderness multi",
    style: "Ranged or magic. Webs.",
    pray: "Protect from Magic.",
    start: ["Venenatis' nest. Multi. Protect item."],
    kit: ["Range or mage", "Antipoison", "Food"],
    route: ["Step the web. Do not stand in the attack. Leave if multi fills."],
    method: ["Spindel is the singles spider."],
    wipe: "Webs, venom, or a team.",
    wiki: "https://oldschool.runescape.wiki/w/Venenatis",
  },
  spindel: {
    id: "spindel",
    title: "Spindel",
    edition: "OSRS",
    role: "Wilderness singles",
    style: "The spider, in singles.",
    pray: "Protect from Magic.",
    start: ["Singles. Protect item. Antipoison."],
    kit: ["Range or mage", "Food", "A teleport"],
    route: ["Step the web. Same spider. Smaller risk."],
    method: ["Learn Spindel before Venenatis."],
    wipe: "Venom, or a singles fight you did not want.",
    wiki: "https://oldschool.runescape.wiki/w/Spindel",
  },
  scorpia: {
    id: "scorpia",
    title: "Scorpia",
    edition: "OSRS",
    role: "Wilderness",
    style: "Melee. Guardians when she calls them.",
    pray: "Protect from Melee.",
    start: ["Scorpia's cave. Protect item."],
    kit: ["A weapon", "Antipoison", "Food you can drop"],
    route: ["Kill the guardians when they spawn. Do not tank both."],
    method: ["A cave fight. The exit is the teleport."],
    wipe: "Guardians plus poison, or a player in the cave.",
    wiki: "https://oldschool.runescape.wiki/w/Scorpia",
  },
  crazyarch: {
    id: "crazyarch",
    title: "Crazy Archaeologist",
    edition: "OSRS",
    role: "Wilderness",
    style: "Magic. He throws books.",
    pray: "Protect from Magic. Step the special.",
    start: ["Ruins in the Wilderness. Not deep. Still not safe."],
    kit: ["A mage weapon", "Food", "A teleport"],
    route: ["Pray mage. Move when he shouts. Finish or leave."],
    method: ["A short mage fight. Not a slayer boss."],
    wipe: "The book explosion, or you stayed to loot.",
    wiki: "https://oldschool.runescape.wiki/w/Crazy_archaeologist",
  },
  fanatic: {
    id: "fanatic",
    title: "Chaos Fanatic",
    edition: "OSRS",
    role: "Wilderness",
    style: "Ranged. He splashes magic.",
    pray: "Protect from Magic.",
    start: ["West of the Lava Maze. Protect item."],
    kit: ["A range weapon", "Food", "A teleport"],
    route: ["Pray mage. Move off the explosion. Leave if you are not alone."],
    method: ["A wilderness mage. The walk out is the rest of the fight."],
    wipe: "The explosion, or a PKer on the walk out.",
    wiki: "https://oldschool.runescape.wiki/w/Chaos_Fanatic",
  },
  sire: {
    id: "sire",
    title: "Abyssal Sire",
    edition: "OSRS",
    role: "Slayer",
    style: "Melee, then the vents.",
    pray: "Protect from Melee. The respiratory phase is a walk.",
    start: ["Abyssal Nexus. A slayer task if you want the rate."],
    kit: ["A stab or crush weapon", "Food", "A teleport for the last phase"],
    route: ["Vent the lungs. Wake him. Do not stand in the poison."],
    method: ["A slayer hall. The tentacles are the room."],
    wipe: "Poison pools, or you wake him with the vents still up.",
    wiki: "https://oldschool.runescape.wiki/w/Abyssal_Sire",
  },
  guardians: {
    id: "guardians",
    title: "Grotesque Guardians",
    edition: "OSRS",
    role: "Slayer",
    style: "Dawn and Dusk. Two bodies, one fight.",
    pray: "Swap with the one that is awake.",
    start: ["Slayer Tower roof. A gargoyle task."],
    kit: ["A crush weapon", "Rock hammer", "Food"],
    route: ["Kill the one the room says. Do not split the damage wrong."],
    method: ["Gargoyles upstairs. This is the pair."],
    wipe: "The wrong guardian, or no hammer at the end.",
    wiki: "https://oldschool.runescape.wiki/w/Grotesque_Guardians",
  },
  smoke: {
    id: "smoke",
    title: "Thermonuclear smoke devil",
    edition: "OSRS",
    role: "Slayer",
    style: "Magic. Face protection.",
    pray: "Protect from Magic. A slayer helmet or face mask.",
    start: ["Smoke Devil Dungeon. A smoke devil task."],
    kit: ["Magic gear", "Face cover", "Food"],
    route: ["Pray mage. Do not walk in without the mask."],
    method: ["The boss of the smoke task. The small ones are not this."],
    wipe: "No face mask, or you stand in the poison.",
    wiki: "https://oldschool.runescape.wiki/w/Thermonuclear_smoke_devil",
  },
  sarachnis: {
    id: "sarachnis",
    title: "Sarachnis",
    edition: "OSRS",
    role: "Solo",
    style: "Crush. Spawns on the sides.",
    pray: "Protect from Melee. The mage minions are a swap.",
    start: ["Forthos Dungeon. The church door."],
    kit: ["A crush weapon", "Food", "A prayer potion"],
    route: ["Kill the minions or step them. Do not tank the mage ones."],
    method: ["A first spider. Not a raid."],
    wipe: "Mage minions while you pray melee.",
    wiki: "https://oldschool.runescape.wiki/w/Sarachnis",
  },
  yama: {
    id: "yama",
    title: "Yama",
    edition: "OSRS",
    role: "Solo or duo",
    style: "Magic or melee. Confirm the contract on the wiki.",
    pray: "The prayer the phase is using. Do not camp one.",
    start: ["The contract. Read the live page before the first pull."],
    kit: ["The style the wiki lists", "Food", "Restores"],
    route: ["One mechanic at a time. Leave if you cannot name the next one."],
    method: ["A new fight. The wiki is the source if a phase moved."],
    wipe: "The mechanic you have not named yet.",
    wiki: "https://oldschool.runescape.wiki/w/Yama",
  },
  huey: {
    id: "huey",
    title: "The Hueycoatl",
    edition: "OSRS",
    role: "Group",
    style: "The parts, then the head. Confirm roles on the wiki.",
    pray: "The prayer for the part you are on.",
    start: ["Varlamore. A group. Do not walk in alone and call it a method."],
    kit: ["The style your part uses", "Food", "A restore"],
    route: ["Break the parts the call names. Then the head."],
    method: ["A group dragon. Not Vorkath. Not Zulrah."],
    wipe: "The wrong part, or a solo walk-in.",
    wiki: "https://oldschool.runescape.wiki/w/The_Hueycoatl",
  },
  amox: {
    id: "amox",
    title: "Amoxliatl",
    edition: "OSRS",
    role: "Solo",
    style: "The moons camp. Ice. Confirm the prayer on the wiki.",
    pray: "The style she is using. Step the ice.",
    start: ["Varlamore moons. This is the ice one."],
    kit: ["The style the page lists", "Food", "A restore"],
    route: ["Pray the swap. Do not stand in the ice."],
    method: ["A moon boss. Not a slayer task you invented."],
    wipe: "The ice, or the wrong prayer.",
    wiki: "https://oldschool.runescape.wiki/w/Amoxliatl",
  },
  akkha: {
    id: "akkha",
    title: "Akkha",
    edition: "OSRS",
    role: "Tombs path",
    style: "He copies the style you brought. Confirm the swaps on the wiki.",
    pray: "The style he is using. Do not camp one prayer.",
    start: ["Tombs of Amascut. A path boss. The wardens are the raid card, not this one."],
    kit: ["The three styles the path asks for", "Food", "A restore"],
    route: ["Name the quadrant before you stand in it."],
    method: ["One path. Not the whole tomb."],
    wipe: "The style you did not swap, or a quadrant you did not name.",
    wiki: "https://oldschool.runescape.wiki/w/Akkha",
  },
  zebak: {
    id: "zebak",
    title: "Zebak",
    edition: "OSRS",
    role: "Tombs path",
    style: "Ranged. Waves and jugs.",
    pray: "Protect from Missiles unless the wiki lists a swap.",
    start: ["Tombs of Amascut. A path boss. The wardens are the raid card."],
    kit: ["A range weapon", "Food", "A restore"],
    route: ["Step the wave. Do not stand in the jug."],
    method: ["One path. Learn the water before you raise the invocation."],
    wipe: "A wave, or a jug you treated as scenery.",
    wiki: "https://oldschool.runescape.wiki/w/Zebak",
  },
  baba: {
    id: "baba",
    title: "Ba-Ba",
    edition: "OSRS",
    role: "Tombs path",
    style: "Melee. Boulders and baboons.",
    pray: "Protect from Melee. The falling rocks are a step.",
    start: ["Tombs of Amascut. A path boss. Not the wardens."],
    kit: ["A crush weapon", "Food", "A restore"],
    route: ["Step the boulder. Clear the baboons the room calls."],
    method: ["One path. The sarcophagus is the end of this room."],
    wipe: "A boulder, or baboons left up.",
    wiki: "https://oldschool.runescape.wiki/w/Ba-Ba",
  },
  kephri: {
    id: "kephri",
    title: "Kephri",
    edition: "OSRS",
    role: "Tombs path",
    style: "The swarm, then the scarab.",
    pray: "The style the wiki lists for the phase you are on.",
    start: ["Tombs of Amascut. A path boss. The wardens are a different card."],
    kit: ["The style the page lists", "Food", "A restore"],
    route: ["Clear the eggs the room names. Do not stand in the swarm."],
    method: ["One path. Learn the eggs before you raise the raid."],
    wipe: "Eggs left, or the swarm.",
    wiki: "https://oldschool.runescape.wiki/w/Kephri",
  },
  royal: {
    id: "royal",
    title: "Royal Titans",
    edition: "OSRS",
    role: "Duo",
    style: "Fire and ice. Two giants.",
    pray: "The giant you are on. Do not camp one prayer for both.",
    start: ["Eldric and Branda. Confirm the entrance on the wiki before the first pull."],
    kit: ["The style your giant uses", "Food", "A restore"],
    route: ["One giant, then the other. Do not treat them as one health bar."],
    method: ["A duo. Not a slayer task you invented."],
    wipe: "The giant you were not praying, or a solo walk-in.",
    wiki: "https://oldschool.runescape.wiki/w/Royal_Titans",
  },
  rs3graardor: {
    id: "rs3graardor",
    title: "General Graardor",
    edition: "RS3",
    role: "God Wars",
    style: "Melee camp unless the wiki lists a switch. This is not the Old School room.",
    pray: "Deflect Melee. Confirm the bar on the wiki.",
    start: ["God Wars Dungeon. Killcount is the door. The ability bar is this client."],
    kit: ["The style the RuneScape page lists", "Food", "A familiar if the page lists one"],
    route: ["Killcount, then the room. Do not paste an Old School prayer book here."],
    method: ["Same name. Not the same room. The sister chip is the other client."],
    wipe: "The minions, or a bar you copied from Old School.",
    wiki: "https://runescape.wiki/w/General_Graardor",
  },
  rs3kree: {
    id: "rs3kree",
    title: "Kree'arra",
    edition: "RS3",
    role: "God Wars",
    style: "Ranged. Knockback is still a step.",
    pray: "Deflect Missiles. Confirm the bar on the wiki.",
    start: ["God Wars Dungeon, Armadyl side. Killcount is the door."],
    kit: ["The style the page lists", "Food"],
    route: ["Do not stand where the knockback puts you in the minions."],
    method: ["Same name as Old School. The bar is RuneScape."],
    wipe: "Knockback into the minions.",
    wiki: "https://runescape.wiki/w/Kree%27arra",
  },
  rs3zilyana: {
    id: "rs3zilyana",
    title: "Commander Zilyana",
    edition: "RS3",
    role: "God Wars",
    style: "The style the RuneScape page lists. Not an Old School freeze.",
    pray: "Deflect the style she is using. Confirm it on the wiki.",
    start: ["God Wars Dungeon, Saradomin side. Killcount is the door."],
    kit: ["The style the page lists", "Food"],
    route: ["Killcount, then the room. The minions are the rest of the fight."],
    method: ["Same name. Different client. Do not import a melee tile from Old School."],
    wipe: "The minions, or a prayer from the other client.",
    wiki: "https://runescape.wiki/w/Commander_Zilyana",
  },
  rs3kril: {
    id: "rs3kril",
    title: "K'ril Tsutsaroth",
    edition: "RS3",
    role: "God Wars",
    style: "Melee unless the page lists a switch. Prayer drains.",
    pray: "Deflect Melee. A prayer potion is part of the trip.",
    start: ["God Wars Dungeon, Zamorak side. Killcount is the door."],
    kit: ["The style the page lists", "Prayer restore", "Food"],
    route: ["Watch the prayer. The minions are not optional."],
    method: ["Same name as Old School. The bar is this client."],
    wipe: "A drained prayer, or the minions.",
    wiki: "https://runescape.wiki/w/K%27ril_Tsutsaroth",
  },
  rs3nex: {
    id: "rs3nex",
    title: "Nex",
    edition: "RS3",
    role: "God Wars",
    style: "The phases. Confirm the style on the wiki. Angel of Death is a different card.",
    pray: "Deflect the phase. Do not camp one prayer through the prison.",
    start: ["The ancient prison. Not Angel of Death. Killcount is the door."],
    kit: ["The styles the page lists for the phases", "Food", "A restore"],
    route: ["Name the phase before you stand in it. Contain, ice, smoke, shadow, blood."],
    method: ["Original Nex. Angel of Death is the other fight on this client."],
    wipe: "The phase you did not name, or you walked into Angel of Death.",
    wiki: "https://runescape.wiki/w/Nex",
  },
  rs3kq: {
    id: "rs3kq",
    title: "Kalphite Queen",
    edition: "RS3",
    role: "Desert",
    style: "Two forms. Confirm the colours on the wiki. Kalphite King is a different card.",
    pray: "Deflect the form you are on.",
    start: ["The kalphite hive. Not the exiled king."],
    kit: ["The two styles the page lists", "Antipoison", "Food"],
    route: ["First form, then the second. Do not treat the king as this fight."],
    method: ["Same name as Old School. The bar is RuneScape. The king is the other boss."],
    wipe: "One style for two forms, or you walked into the king.",
    wiki: "https://runescape.wiki/w/Kalphite_Queen",
  },
  rs3kbd: {
    id: "rs3kbd",
    title: "King Black Dragon",
    edition: "RS3",
    role: "Wilderness",
    style: "Dragonfire and the three heads. Antifire.",
    pray: "Deflect the style the page lists. Antifire is not optional.",
    start: ["The lair. Protect item if the walk is still the Wilderness on this client. Confirm the door on the wiki."],
    kit: ["Antifire", "The style the page lists", "Food"],
    route: ["Antifire, then the heads. Leave if you are not the only one in the lair."],
    method: ["Same name as Old School. Not the same room. Queen Black Dragon is a different card."],
    wipe: "No antifire, or a player on the walk in.",
    wiki: "https://runescape.wiki/w/King_Black_Dragon",
  },
  ...EXTRA_NOTES,
};

export function noteFor(id: string) {
  return BOSS_NOTES[id];
}
