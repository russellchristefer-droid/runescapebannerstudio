export type Citizen = {
  role: string;
  src?: string;
};

function c(role: string, src?: string): Citizen {
  return src ? { role, src } : { role };
}

const o = (file: string) => `/stills/osrs/citizens/${file}`;
const r = (file: string) => `/stills/rs3/citizens/${file}`;

const OSRS: Record<string, Citizen[]> = {
  osrslumbridge: [
    c("Guard", o("guard.png")),
    c("Man", o("man.png")),
    c("Woman", o("woman.png")),
    c("Cook", o("cook.png")),
  ],
  osrsfalador: [
    c("White Knight", o("white-knight.png")),
    c("Knight", o("white-knight.png")),
    c("Guard", o("white-knight.png")),
  ],
  osrsvarrock: [c("Stallholder", o("thessalia.png")), c("Clerk", o("reldo.png"))],
  osrsedge: [c("Monk", o("monk.png")), c("Adventurer", o("oziach.png"))],
  osrsdraynor: [c("Clerk", o("wom.png")), c("Local", o("aggie.png")), c("Cutter", o("aggie.png"))],
  osrsalk: [
    c("Palace guard", o("menaphite.png")),
    c("Guard", o("menaphite.png")),
    c("Stall", o("alkharid.png")),
    c("Local", o("alkharid.png")),
  ],
  osrscath: [c("Fisher", o("harry.png")), c("Net hand", o("harry.png"))],
  osrsard: [c("Knight", o("lathas.png"))],
  osrsyan: [c("Wizard", o("wizard.png")), c("Novice", o("wizard.png"))],
  osrsprif: [
    c("Elf", o("elf.png")),
    c("Guard", o("iorwerth.png")),
    c("Singer", o("islwyn.png")),
    c("Warden", o("elf-2.png")),
    c("Porter", o("elf-2.png")),
    c("Stall", o("elf.png")),
  ],
  osrslletya: [
    c("Elf", o("islwyn.png")),
    c("Guard", o("elf.png")),
    c("Local", o("elf-2.png")),
    c("Scout", o("iorwerth.png")),
    c("Porter", o("elf-2.png")),
    c("Watch", o("elf.png")),
  ],
  osrscani: [
    c("Guard", o("werewolf.png")),
    c("Canifis guard", o("werewolf.png")),
    c("Resident", o("werewolf.png")),
    c("Wolf", o("werewolf.png")),
    c("Innkeep", o("werewolf.png")),
    c("Tanner", o("werewolf.png")),
    c("Watch", o("werewolf.png")),
  ],
  osrsape: [
    c("Monkey", o("monkey.png")),
    c("Gorilla", o("gorilla.png")),
    c("Ninja ape", o("ninja.png")),
    c("Dock ape", o("karam.png")),
    c("Altar monkey", o("awowogei.png")),
    c("Guard", o("monkey-guard.png")),
  ],
  osrsgob: [
    c("Goblin", o("goblin.png")),
    c("General", o("goblin-2.png")),
    c("Guard", o("goblin.png")),
    c("Watch", o("goblin-2.png")),
    c("Porter", o("goblin.png")),
    c("Local", o("goblin.png")),
  ],
  osrsgnome: [
    c("Gnome", o("gnome.png")),
    c("Guard", o("gnome.png")),
    c("Cook", o("gnome-child.png")),
    c("Clerk", o("gnome.png")),
    c("Porter", o("gnome.png")),
    c("Local", o("gnome-child.png")),
  ],
  osrstgv: [
    c("Gnome", o("gnome-child.png")),
    c("Guard", o("gnome.png")),
    c("Scout", o("gnome-child.png")),
    c("Local", o("gnome-child.png")),
    c("Porter", o("gnome.png")),
    c("Watch", o("gnome.png")),
  ],
  osrszanaris: [
    c("Fairy", o("fairy.png")),
    c("Guard", o("fairy.png")),
    c("Stall", o("fairy.png")),
    c("Clerk", o("fairy.png")),
    c("Porter", o("fairy.png")),
    c("Local", o("fairy.png")),
  ],
  osrsmor: [
    c("TzHaar", o("tzhaar-ket.png")),
    c("Guard", o("tzhaar-xil.png")),
    c("Local", o("tzhaar-mej.png")),
    c("Porter", o("tzhaar-ket.png")),
    c("Watch", o("tzhaar-xil.png")),
    c("Clerk", o("tzhaar-mej.png")),
  ],
  osrskeld: [
    c("Dwarf", o("dwarf.png")),
    c("Guard", o("dwarf.png")),
    c("Clerk", o("dwarf.png")),
    c("Local", o("dwarf.png")),
    c("Porter", o("dwarf.png")),
    c("Watch", o("dwarf.png")),
  ],
  osrsrel: [
    c("Dock", o("frem-m.png")),
    c("Guard", o("frem-f.png")),
    c("Fisher", o("frem-m.png")),
    c("Clerk", o("frem-f.png")),
    c("Watch", o("frem-m.png")),
    c("Local", o("frem-f.png")),
  ],
  osrsneit: [
    c("Burgher", o("frem-m.png")),
    c("Guard", o("frem-f.png")),
    c("Fisher", o("frem-m.png")),
    c("Local", o("frem-m.png")),
    c("Porter", o("frem-f.png")),
    c("Watch", o("frem-m.png")),
  ],
  osrsjat: [
    c("Burgher", o("frem-f.png")),
    c("Guard", o("frem-m.png")),
    c("Miner", o("frem-m.png")),
    c("Local", o("frem-f.png")),
    c("Porter", o("frem-m.png")),
    c("Watch", o("frem-f.png")),
  ],
  osrsmisc: [
    c("Advisor", o("frem-f.png")),
    c("Guard", o("frem-m.png")),
    c("Local", o("frem-f.png")),
    c("Porter", o("frem-m.png")),
    c("Watch", o("frem-f.png")),
    c("Clerk", o("frem-f.png")),
  ],
  osrsbrim: [
    c("Pirate", o("pirate.png")),
    c("Guard", o("pirate.png")),
    c("Local", o("pirate.png")),
    c("Porter", o("pirate.png")),
    c("Watch", o("pirate.png")),
    c("Clerk", o("pirate.png")),
  ],
  osrssoph: [c("Priest", o("soph-priest.png")), c("Guard", o("menaphite.png")), c("Local", o("menaphite.png"))],
  osrsport: [c("Sailor", o("seaman.png")), c("Warden", o("tobias.png")), c("Porter", o("seaman.png")), c("Guard", o("tobias.png"))],
  osrstav: [c("Druid", o("druid.png")), c("Novice", o("druid.png"))],
  osrsburth: [c("Imperial Guard", o("denulth.png")), c("Guard", o("denulth.png")), c("Recruit", o("denulth.png"))],
  osrsent: [c("Monk", o("monk.png")), c("Warden", o("entrana.png")), c("Novice", o("monk.png"))],
  osrsseers: [c("Seer", o("seer.png"))],
  osrsphas: [
    c("Ghost", o("ghost.png")),
    c("Innkeep", o("ghost.png")),
    c("Guard", o("ghost.png")),
    c("Local", o("ghost.png")),
    c("Porter", o("ghost.png")),
    c("Watch", o("ghost.png")),
  ],
  osrsmort: [
    c("Priest", o("ghost.png")),
    c("Local", o("ghost.png")),
    c("Guard", o("ghost.png")),
    c("Watch", o("ghost.png")),
    c("Porter", o("ghost.png")),
    c("Clerk", o("ghost.png")),
  ],
  osrsdark: [
    c("Vyre", o("vyre.png")),
    c("Guard", o("vyre.png")),
    c("Local", o("vyre.png")),
    c("Watch", o("vyre.png")),
    c("Porter", o("vyre.png")),
    c("Clerk", o("vyre.png")),
  ],
  osrsmeiyer: [
    c("Guard", o("vyre.png")),
    c("Local", o("vyre.png")),
    c("Scout", o("vyre.png")),
    c("Porter", o("vyre.png")),
    c("Watch", o("vyre.png")),
    c("Clerk", o("vyre.png")),
  ],
  osrstears: [c("Juna", o("juna.png"))],
  osrsbarb: [
    c("Barbarian", o("barbarian.png")),
    c("Inn", o("barbarian.png")),
    c("Guard", o("barbarian.png")),
    c("Fisher", o("barbarian.png")),
    c("Local", o("barbarian.png")),
    c("Scout", o("barbarian.png")),
  ],
  osrsshan: [
    c("Shantay", o("shantay.png")),
    c("Guard", o("shantay.png")),
    c("Local", o("shantay.png")),
    c("Porter", o("shantay.png")),
    c("Watch", o("shantay.png")),
    c("Clerk", o("shantay.png")),
  ],
  osrspoll: [
    c("Bandit", o("menaphite.png")),
    c("Mayor", o("menaphite.png")),
    c("Guard", o("menaphite.png")),
    c("Local", o("menaphite.png")),
    c("Porter", o("menaphite.png")),
    c("Watch", o("menaphite.png")),
  ],
  osrsnardah: [
    c("Priest", o("soph-priest.png")),
    c("Local", o("soph-priest.png")),
    c("Guard", o("menaphite.png")),
    c("Porter", o("menaphite.png")),
    c("Watch", o("menaphite.png")),
    c("Clerk", o("menaphite.png")),
  ],
};

