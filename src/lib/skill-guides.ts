import type { CSSProperties } from "react";
import { SKILLS, type Skill } from "./skills";

export type SkillBand = {
  band: string;
  method: string;
  place: string;
  click: string;
  leave: string;
};

export type SkillGuide = {
  skill: Skill;
  slug: string;
  hook: string;
  tagline: string;
  deck: string;
  unlock: string;
  route: SkillBand[];
  inventory: string;
  money: string;
  iron: string;
  kit: string;
  mistakes: string;
  stop: string;
  words?: string;
  wiki: string;
  train: string;
  world: string;
  moving?: boolean;
};

type Note = {
  tagline: string;
  deck?: string;
  need: string;
  money: string;
  early?: string;
  mid?: string;
  late?: string;
  wear: string;
  afk: string;
  fast: string;
  watch: string;
  route?: SkillBand[];
  inventory?: string;
  iron?: string;
  stop?: string;
  mistakes?: string;
  words?: string;
  page: string;
  train?: string;
  wikiPage?: string;
  moving?: boolean;
};

function osrsWiki(page: string) {
  return `https://oldschool.runescape.wiki/w/${page}`;
}
function rs3Wiki(page: string) {
  return `https://runescape.wiki/w/${page}`;
}

/** What the skill is outside the game. The route below is still Gielinor. */
const REAL_WORLD: Record<string, string> = {
  attack:
    "An attack is the attempt to land a hit. Accuracy is whether it connects. A heavier sword does not help if you cannot put it on the target. On this page that number is Attack.",
  strength:
    "Strength is how hard the hit is once it lands. A stronger swing moves more mass. The armour that adds Strength is the game's way of saying the swing got heavier.",
  defence:
    "Defence is how well you keep a blow from landing. Real armour spreads a hit. The number here is the chance the next swing misses you.",
  ranged:
    "Ranged is shooting. A real archer picks a distance so the target cannot close, and pays for every arrow. Darts, knives, and a bow are the same bill.",
  prayer:
    "Prayer here is a resource you spend, not a church service. The echo is an offering: you give up a bone to borrow protection for a fight. When the points run out, the protection stops.",
  magic:
    "A spell has a materials list. You do not get the result without the runes, the same way a recipe fails without the ingredients. The runes are the bill.",
  runecraft:
    "You carry a raw rock to a place that can change it. A kiln, a forge, and an altar are the same idea. The walk is the work. The pouch is how you carry more so you walk less.",
  construction:
    "This is carpentry. You buy boards, you build a room, and a helper who fetches the next board is a labourer. The house is yours when the rooms exist, not when the number says 99.",
  hitpoints:
    "Hitpoints are how much damage you can take before you fall. In life that is blood and stamina. Food is first aid. Nobody sells the number.",
  constitution:
    "Constitution is the same idea as hitpoints. It is how much damage you can take before you fall. Food is first aid. The number comes from fighting, not from a shop.",
  agility:
    "Agility is parkour. You repeat one course until the jumps are cheap, then you move to a harder course. Graceful is lighter kit, the way a runner sheds a coat.",
  herblore:
    "Herblore is pharmacy. The herb is the plant. The secondary is the other ingredient. The vial is the bottle. You do not have a potion until both are in it.",
  thieving:
    "Thieving is pickpocketing. The stun is the moment you get caught. Food is how you stay on your feet and try again. Do not practise it where someone else can kill you for the coins.",
  crafting:
    "Crafting is turning a raw thing into a finished one. Glass is melted sand, blown on a pipe. A hide is a skin, cut and stitched. A battlestaff is a stick with an orb fixed on the end.",
  fletching:
    "Fletching is making arrows and bows. A fletcher cuts a shaft, fits a head, and ties flights so the arrow flies straight. The bank chest is the bench.",
  slayer:
    "Slayer is a job list. A master names the creature, you go to that place, and you come back. Skipping a bad job is how a crew refuses work that does not pay.",
  hunter:
    "Hunter is trapping. A bird house is a nest box you check on a timer, the way a keeper checks a hive. A box trap is a live trap. You set it and you leave it.",
  mining:
    "Mining is taking rock out of the ground. Pay-dirt is muddy ore. A wash plant rinses the mud off, which is what the Motherlode hopper does. Amethyst is a real purple quartz. Here it is a rock you camp.",
  smithing:
    "Smithing is heating metal and hitting it into a shape. Coal is the fuel. A blast furnace stays hot because someone else works the bellows. Ice gloves are the game's way of saying you do not grab hot metal.",
  fishing:
    "Fishing is a spot, a tool, and a wait. Fly fishing is a line and a lure. A harpoon is a spear. Fish you keep is food. Fish you drop was only practice.",
  cooking:
    "Cooking is heat and a recipe. A hotter, cleaner range burns less of a delicate fish, which is why the kitchen matters. Wine is grape and water. Burnt food is a ruined pan.",
  firemaking:
    "Firemaking is starting a fire and keeping it fed. A tinderbox is flint and steel. Wintertodt is a job feeding braziers so the cold does not put them out. You do not tend a fire in a thin shirt.",
  woodcutting:
    "Woodcutting is felling one tree and deciding what the log is for. Oak is a timber tree. Yew is a real, slow tree, and the game treats it that way. You stay on the tree. You do not chase every sapling.",
  farming:
    "Farming is a calendar, not a click. Compost feeds soil and cuts disease, which is also true in a garden. A run is a lap of the beds. The crop grows while you are somewhere else.",
  sailing:
    "Sailing is wind, a hull, and a port. You take cargo from one dock to another, you mark the coast on a chart, and you come back. Buying a bigger hull does not replace the trip.",
  summoning:
    "Summoning is a working animal with a contract. The pouch is the contract. The scrolls are the orders. You keep the familiar, and it does one job.",
  dungeoneering:
    "Dungeoneering is an expedition. You go in with what you can carry, you keep the few things worth binding, and you leave the rest in the hole.",
  divination:
    "Divination is gathering a spring of energy that will not sit in a rock. You stand at the wisp. You convert it. You cannot mine it from the bank.",
  invention:
    "Invention is a scrapyard. You take a finished item apart, and you build a better one from the pieces. A perk is a modification. You do not invent from an empty bench.",
  archaeology:
    "Archaeology is a dig. You clear soil, you sift, and you restore a broken thing from the pieces. The hotspot is the trench. The material is the shard in the tray.",
  necromancy:
    "The word is a claim about the dead. On this page it is a combat style: a bar, a ritual site, and gear you can repair. It is not a rite outside the game.",
};

