export type QuestDoor = {
  name: string;
  start: string;
  opens: string;
  leave: string;
  href: string;
};

const osrs = (title: string) => `https://oldschool.runescape.wiki/w/${encodeURIComponent(title.replace(/ /g, "_"))}`;
const rs3 = (title: string) => `https://runescape.wiki/w/${encodeURIComponent(title.replace(/ /g, "_"))}`;

/** The quests the skill and fight pages already name. Not a full quest list. */
export const OSRS_DOORS: QuestDoor[] = [
  {
    name: "Waterfall Quest",
    start: "Almera’s house, north of Baxtorian Falls. The falls are west of the Barbarian Outpost.",
    opens: "Attack and Strength, up to 30, if you are still under that. The melee pages start here.",
    leave: "Leave it if both skills are already past 30. The reward does not raise a skill that has passed the cap.",
    href: osrs("Waterfall Quest"),
  },
  {
    name: "Rune Mysteries",
    start: "Duke Horacio, on the first floor of Lumbridge Castle.",
    opens: "Runecraft, and the air altar east of Falador.",
    leave: "Leave once the air altar is open. The rest of the skill is on the Runecraft page.",
    href: osrs("Rune Mysteries"),
  },
  {
    name: "The Restless Ghost",
    start: "Father Aereck, in the Lumbridge chapel.",
    opens: "The first prayer points, and the ghost’s coffin under the church.",
    leave: "Leave when the points are on the account. Bones do the rest.",
    href: osrs("The Restless Ghost"),
  },
  {
    name: "Priest in Peril",
    start: "King Roald, in Varrock Palace.",
    opens: "Morytania. Canifis, and Mazchna, sit on the other side of the temple.",
    leave: "Leave once the temple toll is paid. The Myreque line is a later door.",
    href: osrs("Priest in Peril"),
  },
  {
    name: "Bone Voyage",
    start: "The barge north of the Digsite, east of Varrock.",
    opens: "Fossil Island. Ammonite crabs, bird houses, and the museum camp.",
    leave: "Leave when the barge will take you. You do not need the whole island on the first landing.",
    href: osrs("Bone Voyage"),
  },
  {
    name: "Monkey Madness I",
    start: "King Narnode, at the top of the Grand Tree. The stronghold is west of Ardougne.",
    opens: "The dragon scimitar. Zeke in Al Kharid sells it after the quest, if you have 60 Attack.",
    leave: "Leave when the scimitar is in the bank. Monkey Madness II is a different door.",
    href: osrs("Monkey Madness I"),
  },
  {
    name: "Desert Treasure I",
    start: "The archaeological expert in the Bedabin Camp, then the Exam Centre south of Varrock if you have not spoken to him.",
    opens: "Ancient Magicks. Ice Burst is the Magic page after this.",
    leave: "Leave when the spellbook can be swapped at the pyramid. You do not need 94 Magic to finish the quest.",
    href: osrs("Desert Treasure I"),
  },
  {
    name: "Children of the Sun",
    start: "Noah or Alina, east of Varrock Square.",
    opens: "Varlamore. The Gemstone Crab is in the Tlati Rainforest after this.",
    leave: "Leave when the continent is on the map. Perilous Moons is the next door, not this one.",
    href: osrs("Children of the Sun"),
  },
  {
    name: "Perilous Moons",
    start: "The entrance to Neypotzli, under Cam Torum, after Children of the Sun.",
    opens: "The moons, and the sulphur naguas. The nagua still wants 48 Slayer and Protect from Melee.",
    leave: "Leave when you can walk into Neypotzli. The fight is on the Attack page, not a second quest.",
    href: osrs("Perilous Moons"),
  },
  {
    name: "Monkey Madness II",
    start: "The gnome stronghold again, after Monkey Madness I and the elf quests the guide names.",
    opens: "Kruk’s dungeon on Ape Atoll. Maniacal monkeys. The chin hour lives there.",
    leave: "Leave when the greegree will pass you. A crowded world is not a reason to restart the quest.",
    href: osrs("Monkey Madness II"),
  },
  {
    name: "Sins of the Father",
    start: "Slepe, east of the Hallowed Sepulchre, after the Myreque quests.",
    opens: "Darkmeyer. The Hallowed Sepulchre is the Agility page after this.",
    leave: "Leave when the city gate opens. The floors are a course, not more quest dialogue.",
    href: osrs("Sins of the Father"),
  },
  {
    name: "Song of the Elves",
    start: "Lletya, after the elf quests. Elena is the usual first word.",
    opens: "Prifddinas. Elves to pickpocket, the Gauntlet, and Zalcano.",
    leave: "Leave when the city lodestone works. 99 is not the quest.",
    href: osrs("Song of the Elves"),
  },
];