const RS3: Record<string, Citizen[]> = {
  lumbridge: [c("Guard", r("guard.png")), c("Cook", r("cook.png"))],
  falador: [c("White Knight", r("white-knight.png")), c("Guard", r("white-knight.png")), c("Keep", r("white-knight.png"))],
  edgeville: [c("Monk", r("monk.png"))],
  alkharid: [c("Palace guard", r("menaphite.png")), c("Guard", r("menaphite.png")), c("Local", r("menaphite.png"))],
  catherby: [c("Fisher", r("harry.png"))],
  prifddinas: [
    c("Clerk", r("elf-2.png")),
    c("Guard", r("iorwerth.png")),
    c("Singer", r("elf-2.png")),
    c("Ithell worker", r("iorwerth.png")),
    c("Porter", r("elf-2.png")),
    c("Warden", r("iorwerth.png")),
  ],
  lletya: [
    c("Elf", r("elf-2.png")),
    c("Guard", r("iorwerth.png")),
    c("Warden", r("iorwerth.png")),
    c("Watch", r("elf-2.png")),
    c("Porter", r("elf-2.png")),
    c("Local", r("elf-2.png")),
  ],
  canifis: [
    c("Guard", r("werewolf.png")),
    c("Resident", r("werewolf.png")),
    c("Innkeep", r("werewolf.png")),
    c("Wolf", r("werewolf.png")),
    c("Tanner", r("werewolf.png")),
    c("Watch", r("werewolf.png")),
  ],
  apeatoll: [
    c("Monkey", r("monkey.png")),
    c("Gorilla", r("gorilla.png")),
    c("Ninja ape", r("ninja.png")),
    c("Altar monkey", r("awowogei.png")),
    c("Dock ape", r("monkey.png")),
    c("Guard", r("gorilla.png")),
  ],
  marim: [
    c("Monkey", r("monkey.png")),
    c("Gorilla", r("gorilla.png")),
    c("Ninja ape", r("ninja.png")),
    c("Altar monkey", r("awowogei.png")),
    c("Dock ape", r("monkey.png")),
    c("Guard", r("gorilla.png")),
  ],
  goblin: [
    c("Goblin", r("goblin.png")),
    c("Guard", r("goblin-2.png")),
    c("Watch", r("goblin-2.png")),
    c("Porter", r("goblin.png")),
    c("Local", r("goblin.png")),
  ],
  gnome: [
    c("Gnome", r("gnome.png")),
    c("Guard", r("gnome-child.png")),
    c("Cook", r("gnome-child.png")),
    c("Clerk", r("gnome.png")),
    c("Porter", r("gnome.png")),
    c("Local", r("gnome-child.png")),
  ],
  gnomevillage: [
    c("Gnome", r("gnome-child.png")),
    c("Guard", r("gnome.png")),
    c("Local", r("gnome-child.png")),
    c("Porter", r("gnome.png")),
    c("Watch", r("gnome.png")),
    c("Scout", r("gnome-child.png")),
  ],
  zanaris: [
    c("Fairy", r("fairy.png")),
    c("Guard", r("fairy-2.png")),
    c("Stall", r("fairy.png")),
    c("Porter", r("fairy-2.png")),
    c("Clerk", r("fairy.png")),
    c("Local", r("fairy.png")),
  ],
  morulrek: [
    c("TzHaar", r("tzhaar-ket.png")),
    c("Guard", r("tzhaar-mej.png")),
    c("Local", r("tzhaar-ket.png")),
    c("Porter", r("tzhaar-ket.png")),
    c("Watch", r("tzhaar-mej.png")),
    c("Clerk", r("tzhaar-mej.png")),
  ],
  keldagrim: [
    c("Clerk", r("dwarf.png")),
    c("Guard", r("dwarf.png")),
    c("Smith", r("dwarf.png")),
    c("Local", r("dwarf.png")),
    c("Porter", r("dwarf.png")),
    c("Watch", r("dwarf.png")),
  ],
  rellekka: [
    c("Dock", r("frem.png")),
    c("Guard", r("frem.png")),
    c("Fisher", r("frem.png")),
    c("Watch", r("frem.png")),
    c("Clerk", r("frem.png")),
    c("Local", r("frem.png")),
  ],
  miscellania: [
    c("Advisor", r("frem.png")),
    c("Guard", r("frem.png")),
    c("Local", r("frem.png")),
    c("Porter", r("frem.png")),
    c("Watch", r("frem.png")),
    c("Clerk", r("frem.png")),
  ],
  brimhaven: [
    c("Pirate", r("pirate.png")),
    c("Guard", r("pirate.png")),
    c("Local", r("pirate.png")),
    c("Porter", r("pirate.png")),
    c("Watch", r("pirate.png")),
    c("Clerk", r("pirate.png")),
  ],
  sophanem: [c("Priest", r("menaphite.png")), c("Guard", r("menaphite.png")), c("Local", r("menaphite.png"))],
  menaphos: [
    c("Guard", r("menaphite.png")),
    c("Clerk", r("menaphite.png")),
    c("Local", r("menaphite.png")),
    c("Porter", r("menaphite.png")),
    c("Stall", r("menaphite.png")),
    c("Watch", r("menaphite.png")),
  ],
  taverley: [c("Druid", r("druid.png"))],
  burthorpe: [c("Imperial Guard", r("denulth.png")), c("Guard", r("denulth.png"))],
  seers: [c("Seer", r("seer.png"))],
  phasmatys: [
    c("Dock", r("ghost.png")),
    c("Guard", r("ghost.png")),
    c("Local", r("ghost.png")),
    c("Watch", r("ghost.png")),
    c("Porter", r("ghost.png")),
    c("Clerk", r("ghost.png")),
  ],
  darkmeyer: [
    c("Vyrewatch", r("vyre.png")),
    c("Guard", r("vyre.png")),
    c("Local", r("vyre.png")),
    c("Clerk", r("vyre.png")),
    c("Watch", r("vyre.png")),
    c("Porter", r("vyre.png")),
  ],
  meiyerditch: [
    c("Guard", r("vyre.png")),
    c("Local", r("vyre.png")),
    c("Porter", r("vyre.png")),
    c("Watch", r("vyre.png")),
    c("Clerk", r("vyre.png")),
    c("Scout", r("vyre.png")),
  ],
  barbarian: [
    c("Barbarian", r("barbarian.png")),
    c("Guard", r("barbarian.png")),
    c("Fisher", r("barbarian.png")),
    c("Local", r("barbarian.png")),
    c("Porter", r("barbarian.png")),
    c("Watch", r("barbarian.png")),
  ],
  shantay: [
    c("Shantay", r("shantay.png")),
    c("Guard", r("shantay.png")),
    c("Local", r("shantay.png")),
    c("Porter", r("shantay.png")),
    c("Watch", r("shantay.png")),
    c("Clerk", r("shantay.png")),
  ],
  pollnivneach: [
    c("Bandit", r("menaphite.png")),
    c("Local", r("menaphite.png")),
    c("Guard", r("menaphite.png")),
    c("Porter", r("menaphite.png")),
    c("Watch", r("menaphite.png")),
    c("Clerk", r("menaphite.png")),
  ],
  nardah: [
    c("Priest", r("menaphite.png")),
    c("Local", r("menaphite.png")),
    c("Guard", r("menaphite.png")),
    c("Porter", r("menaphite.png")),
    c("Watch", r("menaphite.png")),
    c("Clerk", r("menaphite.png")),
  ],
  entrana: [c("Monk", r("monk.png"))],
};