const OSRS_NOTE: Record<string, Note> = {
  attack: {
    tagline: "Melee accuracy. Crabs early. Slayer after that.",
    need: "You can start today. A dragon scimitar (a strong curved sword) wants the quest Monkey Madness I. An abyssal whip wants 70 Slayer.",
    money: "Crabs cost nothing. A whip costs coins. Drops from your tasks pay some of it back. Check the wiki for this month's price.",
    early: "Fight sand crabs or ammonite crabs (monsters that barely hit back). Stand on the beach in Hosidius, or on Fossil Island. Click the crab, and eat if your health drops. Leave at 60, or when you can swing a dragon scimitar.",
    mid: "Kill the monster your Slayer master assigned (a task is their list). Stand where that master sent you. Click it with the best sword you can afford. Leave a task only if the wiki skip list calls it a waste.",
    late: "Stay on Slayer with the best sword you can afford. Stand on the task, not back on the crab beach. Click prayer and a special attack before you shop for a new sword. Leave when the boss you wanted is unlocked.",
    wear: "Wear a Slayer helmet on a task. It helps you hit that monster. Wear armour that adds Strength, not a costume. Bring food you will actually eat.",
    afk: "Sand crabs and ammonite crabs. You can look away. This is not the fast road to 99.",
    fast: "Slayer, plus a dwarf cannon on tasks that allow it. Check the wiki before you fire one.",
    watch: "Do not buy a whip before you have 70 Slayer. Do not train Attack while Strength sits far behind. The hits will miss.",
    words: "Sand crab: the Hosidius beach crab that barely hits. Ammonite crab: the bigger one on Fossil Island. Gemstone Crab: the Varlamore crab that burrows every ten minutes. Sulphur nagua: the Neypotzli fight that wants Protect from Melee. Nightmare Zone: the Yanille dream.",
    route: [
      {
        band: "1–40",
        method: "Do the Waterfall Quest if you can. Then fight sand crabs. Reset them when they stop swinging.",
        place: "Hosidius beach, south of the town. Three crabs on one tile. If that tile is taken, rock crabs are on the Rellekka shore.",
        click: "Click one crab. Every ten minutes they forget you. Run a few tiles away, then walk back.",
        leave: "Leave for ammonite crabs once Bone Voyage is done. Staying on a crowded sand tile is how an hour disappears.",
      },
      {
        band: "40–60",
        method: "Fight ammonite crabs, or the Gemstone Crab if you want a quieter sit.",
        place: "Ammonites are on Fossil Island, the north beach. The digsite pendant or the canal barge gets you there. The Gemstone Crab is in the Tlati Rainforest. Children of the Sun opens Varlamore.",
        click: "Same crab click. The Gemstone Crab burrows about every ten minutes. Use the cave to the next hole. Do not stand on the empty tile.",
        leave: "Leave at 60 for a real method, or earlier if you already have a Slayer master who will take you.",
      },
      {
        band: "60+",
        method: "Nightmare Zone if you want the number. Slayer if you want the drops. Sulphur naguas from 55 if you will pray.",
        place: "Nightmare Zone is in Yanille. Talk to Dominic Onion. Sulphur naguas are in Neypotzli. That door wants 48 Slayer and the Perilous Moons progress. Scurrius, if you want to learn a boss, is in the Varrock Sewers.",
        click: "In the dream, drink the absorption and click. On a task, wear the Slayer helmet and use the style that is behind. On a nagua, Protect from Melee stays on.",
        leave: "Leave the crab beach. A whip still wants 70 Slayer. 99 is a cape.",
      },
    ],
    inventory: "Food you will eat, the best sword you can hold, and a teleport. On a task, the Slayer helmet. In the Nightmare Zone, absorption potions, not a picnic. Leave the spare set in the bank.",
    page: "Attack",
    train: "Pay-to-play_Melee_training",
  },
  strength: {
    tagline: "Melee damage. Train it with Attack on the same task.",
    need: "Same doors as Attack. The sword you can hold is the unlock.",
    money: "Same coins as Attack. Armour that adds Strength makes the hits bigger. Check the wiki before you buy a second set.",
    early: "Fight the same crabs as Attack. Stand on the same beach. Click the Strength style if Attack is already ahead. Leave at 60, or when the two skills are close.",
    mid: "Do the same Slayer tasks as Attack. Stand on the task the master gave you. Click the monster and keep Attack within about ten levels. Leave if one skill runs twenty levels ahead.",
    late: "Stay on the same late Slayer spots as Attack. Stand where the task is. Click the style that is behind. Leave when both are high enough for the boss you want.",
    wear: "Wear armour that adds Strength. Wear a Slayer helmet on a task. Bring food you will eat.",
    afk: "The same crabs. You can look away. It is slow.",
    fast: "Slayer, plus a cannon on tasks the wiki says are allowed.",
    watch: "Do not take Strength to 99 while Attack sits at 60. You will miss, then wonder why.",
    route: [
      {
        band: "1–60",
        method: "Use the same crabs as Attack. Click the Strength style when Attack is ahead.",
        place: "Hosidius beach, then the Fossil Island ammonites. The Gemstone Crab in the Tlati Rainforest is the quiet sit.",
        click: "One crab. Reset every ten minutes by stepping away. Keep Attack within about ten levels.",
        leave: "Leave when the two skills are close, or at 60. A Strength number with no accuracy is a miss.",
      },
      {
        band: "60+",
        method: "Stay on the Attack door. Strength is the style you click, not a second camp.",
        place: "Yanille for the Nightmare Zone. Neypotzli for sulphur naguas. The task the Slayer master named, not the crab beach.",
        click: "Click the style that is behind. Wear armour that adds Strength. A Slayer helmet on a task.",
        leave: "Leave if Strength runs twenty levels ahead of Attack. 99 is a cape.",
      },
    ],
    inventory: "The same bag as Attack. Food, the sword, and Strength armour. Do not bring a second weapon to feel busy.",
    page: "Strength",
    train: "Pay-to-play_Melee_training",
  },
  defence: {
    tagline: "Melee defence. Wear the armour the monster hits through.",
    need: "You can start with the armour you own. Barrows gloves and a fighter torso help. They are not required to click the skill.",
    money: "Armour is the cost. The Defence levels mostly come free while you do Slayer. Do not buy a set you cannot repair.",
    early: "Fight the same crabs as Attack. Stand on the same beach. Click shared combat so Defence rises with the other two. Leave when you can wear the next armour you already own.",
    mid: "Do Slayer in rune, Barrows, or Bandos armour you can afford. Stand on the task. Click the monster, and eat when your health drops. Leave the bronze in the bank.",
    late: "Stay on Slayer, and on trips that prepare you for a boss. Stand where you can eat and pray. Click food before the next hit lands. Leave when you survive the trip you came to learn.",
    wear: "Wear the best armour you can repair. Wear a Slayer helmet on a task. Bring food.",
    afk: "The same crabs. Slow, and safe.",
    fast: "Slayer. Defence rises with the kill.",
    watch: "Do not fight crabs in no armour for a picture. The next real task will knock you over.",
    route: [
      {
        band: "1–60",
        method: "Fight the same crabs. Click shared so Defence rises with the other two.",
        place: "Hosidius beach, then Fossil Island. Wear the armour you already own.",
        click: "Shared style. Eat if the crab actually hits. Most of them do not.",
        leave: "Leave when you can wear the next set you already paid for. Do not buy a set you cannot repair.",
      },
      {
        band: "60+",
        method: "Slayer, in armour you can repair. Nightmare Zone if the number is the only goal.",
        place: "The task, or Yanille. Barrows armour comes from the mounds under Morytania. A fighter torso comes from the Barbarian Assault boat, east of the Outpost.",
        click: "Eat before the next hit. Pray on the monster that requires it. Leave the bronze in the bank.",
        leave: "Leave when you survive the trip you came to learn. 99 is a cape.",
      },
    ],
    inventory: "Food, a prayer potion if the task hits, and the armour you will still be wearing at the end. A Slayer helmet on a task.",
    page: "Defence",
    train: "Pay-to-play_Melee_training",
  },
  ranged: {
    tagline: "Distance damage. Ammo is the cost. Chin only your own world.",
    need: "A bone crossbow or a magic shortbow (a cheap bow) is enough to start. A toxic blowpipe wants the boss Zulrah. A bow of faerdhinen wants The Gauntlet.",
    money: "Arrows and darts are the bill. Chinchompas (throwing animals that hit a whole pile) cost a lot. Check the wiki before you buy a stack.",
    early: "Shoot cows, the Ranged Guild targets, or your first Slayer tasks. Stand where you will not get piled. Click cheap knives or a bone crossbow. Leave when you can use a magic shortbow, around the mid forties.",
    mid: "Do Slayer with a magic shortbow or a crossbow you can afford. Stand on the task. Click the monster, and use a cannon only if the wiki allows it. Leave the cheap knives behind once the bow is in your hands.",
    late: "Throw chinchompas at maniacal monkeys, or stay on Slayer with a blowpipe if you can pay for the scales. Stand on a world you can hold. Click the pile, then eat. Leave if the tile is crowded or the scales run out.",
    wear: "Wear Ava's device (it saves some ammo). Wear blessed dragonhide. Wear a Slayer helmet on a task. A necklace of anguish helps if you already own one.",
    afk: "Crabs with a cheap bow. You can look away. It is slow.",
    fast: "Chinchompas. Check the wiki for the live spot and the prayer.",
    watch: "Do not throw chinchompas on a packed world. Do not buy a blowpipe with no money left for scales.",
    words: "Chinchompa: throwing animals that hit a whole pile. Maniacal monkeys live in Kruk's dungeon after Monkey Madness II. Ava's device: a backpack that saves some arrows. Blowpipe: Zulrah's dart pipe. The scales are the real cost.",
    route: [
      {
        band: "1–45",
        method: "Knives or a bone crossbow on crabs, or the targets if you want a safe hour.",
        place: "The same Hosidius or Fossil Island crabs. The Ranged Guild is in Hemenster, west of Seers' Village. Do not stand in a cow pen that other players are training in.",
        click: "Click the crab or the target. Pick up the arrows Ava does not catch. Leave iron knives once a shortbow is honest.",
        leave: "Leave around the mid forties, when a magic shortbow is in your hands.",
      },
      {
        band: "45–70",
        method: "Slayer with a magic shortbow or a crossbow you can afford. A cannon only on tasks that allow it.",
        place: "Wherever the master sent you. The cannon stays in the bank if the task page says no.",
        click: "Click the monster. Wear Ava's device. A Slayer helmet on the task.",
        leave: "Leave the cheap knives. Leave a cannon task you cannot pay for.",
      },
      {
        band: "70+",
        method: "Chinchompas if you can hold the tile. A blowpipe on Slayer if you can pay for the scales.",
        place: "Maniacal monkeys are in Kruk's dungeon, after Monkey Madness II. You need the greegree to pass. Black chinchompas are in the Wilderness. That is a different risk.",
        click: "Throw into the pile, pray, eat. On a task, the blowpipe clicks the monster. Stop when the scales run out.",
        leave: "Leave a world you cannot hold. 99 is a cape. The scales were the bill.",
      },
    ],
    inventory: "Ava's device, the bow or the chins, prayer potions, and food. Blessed dragonhide. Leave the cash stack out of the Wilderness.",
    page: "Ranged",
    train: "Pay-to-play_Ranged_training",
  },
  prayer: {
    tagline: "Bones on a gilded or chaos altar. Protect inventory.",
    deck: "Prayer keeps you alive in a fight. This page is Old School. If you can use the shop, you buy the bones. If you cannot, you use the bones from monsters you killed.",
    need: "The Restless Ghost and Priest in Peril open the early path. A gilded altar is a fancy altar in a player house. The chaos altar is in level 38 Wilderness. Piety, a strong melee prayer, wants level 70 and the King's Ransom quests.",
    money: "A gilded altar is the hour you can buy. Use dragon bones, then bigger bones later. The chaos altar saves bones, and a player can take your bag. Check the wiki for this month's price. Stop buying the expensive bones when the next boss only needed piety.",
    words: "Gilded altar: a fancy altar in a player house. Both burners must be lit. Chaos altar: a Wilderness altar that can save bones and lose your bag. Piety: the strong melee prayer at level 70.",
    early: "Use quest rewards, then big bones on any altar.",
    mid: "Use dragon bones on a gilded altar with both burners lit.",
    late: "Use better bones on that same altar, or the chaos altar if you accept the risk.",
    wear: "At a house, wear nothing you would cry over. In the Wilderness, wear cheap robes, one teleport, and protect item.",
    afk: "None. You click every bone.",
    fast: "The chaos altar, or a gilded altar with both burners lit and someone running bones for you.",
    watch: "Do not take a cash stack to the chaos altar. Do not offer bones on a gilded altar with the burners out. Do not buy 99 before you have piety.",
    route: [
      {
        band: "1–43",
        method: "Do the prayer quests first. Then offer the cheapest bone you will actually use. Big bones are enough.",
        place: "Any altar. Lumbridge or Edgeville is fine. You are not in the Wilderness yet.",
        click: "Click one bone, then offer it. This is a click. You cannot look away.",
        leave: "Leave when protection prayers unlock. That is why you came. Do not sit here until 70.",
      },
      {
        band: "43–70",
        method: "Offer dragon bones on a gilded altar. Light both burners. A friend's house is fine if yours has no burners.",
        place: "A player-owned house. Light the burners with clean marrentill (a herb). Un-note the bones at a bank first.",
        click: "Offer, offer, offer. A friend running bones makes it faster. You can still do it alone.",
        leave: "Leave at 70 if piety is what you came for. Stay only if the next boss wants a higher prayer.",
      },
      {
        band: "70–77",
        method: "Offer superior dragon bones on the same gilded altar. Rigour is 74, plus a scroll. Augury is 77, plus its scroll. The bone does not unlock the scroll.",
        place: "The same house. Do not move this step into the Wilderness unless you chose that risk on purpose.",
        click: "Same offer click. Both burners still have to be lit. An unlit altar is a worse altar.",
        leave: "Leave when the prayer your boss wants is on. 77 is enough for almost every raid.",
      },
      {
        band: "Chaos altar",
        method: "Offer the same bones at the chaos altar. Some bones get saved. A player killer can take the rest.",
        place: "Level 38 Wilderness. Use a burning amulet to the lava maze, then run. Bring a teleport you will actually click.",
        click: "Offer until the bag is thin, then leave. Do not finish the last bone because it feels expensive.",
        leave: "Leave the moment someone shows up. This is not the house kit. Do not bring a cash stack.",
      },
    ],
    inventory:
      "House: dragon bones that are not noted, clean marrentill, and a house teleport. Wilderness: the same bones, a burning amulet, one teleport, and nothing else you mind losing. Noted bones do not go on the altar.",
    iron: "You do not buy a mountain of bones. Use bones from monsters you killed. A house altar is the calm road. The chaos altar is only for a bag you already decided to risk. The Ectofuntus is the slow road if you will not enter the Wilderness.",
    stop: "43 unlocks protection prayers. 70 unlocks piety. 74 and 77 unlock rigour and augury if you own the scrolls. 99 is a cape. If you already kill bosses, you can stop at 70 or 77.",
    mistakes:
      "Do not take the bank to the chaos altar. Do not use a gilded altar with the burners out. Do not buy 99 before you even have piety.",
    page: "Prayer",
  },
  magic: {
    tagline: "Burst and barrage for XP. Auto-cast is not the grind.",
    need: "Desert Treasure unlocks the Ancient spellbook. Ice Burst wants 70 Magic. Ice Barrage wants 94. The runes are the cost.",
    money: "Bursting and barraging spend runes. Splashing (standing still so a spell misses on purpose) is not a real method. Check the wiki for rune prices.",
    early: "Use quest rewards, wind or water blast on a Slayer task, or high alchemy if you already have items. Stand at a bank for alchemy, or on the task. Click the spell, then the monster or the item. Leave the weak bolts behind once you can burst.",
    mid: "Cast Ice Burst on dust devils or the monkey spot if you paid for it. Stand where several monsters can be frozen together. Click the spell in the middle of the pile, and pray. Leave if you have no food and no prayer left.",
    late: "Cast Ice Barrage on those same spots. Stand in the same pile. Click barrage, then eat before the next hit. Leave when the runes run out, or when you can already do the boss you wanted.",
    wear: "Wear Void, or Ahrim or Ancestral if you can afford it. Wear an occult necklace. Wear a Slayer helmet on a task.",
    afk: "High alchemy is the only real look-away method. It is not the fast road to 99.",
    fast: "Ice Barrage. Check the wiki for the runes and the current spot.",
    watch: "Do not burst with no prayer and no food. Do not buy Ancestral robes before you can even cast barrage.",
    words: "Ice Burst: a freeze spell at 70 Magic that hits a pile. Ice Barrage: the same spell at 94. Dust devil: the Catacombs of Kourend, 65 Slayer. They are aggressive if you wear the bracelet. Maniacal monkey: Kruk's dungeon, after Monkey Madness II.",
    route: [
      {
        band: "1–55",
        method: "Quest the early levels. Then high alchemy, or a cheap combat spell on a crab.",
        place: "High alchemy is at the Grand Exchange, or any bank. Crabs are the Hosidius beach. The Mage Training Arena is in the desert north of Al Kharid if you want the boots and the wand.",
        click: "Spell, then the item or the monster. Splashing on a rat is not a method.",
        leave: "Leave the weak bolts once you can burst. Desert Treasure is the door.",
      },
      {
        band: "70–94",
        method: "Ice Burst on a pile. Pray. Eat.",
        place: "Dust devils in the Catacombs of Kourend. The entrance is the statue in the centre of Great Kourend. 65 Slayer. Ancient spellbook.",
        click: "Stand where several devils are frozen together. Cast in the middle. Protect from Melee. Leave when the prayer or the food is gone.",
        leave: "Leave for barrage at 94, or leave the catacombs if the world is packed and you have no tile.",
      },
      {
        band: "94+",
        method: "Ice Barrage on the same pile, or on monkeys if you paid for the quest.",
        place: "The same Catacombs room, or Kruk's dungeon after Monkey Madness II.",
        click: "Barrage, eat, barrage. The runes are the bill. When they run out, you are done.",
        leave: "Leave when you can already cast the spell the boss wanted. 99 is a cape.",
      },
    ],
    inventory: "Death, chaos, and water runes for the burst. Prayer potions. Food. A Slayer helmet on the task. An occult necklace if you own one. Leave Ancestral in the bank until barrage is already in the book.",
    page: "Magic",
    train: "Pay-to-play_Magic_training",
  },
  runecraft: {
    tagline: "Essence and pouches to the altar. Guardians of the Rift if you want a minigame.",
    need: "Rune Mysteries starts you. Lost City opens cosmic runes. Heroes' Quest opens death runes. Pouches (bags that hold extra essence) come from the Abyss.",
    money: "Lava runes can pay. Blood runes and soul runes can pay. Guardians of the Rift is for levels first. Check the wiki for this month's price.",
    early: "Do the quests, then craft air runes. Stand at the air altar. Click essence into the altar, then run back. Leave when you can use the small pouch.",
    mid: "Craft lava runes with Magic Imbue, or play Guardians of the Rift. Stand at the fire altar for lavas, or inside the Rift. Click the essence, then the altar. Leave lavas if you will not watch the clicks.",
    late: "Craft blood runes from 77, or soul runes from 90. Stand at that altar. Click the pouch, then the altar, then the bank. Leave for the Rift if you want the outfit and a calmer click.",
    wear: "Wear the Raiments of the Eye if you have them. Wear a stamina potion. Bring the pouches.",
    afk: "Guardians of the Rift is a minigame. It is not look-away. The Ourania altar is clicky too.",
    fast: "Lava runes, or the blood and soul method the wiki ranks this month.",
    watch: "Do not run the Abyss with no food and a cash stack. Do not craft without a pouch once you can hold one.",
    words: "Essence: the rock you turn into runes. Pouch: a bag from the Abyss that holds extra essence. Guardians of the Rift: the minigame under the Wizards' Tower. Temple of the Eye is the portal. Lava rune: fire altar plus earth runes, with Magic Imbue.",
    route: [
      {
        band: "1–27",
        method: "Finish Rune Mysteries. Craft air runes, or enter the Rift as soon as the quest lets you.",
        place: "The air altar is east of Falador. Guardians of the Rift starts in the basement of the Wizards' Tower, south of Draynor.",
        click: "Essence on the altar, then run back. In the Rift, follow the guardian and mine the essence it points at.",
        leave: "Leave plain air runs once you have a pouch and a better altar.",
      },
      {
        band: "27–77",
        method: "Lava runes if you will watch every click. The Rift if you want the outfit and a calmer lap.",
        place: "The fire altar is in Al Kharid, down the dungeon by the palace. Earth runes go in the pouch. Magic Imbue is the Lunar spell. The Rift is still the Wizards' Tower basement.",
        click: "Fill the pouches, enter, craft, bank, repeat. Both hands. An unfilled pouch is a wasted run.",
        leave: "Leave lavas the day you stop watching the clicks. The Rift is still there.",
      },
      {
        band: "77+",
        method: "Blood runes, then soul runes, or stay in the Rift.",
        place: "The blood altar is in Arceuus, on Zeah. The soul altar is at 90. The Rift does not move.",
        click: "Pouch, altar, bank. A stamina potion if the run is long.",
        leave: "Leave the Abyss if you walked in with a cash stack and no food. 99 is a cape.",
      },
    ],
    inventory: "Essence, the pouches you can hold, a stamina potion, and the Raiments of the Eye if you own them. At the Abyss, food and nothing you mind losing.",
    page: "Runecraft",
  },
  construction: {
    tagline: "Planks on a workbench. Mahogany Homes if you want calmer XP.",
    need: "You can start at level 1. A servant (a helper in your house) comes later. The mythical cape rack wants Dragon Slayer II.",
    money: "You buy this skill. Oak planks and mahogany planks are the bill. Mahogany Homes costs less and is slower. Check the wiki for this month's price.",
    early: "Build with cheap planks, and do the construction quests. Stand in your own house. Click the build option on a chair or a larder. Leave the cheap wood when oak larders open.",
    mid: "Build oak larders, then mahogany tables, or do Mahogany Homes contracts. Stand at the workbench, or at the contract house. Click build, then send the servant for more planks. Leave mahogany alone until you can afford the pile.",
    late: "Build the bench the wiki ranks, or keep doing Homes. Stand in the house. Click build until the bench or the contract is done. Leave when the rooms you wanted exist.",
    wear: "Wear the carpenter's outfit if you have it. Bring a crystal saw. The servant is the real tool.",
    afk: "This is not look-away. Mahogany Homes is slower and kinder.",
    fast: "Mahogany tables, or the bench the wiki ranks. Check the price first.",
    watch: "Do not build with no servant once you can hire one. Do not buy mahogany at level 40.",
    words: "Plank: a board you buy, then build. Servant: the butler in your house who fetches more. A demon butler is the fast one. Mahogany Homes: contracts from Amy in Falador. The houses are in Falador, Varrock, East Ardougne, and Hosidius.",
    route: [
      {
        band: "1–33",
        method: "Build oak larders or chairs. Do the construction quests before you buy a mountain of planks.",
        place: "Your own house. The Rimmington portal is the usual door. A house teleport tablet or a redirect from the jewellery box, once you have one.",
        click: "Build, remove, build. Send the servant when you can pay one. Unnoted planks only.",
        leave: "Leave the cheap chairs when oak larders are open.",
      },
      {
        band: "33–52",
        method: "Oak larders, with a butler if you can pay the wage.",
        place: "Same house. The servant's money stays in the money pouch, not on the floor.",
        click: "Build, call the servant, build again. A crystal saw helps if you own one.",
        leave: "Leave for Mahogany Homes if the plank bill is the problem. Leave for mahogany tables only when you can afford the pile.",
      },
      {
        band: "52+",
        method: "Mahogany Homes if you want the cheaper hour. Mahogany tables if you want the fast one.",
        place: "Amy is in Falador, east of the gem stall. Her contracts send you to Falador, Varrock, East Ardougne, and Hosidius. Tables stay in your own house.",
        click: "Take the contract, tele to the house, build what she named, return. Or build, call the butler, build.",
        leave: "Leave when the rooms you wanted exist. 99 is a cape.",
      },
    ],
    inventory: "The planks for this trip, a hammer, a saw, and the servant's wage. A Falador teleport for Homes. Leave the spare mahogany in the bank until the level says you can use it.",
    page: "Construction",
  },
  hitpoints: {
    tagline: "Comes free on Slayer and combat. Food is the only plan.",
    need: "Nothing. It rises while you fight.",
    money: "Food is the only cost. There is no Hitpoints shop.",
    early: "Fight whatever you are already fighting for Attack. Stand on that same spot. Click the monster, and eat. Leave the combat dummy alone.",
    mid: "Stay on your Slayer tasks. Stand where the task is. Click food when the hits land. Leave any plan that is only a Hitpoints number.",
    late: "Keep fighting on Slayer. Stand where you can eat. Click food before the bag is empty. Leave when your other combat skills are ready.",
    wear: "Wear the armour of the style you clicked. Bring food.",
    afk: "The same crabs. Slow.",
    fast: "Slayer.",
    watch: "Do not lamp Hitpoints and then show up to a task with no food.",
    page: "Hitpoints",
    train: "Hitpoints",
  },
  agility: {
    tagline: "Rooftops until 62. Hallowed Sepulchre after that.",
    need: "You can start on a rooftop. Graceful is the light outfit you buy with marks. The Hallowed Sepulchre wants 52 for the first floor, and 62 before people mean it.",
    money: "Marks of grace buy amylase (a crystal you sell or drink). The Sepulchre can pay. Mostly this skill costs time.",
    early: "Run rooftop courses. Stand at the start of the course in Draynor, then Al Kharid, then Varrock. Click each obstacle in order. Leave for Canifis at 40, and Seers' Village if you have the hard diary.",
    mid: "Keep the best rooftop you can finish, or start the Sepulchre. Stand at the course entrance. Click the obstacles, and eat the failure. Leave a course you fail more than you finish.",
    late: "Run the Hallowed Sepulchre. Stand in Darkmeyer. Click the floor you can clear without dying. Leave for the Ardougne rooftop if you want a simpler click.",
    wear: "Wear Graceful. Bring stamina potions. The rings come later.",
    afk: "None. You click every jump.",
    fast: "The Hallowed Sepulchre. Check the wiki for which floor your level opens.",
    watch: "Do not call floor one at level 52 the road to 99. Do not buy Brimhaven tickets with no token plan.",
    words: "Rooftop: a city course you lap for marks of grace. Graceful: the light outfit those marks buy. Hallowed Sepulchre: the timed floors under Darkmeyer. You take a hallowed mark to the entrance.",
    route: [
      {
        band: "1–40",
        method: "Run the rooftop you can finish without falling every lap.",
        place: "Draynor Village from 10, Al Kharid from 20, Varrock from 30. Start at the course icon, not in the middle of the roofs.",
        click: "Click each obstacle in order. Pick up the mark of grace when it spawns. Eat the failure and start again.",
        leave: "Leave for the Canifis rooftop at 40. The earlier roofs are how you learn the click, not how you reach 99.",
      },
      {
        band: "40–62",
        method: "Canifis until the marks feel done, then Seers' Village if the hard diary is finished.",
        place: "Canifis, by the pub. Seers' Village, behind the bank, only after the Kandarin hard diary. Falador is the rooftop if Seers' is not open yet.",
        click: "Same lap. Bank the marks. Buy Graceful pieces before you buy amylase.",
        leave: "Leave when you can enter the Hallowed Sepulchre and mean it. Floor one opens at 52. People start calling it the method at 62.",
      },
      {
        band: "62–92",
        method: "Run the Sepulchre floor you can clear. Fall back to a rooftop on the days you will not watch.",
        place: "Darkmeyer. The entrance takes a hallowed mark. Each floor is a level gate. Do not open a floor you cannot finish.",
        click: "Cross the obstacles, loot the coffins you can reach, and leave before the floor ends you. A ring of endurance comes later. It is not the first purchase.",
        leave: "Leave a floor you fail more than you finish. Ardougne rooftop is the simpler click if you want marks instead.",
      },
    ],
    inventory: "Graceful once you own it, a stamina potion, and food for the Sepulchre. Leave the cash stack in the bank. Bring the hallowed mark.",
    page: "Agility",
  },
  herblore: {
    tagline: "Secondaries first. Mix the potion you will drink or sell.",
    need: "Druidic Ritual starts the skill. A secondary is the second item in a potion, like an eye or a dust. You need it before the herb matters.",
    money: "You spend herbs and secondaries. Potions you drink or sell can pay it back. Check the wiki for this month's price. A herb stack with no secondary is not a plan.",
    early: "Mix attack, strength, and energy potions you will drink. Stand at a bank. Click the herb on the vial, then the secondary. Leave the plan that is only cleaning grimy herbs.",
    mid: "Mix prayer potions, super restores, and the super combat potions. Stand at the bank. Click one inventory, bank it, repeat. Leave a potion you will not drink and cannot sell.",
    late: "Mix saradomin brews, super combats, or the potion the wiki ranks. Stand at the bank. Click the mix until the stack is gone. Leave if you are only cleaning grimy herbs.",
    wear: "Wear an amulet of chemistry if you own one. It sometimes saves a dose. Clothes do not matter. The secondary stack does.",
    afk: "None. You mix, or you are not training.",
    fast: "The potion the wiki ranks this month. Secondaries already in the bank.",
    watch: "Do not buy a 99 of herbs with no secondaries. Do not clean ten thousand grimy herbs and call it Herblore.",
    words: "Secondary: the extra item a potion needs, like an eye or a dust. Grimy: an uncleaned herb. Clean it, then mix it. Mastering Mixology: the Aldarin lab. You bring herbs. The minigame supplies the rest.",
    route: [
      {
        band: "1–38",
        method: "Do Druidic Ritual, then mix the potions you will drink. Attack, strength, and energy are enough.",
        place: "Any bank. The Grand Exchange bank is the short walk. Clean the herb, add it to a vial of water, then add the secondary.",
        click: "One inventory, bank it, repeat. Cleaning a grimy herb with no secondary is not the skill.",
        leave: "Leave when prayer potions open. That is the first potion most accounts actually use.",
      },
      {
        band: "38–60",
        method: "Mix prayer potions, then super restores and the super set you will drink or sell.",
        place: "Same bank. Buy the secondary before you buy the herb stack. An eye of newt with no guam is a plan. A guam stack with no eye is not.",
        click: "Preset the inventory if you have one. Do not open the guide between bags.",
        leave: "Leave for Mastering Mixology at 60 if you are short of secondaries, or stay on potions if you already own them.",
      },
      {
        band: "60–81",
        method: "Mastering Mixology if you want the goggles and the amulet, or keep mixing the super potions.",
        place: "Aldarin, on Varlamore. Children of the Sun opens the city. You bring herbs. The lab does not ask for the usual secondary pile.",
        click: "Follow the order the station asks. Bank the herbs between rounds. This is not a look-away click.",
        leave: "Leave when you have the rewards, or at 81 if you would rather make Saradomin brews.",
      },
      {
        band: "81+",
        method: "Saradomin brews are the usual fast hour. Super combat potions are the hour that pays you back in potions you use.",
        place: "The bank. Toadflax and crushed nests for the brews. The nests are the part people forget to buy.",
        click: "Mix until the secondary runs out. Then stop. Do not clean the leftover herbs and call the hour finished.",
        leave: "Stop at the level your potions needed. 99 is a cape.",
      },
    ],
    inventory: "Vials of water, the clean herb, and the secondary, in that order. At Aldarin, bring the herbs and leave the secondaries in the bank. An amulet of chemistry can save a dose. It does not replace the secondary.",
    page: "Herblore",
  },
  thieving: {
    tagline: "Knights, then elves. Eat on stun. Do not stand in multi if you are marked.",
    need: "You can pick pockets in Lumbridge. Elves want the quests that open Prifddinas. The Ardougne diary helps the knights.",
    money: "Knights and elves drop coins. Pyramid Plunder can drop a sceptre. Do not pick pockets in the Wilderness. You will donate the loot.",
    early: "Pickpocket men, bakers, and warriors. Stand in Lumbridge or the warrior guild. Click the person, and eat when you get stunned. Leave when Ardougne knights are open.",
    mid: "Pickpocket Ardougne knights if you have the hard diary. Stand in the corner by the bank. Click the knight, eat the stun, click again. Leave for elves when you can reach them.",
    late: "Pickpocket elves in Prifddinas. Stand in a corner they do not walk out of. Click, eat, click again. Leave if you have no food.",
    wear: "Wear the rogue outfit if you have it. It can double the loot. Bring a dodgy necklace and food.",
    afk: "None. Knights are a click.",
    fast: "Elves, or whoever the wiki ranks this month.",
    watch: "Do not pickpocket elves with no food. Do not blackjack on a phone if you cannot hit the timing.",
    words: "Stun: the slap that stops you. Eat, then click again. Knight: the Ardougne guard in the north-east bank corner. Elf: the two elves by the house at the north end of Prifddinas. Blackjack: a timed knockout in Pollnivneach. Skip it if you cannot hit the rhythm.",
    route: [
      {
        band: "1–55",
        method: "Pickpocket the person who stuns you least. Men, then warriors, then master farmers if you want seeds.",
        place: "Men in Lumbridge. Warriors in the guild or Varrock. Master farmers in Draynor, by the market. Fruit stalls in Hosidius are the other early click.",
        click: "Click the person. Eat when the stun lands. Do not stand in a crowd of guards.",
        leave: "Leave for Ardougne knights when you can survive the stun. The hard diary is what makes the knight worth it.",
      },
      {
        band: "55–85",
        method: "Ardougne knights, with the diary. Pyramid Plunder if you want the sceptre chance instead of coins.",
        place: "East Ardougne, north-east bank. Stand in the corner so the knight does not walk you into the street. Pyramid Plunder is in Sophanem.",
        click: "Click, eat, click. A dodgy necklace eats some of the stuns. Food is still the plan.",
        leave: "Leave for elves when Prifddinas is open and you have food for the stun.",
      },
      {
        band: "85+",
        method: "Elves. Knights if you want a slower, richer-feeling click and you already have the diary.",
        place: "Prifddinas, north side, the house with two elves who do not wander off. Bring a teleport.",
        click: "Click one elf. Eat the stun. Click again. Leave when the food is gone, not when you are out of health.",
        leave: "Stop if you have no food. The stun will finish the trip for you.",
      },
    ],
    inventory: "Food you will eat, a dodgy necklace, and the rogue outfit if you own it. It can double a pick. Leave the cash stack in the bank before you start.",
    page: "Thieving",
  },
  crafting: {
    tagline: "Molten glass, hides, then battlestaves if you bought the orbs.",
    need: "You can start with leather. Giant seaweed is for glass. Lunar Diplomacy unlocks Superglass Make (a spell that melts a whole inventory).",
    money: "Glass and hides often cost coins. Battlestaves can pay if you bought the orbs. Check the wiki before you buy a mountain of one hide.",
    early: "Make leather armour, gold jewellery, and use quest rewards. Stand at a bank. Click the leather or the gold. Leave the toy jewellery when glass or hides open.",
    mid: "Blow molten glass from seaweed, or make green and blue dragonhide bodies. Stand at a bank. Click the pipe on the glass, or the needle on the hide. Leave a hide you cannot sell.",
    late: "Make battlestaves, or the hide the wiki ranks. Stand at a bank. Click one inventory, bank it, repeat. Leave if you are blowing glass with no seaweed runs behind it.",
    wear: "Bring a glassblowing pipe. The cape comes later. A staff that teleports to a bank saves the walk.",
    afk: "Cutting gems is slower and you can look away a little. It is not the fast road.",
    fast: "Superglass Make, then blow the glass. Or battlestaves.",
    watch: "Do not buy a pile of black dragonhide with nobody to sell it to. Do not plan glass with no seaweed.",
    page: "Crafting",
  },
  fletching: {
    tagline: "Broad arrows and darts at the bank. Bows if you cut the logs.",
    need: "You can start with logs and a knife. Broad arrows want a Slayer unlock. Darts want the mould path the wiki lists.",
    money: "Broad arrows cost coins. Stringing yew and magic longbows can pay. This is a bank skill. Check the price first.",
    early: "Cut arrow shafts and string shortbows. Stand at a bank. Click the knife on the log. Leave the shortbows when maple and yew open.",
    mid: "String maple or yew longbows, or make broad arrows once they are unlocked. Stand at a bank. Click one inventory, bank it, repeat. Leave unstrung bows you will never string.",
    late: "Make broad arrows, darts, or magic longbows. Stand at a bank. Click the stack until it is gone. Leave if the broad arrows are still locked.",
    wear: "Nothing you wear changes the click. Bring a knife. Use a bank preset.",
    afk: "Stringing bows. You can look away between inventories. It is slow.",
    fast: "Darts or broad arrows.",
    watch: "Do not make broad arrows before the Slayer unlock. Do not fletch a 99 of bows you will never string.",
    page: "Fletching",
  },
  slayer: {
    tagline: "The task on the board. Skip list lives on the wiki.",
    need: "You can take a task at level 1. Some monsters want a quest first. A boss task wants the Slayer level and the kill.",
    money: "This can pay if you skip the bad tasks. A bad task burns the hour. Check the wiki skip list.",
    early: "Use Turael only if you need points, then Mazchna or Vannaka. Stand in Burthorpe or Canifis. Click the master, then the monster. Leave Turael once a better master will take you.",
    mid: "Use Nieve or Steve, or Konar if you want her keys. Stand where the task sends you. Click the monster with the right weapon. Leave a task the skip list calls junk.",
    late: "Use Duradel, or Konar if you still want her keys. Stand on the task. Click a cannon or a burst spell only where the wiki allows it. Leave Laniakea to the other game.",
    wear: "Wear a Slayer helmet. Bring a cannon where it is allowed. Pray against the monster that needs it.",
    afk: "Some tasks, like dust devils with prayer. Not the whole 99.",
    fast: "A skip list, a cannon, and the burst tasks. Check the wiki table.",
    watch: "Do not boost points with Turael at 80 Slayer and call that the plan. Do not take every Konar task with no points.",
    words: "Task: the monster a master tells you to kill. Skip: spend points to cancel a bad one. Block: lock a monster out of the list. Turael is in Burthorpe. Mazchna is in Canifis. Vannaka is at the Edgeville dungeon. Konar is on Mount Karuulm. Nieve, or Steve, is in the Tree Gnome Stronghold. Duradel is upstairs in Shilo Village.",
    route: [
      {
        band: "1–50",
        method: "Points first, then a master you can reach. Turael is a point tool, not the skill.",
        place: "Turael in Burthorpe. Mazchna in Canifis, after Priest in Peril. Vannaka at the Edgeville dungeon entrance.",
        click: "Take the task, go to the place he named, kill that many, return. Skip only when you have the points.",
        leave: "Leave Turael once a better master will take you. Do not farm him at 80 and call it Slayer.",
      },
      {
        band: "50–85",
        method: "Nieve or Steve, or Konar if you want her keys and you can stand her locations.",
        place: "Nieve is in the Tree Gnome Stronghold, by the cave. Steve replaces her after Monkey Madness II. Konar is on Mount Karuulm, on Zeah.",
        click: "Helmet on. Cannon only where the task allows it. Burst only on the dust devils and the nechryael.",
        leave: "Leave a task the block list already named. Spend the points before you take another bad one.",
      },
      {
        band: "85+",
        method: "Duradel. Konar only on the days you still want the keys.",
        place: "Duradel is upstairs in Shilo Village. The cart from Brimhaven is the door, after the quest.",
        click: "Same task loop. The good tasks are where the cannon or the burst pays. The bad ones get blocked.",
        leave: "Leave Laniakea to RuneScape. She is not on this client. 99 is a cape.",
      },
    ],
    inventory: "A Slayer helmet, the weapon for the task, food, and a cannon with balls if the task allows it. A house teleport or a fairy ring for the walk back.",
    page: "Slayer",
  },
  hunter: {
    tagline: "Birdhouse runs on a timer. Chinchompas only on a world you can hold.",
    need: "You can start with bird traps. Bird houses want Fossil Island. Red chinchompas want 63 Hunter. Black chinchompas are in the Wilderness.",
    money: "Bird houses pay nests. Chinchompas pay if you keep the world. Check the wiki for the price.",
    early: "Catch crimson swifts, then set bird houses. Stand at the Fossil Island spots on a timer. Click the empty house, put in seeds, and leave. Come back when the clock says they are full.",
    mid: "Hunt red chinchompas, or keep the bird houses. Stand in the Feldip Hills for reds. Click the box trap when it falls. Leave a trap line you cannot see.",
    late: "Hunt black chinchompas only if you accept the Wilderness. Stand in a cheap gear set. Click the traps, and teleport when someone arrives. Leave for herbiboar at 80 if you want herblore supplies instead.",
    wear: "Wear camouflage if you have it. In the Wilderness, wear gear you can lose.",
    afk: "Bird houses are a timer. You set them and walk away. Box traps are only half look-away.",
    fast: "Black chinchompas, or whoever the wiki ranks.",
    watch: "Do not hunt black chinchompas with a cash stack. Do not forget the bird house clock.",
    words: "Bird house: a box on Fossil Island. You fill it with seeds and come back. Clockworks come from the hunter shop on the island. Chinchompa: a box-trap animal. Red ones are in the Feldip Hills. Black ones are in the Wilderness. Herbiboar: the trail on Fossil Island from 80.",
    route: [
      {
        band: "1–29",
        method: "Bird snares, then the first bird houses the day Fossil Island is open.",
        place: "Crimson swifts in the Feldip Hills. Bird houses on Fossil Island: north of the museum, the mushroom forest, the tar swamp, and the verdant valley. The digsite pendant or the canal boat gets you there.",
        click: "Empty the house, put in ten seeds, reset it, leave. Come back when the hour is up. Do not stand and watch a bird house.",
        leave: "Leave the swifts once the houses are on a timer. The houses are the early skill.",
      },
      {
        band: "29–80",
        method: "Keep the bird house lap. Add red chinchompas if you want a camp.",
        place: "Same four Fossil Island houses. Red chinchompas in the Feldip Hills, south of the gnome glider. Box traps in a line you can see.",
        click: "Lay the trap, reset it when it falls, pick up the animal. If you cannot see the far trap, the line is too long.",
        leave: "Leave for herbiboar at 80 if you want herbs. Leave for black chinchompas only if you already decided the Wilderness is acceptable.",
      },
      {
        band: "80+",
        method: "Herbiboar, or black chinchompas in cheap gear. Bird houses still run underneath either one.",
        place: "Herbiboar starts on Fossil Island, by the mushrooms. Black chinchompas are in the Wilderness, level 32, south of the bone yard. Wear nothing you will miss.",
        click: "Follow the trail and catch the boar, or click the traps and teleport the moment another player arrives.",
        leave: "Leave the Wilderness with the tele, not after one more trap. 99 is a cape. The bird house clock still matters.",
      },
    ],
    inventory: "Bird houses: a clockwork, a hammer, a chisel, and the seeds. Box traps for chinchompas, and cheap gear in the Wilderness. Leave the cash stack in the bank.",
    page: "Hunter",
  },
  mining: {
    tagline: "Motherlode Mine, then amethyst or the rock the wiki ranks.",
    deck: "You mine ore, buy the prospector outfit, and later choose amethyst or stars. This page is Old School. You do not need 99 to go kill a boss.",
    need: "Iron is fine from 15. The Motherlode Mine wants 30. The upper floor wants 72. Amethyst wants 92, and the expert gloves if you want the ore to be worth it.",
    money: "The Motherlode gives nuggets and ore. That is the mixed hour. Amethyst is the coin hour. 3-tick granite is the fast hour, and a bad money method. Check the wiki for this month's ore price.",
    words: "Motherlode Mine: the cave under Falador where you sack pay-dirt. Pay-dirt: muddy ore you wash in the hopper. 3-tick: a fast click rhythm. Skip it unless you will watch.",
    early: "Mine iron, then walk into the Motherlode.",
    mid: "Wash pay-dirt in the Motherlode until 92.",
    late: "At 92, pick amethyst, stars, or granite. Do not rotate them to feel busy.",
    wear: "Wear the prospector outfit once you own it. At amethyst, wear the expert mining gloves. Use the best pick you can hold.",
    afk: "Amethyst and shooting stars. You can look away.",
    fast: "3-tick granite, only if you will actually tick.",
    watch: "Do not mine iron all the way to 99. It is slow on purpose. Do not mine amethyst with no gloves.",
    route: [
      {
        band: "1–15",
        method: "Mine tin and copper, or finish Doric's Quest if you have not. You want a pick and a bank, not a 99.",
        place: "Lumbridge swamp, or the mine south-east of Varrock. The rock matters less than the walk back.",
        click: "Click the rock. Drop the ore, or bank it. This is light.",
        leave: "Leave at 15 for iron. Staying on copper is how an hour disappears.",
      },
      {
        band: "15–30",
        method: "Mine iron. Bank it if you will smith it. Drop it if you only want the level.",
        place: "The west Varrock mine, or Al Kharid. Do not pick a tile you will still be on at 70.",
        click: "Click three rocks, drop, repeat. This is not the fast tick method.",
        leave: "Leave at 30. The Motherlode is the next door. Do not mine iron all the way to 99.",
      },
      {
        band: "30–92",
        method: "Mine pay-dirt in the Motherlode. Put it in the hopper. Empty the sack when it is full. Buy prospector pieces as the nuggets come.",
        place: "The Motherlode Mine, under Falador. Use the upper level once you have 72.",
        click: "Click a vein. You can look away for a moment. You cannot log out and call it mined.",
        leave: "Leave at 92 if you want amethyst or stars. Leave earlier only for a diary you already finished.",
      },
      {
        band: "92+",
        method: "At 92 you get a choice. Amethyst is for coins. Stars are for when you want to look away. 3-tick granite is the fast road.",
        place: "Amethyst is in the Mining Guild. Stars are wherever the current star is. Granite is the quarry.",
        click: "Amethyst and stars let you look away. Granite only works if you watch every click.",
        leave: "If you will not watch the ticks, stay on amethyst or stars. 92 was the real line. 99 is a cape.",
      },
    ],
    inventory:
      "Bring the best pick you can use. Wear prospector once you have it. A gem bag helps if you own one. At amethyst, wear the expert gloves. Do not bring a second pick or a hammer.",
    iron: "Stay in the Motherlode longer. The ore and the coal are your supplies. Do not buy granite to pretend you are on a shop account's fast hour.",
    stop: "70 to 80 covers most diaries. 92 is the level that changes the hour. If you already kill bosses, you can stop there. 99 is a cape.",
    mistakes:
      "Do not mine iron all the way to 99. It is slow on purpose. Do not mine amethyst with no expert gloves. Do not sit on stars and tell yourself it is the fast road.",
    page: "Mining",
  },
  smithing: {
    tagline: "Giants’ Foundry or Blast Furnace. Coal bag before the grind.",
    need: "The Giant Dwarf makes the Blast Furnace easy to enter. Sleeping Giants opens the Giants' Foundry. A coal bag from the Motherlode helps.",
    money: "The Foundry and the Blast Furnace can pay. Smithing platebodies at a normal furnace usually does not. Check the wiki.",
    early: "Do the quests, then smith bronze and iron. Stand at a furnace near a bank. Click the ore, then the anvil. Leave for the Foundry or the Blast Furnace as soon as you can.",
    mid: "Smelt steel or mithril at the Blast Furnace, or play the Foundry. Stand on the furnace side. Click the bars and keep the coal bag full. Leave the normal furnace behind.",
    late: "Smelt adamant or rune at the Blast Furnace, or make the swords the wiki ranks. Stand at that same furnace. Click until the coal bag is empty, then refill. Leave platebodies on a normal furnace.",
    wear: "Wear the smiths' outfit if you have it. Wear ice gloves at the Blast Furnace. Bring the coal bag.",
    afk: "The Foundry is a minigame. The Blast Furnace is clicks.",
    fast: "The bar the wiki ranks at your level.",
    watch: "Do not smith rune platebodies on a normal furnace. Do not use the Blast Furnace with no coal bag.",
    words: "Blast Furnace: the dwarf furnace in Keldagrim. The Giant Dwarf lets you in without the entrance fee fight. Coal bag: the Motherlode bag that holds extra coal. Ice gloves: so you can grab the hot bars. Giants' Foundry: the sword minigame south of the Kebos desert, from Sleeping Giants.",
    route: [
      {
        band: "1–30",
        method: "Do The Knight's Sword and The Giant Dwarf if you can. Smith the bronze and iron you already mined.",
        place: "A furnace next to a bank. Edgeville or Falador. Then the anvil. Do not walk a bronze bar across the map.",
        click: "Ore on the furnace, bar on the anvil. One inventory.",
        leave: "Leave the normal furnace as soon as the Blast Furnace or the Foundry will take you.",
      },
      {
        band: "30–70",
        method: "Blast Furnace for bars, or Giants' Foundry for the sword game. Pick one.",
        place: "Blast Furnace is in Keldagrim, east of the marketplace. Foundry is south of the Kebos Lowlands, past the quest.",
        click: "At the furnace, keep the coal bag full and take the bars with ice gloves. At the Foundry, follow the mould the score wants.",
        leave: "Leave platebodies on a village anvil. They are how an hour disappears.",
      },
      {
        band: "70+",
        method: "Adamant and rune at the Blast Furnace, or the Foundry sword the score still likes.",
        place: "Same furnace. Same foundry. The coal bag is not optional once the bars get hungry.",
        click: "Refill the bag, smelt, bank. Do not smith the bars into platebodies unless you need the item.",
        leave: "Stop when you can make the gear you came for. 99 is a cape.",
      },
    ],
    inventory: "Coal bag, ice gloves, the smiths' outfit if you have it, and the ore for this trip. Leave a second hammer in the bank.",
    page: "Smithing",
  },
  fishing: {
    tagline: "Barbarian fishing or the crate. Cook what you keep.",
    need: "Barbarian fishing wants 48 Fishing, 15 Agility, and 15 Strength, plus Otto's lesson. Minnows and infernal eels have their own levels.",
    money: "Anglerfish and sharks can pay. Barbarian fishing is mostly levels, plus a little Strength and Agility. Check the wiki.",
    early: "Do the fishing quests, then fly fish or catch lobsters. Stand at a spot next to a bank. Click the spot until the bag is full. Leave the shrimp once trout is open.",
    mid: "Catch leaping fish with barbarian fishing, then cut them. Stand at Otto's spot by the Barbarian Outpost. Click the spot, drop the fish, and repeat. Leave if you need food instead of levels.",
    late: "Catch minnows, anglerfish, or infernal eels. Stand at that fishing spot. Click, bank, repeat. Leave the 2-tick harpoon alone unless you will watch every click.",
    wear: "Wear the angler's outfit from the Temple Trawler. Use a dragon harpoon if you have one. A fish barrel helps if you own it.",
    afk: "Lobsters, monkfish, and sharks next to a bank. You can look away. It is slow.",
    fast: "Barbarian fishing, or the tick method on the wiki if you will actually tick.",
    watch: "Do not fish lobsters to 99 and call it a plan. Do not stand on minnows with no food in a crowd.",
    words: "Barbarian fishing: leaping fish at Otto's Grotto, south of the Barbarian Outpost. You cut them. You do not cook them. Minnow: the shoal west of the Fishing Guild. You trade the minnows for sharks. Anglerfish: Port Piscarilius, on Zeah. Infernal eel: the lava at Mor Ul Rek.",
    route: [
      {
        band: "1–48",
        method: "Do the fishing quests, then fly fish or catch lobsters next to a bank.",
        place: "Trout and salmon at Barbarian Village, or the river west of Lumbridge. Lobsters at Musa Point, Catherby, or the Fishing Guild.",
        click: "Click the spot until the bag is full. Bank. Do not drop trout if you still need food.",
        leave: "Leave shrimp the day trout is open. Leave the slow lobster camp when barbarian fishing is available and you want levels.",
      },
      {
        band: "48–82",
        method: "Barbarian fishing if you want the level. Monkfish or karambwans if you want food.",
        place: "Otto's Grotto for the leaping fish. You need his lesson, 15 Agility, and 15 Strength. Monkfish are at the Piscatoris Fishing Colony. Karambwans are on the north-east corner of Karamja after the quest.",
        click: "At Otto's, click the spot and drop the fish. Cut them if you want the Strength and Agility. At a food spot, fill the bag and bank.",
        leave: "Leave Otto's if the point of the hour was dinner. Leave lobsters either way.",
      },
      {
        band: "82+",
        method: "Minnows, anglerfish, or infernal eels. Pick one and stay.",
        place: "Minnows west of the Fishing Guild, and you need full angler's. Anglerfish on the Piscarilius docks. Infernal eels in Mor Ul Rek, with ice gloves and a fireproof hand.",
        click: "Click, bank, repeat. Do not start 2-tick harpooning unless you will watch every click.",
        leave: "Leave a shoal that is packed and you have no food. 99 is a cape. The fish you can cook is the reason.",
      },
    ],
    inventory: "The tool for the spot: a fly rod and feathers, a lobster pot and bait, a barbarian rod, or the infernal harpoon. Angler's outfit from the Temple Trawler if you have it. A fish barrel if you own one. Leave the second harpoon in the bank.",
    page: "Fishing",
  },
  cooking: {
    tagline: "Hosidius range so it does not burn. Wines if you bought the grapes.",
    need: "The Hosidius kitchen burns less food. Cooking gauntlets come from the Family Crest quest.",
    money: "Fish you caught can pay. Wines and one-tick karambwans are fast, and they cost supplies. Check the wiki.",
    early: "Cook the cheap fish from your quests. Stand at any range. Click the fish on the range. Leave a range that still burns everything.",
    mid: "Cook trout, swordfish, or monkfish in the Hosidius kitchen. Stand at that range. Click one bag, bank it, repeat. Leave the Lumbridge castle range for sharks.",
    late: "Cook sharks, anglerfish, wines, or karambwans. Stand at Hosidius, or a bank for wines. Click the fish, or the jug on the grape. Leave one-tick karambwans unless you will watch every click.",
    wear: "Wear cooking gauntlets. They burn less. A chef's hat does not matter.",
    afk: "The Hosidius range is a light click. You still click each bag.",
    fast: "One-tick karambwans. Only if you will watch the clicks.",
    watch: "Do not cook sharks on the Lumbridge range. Do not start wines with no jugs.",
    words: "Hosidius kitchen: the range in the house south of the town square. It burns less. Cooking gauntlets: Family Crest. They burn less too. Wine: a jug of water used on a grape, at a bank, not on a range. Karambwan: the fish you cook one at a time if you want the fast click.",
    route: [
      {
        band: "1–40",
        method: "Cook the fish you caught. Do not buy a pile of sharks to burn them.",
        place: "Any range next to a bank. The one in the Hosidius kitchen is the one to walk to as soon as you can.",
        click: "Use the fish on the range. Bank the cooked ones. Drop the burnt ones and do not count them as food.",
        leave: "Leave a range that still burns most of the bag. Move the same fish to Hosidius.",
      },
      {
        band: "40–80",
        method: "Trout, then swordfish or monkfish, on the Hosidius range. Wines if you bought grapes and jugs.",
        place: "Hosidius kitchen. Wines are at a bank, not on the range. Grand Exchange is the short walk.",
        click: "One bag on the range, bank, repeat. For wine, use the jug on the grape fourteen times and wait.",
        leave: "Leave Lumbridge castle for anything you meant to eat. Leave wines if you have no jugs.",
      },
      {
        band: "80+",
        method: "Sharks, anglerfish, or karambwans. Wines if the grapes are cheap and you want the hour to move.",
        place: "Still Hosidius for the fish. Still the bank for the wine. Gauntlets on.",
        click: "Cook the bag. One-tick karambwans only if you will watch every click. Otherwise cook them the normal way.",
        leave: "Stop when you have the food your trips needed. 99 is a cape.",
      },
    ],
    inventory: "Raw fish, or jugs of water and grapes. Cooking gauntlets. A bank preset. Leave the chef's hat. It does not change the burn.",
    page: "Cooking",
  },
  firemaking: {
    tagline: "Wintertodt. Warmth is the whole mechanic.",
    need: "Wintertodt, the cold boss, wants 50 Firemaking for a real trip. Bring warm clothes and an axe.",
    money: "Wintertodt pays supply crates. Burning yew logs in a line is levels you buy. Check the wiki.",
    early: "Burn any logs until 50. Stand by a bank. Click the tinderbox on the log. Leave for Wintertodt the day you hit 50.",
    mid: "Fight the Wintertodt. Stand by a brazier. Click the roots, fletch or burn them, and heal when the cold hits. Leave if you walked in wearing robes.",
    late: "Stay at the Wintertodt until you are done. Stand on the same brazier. Click roots until the round ends. Leave only if you hate the minigame.",
    wear: "Wear warm clothes. A warm ring helps if you own one. Bring an axe. You do not need your own tinderbox if the braziers are lit.",
    afk: "Wintertodt is a minigame. You cannot look away.",
    fast: "Wintertodt, the way the wiki lists the crates this month.",
    watch: "Do not walk into Wintertodt in robes. Do not burn magic logs on the ground and call it 99.",
    words: "Wintertodt: the cold boss on the Northern Tundras of Great Kourend. A games necklace teleports to Wintertodt. Brazier: the fire you feed. Roots: the bruma logs you chop between hits. Warm clothes: a clue-hunter piece, a santa hat, a staff of fire, or the other warm slots. Four pieces is the usual set.",
    route: [
      {
        band: "1–50",
        method: "Burn the logs you already have. Do not buy a 99 of maples for this stretch.",
        place: "A bank with a tinderbox. Grand Exchange, or the Woodcutting Guild later. Light the log, drop the line if you are burning on the ground.",
        click: "Tinderbox on the log. One inventory, bank, repeat.",
        leave: "Leave the day you hit 50. Wintertodt is the job.",
      },
      {
        band: "50–99",
        method: "Feed the braziers. Chop bruma roots between the cold hits. Fletch the roots if you want the extra.",
        place: "Northern Tundras, Great Kourend. Games necklace to Wintertodt, then the doors. Stand on one brazier and stay with it.",
        click: "Fix the brazier, light it, feed it, chop when it is full, heal when the cold hits. A rejuvenation potion is in the crate by the door.",
        leave: "Leave if you walked in wearing robes. Four warm items, an axe, and food. That is the kit. 99 is still just the cape.",
      },
    ],
    inventory: "Warm clothes in four slots, an axe, food or wines, and a games necklace. The braziers supply the fire. You do not need your own tinderbox once they are lit.",
    page: "Firemaking",
    train: "Wintertodt",
    wikiPage: "Wintertodt",
  },
  woodcutting: {
    tagline: "The tree you can camp. Forestry is extra XP on the same tile.",
    need: "You can chop a tree today. Forestry events want other players on the same world. Redwood wants 90.",
    money: "Yews and magic trees can pay. Redwoods are mostly levels. Bird nests are a bonus. Check the wiki.",
    early: "Chop oaks, willows, and teaks. Stand next to a bank if you can. Click the tree, then drop or bank the logs. Leave normal trees behind.",
    mid: "Chop yews, maples, or sulliusceps if Fossil Island is open. Stand on a tree you can camp. Click the tree and look away for a moment. Leave a tree that is always taken.",
    late: "Chop redwoods, and join Forestry if other players are on the tree. Stand in the Woodcutting Guild. Click the tree, and the event if one starts. Leave if you are still on normal trees.",
    wear: "Wear the lumberjack or forestry outfit if you have it. Use a dragon axe. Bring a felling axe only if the event asks.",
    afk: "Redwoods and yews. You can look away.",
    fast: "Teaks, or the forestry spot the wiki ranks.",
    watch: "Do not chop normal trees to 99. Do not join Forestry with no axe special if the event wants one.",
    words: "Forestry: events that start when enough people chop the same tree. You stay on your tree and join the event. Redwood: the guild trees you can look away from. Sulliuscep: the mushroom trees in the Tar Swamp on Fossil Island.",
    route: [
      {
        band: "1–35",
        method: "Chop oaks, then willows. Drop the logs if you only want the level. Bank them if you will fletch or burn them.",
        place: "Oaks west of Varrock, or south of Lumbridge. Willows behind Draynor bank, and the ones by the Barbarian Outpost.",
        click: "Click the tree. When it falls, click the next one on the same tile. Do not run to a normal tree because it is closer.",
        leave: "Leave normal trees the day oaks are open. Leave oaks when willows are honest.",
      },
      {
        band: "35–60",
        method: "Teaks if you want speed. Maples if you want a calmer tree. Yews if you want the log to be worth picking up.",
        place: "Teaks in the Hardwood Grove on Ape Atoll, or on Fossil Island if you have the access. Maples behind the Seers' Village bank. Yews south of Falador, or in the Woodcutting Guild once you are 60.",
        click: "Camp one tree. Pick up a bird nest. Ignore a tree that is always taken.",
        leave: "Leave for the Woodcutting Guild at 60. The invisible boost and the bank are why.",
      },
      {
        band: "60–90",
        method: "Yews or magics in the guild, sulliusceps if you want a walk, teaks if you want the hour to move.",
        place: "Woodcutting Guild, south-west of Hosidius. Sulliusceps are on Fossil Island, in the swamp. Redwoods are not open yet.",
        click: "Chop, bank or drop, and step into a Forestry event if one starts on your world. You still need an axe.",
        leave: "Leave for redwoods at 90 if you want to look away. Stay on teaks if you want the faster cut.",
      },
      {
        band: "90+",
        method: "Redwoods. Forestry on top if the world is busy.",
        place: "The redwood fence in the Woodcutting Guild. The bank is downstairs.",
        click: "Click the tree. Look away. Come back when it falls. Join the event, then go back to the same tree.",
        leave: "99 is a cape. The guild tree was the job.",
      },
    ],
    inventory: "The best axe you can use, a knife if you will fletch on the spot, and the forestry kit only when an event asks. Leave a second axe in the bank.",
    page: "Woodcutting",
  },
  farming: {
    tagline: "Compost from seed. Tree and herb runs while you walk.",
    need: "You can plant a seed today. Compost stops disease. The Farming Guild wants 45. Diaries add patches.",
    money: "Herb runs and tree runs can pay. Tithe Farm is levels, not coins. Check seed prices on the wiki.",
    early: "Do the farming quests, then plant hops with ultracompost. Stand at a patch. Click the compost, then the seed. Leave any patch that has no compost.",
    mid: "Run herbs, and fruit trees when you can afford the saplings. Stand at each patch in the same order every time. Click, note the disease, move to the next patch. Leave allotments if you do not need the food.",
    late: "Run trees, fruit trees, hardwoods, and herbs on a timer. Stand at the first patch and follow the lap. Click, teleport, click. Leave Tithe Farm for the days you want to sit in one place.",
    wear: "Wear the farming outfit if you have it. Bring magic secateurs and a bottomless compost bucket.",
    afk: "The crop grows while you are gone. The run itself is a few clicks.",
    fast: "Tithe Farm. Check the wiki for the current fruit.",
    watch: "Do not farm with no compost. Do not buy a 99 of dragonfruit seeds with no patch order.",
    words: "Run: one lap of the patches, then you leave. Ultracompost: the bucket that stops most disease. Tithe Farm: the Hosidius field you stay in for levels, not for coins. Magic secateurs: the clippers from Fairy Tale I.",
    route: [
      {
        band: "1–38",
        method: "Do the farming quests, then plant the crop you will actually come back for. Hops are a fair start. Herbs are the crop that pays.",
        place: "Start at the Falador herb patch, south of the city, and the allotments west of the tree. Add Catherby and Ardougne when the teles exist. Compost every patch before the seed.",
        click: "Rake if it is weeds, compost, seed, pay the gardener or leave. Write the order down and use the same lap every time.",
        leave: "Leave any patch you planted with no compost. It will die and you will call the skill random.",
      },
      {
        band: "38–65",
        method: "Herb runs on a timer. Fruit trees when you can afford the sapling. Tithe Farm if you want to sit in one field.",
        place: "Hosidius, Farming Guild at 45, then the Harmony Island and Trollheim patches when the quests open them. Tithe Farm is the field in Hosidius.",
        click: "Tele, compost, seed, next patch. A fruit tree is a sapling in a pot first, then a payment to the gardener.",
        leave: "Leave allotments if you do not need the food. They are a walk, not a wage.",
      },
      {
        band: "65+",
        method: "Trees, fruit trees, hardwoods, and the herb lap. One order. Same hour of the day if you can.",
        place: "Tree patches at Lumbridge, Varrock, Falador, Taverley, and the guild. Hardwoods are on Fossil Island. Herbs stay on the old lap.",
        click: "Check health, pay or compost, plant, leave. The crop grows while you do something else.",
        leave: "Stop adding patches you will skip. A lap you do not finish is how seeds vanish.",
      },
    ],
    inventory: "Ultracompost or a bottomless bucket, the seeds for this lap, a spade, a rake, magic secateurs, and the teleport for the next patch. Leave the rest of the seed vault in the bank.",
    page: "Farming",
  },
  sailing: {
    tagline: "Port Sarim, then cargo and a chart. Trials after 30.",
    deck: "Sailing is a boat, a dock, and a job. This page is Old School. You start with Will and Anne at Port Sarim. You do not buy a hull and sit in it.",
    need: "Talk to Will and Anne on the Port Sarim docks and finish Pandemonium. That gives you a raft. Prying Times, at 12, gives the crowbar a lot of charting wants. Current Affairs wants 22.",
    money: "Courier tasks pay a little. The boat facilities are the real bill. Do not buy a stack of hull parts before the early quests are done. Salvage from wrecks starts at 15.",
    words: "Pandemonium: the island hub, reached from the Port Sarim quest. Chart: a mark on the coast you sail to and record. Courier: cargo from one port to another. Barracuda Trial: a timed course. Tempor Tantrum is 30, Jubbly Jive is 55, Gwenith Glide is 72.",
    wear: "Use the captain's log in the cargo hold. Upgrade the boat when a task or a trial asks, not because a shop is open.",
    afk: "None. You steer, you dock, and you hand the cargo over.",
    fast: "Chart and courier to 30, then the Barracuda Trial you can clear. Gwenith Glide is the late one.",
    watch: "Do not sail past a chart node because the cargo feels urgent. Do not copy a launch-week shopping list.",
    route: [
      {
        band: "1–15",
        method: "Finish Pandemonium. Take courier tasks. Hit every sea chart you sail past.",
        place: "Port Sarim docks, then The Pandemonium. Early cargo runs back to Port Sarim. Musa Point opens around 10. Land's End pays a bit more and sits further out.",
        click: "Open the notice board, take the task, sail, dock, deliver. Use the spyglass when the chart asks.",
        leave: "Leave the raft jobs once you can build a skiff and salvage a wreck. That door is 15.",
      },
      {
        band: "15–30",
        method: "Salvage shipwrecks on the way, keep the courier runs, and finish the charting you can already reach.",
        place: "The same ports, plus wrecks on the route. Do not detour into an ocean your boat cannot cross.",
        click: "Trim the sails, stop at the wreck, then finish the delivery. Two tasks at once, from 7, is the point of the lap.",
        leave: "Leave for the first Barracuda Trial at 30. That is The Tempor Tantrum.",
      },
      {
        band: "30–72",
        method: "Run the trial you have unlocked, and keep courier work when you want a calmer hour.",
        place: "Tempor Tantrum at 30. Jubbly Jive at 55. Gwenith Glide at 72, and that one wants Regicide.",
        click: "Clear the rank you can finish. Swordfish, then Shark, then Marlin. A failed time is a lap, not a new boat.",
        leave: "Leave a trial you cannot clear. Go back to cargo until the next rank is honest.",
      },
      {
        band: "72+",
        method: "Stay on Gwenith Glide if you want the fast hour. Courier routes out to the later ports if you want to look at the sea.",
        place: "The trial, or the port the task names. Rellekka and Lunar Isle are late courier water, not a substitute for a trial you can already do.",
        click: "Same dock, same chart, same delivery. Upgrade the facility the task is failing on.",
        leave: "99 is a cape. The trials and the ports you use are the skill.",
      },
    ],
    inventory: "Captain's log, the crowbar from Prying Times once you have it, and the cargo the task named. Leave spare hull kits in the bank.",
    iron: "You build the boat from what you gather. Charting and courier tasks do not need a shop. Salvage is your materials.",
    stop: "30 opens the first trial. 55 and 72 open the next two. Stop when the voyage you came for is open. 99 is a cape.",
    mistakes: "Do not buy a bank of boat parts before Pandemonium is finished. Do not skip the chart nodes. Do not treat a launch-week list as the road.",
    page: "Sailing",
    train: "Sailing_training",
    wikiPage: "Sailing",
  },
};

