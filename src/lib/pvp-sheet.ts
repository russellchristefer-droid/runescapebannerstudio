export const PVP_SOURCES = [
  {
    rank: 1,
    label: "OSRS wiki · Wilderness / PvP",
    href: "https://oldschool.runescape.wiki/w/Player_killing",
  },
  {
    rank: 2,
    label: "RuneScape wiki · PvP",
    href: "https://runescape.wiki/w/Player_versus_player",
  },
  {
    rank: 3,
    label: "Official rules",
    href: "https://www.runescape.com/game-guide/rules",
  },
] as const;

export const PVP_TREE = [
  {
    q: "Can I freeze this tick?",
    no: "No → tank or leave. Splash is not a freeze. After a thaw: 5 ticks of immunity. Do not spec there.",
  },
  {
    q: "Is the spec a kill?",
    no: "No → keep the bar. Energy is on the account. A weapon swap does not refill it.",
  },
  {
    q: "Multi, and you are alone?",
    no: "Yes → you are the loot. Leave.",
  },
  {
    q: "Will you laugh off this risk?",
    no: "No → Protect Item, smaller bag. Unskulled keeps 3, or 4 with the prayer. Skulled keeps 0, or 1 with the prayer.",
  },
  {
    q: "They ate?",
    no: "Yes → your next click is not a spec into immunity. Food, then brew, then karambwan. One decision.",
  },
];

export type Method = {
  name: string;
  what: string;
  wipe: string;
};

export const PVP_METHODS: Method[] = [
  {
    name: "Freeze then spec",
    what: "Ice or a bind first so they cannot step. The spec goes in during the freeze, not after they can walk. If they are immune, you wait or you leave.",
    wipe: "Spec after the thaw. Immunity is 5 ticks. That click is a gift.",
  },
  {
    name: "Eat on the incoming",
    what: "You eat for the hit about to land, not the one that already did. Food, then brew if you brought it, then karambwan. One decision.",
    wipe: "Empty tank. The next hit donates the bag.",
  },
  {
    name: "Risk number",
    what: "Pick a gold amount you will not tilt over. Gear is built under that number. Protect Item is for the one piece you refuse to lose. Unskulled keeps 3, or 4 with the prayer. Skulled keeps 0, or 1 with the prayer.",
    wipe: "Over-risk. A set you will tilt over is already a death.",
  },
  {
    name: "Solo vs multi",
    what: "In multi you are a loot pile unless you brought a pile. If you did not, you do not walk in. Single is a duel. Multi is a name called out loud.",
    wipe: "Solo into multi. You are the loot.",
  },
  {
    name: "Do not chase",
    what: "A freeze that is about to break is not a chase. The person running into multi is not a kill; they are bait. Depth is the leash. South is the exit.",
    wipe: "Chase into a broken freeze or into multi. That is their method, not yours.",
  },
];

export type ModeSheet = {
  title: string;
  grid: string;
  opener: string;
  wipe: string;
};

export const PVP_WILDY: ModeSheet = {
  title: "Wildy roam",
  grid: "Body: blessed hide or barrows tank. Weapon: ice staff or ancient sceptre. Spec: one click you can drop. Neck: glory or a wealth you can lose. Food: shark, karambwan, and a blighted restore.",
  opener: "Start at the ditch north of the Edgeville bank. Protect Item on before you cross. Freeze, then spec. Tele Block if they still have a teleport. Restock at Ferox Enclave, west of that bank. Ferox is not a fight.",
  wipe: "Spec into the thaw. Jewellery under the food. Skulling to tag the player who already tagged you. Walking north of level 30 with no teleport you will click.",
};

export const PVP_WORLD: ModeSheet = {
  title: "PvP world",
  grid: "Hop to a world the hopper marks as PvP. Edgeville bank is the usual meet. Banks and the marked tiles are safe. Outside the Wilderness the bracket acts like depth 15. Inside, depth adds 15. A player can be piled off you after 16 ticks, not the Wilderness 20. On a high-risk world, Protect Item is off.",
  opener: "Same freeze, then spec. The bank line is not the ditch. The ditch is still north of Edgeville, on every world.",
  wipe: "Using the 20-tick Wilderness timer here. Chasing someone through the bank line. Treating Edgeville as safe because it felt safe on a normal world.",
};

export const PVP_LMS: ModeSheet = {
  title: "Last Man Standing",
  grid: "Ferox Enclave. The portal is in the building west of the bank. The gear is supplied. Death is safe. This is not a Wilderness bag.",
  opener: "Talk to the tutor and take the island loadout. Learn the freeze and the eat here, before you carry your own food north of the ditch.",
  wipe: "Walking in with a Wilderness risk set. The minigame will not use it, and you did not need to risk it.",
};

export const PVP_BH: ModeSheet = {
  title: "Bounty Hunter",
  grid: "Daimon's Crater, on the bounty hunter worlds. You pay a coin deposit. You fight the name they assign. This is not a Wilderness roam.",
  opener: "Hop to a bounty hunter world. Pay a deposit you can lose. Walk into the crater and fight that name. Leave when the fight is over.",
  wipe: "Carrying a Wilderness bag into the crater. Fighting whoever is nearest instead of the assigned name.",
};

