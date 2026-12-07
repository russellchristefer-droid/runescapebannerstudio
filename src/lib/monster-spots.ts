/** Walk to the creature. Doors, floors, and teleports. Not a drop table. */
const SPOTS: Record<string, string> = {
  "osrs-goblin":
    "Goblin Village, north of Falador and west of Ice Mountain. A second pack sits east of Lumbridge, over the river. The village politics are the quest. These are the yard.",
  "osrs-cow":
    "The field east of Lumbridge, across the bridge, north of the wheat. A second pen is north of the windmill. Hide and beef. Not a dungeon.",
  "osrs-hillgiant":
    "Edgeville Dungeon. Trapdoor in the ruined building south of Edgeville, by the ditch. Their door inside wants a brass key. Big bones. Also a room in the Catacombs of Kourend.",
  "osrs-lesserdemon":
    "Taverley Dungeon, the ladder south of the witch’s house. Lesser demons are the first demon room, before the dusty-key gate. Also the Wizard’s Tower basement and the Chasm of Fire.",
  "osrs-greaterdemon":
    "Taverley Dungeon past the lesser demons, and the Chasm of Fire under the Karuulm mountain. Brimhaven Dungeon has a room too, after the 875-coin axe door or Karamja gloves. Catacombs of Kourend is the multi room.",
  "osrs-blackdemon":
    "Taverley Dungeon, deep, past the blue dragons. Catacombs of Kourend is the burst room. Chasm of Fire has them on the lower floors. The demonic gorillas of Ape Atoll are not this task.",
  "osrs-hellhound":
    "Taverley Dungeon, the room before the blue dragons, cannon allowed. Wilderness: the hellhound camp near the resource area by the Lava Maze. Cerberus is the boss under the Taverley hellhounds, on Bosses.",
  "osrs-crawlinghand":
    "Slayer Tower, north-west of Canifis. Ground floor. Priest in Peril to cross the Salve. Slayer ring to the door, fairy ring CKS, or Kharyrll then north-west.",
  "osrs-banshee":
    "Slayer Tower, first floor. Same door as the hands. Earmuffs or a slayer helm before the room. An 18 Agility shortcut on that floor shortens the walk.",
  "osrs-infernalmage":
    "Slayer Tower, second floor, with the bloodveld and the spectres. Protect from Magic. Single-way.",
  "osrs-bloodveld":
    "Slayer Tower second floor, or the Catacombs of Kourend. The tower is single. The Catacombs are the multi room. Mutated bloodveld are a different assignment.",
  "osrs-gargoyle":
    "Slayer Tower top floor, the south-west room. They do not die until a rock hammer, or the helmet perk, finishes them. Grotesque Guardians are the roof boss, on Bosses.",
  "osrs-nechryael":
    "Slayer Tower top floor, south-east, or the Catacombs of Kourend. Death spawn is the mechanic. Greater nechryael are the Catacombs variant.",
  "osrs-abyssal":
    "Slayer Tower top floor, north room, or the Catacombs of Kourend. No cannon in the tower. They teleport a few tiles.",
  "osrs-spectre":
    "Slayer Tower, second floor. Nose peg or slayer helm. Deviant spectres are the Catacombs variant, a different file.",
  "osrs-jelly":
    "Fremennik Slayer Dungeon. Cave in the mountain east of Rellekka. Slayer ring goes to that door. Jellies are past the crawlers. Warped jellies are the deeper variant.",
  "osrs-turoth":
    "Fremennik Slayer Dungeon, the far rooms. Leaf-bladed or broad weapons. Ordinary metal bounces. Same cave as the kurask.",
  "osrs-kurask":
    "Fremennik Slayer Dungeon, past the turoth. Same leaf-bladed gate. Slayer ring to the Rellekka cave.",
  "osrs-cockatrice":
    "Fremennik Slayer Dungeon, the early rooms. Mirror shield. The basilisks are the next room.",
  "osrs-basilisk":
    "Fremennik Slayer Dungeon, past the cockatrice. Same mirror shield. Basilisk Knights are the Jormungand’s Prison room, a later assignment.",
  "osrs-pyrefiend":
    "Fremennik Slayer Dungeon, mid-cave. Also a pack in the Catacombs of Kourend. They hit with magic.",
  "osrs-cavecrawler":
    "Fremennik Slayer Dungeon, the first rooms inside the Rellekka mountain cave. Poison. Sip before the first hit.",
  "osrs-dagannoth":
    "Lighthouse basement, west of the Barbarian Outpost, after Horror from the Deep. Waterbirth Island after The Fremennik Trials, with the jarl’s permission. The Kings are the boss room, on Bosses.",
  "osrs-dustdevil":
    "Smoke Dungeon, the cave south of Pollnivneach, or the Catacombs of Kourend. Face mask or slayer helm. The Catacombs are the burst room. Smoke devils are a different cave.",
  "osrs-smokedevil":
    "Smoke Devil Dungeon. A separate cave south of Pollnivneach, not the Smoke Dungeon. Face mask. Thermonuclear smoke devil is the boss room, on Bosses.",
  "osrs-darkbeast":
    "Mourner Tunnels under West Ardougne, after Mourning’s End Part II, with a light source. Iorwerth Dungeon in Prifddinas, after Song of the Elves. The Catacombs do not have them.",
  "osrs-ankou":
    "Stronghold of Security, fourth floor, the Sepulchre of Death. The hole is in Barbarian Village. Also the Catacombs of Kourend.",
  "osrs-minotaur":
    "Stronghold of Security, first floor, the Vault of War. Entrance is the hole in Barbarian Village, between the bar and the river. Search the centre chest to go down.",
  "osrs-wolf":
    "Same Vault of War, first floor of the Stronghold of Security, with the minotaurs. White wolves on White Wolf Mountain are a different hill.",
  "osrs-rat":
    "Vault of War, first floor of the Stronghold of Security, with the minotaurs and the wolves. Lumbridge and Varrock have yard rats. This file is the stronghold.",
  "osrs-giantrat":
    "Stronghold of Security, second floor, the Catacomb of Famine. Lumbridge Swamp caves and the sewers are the other rooms.",
  "osrs-fleshcrawler":
    "Catacomb of Famine, second floor of the Stronghold of Security. They hit harder than the rats beside them.",
  "osrs-zombie":
    "Catacomb of Famine, second floor. A later shade-floor variant sits on the Sepulchre. Varrock sewers are the other classic room.",
  "osrs-catablepon":
    "Pit of Pestilence, third floor of the Stronghold of Security. They drain Strength. Search the centre chest on the floor above to get here.",
  "osrs-spider":
    "Pit of Pestilence, third floor, with the catablepon. The giant spiders are the next pack in the same floor.",
  "osrs-giantspider":
    "Pit of Pestilence, third floor. Some variants poison. The third-floor scorpions are the other poison.",
  "osrs-scorpion":
    "Pit of Pestilence, third floor of the Stronghold. Poison. Pit scorpions under the Legends’ Guild are a different file.",
  "osrs-ghost":
    "Sepulchre of Death, fourth floor of the Stronghold of Security. Salve amulet works. Crumble Undead if you have the spell.",
  "osrs-shade":
    "Sepulchre of Death, fourth floor. These are stronghold shades, not the Mort’ton shades of Shades of Mort’ton.",
  "osrs-skeleton":
    "Sepulchre of Death, fourth floor. Crush. Also the classic yard skeletons in the Edgeville and Varrock sewers.",
  "osrs-lizardman":
    "Kebos Lowlands. The canyon west of Shayzien, and the battlefront. Lizardman shamans are a different camp, and the shaman boss stays on Bosses.",
  "osrs-wyrm":
    "Karuulm Slayer Dungeon, the caves of Mount Karuulm on Kebos. Boots of stone, brimstone, or granite, unless the elite Kourend diary is done. Wyrms are the first large room.",
  "osrs-drake":
    "Karuulm Slayer Dungeon, deeper than the wyrms. Same boots. Not a dragon task.",
  "osrs-hydra":
    "Karuulm Slayer Dungeon, the hydra room before the boss door. Same boots. Alchemical Hydra is the boss, on Bosses.",
  "osrs-deviantspectre":
    "Catacombs of Kourend only. Stairs at the Kourend Castle statue, or a Dark Altar teleport. Nose peg or slayer helm. Not the tower spectres.",
  "osrs-firegiant":
    "Waterfall Dungeon under Baxtorian Falls, after Waterfall Quest. Also Brimhaven Dungeon, the Stronghold Slayer Cave, and the Catacombs of Kourend.",
  "osrs-icegiant":
    "Asgarnian Ice Dungeon. Ladder on the shore south of Port Sarim, west of Mudskipper Point. A second camp is on the Ice Plateau in the deep Wilderness. Protect item there.",
  "osrs-mossgiant":
    "Varrock Sewers, the moss-giant fork, and Crandor after Dragon Slayer I. Also the Catacombs of Kourend and a Wilderness camp.",
  "osrs-troll":
    "Death Plateau and the Troll Stronghold, the road north of Burthorpe, after the troll quests. Ice trolls are on the Fremennik Isles, Jatizso, a different assignment if the master named them.",
  "osrs-suqah":
    "Lunar Isle, after Lunar Diplomacy. Boat from Rellekka with a seal of passage, or the Moonclan teleport. They melee and cast.",
  "osrs-waterfiend":
    "Ancient Cavern, the whirlpool under Baxtorian Falls, after the barbarian pyre training. Also the side caves of Kraken Cove. Kraken itself is on Bosses.",
  "osrs-skeletalwyvern":
    "Asgarnian Ice Dungeon, the deeper wyvern hall. Elemental shield, mind shield, or dragonfire ward. Ancient wyverns are the Fossil Island file.",
  "osrs-spiritualwarrior":
    "God Wars Dungeon, north of Trollheim. 60 Strength on the boulder, or the agility route. Bandos door, 40 kill count. Saradomin also has them. Graardor is on Bosses.",
  "osrs-spiritualranger":
    "God Wars Dungeon, Armadyl door, 40 kill count. Saradomin has them too. Kree’arra is on Bosses.",
  "osrs-spiritualmage":
    "God Wars Dungeon, Zamorak door, 40 kill count. Saradomin has them too. K’ril is on Bosses.",
  "osrs-fossilwyvern":
    "Wyvern Cave on Fossil Island, the north-east cave. Museum camp boat from the Digsite. Spitting, taloned, and long-tailed share the cave. Elemental or mind shield.",
  "osrs-araxyte":
    "Morytania Spider Cave. The webbed cave is north-east of Darkmeyer’s outer wall. Spider cave teleport, ectophial then south, or fairy ring ALQ. Priest in Peril, and a word with Drezel, before the teleport scroll works. Araxxor is the boss cavern, on Bosses.",
  "osrs-warpedtb":
    "Poison Waste Dungeon, west of Castle Wars, after Path of Glouphrie. Terrorbirds and tortoises share the cave. Not the elf plague quests.",
  "osrs-warpedto":
    "Same Poison Waste Dungeon as the terrorbirds. West of Castle Wars. Path of Glouphrie is the door.",
  "osrs-cavehorror":
    "The cave on the east of Mos Le’Harmless, after Cabin Fever. Witchwood icon from the island, worn, or they drain you. Charter or the trouble brewing route to the island.",
  "osrs-greendragon":
    "Wilderness. East of the Ferox Enclave, north of the Graveyard of Shadows, and east of the Lava Maze. Myths’ Guild basement after Dragon Slayer II. Protect item. Antifire. The ditch is the line.",
  "osrs-bluedragon":
    "Taverley Dungeon, past the dusty key or the 70 Agility pipe. Also the Ogre Enclave, the Heroes’ Guild basement, the Myths’ Guild basement, the Isle of Souls dungeon, and the Ruins of Tapoyauik.",
  "osrs-blackdragon":
    "Taverley Dungeon, deeper than the blues. Also the Evil Chicken’s Lair under the Champions’ Guild, and the Myths’ Guild basement. King Black Dragon is on Bosses.",
  "osrs-reddragon":
    "Brimhaven Dungeon, the 875-coin axe door or Karamja gloves. Also Forthos Dungeon and the Myths’ Guild basement. Antifire.",
  "osrs-babygreendragon":
    "Brimhaven Dungeon and the Myths’ Guild basement. They do not breathe fire. Baby bones, not a hide. Adults are a different assignment.",
  "osrs-babybluedragon":
    "Taverley Dungeon, with the adults. Also the Myths’ Guild basement, the Isle of Souls, Corsair Cove Dungeon, and the Ruins of Tapoyauik. They do not breathe fire.",
  "osrs-babyreddragon":
    "Brimhaven Dungeon, Forthos Dungeon, the Myths’ Guild basement, and the Dragon Nest. They do not breathe fire.",
  "osrs-babyblackdragon":
    "Taverley Dungeon, the Charred Dungeon, the Myths’ Guild basement, and the Evil Chicken’s Lair. They do not breathe fire. King Black Dragon stays on Bosses.",
  "osrs-bronzedragon":
    "Brimhaven Dungeon and the Catacombs of Kourend. First metal. Antifire. They are never the only dragon in the room.",
  "osrs-irondragon":
    "Brimhaven Dungeon and the Catacombs of Kourend. Antifire. A visage is a rumour, not a plan.",
  "osrs-steeldragon":
    "Same floors as iron: Brimhaven Dungeon and the Catacombs of Kourend. Heavier defence. Antifire.",
  "osrs-mithrildragon":
    "Ancient Cavern only. Whirlpool under Baxtorian Falls, after the barbarian pyre training. Magic, ranged, and dragonfire. Antifire.",
  "osrs-adamantdragon":
    "Lithkren Vault, after Dragon Slayer II. Digsite pendant to Fossil Island, then the boat, or the vault teleport once unlocked. Antifire.",
  "osrs-runedragon":
    "Lithkren Vault, the later hall, after Dragon Slayer II. Same road as the adamant dragons. The Queen Black Dragon is not this game.",
  "osrs-lavadragon":
    "Lava Dragon Isle, Wilderness levels 36 to 42, west of the Lava Maze. Rowboat or the stepping stones. Protect item. Antifire. Bury or bank on the isle.",
  "osrs-brutalgreendragon":
    "Ancient Cavern only, the whirlpool under Baxtorian Falls. Not a green-dragon task and not in the Wilderness. Antifire.",
  "osrs-brutalbluedragon":
    "Catacombs of Kourend. Not the Taverley adults. Antifire.",
  "osrs-brutalreddragon":
    "Catacombs of Kourend. Not the Brimhaven adults. Antifire.",
  "osrs-brutalblackdragon":
    "Catacombs of Kourend, the upper brutal hall. Antifire. King Black Dragon stays on Bosses.",
  "osrs-frostdragon":
    "Grimstone Dungeon, the island north of Weiss. 87 Sailing to moor, and an eternal brazier for the icy sea. After one docking, fairy ring DLP is inside the dungeon. A west cave is task-only. No cannon. Not the RuneScape resource dungeon.",
  "osrs-cavekraken":
    "Kraken Cove. Cave on the coast east of the Piscatoris Fishing Colony. Fairy ring AKQ, then east. A fishing explosive wakes one. The Kraken boss is the pool, on Bosses.",
  "osrs-giantbat":
    "Legends’ Guild basement, the first room. The guild is east of East Ardougne, after Legend’s Quest. The cape of legends is the door.",
  "osrs-pitscorpion":
    "Legends’ Guild basement, past the bats. Poison. Not a slayer task. Not the Stronghold scorpions.",
  "osrs-shadowwarrior":
    "Legends’ Guild basement, the deep room. The left half of a shield is the old drop story. Confirm the live drop before you camp.",

  "rs3-goblin":
    "Goblin Village, north of Falador, west of Ice Mountain. A second pack is east of Lumbridge. Burthorpe lodestone, then south, is the short walk to the village.",
  "rs3-cow":
    "The paddock east of Lumbridge, across the bridge. Lumbridge lodestone, east over the river. Hide is still the lesson.",
  "rs3-hillgiant":
    "Edgeville Dungeon. Ladder south of Edgeville. Their room wants a brass key. Edgeville lodestone, then south. Big bones.",
  "rs3-lesserdemon":
    "Taverley Dungeon, ladder south of the witch’s house. Also the Crandor and Karamja caves, and the Wilderness. Taverley lodestone is the short walk.",
  "rs3-greaterdemon":
    "Taverley Dungeon, Brimhaven Dungeon, and Kuradal’s Dungeon on task. The Brimhaven axe door is 875 coins or Karamja gloves.",
  "rs3-hellhound":
    "Taverley Dungeon, the room before the blue dragons. Wilderness camps exist. Not a God Wars commander.",
  "rs3-abyssal":
    "Slayer Tower top floor, north-west of Canifis, and the Abyss. Canifis lodestone, then north-west. Priest in Peril to enter Morytania. They teleport.",
  "rs3-gargoyle":
    "Slayer Tower, the top floor. Finish them with the rock hammer or the equivalent, or they do not drop. Kuradal’s Dungeon also assigns a room.",
  "rs3-spectre":
    "Slayer Tower, upper floors. Nose peg, masked earmuffs, or a slayer helmet. Bare-faced is the wipe.",
  "rs3-nechryael":
    "Slayer Tower, top floor. Death spawn. A personal slayer dungeon can copy them. The tower is the public room.",
  "rs3-bloodveld":
    "Slayer Tower. Mutated bloodveld are under Meiyerditch, a different file. Do not camp the wrong room.",
  "rs3-banshee":
    "Slayer Tower, the banshee floor. Earmuffs or a slayer helmet. Mighty banshees are the Pollnivneach dungeon.",
  "rs3-darkbeast":
    "Temple of Light, the mourner tunnels west of West Ardougne, after Mourning’s End Part II. Bring a light source. Kuradal’s Dungeon has a task room. Prifddinas is the later city, not this door.",
  "rs3-kurask":
    "Fremennik Slayer Dungeon, east of Rellekka, and the Pollnivneach Slayer Dungeon. Leaf-bladed or broad. Ordinary weapons bounce.",
  "rs3-turoth":
    "Pollnivneach Slayer Dungeon, under the town. Magic carpet or a Pollnivneach tablet. Same leaf-bladed gate as the kurask.",
  "rs3-jelly":
    "Fremennik Slayer Dungeon, the cave east of Rellekka. They hit with magic.",
  "rs3-firegiant":
    "Waterfall Dungeon under Baxtorian Falls, and Brimhaven Dungeon. Baxtorian is the old room. Brimhaven wants the axe door.",
  "rs3-waterfiend":
    "Ancient Cavern. Whirlpool under Baxtorian Falls, after the barbarian training. Crush helps. They cast.",
  "rs3-edimmu":
    "Edimmu resource dungeon in Prifddinas, on the east side of the city. Plague’s End to enter the city. 115 Dungeoneering to open the resource door. 90 Slayer to fight. There is no Old School room.",
  "rs3-ripper":
    "A cave in the Wilderness, south of the Demonic Ruins. Protect item. Some versions keep the door task-only. Not an Old School creature.",
  "rs3-aquanite":
    "Fremennik Slayer Dungeon, the deeper water room, east of Rellekka. Not an Old School task.",
  "rs3-ganodermic":
    "Polypore Dungeon, bottom floor. The cave is east of Canifis, in the swamp. Canifis lodestone, then east. Night spiders are the floors above.",
  "rs3-airut":
    "The Arc. Cyclosis and other uncharted isles, the boat from Port Sarim after Impressing the Locals. Kuradal’s Dungeon has a task room. Heavy melee.",
  "rs3-camel":
    "Sophanem Slayer Dungeon. Entrance south of the temple of Icthlarin, in the south-west of the city. Partial Icthlarin’s Little Helper to reach Sophanem. Menaphos lodestone, then the gate, is the short road after Contact!. The clones are the mechanic.",
  "rs3-automaton":
    "The Guthixian temple east of the Legends’ Guild, after The World Wakes. Three bodies: guardian, tracer, generator. Not a world boss.",
  "rs3-souldevourer":
    "Sophanem Slayer Dungeon, several faces in the lower halls. Same door as the camel warriors, south of the temple of Icthlarin. Amascut’s raid stays on Bosses.",
  "rs3-livingwyvern":
    "The wyvern cave on the icy island north of the Fremennik coast. Not the Old School Fossil Island cave. Shield as the live page says. Icy breath.",
  "rs3-muspah":
    "The cave at the Mahjarrat ritual site, north of the Fremennik hunter area. Tale of the Muspah is the road. They change attack style.",
  "rs3-nihil":
    "Freneskae, through the World Gate in the Lumbridge crater, after Fate of the Gods. Four faces: smoke, shadow, blood, and ice, in different parts of that world. Name the one on the assignment.",
  "rs3-frostdragon":
    "Resource dungeon inside the Asgarnian Ice Dungeon. Ladder on the shore south of Port Sarim. 85 Dungeoneering on the resource door. Antifire. Bones are why people camp.",
  "rs3-celestialdragon":
    "Dragontooth Island resource dungeon, the south-east of the island, after One of a Kind. Ghost captain at Port Phasmatys, ghostspeak amulet or the hard Morytania tasks. A hoardstalker ring or the Dungeoneering cape goes to the door. Not the Queen Black Dragon.",
  "rs3-gemstonedragon":
    "Gemstone cavern under the Shilo Village mine. Shilo Village quest, Karamja gloves 3 or better, and a word with Kelhar. On task he lets you down. Off task he wants an uncut dragonstone, onyx, or an incomplete hydrix. Dragonstone, onyx, and hydrix dragons share the cavern.",
  "rs3-irondragon":
    "Brimhaven Dungeon. Axe door, 875 coins or Karamja gloves. Antifire. Metal dragons share the halls.",
  "rs3-reddragon":
    "Brimhaven Dungeon, and Red Dragon Isle in the Wilderness. The isle is a risk trip. Protect item. Antifire. King Black Dragon is the lair under the isle, on Bosses.",
  "rs3-bluedragon":
    "Taverley Dungeon, past the dusty key or the agility pipe. Also the Ogre Enclave and the Heroes’ Guild basement. Antifire.",
  "rs3-greendragon":
    "Wilderness. East of the Graveyard of Shadows, and the camps north of the Lava Maze. Chaos Tunnels has a side room. Protect item. Antifire.",
  "rs3-blackdragontask":
    "Taverley Dungeon, deeper than the blues, and the Evil Chicken’s Lair. Antifire. King Black Dragon stays on Bosses.",
  "rs3-blackdemon":
    "Taverley Dungeon and the Chaos Tunnels. The tunnels are the maze under the Wilderness. K’ril stays on Bosses.",
  "rs3-lavastrykewyrm":
    "Wilderness mounds, around the lava east of the Lava Maze. Stomp the mound to wake one. Protect item. Not the desert or jungle cousins.",
  "rs3-icestrykewyrm":
    "Two doors. The cave east of Rellekka wants Tale of the Muspah and a fire cape, TokHaar-Kal, or the point unlock. The Frozen Waste Plateau mounds, deep Wilderness, do not. Weak to fire.",
  "rs3-mutatedjadinko":
    "Jadinko Lair, south of Shilo Village, on the Karamja coast. Herblore Habitat is the neighbour. Three sizes in the lair. Shilo Village is the quest door.",
  "rs3-seeker":
    "Stalker dungeon. A cave in the Kharidian Desert, east of Pollnivneach. Soulgazers are the heavier room in the same dungeon.",
  "rs3-soulgazer":
    "Stalker dungeon, the deeper room, same desert cave as the seekers. East of Pollnivneach.",
  "rs3-acheronmammoth":
    "Acheron, an island in the Arc. Boat from Port Sarim after Impressing the Locals. They knock you back. The island is the room.",
  "rs3-crystalshapeshifter":
    "Tarddiad, the crystal island. World Gate in the Lumbridge crater, after The Light Within. They change form. Match the style. Prifddinas is the later city, not this fight.",
  "rs3-vyrewatch":
    "Darkmeyer and the streets of Meiyerditch, after Branches of Darkmeyer. Blisterwood. Darkmeyer has a lodestone once the city is open.",
  "rs3-dagannoth":
    "Waterbirth Island, after The Fremennik Trials, and the Lighthouse basement after Horror from the Deep. The Kings are the boss room, on Bosses.",
  "rs3-dustdevil":
    "Smoke Dungeon. Cave south of Pollnivneach. Face mask or slayer helmet. Magic carpet to the town, then south.",
  "rs3-spiritualwarrior":
    "God Wars Dungeon, the boulder north of Trollheim. 60 Strength, or the agility path. Bandos door wants kill count. Graardor is on Bosses.",
  "rs3-corruptedworker":
    "Sophanem Slayer Dungeon, the corrupted halls. Entrance south of the temple of Icthlarin. A feather of Ma’at finishes the kill. Buy feathers from the guard. The raid stays on Bosses.",
  "rs3-nightspider":
    "Polypore Dungeon, the upper lanes. Cave east of Canifis. Ganodermic beasts are the bottom floor.",
  "rs3-rorarius":
    "Monastery of Ascension. Cave in the Feldip Hills, south of Yanille. Yanille lodestone, then south. Keystones are the drop. Legiones stay on Bosses.",
  "rs3-gladius":
    "Same Monastery of Ascension, the heavier sword-unit. South of Yanille. Legiones stay on Bosses.",
  "rs3-capsarius":
    "Same monastery. They heal the room. Kill them first or the pull stands back up. South of Yanille.",
  "rs3-scutarius":
    "Same monastery, the shield-unit. South of Yanille. Play the bar. Legiones stay on Bosses.",
  "rs3-adamantdragon":
    "Brimhaven Dungeon resource dungeon. Axe door first, then the resource door. Antifire. Heavier than iron. The Queen Black Dragon is a different lair.",
  "rs3-runedragon":
    "Same Brimhaven resource dungeon as the adamant dragons. Antifire and prayer. Confirm the hall before you camp.",
  "rs3-bronzedragon":
    "Brimhaven Dungeon, the metal halls. Axe door. Antifire. They share the floor with iron and steel.",
  "rs3-steeldragon":
    "Brimhaven Dungeon, with the bronze and iron. Antifire. Defence is the difference.",
  "rs3-mithrildragon":
    "Ancient Cavern, the whirlpool under Baxtorian Falls, after the barbarian training. Magic, ranged, and dragonfire. Antifire.",
  "rs3-babygreendragon":
    "Manor Farm, north of East Ardougne. Not a dungeon and not a combat green. They do not breathe fire.",
  "rs3-babybluedragon":
    "Taverley Dungeon, with the adult blues. They cast. They do not breathe fire.",
  "rs3-babyreddragon":
    "Brimhaven Dungeon, the cubs beside the red-dragon halls. They do not breathe fire.",
  "rs3-babyblackdragon":
    "Chaos Tunnels and the Evil Chicken’s Lair. Not the Taverley adults. They do not breathe fire.",
  "rs3-dragonstonedragon":
    "Gemstone cavern, the first hall under the Shilo Village mine. Kelhar, Karamja gloves 3, Shilo Village. 95 Slayer. Antifire. Their breath eats the potion timer.",
  "rs3-onyxdragon":
    "Same gemstone cavern, the next hall. 98 Slayer. A wilderness camp sits south-east of Red Dragon Isle. The cavern is the task room.",
  "rs3-hydrixdragon":
    "Same gemstone cavern, the far hall. 101 Slayer. A 94 Agility shortcut at the entrance skips to them. Stay in melee or the spikes dump adrenaline. Black stone dragon is on Bosses.",
  "rs3-livingrock":
    "Living Rock Caverns. Entrance on the west of the Dwarven Mine, under Ice Mountain. Falador lodestone, then north into the mine. Remains are why people sit.",
  "rs3-desertstryke":
    "Mounds in the Al Kharid desert, south of the city and north of the Bandit Camp. Stomp the mound. Not the lava cousin.",
  "rs3-junglestryke":
    "Mounds south of Shilo Village, in the Karamja jungle. Stomp the mound. Shilo Village is the quest door.",
  "rs3-abyssalsavage":
    "The Abyssal Area in the Wilderness, past the ordinary abyssal demons. They teleport. Lords are the next room. Protect item.",
  "rs3-abyssallord":
    "The same Abyssal Area, the late room. Wilderness. Not an Old School catacomb.",
  "rs3-brutishdino":
    "Anachronia, the northern camps. Boat from the Dig Site, then the lodestone after the first landing. Heavy melee.",
  "rs3-feraldino":
    "Anachronia, the common eastern packs. Same boat from the Dig Site. The first dinosaur most people learn.",
  "rs3-venomdino":
    "Anachronia, the swamp packs. Poison. Sip before the first hit. Same island.",
  "rs3-mutatedbloodveld":
    "Meiyerditch Laboratories, under the city, after Legacy of Seergaze. Not the Canifis tower bloodveld.",
  "rs3-tormenteddemon":
    "The Ancient Guthixian temple, and the caves of Ghorrock, after While Guthix Sleeps. They swap protection prayer. Match the style. Not a world boss.",
  "rs3-cockroach":
    "Stronghold of Player Safety. The hole north of Falador. Not a slayer task. The cellar is the room. Then leave.",
  "rs3-mightybanshee":
    "Pollnivneach Slayer Dungeon, under the town. Earmuffs. Heavier than the tower banshee. Magic carpet to Pollnivneach.",
  "rs3-glacor":
    "Land of Snow, the ritual plateau, after Ritual of the Mahjarrat. The Arch-Glacor is the Elder God Wars room, on Bosses.",
  "rs3-giantbat":
    "Legends’ Guild basement, first room. The guild is east of East Ardougne, after Legend’s Quest.",
  "rs3-pitscorpion":
    "Legends’ Guild basement, past the bats. Poison. Not the Stronghold scorpions.",
  "rs3-shadowwarrior":
    "Legends’ Guild basement, the deep room. Confirm the live drop. The left half of a shield is the old story.",
  "rs3-ankou":
    "Stronghold of Security, fourth floor, the Sepulchre of Death. The hole is in Barbarian Village. Search the centre chest on each floor to go down.",
  "rs3-minotaur":
    "Stronghold of Security, first floor, the Vault of War. Hole in Barbarian Village.",
  "rs3-wolf":
    "Vault of War, first floor of the Stronghold, with the minotaurs. White wolves are a different hill.",
  "rs3-rat":
    "Stronghold of Security, the early floors. Yard rats in Lumbridge are the other lesson.",
  "rs3-giantrat":
    "Catacomb of Famine, second floor of the Stronghold of Security.",
  "rs3-fleshcrawler":
    "Catacomb of Famine, second floor. Faster than the rats.",
  "rs3-zombie":
    "Catacomb of Famine, second floor. Varrock Sewers are the other classic room.",
  "rs3-catablepon":
    "Pit of Pestilence, third floor of the Stronghold. They drain Strength.",
  "rs3-spider":
    "Pit of Pestilence, third floor, with the catablepon.",
  "rs3-giantspider":
    "Pit of Pestilence, third floor. The small spiders are the same floor.",
  "rs3-scorpion":
    "Pit of Pestilence, third floor. Poison. Pit scorpions under the Legends’ Guild are a different file.",
  "rs3-ghost":
    "Sepulchre of Death, fourth floor of the Stronghold. Salve works.",
  "rs3-shade":
    "Sepulchre of Death, fourth floor. Not a Mort’ton shade.",
  "rs3-skeleton":
    "Sepulchre of Death, fourth floor. Crush. Edgeville and Varrock sewers are the other rooms.",
};

export function monsterSpot(id: string, where: string): string {
  return SPOTS[id] ?? where;
}