const RS3_NOTE: Record<string, Note> = {
  attack: {
    tagline: "Revolution bar. Hit the monster’s weakness. Slayer carries levels.",
    deck: "Attack is melee accuracy on RuneScape. This page is the RuneScape sheet. Levels come from Slayer, not a dummy.",
    need: "You can start today. Your weapon tier follows your Attack level. Revolution is the ability bar that fires for you until you choose otherwise.",
    money: "A melee weapon you can repair is the bill. Slayer drops pay some of it back. Do not buy a bow to train Attack. Check the wiki for the price.",
    early: "Fight cows in Lumbridge, or take the first Slayer tasks in Taverley. Stand where those monsters are. Click the monster with Revolution on. Leave the combat dummy behind.",
    mid: "Do Slayer with a weapon that matches the monster's weakness. Stand on the task. Click the monster, and use an aggression potion only if the task wants one. Leave a second camp that ignores Slayer.",
    late: "Stay on Slayer with the best melee weapon you can repair. Stand on the task. Click the bar, then eat. Leave boss practice on the Bosses page.",
    wear: "Wear a Slayer helmet on a task. Use a melee weapon of the tier you can hold. Wear power armour you can repair. Leave Revolution on until you know the bar.",
    afk: "Some Slayer creatures will walk to you. Not every task. The dummy is not the look-away method.",
    fast: "Slayer, with the right weapon, on a task that dies fast. Check the wiki skip list.",
    watch: "Do not train Attack with a staff. Do not turn on full manual at level 40 because a video said so.",
    page: "Attack",
  },
  strength: {
    tagline: "Same tasks as Attack. Damage, not a second camp.",
    deck: "Strength is melee damage on RuneScape. This page is the RuneScape sheet. Train it on the same Slayer task as Attack.",
    need: "Nothing extra. Use the same weapons and the same ability bar as Attack.",
    money: "Same coins as Attack. A weapon that hits harder matters more than a second set of armour.",
    early: "Fight the same cows or Taverley tasks as Attack. Stand on that same spot. Click Strength if Attack is already ahead. Leave any private Strength camp.",
    mid: "Do the same Slayer tasks. Stand on the task. Click the monster and keep Attack within about ten levels. Leave if you opened a second spot just for this number.",
    late: "Stay on Slayer. Stand where the task is. Click the style that is behind. Leave boss damage on the Bosses page.",
    wear: "Wear a Slayer helmet on a task. Use the weapon that matches the weakness. Wear Strength bonus, not a costume.",
    afk: "The same Slayer tasks that walk to you. Not a private world.",
    fast: "The Slayer task that dies to your weapon. Check the wiki skip list.",
    watch: "Do not grind Strength with a staff. Do not ignore Slayer for a second monster camp.",
    page: "Strength",
  },
  defence: {
    tagline: "Armour tier and Death cost. Tank the boss page, not this one.",
    deck: "Defence is the armour tier and the Death cost on RuneScape. This page is the RuneScape sheet. You do not camp it alone.",
    need: "Nothing extra. Your armour tier follows Defence. Repair and death costs are the real gates.",
    money: "Repair and dying are the bill. Check the wiki for the current death cost. Do not buy armour you cannot reclaim.",
    early: "Fight the same cows or early Slayer as Attack. Stand there. Click shared combat so Defence rises too. Leave the armour shop until you need a repair.",
    mid: "Do Slayer in armour you can repair. Stand on the task. Click the monster and eat. Leave tank armour on tasks that barely hit you.",
    late: "Stay on Slayer. Stand where you can eat. Click food before you show off. Leave boss tanking on the Bosses page.",
    wear: "Wear the best armour you can repair for that task. Wear a Slayer helmet on a task. Bring a sign of life if the place can kill you.",
    afk: "Same as Attack. Not a Defence-only dummy.",
    fast: "Slayer. Defence rises with the kill.",
    watch: "Do not walk into a boss in fashion armour at 60 Defence. Do not camp a dummy and spend the food money.",
    page: "Defence",
  },
  ranged: {
    tagline: "Bow tier and ammo. Chinchompas only if you own the tile.",
    deck: "Ranged is a bow, ammo, and a tile you can hold. This page is the RuneScape sheet. Chinchompas are a funded method, not the start.",
    need: "Your bow tier follows Ranged. Chinchompas want Hunter, and a spot the wiki still lists. Quivers follow their own quests.",
    money: "Ammo is the bill. Chinchompas cost a lot. Slayer with a bow you own is the cheap road. Check the wiki.",
    early: "Use a shortbow on Taverley Slayer or in Lumbridge. Stand far enough that you are safe. Click the monster. Leave knives behind once the bow is better.",
    mid: "Do Slayer with the best bow you can repair. Stand on the task. Click the monster, and let some tasks walk to you. Leave crystal and ascension bows until you have already paid for them.",
    late: "Stay on Slayer, or throw chinchompas if you can hold the tile. Stand on a spot that is yours. Click the pile, then eat. Leave a public tile you cannot keep.",
    wear: "Wear a Slayer helmet on a task. Use the best bow you can repair. Bring the ammo that bow wants.",
    afk: "Some Slayer creatures. Chinchompas are not look-away.",
    fast: "Chinchompas on a tile you hold, or Slayer with a real bow. Check the wiki for the spot.",
    watch: "Do not throw chinchompas on a public tile you cannot hold. Do not buy a top bow with no ammo money.",
    words: "Chinchompa: throwing animals that hit a pile and cost coins. Ammo: the arrows or bolts the bow eats. Weakness: the style that monster hates.",
    page: "Ranged",
  },
  prayer: {
    tagline: "Bones on an altar. Curses and Soul Split unlock on the prayer list.",
    deck: "You offer bones on an altar, then you unlock curses. This page is RuneScape. The Wilderness chaos altar is the other game.",
    need: "Use a chapel or a player-owned altar. Ancient Curses want the quest The Temple at Senntisten. Soul Split is on that list. A pile of bones does not unlock it.",
    money: "Dragon bones and frost dragon bones cost coins. A gilded altar or a chapel saves some. Check the wiki. Do not price the Old School chaos altar on this page.",
    words: "Gilded altar: a fancy house altar. Light it. Curses: the later prayer book from the temple quest. Soul Split: the curse that heals you.",
    early: "Do the prayer quests, then offer cheap bones. Stand at the Lumbridge or Edgeville altar. Click one bone, then offer it. Leave lamps for levels you already earned.",
    mid: "Offer dragon bones on a gilded altar or the chapel the wiki ranks. Stand there with the burners lit. Click offer until the bag is empty. Leave if a burner goes out.",
    late: "Offer the bone the wiki ranks, on that same altar. Stand in the house, not the Wilderness. Click offer, then train curses when the quest allows. Leave cleansing crystals unless the live page still lists them.",
    wear: "Wear the First Age outfit if you own it. Otherwise clothes do not matter. Do not wear Wilderness gear. That is the other game.",
    afk: "None. You click the bone.",
    fast: "The bone the wiki ranks, both burners lit, and a bank preset.",
    watch: "Do not copy the Old School chaos altar onto this page. Do not offer bones with the burners out.",
    route: [
      {
        band: "1–50",
        method: "Do the prayer quests. Offer big bones on a lit altar.",
        place: "The Lumbridge chapel, or the Edgeville monastery altar. A player-owned house chapel once you can light one.",
        click: "One bone, then offer. Both burners lit if it is a gilded altar. An unlit altar is a worse altar.",
        leave: "Leave when protection prayers are on. Do not buy a 99 of bones before the quest that opens curses.",
      },
      {
        band: "50–92",
        method: "Dragon bones on a gilded altar, or cleansing crystals if you are in Prifddinas.",
        place: "Your house, or a friend's house with the burners lit. Cleansing crystals are at the Hefin cathedral in Prifddinas, after Plague's End.",
        click: "Offer the bag. At Hefin, offer a crystal and stand in the light. Do not walk into the Wilderness. That altar is the other game.",
        leave: "Leave for The Temple at Senntisten when you want curses. The bones do not unlock the book.",
      },
      {
        band: "92+",
        method: "Curses, then the bone or the crystal you will actually use. Soul Split is the reason most people stay.",
        place: "Same house altar, or the Hefin cathedral. War's Retreat is for the boss trips, not the bone pile.",
        click: "Offer, or stand in the Hefin light. Unlock the curse on the list. A bone does not press the button for you.",
        leave: "Stop when Soul Split is on and the trips you do can use it. 99 is a cape.",
      },
    ],
    inventory: "Bones that are not noted, and clean marrentill if the burners need it. At Hefin, cleansing crystals and nothing else. Leave the Wilderness kit on the Old School page.",
    page: "Prayer",
  },
  magic: {
    tagline: "Ability bar, not splash. Bring the spellbook the dungeon wants.",
    deck: "Magic is an ability bar and the spellbook the place wants. This page is the RuneScape sheet. Splashing is not a method.",
    need: "The normal spellbook is enough to start. Ancients and Lunar want their quests. A staff tier follows your Magic level. Revolution can fire the bar for you.",
    money: "Runes are the bill. Slayer pays some of it back. Check the wiki. Do not buy a top staff just to splash.",
    early: "Cast air and water spells with Revolution on. Stand on a Taverley task or in Lumbridge. Click the spell, then the monster. Leave high alchemy until you have items worth selling.",
    mid: "Use the spellbook the task wants. Stand on the Slayer task. Click the spell and keep runes in the pouch. Leave splash worlds behind.",
    late: "Stay on Slayer with a real staff and the right book. Stand where the task is. Click the bar, and switch books when the place asks. Leave the wrong book in a dungeon that wants the other one.",
    wear: "Wear power armour you can repair. Wear a Slayer helmet on a task. Use a staff of your tier. Keep runes in a pouch.",
    afk: "Revolution on a Slayer creature. Not splash.",
    fast: "Slayer, with the spellbook that place wants. Check the wiki for the task.",
    watch: "Do not splash and call it training. Do not walk into a dungeon with the wrong spellbook.",
    words: "Revolution: the bar that casts for you. Splash: standing so a spell misses. It is not a method. Spellbook: the set of spells a place may demand.",
    page: "Magic",
  },
  runecraft: {
    tagline: "Runespan for calm XP. Abyss for runes you will sell.",
    deck: "Runecraft is essence through a rift or the Abyss. This page is the RuneScape sheet. Lava runes are the other client.",
    need: "Rune Mysteries starts you. The Abyss wants its short quest. Pouches hold extra essence. The Runespan needs no pouch.",
    money: "The Runespan is for levels. Runes from the Abyss can sell. Check the wiki. Do not buy a lava-rune stack. That is the other game.",
    early: "Harvest wisps in the Runespan and feed them to the rift. Stand on the low islands. Click the wisp, then the rift. Leave for the Abyss only if you want runes to sell.",
    mid: "Move to the higher islands, or craft the rune your level allows in the Abyss. Stand on that island, or at the Abyss entrance. Click the wisp, or fill the pouches. Leave the Abyss if you will not bring food.",
    late: "Craft the highest rune you can, or stay on the top island. Stand where the training page says. Click the pouch, then the altar, or the rift. Leave soul runes unless the live page still lists that altar.",
    wear: "Wear ethereal or wicked robes if you own them. Bring pouches for the Abyss. A pick is not the outfit.",
    afk: "The Runespan. You can look away a little. The Abyss is not that.",
    fast: "The Abyss rune the wiki ranks, pouches full. Or the top island if you want no damage.",
    watch: "Do not paste Old School lava-rune math on this page. Do not enter the Abyss with no food and a cash stack.",
    words: "Runespan: floating islands where you siphon a wisp into a rift. Wisp: the floating spark. Abyss: the dangerous altar shortcut. Bring food.",
    page: "Runecrafting",
  },
  construction: {
    tagline: "Planks first. Fort Forinthry frames when the fort is built.",
    deck: "Construction is planks in a house, then Fort frames. This page is the RuneScape sheet. The fort has to exist before the frame method does.",
    need: "You need a player-owned house. A servant fetches planks later. Fort Forinthry frames want that quest line finished first.",
    money: "You buy this skill. Oak, teak, and mahogany planks are the bill. Check the wiki. Mahogany at level 20 is a waste.",
    early: "Build oak furniture in your house. Stand in the workshop. Click build on a chair or a larder. Leave the fort frames until the fort exists.",
    mid: "Build teak or mahogany, and hire a servant. Stand at the bench. Click build, then send the servant for more planks. Leave contracts the live page no longer lists.",
    late: "Build Fort Forinthry frames after the fort stands, or the plank the wiki ranks. Stand at that bench. Click build until the stack is gone. Leave mahogany you bought at level 20 in the past.",
    wear: "Wear the constructor's outfit if you own it. Bring a crystal saw. The servant is the tool.",
    afk: "None. Every plank is a click.",
    fast: "The plank or frame the wiki ranks, with a servant running.",
    watch: "Do not build fort frames before the fort stands. Do not buy mahogany at level 20.",
    words: "Plank: a board you buy, then build. Servant: the helper who fetches more. Fort frame: a piece of Fort Forinthry. The fort has to exist first.",
    page: "Construction",
  },
  constitution: {
    tagline: "Same kills as combat. Food and brews are the plan.",
    deck: "Constitution fills while you fight on RuneScape. This page is that sheet. There is no Constitution-only camp.",
    need: "Nothing. It fills while you fight. Bring food.",
    money: "Food and brews are the bill. This skill has no shop of its own.",
    early: "Fight the same cows or Taverley tasks as Attack. Stand there. Click the monster and eat. Leave the dummy.",
    mid: "Stay on Slayer. Stand on the task. Click food when the hits land. Leave any plan that is only this number.",
    late: "Keep doing the combat you already do. Stand where you can eat. Click food before the bag is empty. Leave boss healing on the Bosses page.",
    wear: "Wear the armour of the style you clicked. Bring food you will actually eat.",
    afk: "Whatever Slayer task you can already walk away from. Not a dummy.",
    fast: "Slayer. This number follows the kill.",
    watch: "Do not camp a dummy and then show up with no food. Do not paste Old School Hitpoints as a second skill.",
    page: "Constitution",
    train: "Constitution",
  },
  agility: {
    tagline: "The course you fail less. Hefin in Prifddinas at late levels.",
    deck: "Agility is the course you stop failing. This page is the RuneScape sheet. Rooftops and Graceful are Old School.",
    need: "Each course has a level. The Hefin course in Prifddinas wants the quest Plague's End. Silverhawk feathers only count if the live page still lists them.",
    money: "Mostly this costs time. Hefin can drop crystals. Check the wiki. Do not buy Graceful. That outfit is the other game.",
    early: "Run the Gnome Stronghold course. Stand at the start. Click every obstacle in order. Leave for Burthorpe if you fall less there.",
    mid: "Run the Barbarian Outpost, then the course you fail least. Stand at that entrance. Click the obstacles. Leave the Wilderness course unless you accept a player killer.",
    late: "Run the Hefin course in Prifddinas after Plague's End. Stand at the Hefin cathedral. Click the course lap. Leave for the course the wiki ranks if you are not in Prifddinas yet.",
    wear: "Wear the nimble outfit if you own it. Silverhawk boots only if the wiki still lists them. Not Graceful.",
    afk: "None, unless those boots are still on the live page. A course is clicks.",
    fast: "Hefin, or the course the wiki ranks at your level.",
    watch: "Do not call Old School rooftops the RuneScape road to 99. Do not run the Wilderness course with a cash stack.",
    words: "Course: a lap of obstacles you click. Hefin: the late Prifddinas course, after the elf quest. Graceful: an Old School outfit, not this page.",
    page: "Agility",
  },
  herblore: {
    tagline: "Secondaries first. 120 is a bank sheet, not a secret.",
    deck: "Herblore is a potion you will drink or sell. This page is the RuneScape sheet, including 120. Secondaries before herbs.",
    need: "Druidic Ritual starts you. A secondary is the extra item a potion needs. Overloads and combination potions have their own levels.",
    money: "Herbs and secondaries are the bill. Overloads can pay if you drink them. Check the wiki. A level 120 buy with no secondaries is not a plan.",
    early: "Mix attack, strength, defence, and energy potions you will drink. Stand at a bank. Click the herb, then the secondary. Leave a stack of unfinished potions.",
    mid: "Mix prayer potions and super restores, then extremes when the level allows. Stand at a bank or a portable well. Click one inventory, bank it, repeat. Leave a potion you will not use on Slayer.",
    late: "Mix overloads, or the combination the wiki ranks. Stand at the bank. Click until the secondaries run out. Leave 120 if you will not use those potions.",
    wear: "Wear a factory or botanist's outfit if you own it. A brooch helps if you use portable wells. The secondary stack matters more than the hat.",
    afk: "None. You mix.",
    fast: "The potion the wiki ranks, with secondaries already in the bank.",
    watch: "Do not buy herbs for 120 with no secondaries. Do not paste an Old School super combat recipe on this page.",
    words: "Secondary: the extra item in the potion. Overload: a late combat potion. It wants high Herblore. Portable well: a placeable well, if the game still has them.",
    page: "Herblore",
  },
  thieving: {
    tagline: "Prifddinas or the safe you can stand. Eat on stun.",
    deck: "Thieving is a stun you eat through. This page is the RuneScape sheet. Prifddinas wants Plague’s End.",
    need: "You can pick pockets today. Safes have their own level. Elves in Prifddinas want Plague's End.",
    money: "Safes and Prifddinas pay. Knights pay less. Check the wiki. Do not stand somewhere you cannot leave.",
    early: "Pickpocket men in Lumbridge, then stalls you can reach. Stand next to them. Click, and eat when you get stunned. Leave for safes when they open.",
    mid: "Crack safes when your level allows, or pickpocket knights until then. Stand at the safe or the knight. Click, eat the stun, click again. Leave a stall the wiki no longer ranks.",
    late: "Pickpocket workers in Prifddinas after Plague's End. Stand where they do not walk off. Click, and eat before the next stun. Leave for safes if you are not in the city yet.",
    wear: "Bring food. That is the kit. A camouflage piece only helps if the live page still lists it.",
    afk: "Prifddinas workers only if you can eat and look away. It is still a click.",
    fast: "The safe or the worker the wiki ranks. Eat before the second stun.",
    watch: "Do not paste Old School elves here with no Plague's End. Do not open a safe with no food.",
    words: "Stun: the hit that stops you. Eat first. Safe: a lock you click open. Prifddinas: the elf city, and the quest is the door.",
    page: "Thieving",
  },
  crafting: {
    tagline: "Jewellery and hide. Portables if they are up.",
    deck: "Crafting is a gem, a hide, or an urn at the bank. This page is the RuneScape sheet. Invention will want junk later — do not trash the stack you still need.",
    need: "You can start with leather. A portable crafter only helps if that item is still in the game.",
    money: "Jewellery can sell. Hides depend on the price. Check the wiki. Do not buy a 99 of one hide with nobody to sell it to.",
    early: "Make leather armour and gold jewellery. Stand at a bank. Click the leather or the gold. Leave the toy pieces when hides open.",
    mid: "Make dragonhide bodies, or the gem the wiki ranks. Stand at a bank, or a portable crafter. Click one inventory, bank it, repeat. Leave urns unless you will use them.",
    late: "Make the gem, hide, or urn the wiki ranks. Stand at the bank. Click until the stack is gone. Leave any stack Invention still needs in one piece.",
    wear: "Wear an artisan outfit if you own it. Bring the mould. A portable crafter helps if it is still live.",
    afk: "A bank preset of jewellery. You still click each inventory.",
    fast: "The hide or gem the wiki ranks, already bought.",
    watch: "Do not break the only hide stack you still need. Do not buy a 99 with no buyer.",
    page: "Crafting",
  },
  fletching: {
    tagline: "Broad tips and bows at the bank. Invention eats junk later.",
    deck: "Fletching is a bank click. This page is the RuneScape sheet. Broads want the Slayer unlock. Do not disassemble the only stack.",
    need: "You can start with logs and a knife. Broad arrows want the Slayer point unlock.",
    money: "This is a bank skill. Stringing bows can sell. Check the price before a huge buy.",
    early: "Cut shafts and string shortbows. Stand at a bank. Click the knife on the log. Leave the shortbows when maple opens.",
    mid: "String maple or yew longbows, or make broad arrows once they are unlocked. Stand at a bank. Click one inventory, then bank it. Leave a bow you will never use or string.",
    late: "Make broad arrows, bakriminel bolts, or the bow the wiki ranks. Stand at a bank. Click until the stack is gone. Leave the stack intact if Invention still needs it.",
    wear: "Nothing you wear changes the click. Bring a knife. Use a bank preset.",
    afk: "Stringing at a bank is slow. You still click each inventory.",
    fast: "The tip or bow the wiki ranks, with the materials in one preset.",
    watch: "Do not make broad arrows before the Slayer unlock. Do not break the only stack you needed.",
    page: "Fletching",
  },
  slayer: {
    tagline: "Laniakea when you can use her. Skip list on the wiki.",
    deck: "Slayer is the master and the skip list. This page is the RuneScape sheet. Nieve is Old School. Reaper tasks are bosses.",
    need: "You need a Slayer master. Laniakea wants a high level and her island. You buy block slots with points.",
    money: "The right skip list is how this pays. A bad task is the cost. Check the wiki block list.",
    early: "Use Turael or Mazchna for points, then leave Turael. Stand in their cave or city. Click the master, then the monster. Leave the point boost once you are past the early levels.",
    mid: "Use Kuradal or Duradel. Stand where the task sends you. Click the weapon that matches the monster's weakness. Leave junk tasks and spend the points on a block list.",
    late: "Use Laniakea when you can. Stand on her island. Click the task, then the monster. Leave Reaper tasks on the Bosses page.",
    wear: "Wear a Slayer helmet on a task. Use the weapon that matches the weakness. Aggression potions only on tasks that use them.",
    afk: "Some tasks walk to you. Not the whole 99.",
    fast: "A skip list, the right weapon, and the master the wiki ranks.",
    watch: "Do not put Nieve on this page. She is Old School. Do not write Reaper tasks as Slayer training.",
    words: "Task: the monster a master assigns. Turael is in Taverley. Mazchna is in Canifis. Vannaka is in the Edgeville dungeon. Duradel is upstairs in Shilo Village. Kuradal is inside the Ancient Cavern, after Barbarian Training. Laniakea is on Anachronia. Skip: cancel a bad task with points. Block: lock a monster off the list.",
    route: [
      {
        band: "1–50",
        method: "Points, then a master you can reach. Turael is the point tool.",
        place: "Turael is in Taverley, by the cave. Mazchna is in Canifis. Vannaka is in the Edgeville dungeon.",
        click: "Take the task, kill what he named, return. Use the style that matches the weakness.",
        leave: "Leave Turael once the points exist and a better master will take you.",
      },
      {
        band: "50–90",
        method: "Kuradal or Duradel. Block the tasks you will not do.",
        place: "Kuradal is in the Ancient Cavern, down the whirlpool by Otto's Grotto. That wants Barbarian Training. Duradel is upstairs in Shilo Village.",
        click: "Helmet on. Aggression potion only if the task walks to you. Skip with points, do not slog a task you already decided was junk.",
        leave: "Leave for Laniakea when her island will take you.",
      },
      {
        band: "90+",
        method: "Laniakea. Reaper is a boss assignment. It is not this page.",
        place: "Anachronia. The island is the door. Her cave is on it.",
        click: "Take the task, go where she sent you, use the weakness. Block the ones that waste the cluster.",
        leave: "Leave a Reaper task on the Bosses page. 120 is a cape. 99 already did the job for most fights.",
      },
    ],
    inventory: "A Slayer helmet, the weapon for the weakness, food, and a teleport back to the master. Leave the Old School cannon plan on the other client.",
    page: "Slayer",
  },
  hunter: {
    tagline: "Box trap you can leave. Anachronia is a map, not a guess.",
    deck: "Hunter is a trap you can leave, then Anachronia. This page is the RuneScape sheet. Birdhouse runs are Old School.",
    need: "You need box traps. Anachronia is the late island. Big Game Hunter has its own levels.",
    money: "Box traps and big game can pay. Check the hide price. Do not paste an Old School bird house timer here.",
    early: "Catch crimson swifts, then set the first box traps near a bank. Stand where you can see the traps. Click a trap when it falls. Leave quest rewards for later if you still have them.",
    mid: "Check box traps you can leave and come back to. Stand on the trap line the wiki names. Click, loot, reset. Leave for grenwalls or jadinkos only if the wiki still lists them at your level.",
    late: "Hunt on Anachronia, or do Big Game Hunter when the level allows. Stand where that hunt starts. Click the trap or the hunt tool. Leave the island if you cannot land there yet.",
    wear: "Wear the hunter outfit if you own it. Bring traps and the bait the live page names.",
    afk: "A box trap you set and come back to. Not a bird house clock.",
    fast: "The trap or hunt the wiki ranks at your level.",
    watch: "Do not put Old School bird houses on this page. Do not sail to Anachronia before you can land.",
    words: "Box trap: a trap you set, leave, and check. Anachronia: the dinosaur island. Big Game Hunter: the hunt there. It is not a bird house.",
    page: "Hunter",
  },
  mining: {
    tagline: "The Mining and Smithing rework owns the pick. Not Motherlode.",
    deck: "You mine the ore the rework wants, with a pick of the right tier. This page is RuneScape. The Motherlode Mine is the other game. You do not need 99 to use the ore.",
    need: "Do the Mining and Smithing rework tutorial. The pick has to match the rock. Higher rocks want the Mining level written on them. Check the live wiki before you copy an old layout.",
    money: "Ore you will smith is the useful hour. Extra ore is the coin hour if the price says so. A rockertunity hour is for levels, not a shop. Check the wiki. Do not price Old School amethyst here.",
    words: "Rockertunity: a spark on the rock. Click it for extra progress. Stone spirit: an item that gives extra ore. Ore box: the box that holds ore so you walk less.",
    early: "Mine copper, tin, and iron.",
    mid: "Mine the concentrated rock the wiki still lists.",
    late: "Pick the look-away rock, or the rock you click.",
    wear: "Wear the magic golem outfit if you own it. Use the best pick you can hold. Bring stone spirits for the ore you mean to keep.",
    afk: "The rock the wiki still calls the look-away hour. Not the Motherlode.",
    fast: "Rockertunities on the highest ore you can mine, if you will click them.",
    watch: "Do not paste the Motherlode onto this page. Do not use a bronze pick on a high rock.",
    route: [
      {
        band: "Early",
        method: "Mine copper, then tin, then iron. You are learning the swing and the ore box, not hunting a secret rock.",
        place: "Burthorpe, or the mine the tutorial left you in. Keep a bank or an ore box close.",
        click: "Click the rock until it is done. Bank the ore, or put it in the box.",
        leave: "Leave when the next rock on the guide turns white. Staying on copper because it is quiet wastes the hour.",
      },
      {
        band: "Mid",
        method: "Mine the concentrated rock the live wiki still ranks. Concentrated coal in the Living Rock Caverns is the name to check. If it is gone, use the rock the training page names.",
        place: "The Living Rock Caverns, if that coal is still listed. Otherwise the mine printed on the current training page.",
        click: "Click the rock. Click the rockertunity if you are looking. Missing one is fine. Mining the wrong tier is not.",
        leave: "Leave when your pick and your level open the next ore you will actually smith.",
      },
      {
        band: "Late · look away",
        method: "Mine the rock the wiki calls the look-away hour. Animica is the family to check. If the page names a different rock, that rock wins.",
        place: "The mine the training page gives for that rock. Not an Old School guild.",
        click: "Click once, wait, bank. Use stone spirits if you want the extra ore.",
        leave: "Leave when you have the ore your smithing goal needed, or when the wiki moves the rock.",
      },
      {
        band: "Late · click",
        method: "Mine the same tier, and click every rockertunity. This is the fast fork. It is not a second skill.",
        place: "The same mine, or the higher rock the wiki ranks for clicking. Do not paste granite from the other game.",
        click: "Click the spark on the rock. If you will not watch the screen, go back to the look-away rock.",
        leave: "Leave when you are watching a video instead of the sparks. That is the other rock's job.",
      },
    ],
    inventory:
      "Bring the best pick you can use, an ore box, and stone spirits for the ore you will keep. Wear golem pieces if you have them. Do not bring a Motherlode sack. That is the other game.",
    iron: "Smith what you mine. That is the point of the rework. Do not buy someone else's ore stack and call it your route.",
    stop: "Stop when you have the ore the smithing tier needed. If you already kill bosses, you can stop there. 99 is a cape.",
    mistakes:
      "Do not paste the Motherlode Mine onto this page. Do not mine starter iron for a members hour. Do not swing a bronze pick at a rock two tiers above it.",
    page: "Mining",
  },
  smithing: {
    tagline: "Heat and the rework furnace. Not Blast Furnace.",
    deck: "Smithing is heat on the rework furnace. This page is the RuneScape sheet. Blast Furnace and platebody spam are Old School.",
    need: "Use the same rework. Heat is the bar on the furnace. A higher bar wants your Smithing level, not a coal bag from the other game.",
    money: "Bars you will use are not a waste. Junk you cannot wear is. Check the wiki.",
    early: "Smith bronze and iron on the rework furnace. Stand at the Burthorpe furnace if you started there. Click the ore and keep the heat up. Leave a shop full of platebodies.",
    mid: "Smith the next bar on that progress. Stand at the furnace. Click unfinished items back into the heat. Leave the platebody pile.",
    late: "Smith the bar the wiki ranks, and keep the heat up. Stand at that furnace. Click until the bar is done. Leave burial armour unless the live page still lists it.",
    wear: "Wear a smithing suit if you own it. Use the best hammer. Protean bars only if you already own them.",
    afk: "The furnace sit the wiki still lists. Watch the heat. Not a Blast Furnace world.",
    fast: "The bar the wiki ranks, with the heat never dropped.",
    watch: "Do not paste the Blast Furnace from Old School. Do not smith a stack of platebodies you will not wear.",
    words: "Heat: the furnace bar you keep up. Rework: bars that match your level. Blast Furnace: the other game.",
    page: "Smithing",
  },
  fishing: {
    tagline: "Swarm or waterfall. Cook what you keep.",
    deck: "Fishing is a spot you can leave, or a swarm. This page is the RuneScape sheet. Barbarian fishing as the 99 plan is Old School.",
    need: "Bring a rod or a net for the fish. Waterfall fishing wants Prifddinas. Swarm fishing wants the spot the wiki still lists.",
    money: "Fish you cook or sell can pay. A swarm is mostly levels. Check the wiki.",
    early: "Catch shrimp, then trout and lobster at a bank spot. Stand next to that bank. Click the spot until the bag is full. Leave fly fishing if you do not need the food.",
    mid: "Catch monkfish, or the swarm the wiki ranks. Stand at that spot. Click, bank, repeat. Leave a fish you will not cook for combat.",
    late: "Fish the waterfall in Prifddinas, or the swarm. Stand where the page says. Click and look away between bags. Leave sailfish until the live page says your level is high enough.",
    wear: "Wear a fishing outfit if you own it. Use the best rod for that fish. Bring the bait the page lists.",
    afk: "A swarm or a waterfall you can leave. Not a fast harpoon from the other game.",
    fast: "The fish the wiki ranks. Outfit on.",
    watch: "Do not copy barbarian fishing across as the RuneScape road to 99. Do not fish the waterfall before Plague's End.",
    words: "Swarm: a fishing spot you can leave. Waterfall: the Prifddinas spot. It wants the elf quest. Barbarian fishing: the Old School method, not this page.",
    page: "Fishing",
  },
  cooking: {
    tagline: "The range that does not burn. Portables if they are up.",
    deck: "Cooking is the range that stops the burn. This page is the RuneScape sheet. The Hosidius kitchen is Old School.",
    need: "Cooking gauntlets come from Family Crest. Use a range, or a portable range if that item is still in the game.",
    money: "Cook what you fish. High fish can sell or feed you. Check burn rates on the wiki.",
    early: "Cook shrimp and trout you will eat. Stand at a range. Click the fish on the range. Leave a range that still burns them.",
    mid: "Cook monkfish and the food your combat uses. Stand at a range with gauntlets on. Click one bag, bank it, repeat. Leave for a portable range if one is up.",
    late: "Cook sailfish, or the fish the wiki ranks. Stand at a range that does not burn. Click with the gauntlets on. Leave the Hosidius kitchen to the other game.",
    wear: "Wear cooking gauntlets. A portable range helps if it is up. A chef's hat does not stop the burn.",
    afk: "A range that does not burn, one bag at a time. You still click.",
    fast: "The fish the wiki ranks, gauntlets on, on a range that does not burn.",
    watch: "Do not paste the Hosidius kitchen from Old School. Do not cook sharks on a range that still burns them.",
    page: "Cooking",
  },
  firemaking: {
    tagline: "A line of logs or a brazier. Not Wintertodt.",
    deck: "Firemaking is a line of logs or a brazier. This page is the RuneScape sheet. Wintertodt is Old School.",
    need: "Bring a tinderbox and logs. A portable brazier only helps if it is still in the game. There is no Wintertodt on this page.",
    money: "Usually you buy the levels. Magic and elder logs cost coins. Check the wiki. Do not buy a Wintertodt crate plan.",
    early: "Burn normal logs, then oak, in a line. Stand by a bank. Click the tinderbox, then add logs to the line. Leave one-by-one fires.",
    mid: "Burn maple or yew on a bonfire line, or a portable brazier if it is up. Stand at the line. Click a log onto the fire. Leave for logs you already cut if the price is silly.",
    late: "Burn magic, elder, or the log the wiki ranks. Stand on the same line or brazier. Click logs onto it. Leave Wintertodt to the other game.",
    wear: "Wear a firemaking outfit if you own it. Bring a tinderbox. Not a pyromancer coat.",
    afk: "A bonfire line, or a brazier you add logs to. Not Wintertodt.",
    fast: "The log the wiki ranks, already in the bank.",
    watch: "Do not put Wintertodt on this page. Do not light magic logs one by one with no line.",
    words: "Bonfire line: a row of fires you add logs to. Brazier: a portable fire, if the game still has it. Wintertodt: the Old School cold boss. Not this page.",
    page: "Firemaking",
  },
  woodcutting: {
    tagline: "The tree you can leave. Crystal and ivy at late levels.",
    deck: "Woodcutting is a tree you can leave. This page is the RuneScape sheet. Forestry events are Old School.",
    need: "Use an axe of your tier. Crystal trees want Prifddinas. Ivy wants the level, not a quest.",
    money: "Ivy is levels. Elder and crystal logs can pay. Check the price. Nests are a bonus, not the plan.",
    early: "Chop normal trees, then oak, then willow near a bank. Stand next to that bank. Click the tree and look away. Leave the stump when willow is open.",
    mid: "Chop maple, yew, or ivy. Stand on a tree you can leave. Click, wait, bank. Leave a tree you will not fletch or sell.",
    late: "Chop crystal trees in Prifddinas, or elder, or ivy. Stand at that tree. Click and look away. Leave if the crystal spot is too crowded.",
    wear: "Wear a woodcutting outfit if you own it. Use the best axe you can hold. A felling axe from the other game does not belong here.",
    afk: "Ivy, yew, or crystal. You can leave and come back.",
    fast: "The tree the wiki ranks. The axe tier comes first.",
    watch: "Do not paste Forestry from Old School. Do not chop normal trees to 99.",
    page: "Woodcutting",
  },
  farming: {
    tagline: "Compost from seed. 120 is tree runs on a sheet.",
    deck: "Farming is a run on a timer. This page is the RuneScape sheet, including 120. Tithe Farm is Old School.",
    need: "You need seeds and compost. Magic secateurs help. The player-owned farm is extra, not the whole skill.",
    money: "Herbs and trees can pay. Level 120 is a calendar of runs, not one sitting. Check seed prices.",
    early: "Add compost, then plant hops and the first herbs. Stand at the patch. Click compost, then the seed, then leave. Come back when it has grown.",
    mid: "Run herbs, and fruit trees when you can plant them. Stand at the first patch and follow the same lap. Click, teleport, click. Leave allotments unless you need the food.",
    late: "Run trees, fruit trees, and herbs on one lap, on toward 120. Stand at the first patch. Click, then leave while the crop grows. Use Manor Farm if you like it, not Tithe.",
    wear: "Wear a farming outfit if you own it. Bring magic secateurs and ultracompost.",
    afk: "The crop grows while you are gone. The run itself is a few clicks.",
    fast: "Tree runs on a timer. Check the wiki for the tree worth planting.",
    watch: "Do not paste Tithe Farm from Old School. Do not plant seeds with no compost.",
    words: "Run: you visit every patch, plant, and leave. Compost: the bucket that stops disease. Tithe Farm: an Old School field. It is not this page.",
    page: "Farming",
  },
  summoning: {
    tagline: "Charms first, then the pouch. The familiar is a tool.",
    deck: "Summoning is a charm, a pouch, and an obelisk. This page is the RuneScape sheet. The familiar is a tool, not a pet you never infuse.",
    need: "Wolf Whistle starts you. You need an obelisk. A pouch wants a charm of the right colour and a tertiary (the extra item).",
    money: "Charms are the gate. Pouches can cost or pay. Check the wiki. Do not buy tertiaries with no charms.",
    early: "Infuse pouches with gold charms. Stand at an obelisk. Click the pouch ingredients, then summon the one you will use. Leave a familiar you never infuse.",
    mid: "Use green and crimson charms on the pouch the wiki ranks. Stand at the obelisk. Click one inventory, bank it, repeat. Leave a combat pouch you will not take on Slayer.",
    late: "Use blue charms on the pouch the wiki ranks. Stand at the obelisk. Click until the charms run out. Leave elder charms until the page says your level is high enough.",
    wear: "Nothing beats the charm stack. Spirit gems help if you own them. The pouch is the kit.",
    afk: "One inventory at the obelisk, then you stop. Not a camp.",
    fast: "The pouch the wiki ranks, with charms and tertiaries already in the bank.",
    watch: "Do not keep a familiar you never infuse. Do not buy tertiaries with no charms.",
    words: "Charm: the coloured drop a monster leaves. You need it to make a pouch. Pouch: the bag you infuse at an obelisk. Tertiary: the extra item that pouch wants.",
    page: "Summoning",
  },
  dungeoneering: {
    tagline: "Floors. Bind the weapon you will keep using.",
    deck: "Dungeoneering is floors in Daemonheim. This page is the RuneScape sheet. Bind the weapon you will use again.",
    need: "Bring a ring of kinship. Higher floors want more complexity. Your surface gear does not come in.",
    money: "Tokens buy the unlocks. The skill itself is floors. Check what the token shop is worth.",
    early: "Run small floors alone. Stand at the Daemonheim entrance. Click the floor, and bind the first weapon you will keep. Leave a friend outside until you know the doors.",
    mid: "Run complexity 6, in a size you can clear. Stand inside the floor. Click the doors, and bind the weapon you use on the surface. Leave empty rushes.",
    late: "Run large floors, and sinkholes if they are still on the calendar. Stand at the start with a bind already chosen. Click the route. Leave a rush with an empty bind.",
    wear: "The bind slot is the kit. Do not bring surface armour into Daemonheim.",
    afk: "None. A floor is a route you walk.",
    fast: "The floor size the wiki ranks, with a bind already chosen.",
    watch: "Do not rush with no bind and call it 120. Do not bring surface gear into the dungeon.",
    words: "Floor: one dungeon in Daemonheim. You clear it and leave. Bind: the weapon you lock in so you start with it next time. Token: the shop currency from floors.",
    page: "Dungeoneering",
  },
  divination: {
    tagline: "Wisp to crater. Caches on the daily timer.",
    deck: "Divination is a wisp into a crater, plus the cache. This page is the RuneScape sheet. The cache is the daily, not a substitute for the colony.",
    need: "You can start today. Each colony has a level. Caches are on a timer.",
    money: "Energy can sell. Caches are free levels. Check the price. Do not skip a year of caches and then buy a story.",
    early: "Harvest pale wisps, then the next one you can reach. Stand at that colony. Click the wisp, then the crater. Do a cache when the timer is up.",
    mid: "Harvest the wisp you can click, and do the cache every day. Stand at the colony. Click, convert only if you need the energy. Leave a cache you skipped for a week.",
    late: "Harvest ancestral or incandescent wisps, into the crater, plus the cache. Stand at that colony. Click the wisp, deposit, repeat. Leave for the colony the wiki ranks if the top one is empty.",
    wear: "Wear the elder divination outfit if you own it. Bring an empty inventory for energy. The crater is the tool.",
    afk: "A colony you can leave for a minute. The cache is a daily. It is not look-away.",
    fast: "The colony the wiki ranks, plus the cache when it is up.",
    watch: "Do not skip caches for a year. Do not harvest wisps and never put them in the crater.",
    words: "Wisp: the spark you harvest. Crater: where you put the energy. Cache: the daily free levels. Do not skip it.",
    page: "Divination",
  },
  invention: {
    tagline: "Disassemble junk. Augment the piece you will keep.",
    deck: "Invention is junk you can lose, and one item you will keep. This page is the RuneScape sheet. Do not disassemble the weapon you still use.",
    need: "You need 80 Smithing, 80 Crafting, 80 Divination, and the tutorial. Augmentors and siphons come after.",
    money: "Components are the bank. Turning a weapon you still use into parts is not a method. Check which junk is actually junk.",
    early: "Do the tutorial, then break cheap junk. Stand at an inventor's workbench. Click disassemble on items you can lose. Leave the weapon you still swing.",
    mid: "Augment a weapon you will keep, then siphon it. Stand wherever you already fight. Click the siphon when it is ready. Leave a blog that tells you to break that weapon.",
    late: "Research, and keep using the item you already use. Stand at the bench for discoveries. Click siphon, not disassemble, on the good item. Leave a gimmick you bought only to break.",
    wear: "Wear the augmented item. Use the perk the wiki ranks for that slot. Break junk armour you were going to throw out.",
    afk: "Siphon the weapon you already swing. Discovery is not look-away.",
    fast: "Discoveries, then the item you already use. Junk, augment, siphon.",
    watch: "Do not break a weapon you still use. Do not buy a toy just to smash it.",
    words: "Disassemble: break junk into parts. Augment: attach a tool to an item you will keep. Siphon: take the levels off without breaking it.",
    page: "Invention",
  },
  archaeology: {
    tagline: "Dig, then restore. A damaged artefact is not the finish.",
    deck: "Archaeology is a dig and then a restore. This page is the RuneScape sheet. A bank full of damaged artefacts is not a level.",
    need: "Do the tutorial site. Use a mattock of your tier. Collectors and qualifications open later sites.",
    money: "Restored artefacts and materials can pay. Level 120 is time at a hotspot. Check the material price.",
    early: "Dig the tutorial site, then the next site the journal opens. Stand on the hotspot. Click until you have a piece, then restore it at the bench. Leave damaged pieces in the bank.",
    mid: "Dig the site the journal just opened. Stand on a hotspot that lasts. Click, then walk to the bench and restore. Leave the damaged pile in the dirt, not the bank.",
    late: "Dig the site and relic the wiki ranks. Stand on that hotspot. Click, restore at the bench, repeat. Leave a cache unless the live page still lists it.",
    wear: "Wear the archaeology outfit if you own it. Use the best mattock you can hold. Bring materials for the restore.",
    afk: "A hotspot that lasts. The restore at the bench is the click.",
    fast: "The hotspot the wiki ranks, then the restore. Damaged is not finished.",
    watch: "Do not bank damaged artefacts and never restore them. Do not dig with a mattock two tiers too low.",
    words: "Hotspot: the dirt you dig. Mattock: this skill's pick. Restore: fix the piece at a bench. Damaged in the bank is not a level.",
    page: "Archaeology",
  },
  necromancy: {
    tagline: "Rituals and Kili’s tasks. Bosses stay on the Bosses page.",
    deck: "Necromancy is rituals in the City of Um and the weapon Kili upgrades. This page is the RuneScape sheet. Rasial stays on Bosses.",
    need: "Do the tutorial. Go to the City of Um. Kili upgrades the weapon. Talent points are part of the skill.",
    money: "Ritual materials cost coins. Fighting with the style can pay. Check the ink and bone price.",
    early: "Do the tutorial, the first rituals, and the first talent picks. Stand at the ritual site in the City of Um. Click the ritual, and fix a disturbance if one appears. Leave any plan that skips the tutorial.",
    mid: "Do Kili's tasks so the weapon actually upgrades. Stand where she sends you, and at the ritual site between tasks. Click her task, then the ritual. Leave a combat camp that skips her.",
    late: "Do the ritual the wiki ranks, and fight with the weapon she upgraded. Stand at that site. Click disturbances when they appear. Leave Rasial on the Bosses page.",
    wear: "Wear necromancy armour of your tier. Use the weapon Kili just upgraded. Bring ritual materials, not a melee switch.",
    afk: "Combat on the undead the wiki names, if that camp is still quiet. A ritual with disturbances is not look-away.",
    fast: "The ritual the wiki ranks, disturbances clicked, then Kili if she still has a task.",
    watch: "Do not call the City of Um a guide and leave Kili out. Do not write Rasial as the training method.",
    words: "Ritual: the circle you draw in the City of Um. Disturbance: a spark you click so the ritual does not fail. Kili: the smith who upgrades the weapon. Do not skip her.",
    page: "Necromancy",
  },
};