const ALIAS: Record<string, string> = {
  osrsape: "osrsape",
  marim: "osrsape",
  marimbo: "osrsape",
  apeatoll: "apeatoll",
  osrsgob: "osrsgob",
  goblinvillage: "osrsgob",
};

function words(value: string): string[] {
  return value.toLowerCase().split(/[^a-z]+/).filter((part) => part.length > 1);
}

/** Exact role first. A shorter title only matches when every word is in the other. */
function matchScore(role: string, speaker: string): number {
  if (role.toLowerCase() === speaker.toLowerCase()) return 1000;
  const rw = words(role);
  const sw = words(speaker);
  if (!rw.length || !sw.length) return 0;
  const roleSet = new Set(rw);
  const speakerSet = new Set(sw);
  const roleInSpeaker = rw.every((part) => speakerSet.has(part));
  const speakerInRole = sw.every((part) => roleSet.has(part));
  if (!roleInSpeaker && !speakerInRole) return 0;
  return 800 - Math.abs(rw.length - sw.length) * 40;
}

export function citizenPool(id: string, game: "osrs" | "rs3"): Citizen[] {
  const table = game === "osrs" ? OSRS : RS3;
  const alias = ALIAS[id];
  if (alias && table[alias]) return table[alias];
  return table[id] ?? [];
}

export function citizenFor(id: string, game: "osrs" | "rs3", now = Date.now()): Citizen {
  const pool = citizenPool(id, game).filter((row) => row.src);
  if (!pool.length) return { role: "Local" };
  return pool[Math.floor(now / 300000) % pool.length]!;
}

export function citizenForSpeaker(
  id: string,
  game: "osrs" | "rs3",
  speaker: string,
): Citizen {
  const pool = citizenPool(id, game).filter((row) => row.src);
  if (!pool.length) return { role: speaker };
  let best: Citizen | undefined;
  let bestScore = 0;
  for (const row of pool) {
    const score = matchScore(row.role, speaker);
    if (score > bestScore) {
      best = row;
      bestScore = score;
    }
  }
  return best ?? { role: speaker };
}