export const PVP_RISK = {
  budget: "Hide or mystic you can replace from a task. Staff. Sharks. Glory on the neck.",
  mid: "Barrows tank or blessed hide. One mid spec. Brew, restore, karambwan.",
  max: "One expensive spec click. Tank shell cheap next to that click. Prices move. Wiki wins.",
};

export const RS3_PVP_TREE = [
  {
    q: "Did you opt in at Vala?",
    no: "No → you are not in PvP. Vala stands north-east of the Edgeville bank. The Wilderness stays opted out until you speak to her. The demonic skull was removed on 20 July 2026. Do not gear for it.",
  },
  {
    q: "Is this ability a kill?",
    no: "No → keep the bar. A flex stun into a full defensive is a gift. Freedom, Anticipate, and Barricade are why the dump misses.",
  },
  {
    q: "Multi, and you are alone?",
    no: "Yes → you are the loot. Leave. The pile grammar did not die with the old worlds.",
  },
  {
    q: "Will you laugh off this bag?",
    no: "No → smaller risk. Skulled wildy does not send you to Death’s office with a grave. Unprotected pieces drop. Protect Item, fury shark, and powder of item protection are the three keep-clicks the wiki names.",
  },
  {
    q: "They used a defensive?",
    no: "Yes → your next ability is not the same dump. Resonance, Reflect, Barricade, and Devotion eat the bar you already spent.",
  },
];

export const RS3_PVP_METHODS: Method[] = [
  {
    name: "Opt in first",
    what: "Speak to Vala. Until then you cannot take or give a skull fight in that Wilderness. Opt-in is the door. The map is not.",
    wipe: "Walking in opted out and calling it PvP. Or treating opted-out PvM as a kill.",
  },
  {
    name: "Stun then burst",
    what: "A bind or stun first so they cannot step. The damage goes in during the control, not after Freedom. If they are immune, you wait or you leave. This is not an Old School freeze-tick paste.",
    wipe: "Dumping into Freedom or after the stun drops.",
  },
  {
    name: "Bar, not a flex stack",
    what: "One revolution or full-manual bar you can press under pressure. Camp vs switch is a short sentence: you camp the style that kills this target, or you leave. Confirm ability lines on the wiki.",
    wipe: "A twelve-switch stack you cannot hit on a phone.",
  },
  {
    name: "Keep-clicks",
    what: "Protect Item. Fury shark. Powder of item protection. The wiki names those three. Skulled death drops the rest on the floor. Edgeville is the respawn, not Death’s reclaim counter.",
    wipe: "A max set with no keep-click. That is already the death.",
  },
  {
    name: "Do not chase depth",
    what: "Most teleports die past 20. Glory-class pieces work later — confirm the live page. A target running north is often bait. Tele Block is a lock, not a victory lap.",
    wipe: "Chase past the tele line with an empty defensive.",
  },
];

export const RS3_WILDY: ModeSheet = {
  title: "RuneScape Wilderness (opt-in)",
  grid: "Risk number first. A tank set that survives a stun. One style that kills. Food and a defensive on the bar. Vala is the door.",
  opener: "Vala is north-east of the Edgeville bank. Speak to her, then cross the ditch. Protect Item on. Stun or bind, then burst during the control. Do not dump into Freedom. Most teleports die past level 20.",
  wipe: "An opted-out PvM bag in an opted-in fight. A dump after they used Freedom. Walking past the teleport line with an empty defensive.",
};

export const RS3_DEATHMATCH: ModeSheet = {
  title: "Deathmatch",
  grid: "A supplied bag, if the official post still lists the minigame. It is not the Wilderness grid and it is not Bounty Hunter from 2016.",
  opener: "If the post still lists it, learn the bar on the supplied gear. If the post says it closed, do not gear the room.",
  wipe: "Importing a skulled Wilderness set. Or showing up for a minigame the post already closed.",
};

export const RS3_CLAN: ModeSheet = {
  title: "Clan Wars / red portal",
  grid: "The portals are in the Gamers' Grotto, north of the Falador party room, and at the Clan Wars challenge hall. White and most portals are safe. The red portal drops what you brought.",
  opener: "Read the portal colour before you walk in. White is practice. Red is the bag.",
  wipe: "Treating the red portal like Soul Wars. Walking a bank through a red door because the last portal was white.",
};

export const RS3_RISK = {
  budget: "Replaceable armour. One cheap weapon. Food. Keep-clicks if you opt in.",
  mid: "One style that can kill. A defensive on the bar. Risk you will not ticket over.",
  max: "One expensive click next to a cheap shell. Prices move. Wiki wins. Do not paste an Old School max set here.",
};

export const RS3_DEAD = "Bounty Hunter (2016), old PvP worlds, the Crucible, DarkScape, and the old Duel Arena are history. Confirm on official news. Do not gear those rooms as live.";