/** Trimmed skillcape. Cloth is the body. Trim is the strip. Sampled from the cape, not a guess. */
const CAPE: Record<string, { cloth: string; trim: string }> = {
  Attack: { cloth: "#8c1010", trim: "#d4b030" },
  Strength: { cloth: "#0c7a48", trim: "#d42018" },
  Defence: { cloth: "#4878a8", trim: "#d8d0a0" },
  Ranged: { cloth: "#487818", trim: "#a06028" },
  Prayer: { cloth: "#d0d0d0", trim: "#e0c040" },
  Magic: { cloth: "#8a8470", trim: "#3030a8" },
  Runecraft: { cloth: "#9a9a9a", trim: "#d09028" },
  Construction: { cloth: "#8a8468", trim: "#d09028" },
  Hitpoints: { cloth: "#d42018", trim: "#d0d0d0" },
  Constitution: { cloth: "#d4c0a0", trim: "#d02020" },
  Agility: { cloth: "#1e2878", trim: "#8a3824" },
  Herblore: { cloth: "#0e7a18", trim: "#e0c030" },
  Thieving: { cloth: "#7a3068", trim: "#1a1a1a" },
  Crafting: { cloth: "#7a5a30", trim: "#e0b020" },
  Fletching: { cloth: "#0e6868", trim: "#e0b020" },
  Slayer: { cloth: "#1c1c1c", trim: "#a01010" },
  Hunter: { cloth: "#6a6840", trim: "#4a2818" },
  Mining: { cloth: "#5a5840", trim: "#4aa0b8" },
  Smithing: { cloth: "#4a4830", trim: "#e0b020" },
  Fishing: { cloth: "#6a98b8", trim: "#e0b020" },
  Cooking: { cloth: "#6a2878", trim: "#c02020" },
  Firemaking: { cloth: "#d07018", trim: "#e8c040" },
  Woodcutting: { cloth: "#b08040", trim: "#2a7a38" },
  Farming: { cloth: "#1a7a30", trim: "#b0d070" },
  Sailing: { cloth: "#205070", trim: "#685040" },
  Summoning: { cloth: "#9090a8", trim: "#e0c040" },
  Dungeoneering: { cloth: "#8a4010", trim: "#e8b888" },
  Divination: { cloth: "#6838d0", trim: "#40e8e8" },
  Invention: { cloth: "#e6c018", trim: "#20a0e0" },
  Archaeology: { cloth: "#e4e4ee", trim: "#1a1a1a" },
  Necromancy: { cloth: "#161616", trim: "#b020e8" },
};

