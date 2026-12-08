const DATA={
 "patch": "7.42a",
 "antiques": [
  {
   "name": "Ballista",
   "slug": "ballista",
   "icon": "icons/items/ballista.png",
   "cost": 6500,
   "stats": [
    "+15 Damage",
    "+15 Agility",
    "+10 Strength",
    "+10 Intelligence",
    "+400 Attack Range (Ranged Only)"
   ],
   "effects": [
    {
     "name": "Certain Strike",
     "text": "Empowers your next attack with 250 bonus magical damage and True Strike. Ranged Attackers have +350 bonus range for the attack."
    },
    {
     "name": "Siege Shot",
     "text": "Attacks knock the target back 50 units and deal 65 magical damage."
    }
   ],
   "summary": "Ranged attacks knock enemies back. Certain Strike adds range and never misses.",
   "tier": "A",
   "category": "weapon",
   "heroes": [
    "arc_warden",
    "gyrocopter",
    "hoodwink",
    "invoker",
    "lina",
    "mirana",
    "muerta",
    "snapfire",
    "sniper",
    "troll_warlord",
    "venomancer",
    "windrunner"
   ],
   "recipes": [
    {
     "scroll": 1800,
     "total": 6500,
     "ing": [
      {
       "name": "Enchanted Quiver",
       "icon": "icons/items/enchanted-quiver.png"
      },
      {
       "name": "Dragon Lance",
       "icon": "icons/items/dragon-lance.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Book of the Dead",
   "slug": "book-of-the-dead",
   "icon": "icons/items/book-of-the-dead.png",
   "cost": 6450,
   "stats": [
    "+35 Strength",
    "+45 Intelligence"
   ],
   "effects": [
    {
     "name": "Greater Demonic Summoning",
     "text": "Summon 2 demonic warriors and 2 demonic archers that last 65 seconds. The Warrior burns mana every hit and deals magical damage to whoever kills it. The Archer has a basic dispel ability with a slow and a passive movement speed aura."
    }
   ],
   "summary": "Summon two warriors and two archers for 65 seconds to burn mana and dispel enemies.",
   "tier": "B",
   "category": "utility",
   "heroes": [
    "arc_warden",
    "crystal_maiden",
    "dark_seer",
    "dazzle",
    "hoodwink",
    "invoker",
    "keeper_of_the_light",
    "largo",
    "lina",
    "muerta",
    "oracle",
    "shredder",
    "snapfire",
    "techies",
    "venomancer",
    "void_spirit"
   ],
   "recipes": [
    {
     "scroll": 1250,
     "total": 6450,
     "ing": [
      {
       "name": "Necronomicon (Level 3)",
       "icon": "icons/items/necronomicon-3.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Devil’s Will",
   "slug": "devils-will",
   "icon": "icons/items/devils-will.png",
   "cost": 8500,
   "stats": [
    "+11 All Attributes",
    "+250 Health",
    "+475 Mana",
    "+210 Cast Range"
   ],
   "effects": [
    {
     "name": "Energy Burst",
     "text": "Deals 900 base magical damage to one enemy."
    },
    {
     "name": "Profane Power",
     "text": "Last-hitting Captains with Energy Burst permanently improves Devil's Will. Each level adds 100 damage and 30 cast range. The first upgrade takes 1 Captain kill. Each subsequent upgrade takes 1 more than the previous one."
    }
   ],
   "summary": "Blast an enemy for 900 magic damage. Finish Captains with the blast to grow its damage and range.",
   "tier": "B",
   "category": "caster",
   "heroes": [
    "crystal_maiden",
    "invoker",
    "keeper_of_the_light",
    "lina",
    "oracle",
    "shredder",
    "techies",
    "void_spirit"
   ],
   "recipes": [
    {
     "scroll": 1100,
     "total": 8500,
     "ing": [
      {
       "name": "Dagon (Level 5)",
       "icon": "icons/items/dagon-5.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Elven Tunic",
   "slug": "elven-tunic",
   "icon": "icons/items/elven-tunic.png",
   "cost": 5500,
   "stats": [
    "+6 Armor",
    "+30 Movement Speed",
    "+30% Evasion",
    "+60 Attack Speed"
   ],
   "effects": [],
   "summary": "Dodge 30% of attacks and gain 60 attack speed to keep firing while repositioning.",
   "tier": "B",
   "category": "defense",
   "heroes": [
    "axe",
    "gyrocopter",
    "kez",
    "legion_commander",
    "lina",
    "marci",
    "mars",
    "mirana",
    "sniper",
    "spirit_breaker",
    "troll_warlord",
    "ursa",
    "void_spirit"
   ],
   "recipes": [
    {
     "scroll": 500,
     "total": 5500,
     "ing": [
      {
       "name": "Pelt of the Old Wolf",
       "icon": "icons/items/pelt-of-the-old-wolf.png"
      },
      {
       "name": "Hyperstone",
       "icon": "icons/items/hyperstone.png"
      },
      {
       "name": "Talisman of Evasion",
       "icon": "icons/items/talisman-of-evasion.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Force Boots",
   "slug": "force-boots",
   "icon": "icons/items/force-boots.png",
   "cost": 4800,
   "stats": [
    "+115 Movement Speed",
    "+30 Health Regeneration",
    "+175 Health",
    "+10 Intelligence",
    "+300 Mana",
    "+2.5 Mana Regeneration"
   ],
   "effects": [
    {
     "name": "Force",
     "text": "Pushes the target 750 units in the direction they are facing. Dispels if cast on an ally."
    },
    {
     "name": "Aether",
     "text": "Increases the cast range of your abilities and items by 200."
    }
   ],
   "summary": "Push a target 750 units. Casting on an ally also dispels them.",
   "tier": "A",
   "category": "mobility",
   "heroes": [
    "arc_warden",
    "crystal_maiden",
    "dark_seer",
    "dazzle",
    "hoodwink",
    "invoker",
    "keeper_of_the_light",
    "largo",
    "lina",
    "mirana",
    "oracle",
    "shredder",
    "snapfire",
    "techies",
    "venomancer"
   ],
   "recipes": [
    {
     "scroll": 0,
     "total": 4800,
     "ing": [
      {
       "name": "Boots of Speed",
       "icon": "icons/items/boots.png"
      },
      {
       "name": "Force Staff",
       "icon": "icons/items/force-staff.png"
      },
      {
       "name": "Aether Lens",
       "icon": "icons/items/aether-lens.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Giant’s Ring",
   "slug": "giants-ring",
   "icon": "icons/items/giants-ring.png",
   "cost": 5700,
   "stats": [
    "+40 Strength",
    "+5 Health Regeneration"
   ],
   "effects": [
    {
     "name": "Giant's Foot",
     "text": "Grow larger and walk over units. 100% of your strength is dealt as magical damage per second to enemies you are standing on top of."
    }
   ],
   "summary": "Walk over units and deal your Strength as magic damage each second to enemies beneath you.",
   "tier": "B",
   "category": "defense",
   "heroes": [
    "axe",
    "dark_seer",
    "kunkka",
    "largo",
    "legion_commander",
    "marci",
    "mars",
    "shredder",
    "snapfire",
    "spirit_breaker",
    "techies",
    "troll_warlord",
    "ursa",
    "venomancer"
   ],
   "recipes": [
    {
     "scroll": 1200,
     "total": 5700,
     "ing": [
      {
       "name": "Ring of Health",
       "icon": "icons/items/ring-of-health.png"
      },
      {
       "name": "Reaver",
       "icon": "icons/items/reaver.png"
      },
      {
       "name": "Ogre Axe",
       "icon": "icons/items/ogre-axe.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Havoc Hammer",
   "slug": "havoc-hammer",
   "icon": "icons/items/havoc-hammer.png",
   "cost": 5300,
   "stats": [
    "+35 Damage",
    "+35 Strength",
    "+60 Area of Effect"
   ],
   "effects": [
    {
     "name": "Havoc",
     "text": "Pulls enemies in a 400 range around you, slowing them by 55% for 3 seconds and dealing 195 + 1.65x your str as magical damage."
    }
   ],
   "summary": "Pull nearby enemies inward, slow them and deal magic damage based on Strength.",
   "tier": "A",
   "category": "weapon",
   "heroes": [
    "axe",
    "dark_seer",
    "kunkka",
    "largo",
    "legion_commander",
    "mars",
    "shredder",
    "snapfire",
    "spirit_breaker",
    "techies"
   ],
   "recipes": [
    {
     "scroll": 0,
     "total": 5300,
     "ing": [
      {
       "name": "Reaver",
       "icon": "icons/items/reaver.png"
      },
      {
       "name": "Chasm Stone",
       "icon": "icons/items/chasm-stone.png"
      },
      {
       "name": "Mithril Hammer",
       "icon": "icons/items/mithril-hammer.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Khanda",
   "slug": "khanda",
   "icon": "icons/items/khanda.png",
   "cost": 4600,
   "stats": [
    "+6 All Attributes",
    "+5.5 Health Regeneration",
    "+2.25 Mana Regeneration",
    "+32 Damage"
   ],
   "effects": [
    {
     "name": "Empower Spell",
     "text": "Damaging single target spells deal an additional 150 + 60% of your attack damage as magical damage. The attack damage portion has a 30% chance to critically strike for 200%."
    }
   ],
   "summary": "Single-target damage spells add 150 magic damage plus 60% of your attack damage.",
   "tier": "B",
   "category": "caster",
   "heroes": [
    "arc_warden",
    "hoodwink",
    "largo",
    "lina",
    "oracle",
    "sniper"
   ],
   "recipes": [
    {
     "scroll": 0,
     "total": 4600,
     "ing": [
      {
       "name": "Phylactery",
       "icon": "icons/items/phylactery.png"
      },
      {
       "name": "Crystalys",
       "icon": "icons/items/lesser-crit.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Minotaur Horn",
   "slug": "minotaur-horn",
   "icon": "icons/items/minotaur-horn.png",
   "cost": 3925,
   "stats": [
    "+20 Strength",
    "+25% Slow Resistance",
    "+350 Health",
    "+6 Health Regeneration",
    "+25 Movement Speed"
   ],
   "effects": [
    {
     "name": "Stampede",
     "text": "Charges toward an enemy unit at 900 bonus movement speed, stunning it for 1.5 seconds on arrival. Enemies you charge through are bashed aside and take 25% of your movement speed as magical damage. You are debuff immune during the charge and for 3 seconds after it ends."
    }
   ],
   "summary": "Charge through enemies with debuff immunity and stun your target for 1.5 seconds.",
   "tier": "A",
   "category": "mobility",
   "heroes": [
    "axe",
    "dark_seer",
    "kunkka",
    "legion_commander",
    "marci",
    "mars",
    "shredder",
    "spirit_breaker"
   ],
   "recipes": [
    {
     "scroll": 0,
     "total": 3925,
     "ing": [
      {
       "name": "Sange",
       "icon": "icons/items/sange.png"
      },
      {
       "name": "Vanguard",
       "icon": "icons/items/vanguard.png"
      },
      {
       "name": "Wind Lace",
       "icon": "icons/items/wind-lace.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Paladin Sword",
   "slug": "paladin-sword",
   "icon": "icons/items/paladin-sword.png",
   "cost": 4950,
   "stats": [
    "+45 Damage",
    "+20 Strength",
    "+30% Slow Resistance",
    "+15% Health Restoration",
    "+20% Lifesteal",
    "+10% Spell Lifesteal"
   ],
   "effects": [],
   "summary": "Heal through sustained damage with 20% lifesteal and 10% spell lifesteal.",
   "tier": "A",
   "category": "defense",
   "heroes": [
    "arc_warden",
    "axe",
    "crystal_maiden",
    "dark_seer",
    "gyrocopter",
    "invoker",
    "keeper_of_the_light",
    "kez",
    "kunkka",
    "largo",
    "legion_commander",
    "lina",
    "marci",
    "mars",
    "mirana",
    "muerta",
    "oracle",
    "shredder",
    "snapfire",
    "sniper",
    "spirit_breaker",
    "troll_warlord",
    "ursa",
    "venomancer",
    "void_spirit",
    "windrunner"
   ],
   "recipes": [
    {
     "scroll": 1000,
     "total": 4850,
     "ing": [
      {
       "name": "Sange",
       "icon": "icons/items/sange.png"
      },
      {
       "name": "Vampire Fangs",
       "icon": "icons/items/vampire-fangs.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Penta-Edged Sword",
   "slug": "penta-edged-sword",
   "icon": "icons/items/penta-edged-sword.png",
   "cost": 6500,
   "stats": [
    "+87 Damage",
    "+7 Armor",
    "+100 Attack Range (Melee Only)"
   ],
   "effects": [
    {
     "name": "Maiming Strike",
     "text": "Empowers your next attack, causing it to be a critical strike dealing 185% damage, and slowing the target by 40% movement speed and 60 attack speed for 3 seconds."
    }
   ],
   "summary": "Land an empowered 185% critical hit that slows movement and attacks for 3 seconds.",
   "tier": "B",
   "category": "weapon",
   "heroes": [
    "axe",
    "kez",
    "kunkka",
    "legion_commander",
    "marci",
    "mars",
    "troll_warlord",
    "ursa"
   ],
   "recipes": [
    {
     "scroll": 1500,
     "total": 6500,
     "ing": [
      {
       "name": "Broom Handle",
       "icon": "icons/items/broom-handle.png"
      },
      {
       "name": "Broadsword",
       "icon": "icons/items/broadsword.png"
      },
      {
       "name": "Sacred Relic",
       "icon": "icons/items/relic.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Prince’s Knife",
   "slug": "princes-knife",
   "icon": "icons/items/princes-knife.png",
   "cost": 4700,
   "stats": [
    "+200 Health",
    "+18% Magic Resistance",
    "+5.5 Health Regeneration",
    "+4.3 Mana Regeneration",
    "+26 Damage"
   ],
   "effects": [
    {
     "name": "Hex",
     "text": "Your next attack hexes its target for 1.5 seconds. If that attack strikes multiple enemies at once, from a spell or from multiple attacks, every enemy struck is hexed. Enemies that cannot be crowd controlled take 200 magical damage instead."
    },
    {
     "name": "Mage Slayer",
     "text": "Attacks burn enemies for 35 magical damage per second for 3 seconds."
    }
   ],
   "summary": "Hex enemies hit by your next attack for 1.5 seconds. Attacks also burn for magic damage.",
   "tier": "B",
   "category": "weapon",
   "heroes": [
    "arc_warden",
    "gyrocopter",
    "hoodwink",
    "kez",
    "marci",
    "muerta",
    "spirit_breaker",
    "void_spirit",
    "windrunner"
   ],
   "recipes": [
    {
     "scroll": 750,
     "total": 4975,
     "ing": [
      {
       "name": "Falcon Blade",
       "icon": "icons/items/falcon-blade.png"
      },
      {
       "name": "Mage Slayer",
       "icon": "icons/items/mage-slayer.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Slippers of the Abyss",
   "slug": "slippers-of-the-abyss",
   "icon": "icons/items/slippers-of-the-abyss.png",
   "cost": 5800,
   "stats": [
    "+65 Movement Speed",
    "+50 Damage (Melee)",
    "+25 Damage (Ranged)",
    "+6 Armor",
    "+25% Lifesteal",
    "+20% Evasion"
   ],
   "effects": [
    {
     "name": "Aqueous Rush",
     "text": "Phase through units and gain 30% bonus movement speed, 110 attack speed and 30% slow resistance for 4 seconds. Ranged heroes gain 15% bonus movement speed and 15% slow resistance instead."
    }
   ],
   "summary": "Phase through units and boost attack speed, movement speed and slow resistance for 4 seconds.",
   "tier": "B",
   "category": "mobility",
   "heroes": [
    "gyrocopter",
    "kez",
    "kunkka",
    "legion_commander",
    "lina",
    "marci",
    "mirana",
    "muerta",
    "snapfire",
    "sniper",
    "spirit_breaker",
    "troll_warlord",
    "ursa",
    "venomancer",
    "void_spirit",
    "windrunner"
   ],
   "recipes": [
    {
     "scroll": 1150,
     "total": 5700,
     "ing": [
      {
       "name": "Phase Boots",
       "icon": "icons/items/phase-boots.png"
      },
      {
       "name": "Mask of Madness",
       "icon": "icons/items/mask-of-madness.png"
      },
      {
       "name": "Talisman of Evasion",
       "icon": "icons/items/talisman-of-evasion.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Spell Prism",
   "slug": "spell-prism",
   "icon": "icons/items/spell-prism.png",
   "cost": 5400,
   "stats": [
    "+15 All Attributes",
    "+20% Cooldown Reduction",
    "+8 Health Regeneration",
    "+4 Mana Regeneration"
   ],
   "effects": [
    {
     "name": "Cooldown Reduction",
     "text": "Reduces ability and item cooldowns by 20%. Stacks with Octarine Core."
    }
   ],
   "summary": "Reduce ability and item cooldowns by 20%. Stacks with Octarine Core.",
   "tier": "A",
   "category": "caster",
   "heroes": [
    "arc_warden",
    "axe",
    "crystal_maiden",
    "dark_seer",
    "dazzle",
    "gyrocopter",
    "hoodwink",
    "invoker",
    "keeper_of_the_light",
    "kez",
    "kunkka",
    "largo",
    "legion_commander",
    "lina",
    "marci",
    "mars",
    "mirana",
    "muerta",
    "oracle",
    "shredder",
    "snapfire",
    "sniper",
    "spirit_breaker",
    "techies",
    "troll_warlord",
    "ursa",
    "venomancer",
    "void_spirit",
    "windrunner"
   ],
   "recipes": [
    {
     "scroll": 600,
     "total": 5400,
     "ing": [
      {
       "name": "Quickening Charm",
       "icon": "icons/items/quickening-charm.png"
      },
      {
       "name": "Ultimate Orb",
       "icon": "icons/items/ultimate-orb.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Telescope",
   "slug": "telescope",
   "icon": "icons/items/telescope.png",
   "cost": 5675,
   "stats": [
    "+325 Mana",
    "+4 Mana Regeneration",
    "+20 Intelligence",
    "+15 Agility",
    "+15 Strength",
    "+150 Cast Range",
    "+150 Aura Bonus Attack Range (Ranged Only)",
    "+150 Aura Bonus Cast Range"
   ],
   "effects": [
    {
     "name": "Prescient Aura",
     "text": "Allies within 1200 units gain 150 cast range. Ranged allies also gain 150 attack range."
    }
   ],
   "summary": "Nearby allies gain 150 cast range. Ranged allies also gain 150 attack range.",
   "tier": "A",
   "category": "support",
   "heroes": [
    "crystal_maiden",
    "dazzle",
    "hoodwink",
    "invoker",
    "keeper_of_the_light",
    "largo",
    "lina",
    "muerta",
    "oracle",
    "snapfire",
    "sniper",
    "techies",
    "venomancer"
   ],
   "recipes": [
    {
     "scroll": 0,
     "total": 5500,
     "ing": [
      {
       "name": "Keen Optic",
       "icon": "icons/items/keen-optic.png"
      },
      {
       "name": "Aether Lens",
       "icon": "icons/items/aether-lens.png"
      },
      {
       "name": "Ultimate Orb",
       "icon": "icons/items/ultimate-orb.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Timeless Relic",
   "slug": "timeless-relic",
   "icon": "icons/items/timeless-relic.png",
   "cost": 4650,
   "stats": [
    "+225 Health",
    "+35 Intelligence",
    "+15% Spell Amplification",
    "+15% Debuff Duration",
    "+5% Manacost Reduction"
   ],
   "effects": [],
   "summary": "Amplify spells by 15% and extend debuffs by 15%.",
   "tier": "A",
   "category": "caster",
   "heroes": [
    "arc_warden",
    "axe",
    "crystal_maiden",
    "dark_seer",
    "dazzle",
    "gyrocopter",
    "hoodwink",
    "invoker",
    "keeper_of_the_light",
    "kunkka",
    "largo",
    "lina",
    "mars",
    "mirana",
    "muerta",
    "oracle",
    "shredder",
    "snapfire",
    "sniper",
    "spirit_breaker",
    "techies",
    "venomancer",
    "void_spirit"
   ],
   "recipes": [
    {
     "scroll": 1000,
     "total": 4650,
     "ing": [
      {
       "name": "Fairy’s Trinket",
       "icon": "icons/items/fairy-trinket.png"
      },
      {
       "name": "Mystic Staff",
       "icon": "icons/items/mystic-staff.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Treads of Ermacor",
   "slug": "treads-of-ermacor",
   "icon": "icons/items/treads-of-ermacor.png",
   "cost": 5400,
   "stats": [
    "+70 Movement Speed",
    "+30 Attack Speed",
    "+12 All Attributes",
    "+30 Selected Attribute"
   ],
   "effects": [
    {
     "name": "Switch Attribute",
     "text": "Switches between +30 Strength, +30 Agility, or +30 Intelligence. The other attributes receive +12.\nMovement speed bonuses from multiple pairs of boots do not stack.\nStrength: +275 Health and +5 Health Regeneration.\nAgility: +8 Armor and +40 Attack Speed.\nIntelligence: +12% Max Mana and +5 Mana Regeneration."
    }
   ],
   "summary": "Switch the +30 attribute between Strength, Agility and Intelligence. The others gain +12.",
   "tier": "B",
   "category": "mobility",
   "heroes": [
    "arc_warden",
    "axe",
    "gyrocopter",
    "hoodwink",
    "invoker",
    "kez",
    "kunkka",
    "legion_commander",
    "lina",
    "marci",
    "mars",
    "mirana",
    "muerta",
    "snapfire",
    "sniper",
    "troll_warlord",
    "ursa",
    "void_spirit",
    "windrunner"
   ],
   "recipes": [
    {
     "scroll": 2000,
     "total": 5400,
     "ing": [
      {
       "name": "Power Treads",
       "icon": "icons/items/power-treads.png"
      },
      {
       "name": "Vambrace",
       "icon": "icons/items/vambrace.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Trickster Cloak",
   "slug": "trickster-cloak",
   "icon": "icons/items/trickster-cloak.png",
   "cost": 5925,
   "stats": [
    "+10 Armor",
    "+35 Movement Speed",
    "+25% Magic Resistance",
    "+225 Health",
    "+225 Mana"
   ],
   "effects": [
    {
     "name": "Glimmering Crest",
     "text": "Grants a target allied unit and yourself 5.5 armor, 60 attack speed, 25% movement speed and a barrier that absorbs up to 550 damage of any type for 7 seconds.\nAfter a 0.5 second delay the affected units also turn invisible and gain 20 movement speed while unseen.\nCan be cast while channeling."
    }
   ],
   "summary": "Shield yourself and an ally for up to 550 damage each while boosting armor and speed.",
   "tier": "A",
   "category": "support",
   "heroes": [
    "crystal_maiden",
    "dark_seer",
    "dazzle",
    "hoodwink",
    "keeper_of_the_light",
    "largo",
    "mirana",
    "oracle",
    "shredder",
    "snapfire",
    "spirit_breaker",
    "techies",
    "venomancer",
    "windrunner"
   ],
   "recipes": [
    {
     "scroll": 1200,
     "total": 5925,
     "ing": [
      {
       "name": "Solar Crest",
       "icon": "icons/items/solar-crest.png"
      },
      {
       "name": "Glimmer Cape",
       "icon": "icons/items/glimmer-cape.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Trident",
   "slug": "trident",
   "icon": "icons/items/trident.png",
   "cost": 7000,
   "stats": [
    "+30 All Attributes",
    "+30 Damage",
    "+30% Status Resistance",
    "+30% Slow Resistance",
    "+30% Health Restoration",
    "+30 Attack Speed",
    "+15% Movement Speed",
    "+15% Spell Amplification",
    "+30% Mana Regen Amplification",
    "+30% Cast Speed Bonus"
   ],
   "effects": [],
   "summary": "Gain 30% status and slow resistance alongside spell amplification and faster attacks.",
   "tier": "B",
   "category": "weapon",
   "heroes": [
    "arc_warden",
    "invoker",
    "keeper_of_the_light",
    "kez",
    "mirana",
    "oracle",
    "spirit_breaker",
    "techies",
    "venomancer",
    "void_spirit",
    "windrunner"
   ],
   "recipes": [
    {
     "scroll": 1000,
     "total": 7000,
     "ing": [
      {
       "name": "Kaya",
       "icon": "icons/items/kaya.png"
      },
      {
       "name": "Sange",
       "icon": "icons/items/sange.png"
      },
      {
       "name": "Yasha",
       "icon": "icons/items/yasha.png"
      }
     ]
    },
    {
     "scroll": 1000,
     "total": 7000,
     "ing": [
      {
       "name": "Kaya and Sange",
       "icon": "icons/items/kaya-and-sange.png"
      },
      {
       "name": "Yasha",
       "icon": "icons/items/yasha.png"
      }
     ]
    },
    {
     "scroll": 1000,
     "total": 7000,
     "ing": [
      {
       "name": "Sange and Yasha",
       "icon": "icons/items/sange-and-yasha.png"
      },
      {
       "name": "Kaya",
       "icon": "icons/items/kaya.png"
      }
     ]
    },
    {
     "scroll": 1000,
     "total": 7000,
     "ing": [
      {
       "name": "Yasha and Kaya",
       "icon": "icons/items/yasha-and-kaya.png"
      },
      {
       "name": "Sange",
       "icon": "icons/items/sange.png"
      }
     ]
    }
   ],
   "required": false
  },
  {
   "name": "Vambrace",
   "slug": "vambrace",
   "icon": "icons/items/vambrace.png",
   "cost": 2000,
   "stats": [
    "+15 Selected Attribute",
    "+10 All Attributes"
   ],
   "effects": [
    {
     "name": "Switch Attributes",
     "text": "Activate to switch the active attribute between Strength, Agility, and Intelligence. Vambrace provides +15 of the selected attribute and +10 of the other two attributes.\nStrength: +175 Health and +3 Health Regeneration.\nAgility: +6 Armor and +20 Attack Speed.\nIntelligence: +10% Max Mana and +3 Mana Regeneration."
    }
   ],
   "summary": "Cycle the selected attribute to change which stat gets the larger bonus.",
   "tier": "B",
   "category": "utility",
   "heroes": [
    "crystal_maiden",
    "dark_seer"
   ],
   "recipes": [
    {
     "scroll": 990,
     "total": 2000,
     "ing": [
      {
       "name": "Bracer",
       "icon": "icons/items/bracer.png"
      },
      {
       "name": "Bracer",
       "icon": "icons/items/bracer.png"
      }
     ]
    },
    {
     "scroll": 990,
     "total": 2000,
     "ing": [
      {
       "name": "Null Talisman",
       "icon": "icons/items/null-talisman.png"
      },
      {
       "name": "Null Talisman",
       "icon": "icons/items/null-talisman.png"
      }
     ]
    },
    {
     "scroll": 990,
     "total": 2000,
     "ing": [
      {
       "name": "Wraith Band",
       "icon": "icons/items/wraith-band.png"
      },
      {
       "name": "Wraith Band",
       "icon": "icons/items/wraith-band.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Wand of the Brine",
   "slug": "wand-of-the-brine",
   "icon": "icons/items/wand-of-the-brine.png",
   "cost": 5500,
   "stats": [
    "+50 Intelligence",
    "+10% Spell Amplification",
    "+20% Mana Regen Amplification"
   ],
   "effects": [
    {
     "name": "Brinefoam",
     "text": "Puts a friendly unit in a protective healing bubble for 3 seconds, making them invulnerable and healing for 130 every 1 second(s)."
    }
   ],
   "summary": "Enclose an ally in a bubble for 3 seconds of invulnerability and healing.",
   "tier": "A",
   "category": "support",
   "heroes": [
    "crystal_maiden",
    "dark_seer",
    "dazzle",
    "hoodwink",
    "keeper_of_the_light",
    "largo",
    "lina",
    "muerta",
    "oracle",
    "snapfire",
    "techies",
    "venomancer",
    "void_spirit"
   ],
   "recipes": [
    {
     "scroll": 600,
     "total": 5400,
     "ing": [
      {
       "name": "Mystic Staff",
       "icon": "icons/items/mystic-staff.png"
      },
      {
       "name": "Kaya",
       "icon": "icons/items/kaya.png"
      }
     ]
    }
   ],
   "required": true
  },
  {
   "name": "Watcher’s Gaze",
   "slug": "watchers-gaze",
   "icon": "icons/items/watchers-gaze.png",
   "cost": 5975,
   "stats": [
    "+80 Damage",
    "+8 Armor",
    "+8 Health Regeneration"
   ],
   "effects": [
    {
     "name": "Stone Gaze",
     "text": "Enemies within your frontal cone are turned to stone and take additional 25% physical damage for 4 seconds."
    },
    {
     "name": "Corruption",
     "text": "Your attacks reduce the target's armor by 8 for 7 seconds."
    },
    {
     "name": "Soul Stealer",
     "text": "Watcher's Gaze gains +2 damage every time an enemy hero dies while affected by Corruption, to a maximum of 35."
    }
   ],
   "summary": "Petrify enemies in front of you so they take 25% more physical damage for 4 seconds.",
   "tier": "A",
   "category": "weapon",
   "heroes": [
    "arc_warden",
    "hoodwink",
    "kez",
    "kunkka",
    "legion_commander",
    "snapfire",
    "sniper",
    "troll_warlord",
    "ursa",
    "windrunner"
   ],
   "recipes": [
    {
     "scroll": 1500,
     "total": 5975,
     "ing": [
      {
       "name": "Desolator",
       "icon": "icons/items/desolator.png"
      },
      {
       "name": "Helm of Iron Will",
       "icon": "icons/items/helm-of-iron-will.png"
      }
     ]
    }
   ],
   "required": true
  }
 ],
 "parts": [
  {
   "name": "Enchanted Quiver",
   "slug": "enchanted-quiver",
   "icon": "icons/items/enchanted-quiver.png",
   "cost": 2700,
   "stats": [
    "+16 Damage",
    "+12 Intelligence",
    "+85 Attack Range (Ranged Only)"
   ],
   "effects": [
    {
     "name": "Certain Strike",
     "text": "Empowers your next attack with 275 bonus magical damage and True Strike. Ranged Attackers have +385 bonus range for the attack."
    }
   ],
   "summary": "Your empowered attack never misses and adds 275 magic damage. Ranged heroes gain extra reach.",
   "tier": "A",
   "category": "weapon",
   "heroes": [
    "arc_warden",
    "gyrocopter",
    "hoodwink",
    "invoker",
    "lina",
    "mirana",
    "muerta",
    "snapfire",
    "sniper",
    "troll_warlord",
    "venomancer",
    "windrunner"
   ],
   "recipes": [
    {
     "scroll": 700,
     "total": 2700,
     "ing": [
      {
       "name": "Broadsword",
       "icon": "icons/items/broadsword.png"
      },
      {
       "name": "Staff of Wizardry",
       "icon": "icons/items/staff-of-wizardry.png"
      }
     ]
    }
   ],
   "into": "Ballista"
  },
  {
   "name": "Fairy’s Trinket",
   "slug": "fairys-trinket",
   "icon": "icons/items/fairys-trinket.png",
   "cost": 850,
   "stats": [
    "+175 Health",
    "+5 Intelligence",
    "+5% Spell Amplification",
    "+5% Manacost Reduction"
   ],
   "effects": [],
   "summary": "Boost spell damage by 5% and reduce mana costs by 5%.",
   "tier": "A",
   "category": "caster",
   "heroes": [
    "arc_warden",
    "axe",
    "crystal_maiden",
    "dark_seer",
    "dazzle",
    "gyrocopter",
    "hoodwink",
    "invoker",
    "keeper_of_the_light",
    "kunkka",
    "largo",
    "lina",
    "mars",
    "mirana",
    "muerta",
    "oracle",
    "shredder",
    "snapfire",
    "sniper",
    "spirit_breaker",
    "techies",
    "venomancer",
    "void_spirit"
   ],
   "recipes": [
    {
     "scroll": 460,
     "total": 850,
     "ing": [
      {
       "name": "Fluffy Hat",
       "icon": "icons/items/fluffy-hat.png"
      },
      {
       "name": "Mantle of Intelligence",
       "icon": "icons/items/mantle.png"
      }
     ]
    }
   ],
   "into": "Timeless Relic"
  },
  {
   "name": "Keen Optic",
   "slug": "keen-optic",
   "icon": "icons/items/keen-optic.png",
   "cost": 600,
   "stats": [
    "+1.4 Mana Regeneration",
    "+5 Intelligence",
    "+85 Cast Range"
   ],
   "effects": [
    {
     "name": "",
     "text": "Increases the cast range of your targeted abilities."
    }
   ],
   "summary": "Cast targeted spells from 85 units farther away and regenerate mana faster.",
   "tier": "A",
   "category": "caster",
   "heroes": [
    "crystal_maiden",
    "dazzle",
    "hoodwink",
    "invoker",
    "keeper_of_the_light",
    "largo",
    "lina",
    "muerta",
    "oracle",
    "snapfire",
    "sniper",
    "techies",
    "venomancer"
   ],
   "recipes": [
    {
     "scroll": 200,
     "total": 515,
     "ing": [
      {
       "name": "Sage’s Mask",
       "icon": "icons/items/sobi-mask.png"
      },
      {
       "name": "Mantle of Intelligence",
       "icon": "icons/items/mantle.png"
      }
     ]
    }
   ],
   "into": "Telescope"
  },
  {
   "name": "Pelt of the Old Wolf",
   "slug": "pelt-of-the-old-wolf",
   "icon": "icons/items/pelt-of-the-old-wolf.png",
   "cost": 1700,
   "stats": [
    "+4 Armor",
    "+25 Movement Speed",
    "+16% Evasion"
   ],
   "effects": [],
   "summary": "Gain 16% evasion, 4 armor and movement speed for physical encounters.",
   "tier": "B",
   "category": "defense",
   "heroes": [
    "axe",
    "gyrocopter",
    "kez",
    "legion_commander",
    "lina",
    "marci",
    "mars",
    "mirana",
    "sniper",
    "spirit_breaker",
    "troll_warlord",
    "ursa",
    "void_spirit"
   ],
   "recipes": [
    {
     "scroll": 0,
     "total": 1700,
     "ing": [
      {
       "name": "Wind Lace",
       "icon": "icons/items/wind-lace.png"
      },
      {
       "name": "Ring of Protection",
       "icon": "icons/items/ring-of-protection.png"
      },
      {
       "name": "Talisman of Evasion",
       "icon": "icons/items/talisman-of-evasion.png"
      }
     ]
    }
   ],
   "into": "Elven Tunic"
  },
  {
   "name": "Quickening Charm",
   "slug": "quickening-charm",
   "icon": "icons/items/quickening-charm.png",
   "cost": 2000,
   "stats": [
    "+12% Cooldown Reduction",
    "+7.5 Health Regeneration",
    "+2.75 Mana Regeneration"
   ],
   "effects": [
    {
     "name": "Cooldown Reduction",
     "text": "Reduces ability and item cooldowns by 12%."
    }
   ],
   "summary": "Reduce ability and item cooldowns by 12% while regenerating health and mana.",
   "tier": "A",
   "category": "caster",
   "heroes": [
    "arc_warden",
    "axe",
    "crystal_maiden",
    "dark_seer",
    "dazzle",
    "gyrocopter",
    "hoodwink",
    "invoker",
    "keeper_of_the_light",
    "kez",
    "kunkka",
    "largo",
    "legion_commander",
    "lina",
    "marci",
    "mars",
    "mirana",
    "muerta",
    "oracle",
    "shredder",
    "snapfire",
    "sniper",
    "spirit_breaker",
    "techies",
    "troll_warlord",
    "ursa",
    "venomancer",
    "void_spirit",
    "windrunner"
   ],
   "recipes": [
    {
     "scroll": 600,
     "total": 2000,
     "ing": [
      {
       "name": "Perseverance",
       "icon": "icons/items/pers.png"
      }
     ]
    }
   ],
   "into": "Spell Prism"
  },
  {
   "name": "Broom Handle",
   "slug": "broom-handle",
   "icon": "icons/items/broom-handle.png",
   "cost": 600,
   "stats": [],
   "effects": [],
   "summary": "",
   "tier": "",
   "category": "",
   "heroes": [],
   "into": "Penta-Edged Sword",
   "recipes": [
    {
     "scroll": 325,
     "total": 600,
     "ing": [
      {
       "name": "Ring of Protection",
       "icon": "icons/items/ring-of-protection.png"
      },
      {
       "name": "Quelling Blade",
       "icon": "icons/items/quelling-blade.png"
      }
     ]
    }
   ]
  },
  {
   "name": "Vampire Fangs",
   "slug": "vampire-fangs",
   "icon": "icons/items/vampire-fangs.png",
   "cost": 1850,
   "stats": [],
   "effects": [],
   "summary": "",
   "tier": "",
   "category": "",
   "heroes": [],
   "into": "Paladin Sword",
   "recipes": [
    {
     "scroll": 300,
     "total": 1850,
     "ing": [
      {
       "name": "Morbid Mask",
       "icon": "icons/items/morbid-mask.png"
      },
      {
       "name": "Voodoo Mask",
       "icon": "icons/items/voodoo-mask.png"
      }
     ]
    }
   ]
  }
 ],
 "heroes": {
  "arc_warden": {
   "id": "arc_warden",
   "name": "Arc Warden",
   "icon": "icons/heroes/arc_warden.png",
   "attr": "universal"
  },
  "axe": {
   "id": "axe",
   "name": "Axe",
   "icon": "icons/heroes/axe.png",
   "attr": "str"
  },
  "crystal_maiden": {
   "id": "crystal_maiden",
   "name": "Crystal Maiden",
   "icon": "icons/heroes/crystal_maiden.png",
   "attr": "int"
  },
  "dark_seer": {
   "id": "dark_seer",
   "name": "Dark Seer",
   "icon": "icons/heroes/dark_seer.png",
   "attr": "int"
  },
  "dazzle": {
   "id": "dazzle",
   "name": "Dazzle",
   "icon": "icons/heroes/dazzle.png",
   "attr": "universal"
  },
  "gyrocopter": {
   "id": "gyrocopter",
   "name": "Gyrocopter",
   "icon": "icons/heroes/gyrocopter.png",
   "attr": "agi"
  },
  "hoodwink": {
   "id": "hoodwink",
   "name": "Hoodwink",
   "icon": "icons/heroes/hoodwink.png",
   "attr": "agi"
  },
  "invoker": {
   "id": "invoker",
   "name": "Invoker",
   "icon": "icons/heroes/invoker.png",
   "attr": "int"
  },
  "keeper_of_the_light": {
   "id": "keeper_of_the_light",
   "name": "Keeper of the Light",
   "icon": "icons/heroes/keeper_of_the_light.png",
   "attr": "int"
  },
  "kez": {
   "id": "kez",
   "name": "Kez",
   "icon": "icons/heroes/kez.png",
   "attr": "agi"
  },
  "kunkka": {
   "id": "kunkka",
   "name": "Kunkka",
   "icon": "icons/heroes/kunkka.png",
   "attr": "str"
  },
  "largo": {
   "id": "largo",
   "name": "Largo",
   "icon": "icons/heroes/largo.png",
   "attr": "str"
  },
  "legion_commander": {
   "id": "legion_commander",
   "name": "Legion Commander",
   "icon": "icons/heroes/legion_commander.png",
   "attr": "str"
  },
  "lina": {
   "id": "lina",
   "name": "Lina",
   "icon": "icons/heroes/lina.png",
   "attr": "int"
  },
  "marci": {
   "id": "marci",
   "name": "Marci",
   "icon": "icons/heroes/marci.png",
   "attr": "universal"
  },
  "mars": {
   "id": "mars",
   "name": "Mars",
   "icon": "icons/heroes/mars.png",
   "attr": "str"
  },
  "mirana": {
   "id": "mirana",
   "name": "Mirana",
   "icon": "icons/heroes/mirana.png",
   "attr": "agi"
  },
  "muerta": {
   "id": "muerta",
   "name": "Muerta",
   "icon": "icons/heroes/muerta.png",
   "attr": "int"
  },
  "oracle": {
   "id": "oracle",
   "name": "Oracle",
   "icon": "icons/heroes/oracle.png",
   "attr": "int"
  },
  "shredder": {
   "id": "shredder",
   "name": "Timbersaw",
   "icon": "icons/heroes/shredder.png",
   "attr": "str"
  },
  "snapfire": {
   "id": "snapfire",
   "name": "Snapfire",
   "icon": "icons/heroes/snapfire.png",
   "attr": "universal"
  },
  "sniper": {
   "id": "sniper",
   "name": "Sniper",
   "icon": "icons/heroes/sniper.png",
   "attr": "agi"
  },
  "spirit_breaker": {
   "id": "spirit_breaker",
   "name": "Spirit Breaker",
   "icon": "icons/heroes/spirit_breaker.png",
   "attr": "str"
  },
  "techies": {
   "id": "techies",
   "name": "Techies",
   "icon": "icons/heroes/techies.png",
   "attr": "universal"
  },
  "troll_warlord": {
   "id": "troll_warlord",
   "name": "Troll Warlord",
   "icon": "icons/heroes/troll_warlord.png",
   "attr": "agi"
  },
  "ursa": {
   "id": "ursa",
   "name": "Ursa",
   "icon": "icons/heroes/ursa.png",
   "attr": "agi"
  },
  "venomancer": {
   "id": "venomancer",
   "name": "Venomancer",
   "icon": "icons/heroes/venomancer.png",
   "attr": "universal"
  },
  "void_spirit": {
   "id": "void_spirit",
   "name": "Void Spirit",
   "icon": "icons/heroes/void_spirit.png",
   "attr": "universal"
  },
  "windrunner": {
   "id": "windrunner",
   "name": "Windranger",
   "icon": "icons/heroes/windrunner.png",
   "attr": "universal"
  }
 },
 "cdn": {
  "icons/heroes/arc_warden.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/arc_warden.png",
  "icons/heroes/axe.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/axe.png",
  "icons/heroes/crystal_maiden.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/crystal_maiden.png",
  "icons/heroes/dark_seer.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/dark_seer.png",
  "icons/heroes/dazzle.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/dazzle.png",
  "icons/heroes/gyrocopter.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/gyrocopter.png",
  "icons/heroes/hoodwink.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/hoodwink.png",
  "icons/heroes/invoker.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/invoker.png",
  "icons/heroes/keeper_of_the_light.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/keeper_of_the_light.png",
  "icons/heroes/kez.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/kez.png",
  "icons/heroes/kunkka.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/kunkka.png",
  "icons/heroes/largo.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/largo.png",
  "icons/heroes/legion_commander.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/legion_commander.png",
  "icons/heroes/lina.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/lina.png",
  "icons/heroes/marci.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/marci.png",
  "icons/heroes/mars.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/mars.png",
  "icons/heroes/mirana.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/mirana.png",
  "icons/heroes/muerta.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/muerta.png",
  "icons/heroes/oracle.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/oracle.png",
  "icons/heroes/shredder.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/shredder.png",
  "icons/heroes/snapfire.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/snapfire.png",
  "icons/heroes/sniper.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/sniper.png",
  "icons/heroes/spirit_breaker.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/spirit_breaker.png",
  "icons/heroes/techies.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/techies.png",
  "icons/heroes/troll_warlord.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/troll_warlord.png",
  "icons/heroes/ursa.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/ursa.png",
  "icons/heroes/venomancer.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/venomancer.png",
  "icons/heroes/void_spirit.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/void_spirit.png",
  "icons/heroes/windrunner.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/icons/windrunner.png",
  "icons/items/ballista.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/ballista.png",
  "icons/items/enchanted-quiver.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/enchanted_quiver.png",
  "icons/items/dragon-lance.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/dragon_lance.png",
  "icons/items/book-of-the-dead.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/demonicon.png",
  "icons/items/necronomicon-3.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/necronomicon_3.png",
  "icons/items/dagon-5.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/dagon_5.png",
  "icons/items/elven-tunic.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/elven_tunic.png",
  "icons/items/pelt-of-the-old-wolf.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/pelt_of_the_old_wolf.png",
  "icons/items/hyperstone.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/hyperstone.png",
  "icons/items/talisman-of-evasion.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/talisman_of_evasion.png",
  "icons/items/force-boots.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/force_boots.png",
  "icons/items/boots.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/boots.png",
  "icons/items/force-staff.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/force_staff.png",
  "icons/items/aether-lens.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/aether_lens.png",
  "icons/items/giants-ring.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/giants_ring.png",
  "icons/items/ring-of-health.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/ring_of_health.png",
  "icons/items/reaver.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/reaver.png",
  "icons/items/ogre-axe.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/ogre_axe.png",
  "icons/items/havoc-hammer.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/havoc_hammer.png",
  "icons/items/chasm-stone.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/chasm_stone.png",
  "icons/items/mithril-hammer.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/mithril_hammer.png",
  "icons/items/khanda.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/angels_demise.png",
  "icons/items/phylactery.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/phylactery.png",
  "icons/items/lesser-crit.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/lesser_crit.png",
  "icons/items/minotaur-horn.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/minotaur_horn.png",
  "icons/items/sange.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/sange.png",
  "icons/items/vanguard.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/vanguard.png",
  "icons/items/wind-lace.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/wind_lace.png",
  "icons/items/paladin-sword.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/paladin_sword.png",
  "icons/items/vampire-fangs.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/vampire_fangs.png",
  "icons/items/penta-edged-sword.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/penta_edged_sword.png",
  "icons/items/broom-handle.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/broom_handle.png",
  "icons/items/broadsword.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/broadsword.png",
  "icons/items/relic.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/relic.png",
  "icons/items/princes-knife.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/princes_knife.png",
  "icons/items/falcon-blade.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/falcon_blade.png",
  "icons/items/mage-slayer.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/mage_slayer.png",
  "icons/items/slippers-of-the-abyss.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/slippers_of_the_abyss.png",
  "icons/items/phase-boots.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/phase_boots.png",
  "icons/items/mask-of-madness.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/mask_of_madness.png",
  "icons/items/spell-prism.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/spell_prism.png",
  "icons/items/quickening-charm.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/quickening_charm.png",
  "icons/items/ultimate-orb.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/ultimate_orb.png",
  "icons/items/telescope.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/spy_gadget.png",
  "icons/items/keen-optic.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/keen_optic.png",
  "icons/items/timeless-relic.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/timeless_relic.png",
  "icons/items/fairy-trinket.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/fairys_trinket.png",
  "icons/items/mystic-staff.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/mystic_staff.png",
  "icons/items/treads-of-ermacor.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/treads_of_ermacor.png",
  "icons/items/power-treads.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/power_treads.png",
  "icons/items/vambrace.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/vambrace.png",
  "icons/items/trickster-cloak.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/trickster_cloak.png",
  "icons/items/solar-crest.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/solar_crest.png",
  "icons/items/glimmer-cape.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/glimmer_cape.png",
  "icons/items/trident.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/trident.png",
  "icons/items/kaya.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/kaya.png",
  "icons/items/yasha.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/yasha.png",
  "icons/items/kaya-and-sange.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/kaya_and_sange.png",
  "icons/items/sange-and-yasha.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/sange_and_yasha.png",
  "icons/items/yasha-and-kaya.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/yasha_and_kaya.png",
  "icons/items/bracer.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/bracer.png",
  "icons/items/null-talisman.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/null_talisman.png",
  "icons/items/wraith-band.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/wraith_band.png",
  "icons/items/wand-of-the-brine.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/wand_of_the_brine.png",
  "icons/items/watchers-gaze.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/watchers_gaze.png",
  "icons/items/desolator.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/desolator.png",
  "icons/items/helm-of-iron-will.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/helm_of_iron_will.png",
  "icons/items/staff-of-wizardry.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/staff_of_wizardry.png",
  "icons/items/fairys-trinket.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/fairys_trinket.png",
  "icons/items/fluffy-hat.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/fluffy_hat.png",
  "icons/items/mantle.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/mantle.png",
  "icons/items/sobi-mask.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/sobi_mask.png",
  "icons/items/ring-of-protection.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/ring_of_protection.png",
  "icons/items/pers.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/pers.png",
  "icons/items/quelling-blade.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/quelling_blade.png",
  "icons/items/morbid-mask.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/lifesteal.png",
  "icons/items/voodoo-mask.png": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/voodoo_mask.png"
 }
};