export const RS3_DOORS: QuestDoor[] = [
  {
    name: "Necromancy!",
    start: "The Underworld portal just north of the Draynor lodestone, beside Death’s office.",
    opens: "Necromancy, the death guard, and the City of Um. Rituals are the skill page after the tutorial.",
    leave: "Leave when the ritual site will take you. Kili’s tasks are the weapon, not a second start.",
    href: rs3("Necromancy!"),
  },
  {
    name: "The Temple at Senntisten",
    start: "Dr Nabanik, at the Digsite, east of Varrock.",
    opens: "Ancient Curses. Soul Split is on that list. A pile of bones does not unlock it.",
    leave: "Leave when the curse book is on the prayer list. The bones stay on the Prayer page.",
    href: rs3("The Temple at Senntisten"),
  },
  {
    name: "Plague's End",
    start: "The elf line, after Within the Light. Arianwyn is the word the guide uses.",
    opens: "Prifddinas. The Hefin course, cleansing crystals, crystal trees, and the waterfall fish.",
    leave: "Leave when the city is open. Do not paste an Old School elf hour onto this client.",
    href: rs3("Plague's End"),
  },
  {
    name: "Barbarian Training",
    start: "Otto Godblessed, in his grotto north of Baxtorian Falls.",
    opens: "The Ancient Cavern. Kuradal, the mid Slayer master, stands inside it.",
    leave: "Leave when the whirlpool will take you. Fishing and Herblore extras are optional.",
    href: rs3("Barbarian Training"),
  },
  {
    name: "Shilo Village",
    start: "The cart in Brimhaven, on the west side of the village.",
    opens: "Shilo Village. Duradel is upstairs.",
    leave: "Leave when the cart runs. The village shops are not the quest.",
    href: rs3("Shilo Village"),
  },
  {
    name: "New Foundations",
    start: "Bill, at the fort site east of Varrock.",
    opens: "Fort Forinthry. The Construction page uses those frames after the fort stands.",
    leave: "Leave when the first building is up. Later fort quests are a series, not this door.",
    href: rs3("New Foundations"),
  },
  {
    name: "Rune Mysteries",
    start: "The Wizards’ Tower, south of Draynor.",
    opens: "The first rune path. The Runespan is the later island, not this quest.",
    leave: "Leave once you can enter a rune shop with a purpose. Essence running from 2007 is the other game.",
    href: rs3("Rune Mysteries"),
  },
];

export const DIARY_DOORS: QuestDoor[] = [
  {
    name: "Kandarin hard",
    start: "The 'Wedge', outside Camelot, north of Seers' Village.",
    opens: "Camelot Teleport can land at the Seers’ Village bank. That is why the Agility page names this diary.",
    leave: "Leave the lower tiers once the teleport is the only reason you opened the book.",
    href: osrs("Kandarin Diary"),
  },
  {
    name: "Ardougne hard",
    start: "Two-pints, in East Ardougne, south of the marketplace.",
    opens: "A better knight pickpocket, and the cloak teleport to the farm.",
    leave: "Leave it if you are not standing on the Ardougne knights. The cloak is the reason.",
    href: osrs("Ardougne Diary"),
  },
  {
    name: "Kourend & Kebos elite",
    start: "The diary is on Zeah. The elite list is the one that changes the dungeon.",
    opens: "The Karuulm Slayer Dungeon without boots of stone, brimstone, or granite.",
    leave: "Leave the lower tiers once the boots are the only reason you opened the book.",
    href: osrs("Kourend & Kebos Diary"),
  },
  {
    name: "Lumbridge & Draynor hard",
    start: "Hatius Cosaintus, in the Lumbridge castle courtyard.",
    opens: "High Alchemy on the explorer’s ring. The ring is the reason. The courtyard is not.",
    leave: "Leave it once the ring is in the bank. It is not a combat unlock.",
    href: osrs("Lumbridge & Draynor Diary"),
  },
];