export function capeColors(name: string) {
  return CAPE[name] ?? { cloth: "#e6d000", trim: "#fff4b0" };
}

function luma(hex: string) {
  const n = Number.parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function lift(hex: string, min = 120) {
  if (luma(hex) >= min) return hex;
  const n = Number.parseInt(hex.slice(1), 16);
  const scale = min / Math.max(luma(hex), 8);
  const ch = (c: number) => Math.min(255, Math.round(c * scale)).toString(16).padStart(2, "0");
  return `#${ch((n >> 16) & 255)}${ch((n >> 8) & 255)}${ch(n & 255)}`;
}

function show(hex: string) {
  return luma(hex) >= 48 ? hex : lift(hex, 48);
}

/** Title is the strip. A black strip is lifted so it can be read. Hover stays the cloth. */
export function capeInk(name: string) {
  return lift(capeColors(name).trim);
}

export function capeStyle(name: string): { "--cape": string; "--trim": string } {
  const { cloth, trim } = capeColors(name);
  return { "--cape": show(cloth), "--trim": lift(trim) };
}

function mix(hex: string, other: string, t: number) {
  const read = (h: string) => {
    const n = Number.parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const [ar, ag, ab] = read(hex);
  const [br, bg, bb] = read(other);
  const ch = (a: number, b: number) => Math.round(a * (1 - t) + b * t).toString(16).padStart(2, "0");
  return `#${ch(ar, br)}${ch(ag, bg)}${ch(ab, bb)}`;
}

/** Dark sheet in the cape's two colours. Cloth washes the field. The strip marks the type. */
export function skillPageStyle(name: string): CSSProperties {
  const cloth = show(capeColors(name).cloth);
  const accent = capeInk(name);
  return {
    ...capeStyle(name),
    "--skill-bg": mix(cloth, "#101218", 0.82),
    "--skill-well": "#161820",
    "--skill-line": cloth,
    "--skill-accent": accent,
    "--skill-muted": mix(accent, "#b7ad96", 0.45),
  } as CSSProperties;
}

function keyOf(skill: Skill) {
  return skill.name.toLowerCase().replace(/[^a-z]/g, "");
}

function sentences(text: string) {
  return text
    .split(/(?<=\.)\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function bandFrom(label: string, text: string): SkillBand {
  const parts = sentences(text);
  return {
    band: label,
    method: parts[0] ?? text,
    place: parts[1] ?? text,
    click: parts[2] ?? parts[0] ?? text,
    leave: parts[3] ?? parts[parts.length - 1] ?? text,
  };
}

export function skillGuides(): SkillGuide[] {
  return SKILLS.map((skill) => {
    const key = keyOf(skill);
    const osrs = skill.editions.includes("OSRS");
    const note = osrs ? OSRS_NOTE[key] : RS3_NOTE[key];
    const page = note?.page ?? skill.name;
    const wiki = osrs ? osrsWiki(note?.wikiPage ?? page) : rs3Wiki(note?.wikiPage ?? page);
    const trainPage = note?.train ?? (osrs ? `Pay-to-play_${page}_training` : `${page}_training`);
    const train = osrs ? osrsWiki(trainPage) : rs3Wiki(trainPage);
    const client = osrs ? "Old School RuneScape" : "RuneScape";
    const worldKey = key === "runecrafting" ? "runecraft" : key;
    const tagline = note?.tagline ?? "Confirm the live wiki for the method.";
    const deck =
      note?.deck ??
      `${skill.name} is trained on ${client}. ${tagline} The live wiki keeps the rate.`;
    const wear = note?.wear ?? "Wear what the method needs. Confirm the live page.";
    const money = note?.money ?? "Wiki wins on whether the method pays. Wiki for this month’s gp/XP.";
    return {
      skill,
      slug: skill.id,
      hook: tagline,
      tagline,
      deck,
      unlock: note?.need ?? "Confirm the unlock on the live wiki before you buy supplies.",
      route: note?.route ?? [
        bandFrom("Early", note?.early ?? "Start where the training page starts."),
        bandFrom("Mid", note?.mid ?? "Confirm the live wiki."),
        bandFrom("Late", note?.late ?? "Confirm the live wiki."),
      ],
      inventory:
        note?.inventory ??
        `${wear} Bring only what this method uses. Leave the spare gear in the bank.`,
      money,
      iron:
        note?.iron ??
        "If you cannot buy the supplies, gather them yourself. Stay on the earlier step until you have them.",
      kit: wear,
      mistakes: note?.mistakes ?? note?.watch ?? "Do not copy a method from the other game. Check the live wiki first.",
      stop:
        note?.stop ??
        "Stop when you have the level you came for. A quest, a prayer, or a weapon. Level 99 is a cape. You do not need it to use the skill.",
      words: note?.words,
      world: REAL_WORLD[worldKey] ?? "This skill is a job with a place, a tool, and a bill. The live wiki keeps the rate.",
      wiki,
      train,
      moving: note?.moving,
    };
  });
}

export const SKILL_GUIDES = skillGuides();

export function skillGuideById(id: string) {
  return SKILL_GUIDES.find((row) => row.slug === id);
}

export function sisterSkill(row: SkillGuide) {
  const other = row.skill.editions[0] === "OSRS" ? "RS3" : "OSRS";
  const name =
    row.skill.name === "Hitpoints" ? "Constitution" : row.skill.name === "Constitution" ? "Hitpoints" : row.skill.name;
  return SKILL_GUIDES.find((item) => item.skill.editions.includes(other) && item.skill.name === name);
}

const CANON_KEY = "rbs-skills-canon";

export function loadSkillCanon(): "OSRS" | "RS3" {
  try {
    const value = localStorage.getItem(CANON_KEY);
    if (value === "OSRS" || value === "RS3") return value;
  } catch {
    /* private mode */
  }
  return "OSRS";
}

export function saveSkillCanon(canon: "OSRS" | "RS3") {
  try {
    localStorage.setItem(CANON_KEY, canon);
  } catch {
    /* private mode */
  }
}
