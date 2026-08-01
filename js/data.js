const defaultCharacters = [
    {
        id: "elena-valeflamme",
        name: "Elena Valeflamme",
        title: "La flamme de l'aube",

        image:
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=85",

        accent: "#c56f52",
        accentSoft: "#f4d7c9",

        className: "Paladine",
        subclass: "Serment de dévotion",
        level: 7,

        species: "Humaine",
        background: "Noble",
        alignment: "Loyal Bon",
        experience: 23000,

        size: "M",
        age: "29 ans",
        height: "1,74 m",
        speed: 9,

        proficiencyBonus: 3,
        armorClass: 17,
        shieldBonus: 2,
        initiative: 1,
        passivePerception: 13,

        hitDice: "7d10",
        hitPointMaximum: 67,

        abilities: {
            strength: 16,
            dexterity: 12,
            constitution: 15,
            intelligence: 10,
            wisdom: 13,
            charisma: 18
        },

        savingThrowProficiencies: [
            "wisdom",
            "charisma"
        ],

        skills: {
            acrobatics: { proficiency: 0 },
            animalHandling: { proficiency: 0 },
            arcana: { proficiency: 0 },
            athletics: { proficiency: 1 },
            deception: { proficiency: 0 },
            history: { proficiency: 0 },
            insight: { proficiency: 1 },
            intimidation: { proficiency: 0 },
            investigation: { proficiency: 0 },
            medicine: { proficiency: 0 },
            nature: { proficiency: 0 },
            perception: { proficiency: 1 },
            performance: { proficiency: 0 },
            persuasion: { proficiency: 1 },
            religion: { proficiency: 1 },
            sleightOfHand: { proficiency: 0 },
            stealth: { proficiency: 0 },
            survival: { proficiency: 0 }
        },

        attacks: [
            {
                name: "Épée longue",
                bonus: "+6",
                damage: "1d8 + 3 tranchants",
                details: "Polyvalente : 1d10 + 3"
            },
            {
                name: "Javeline",
                bonus: "+6",
                damage: "1d6 + 3 perforants",
                details: "Portée : 9/36 m"
            },
            {
                name: "Flamme sacrée",
                bonus: "DD 15",
                damage: "2d8 radiants",
                details: "Jet de sauvegarde de Dextérité"
            }
        ],

        proficiencies: {
            armor: "Toutes les armures, boucliers",
            weapons: "Armes courantes, armes de guerre",
            tools: "Jeu de cartes, véhicules terrestres"
        },

        senses: "Perception passive 13",

        knownSpells: [
            "lumiere",
            "flamme-sacree",
            "assistance",
            "benediction",
            "soin-des-blessures",
            "bouclier-de-la-foi",
            "detection-de-la-magie",
            "frappe-ardente",
            "restauration-inferieure",
            "zone-de-verite"
        ],

        preparedSpells: [
            "benediction",
            "soin-des-blessures",
            "bouclier-de-la-foi",
            "restauration-inferieure"
        ],

        spellcasting: {
            preparesSpells: true,
            ability: "Charisme",
            saveDC: 15,
            attackBonus: 7,

            slots: {
                1: 4,
                2: 3
            }
        },

        editableDefaults: {
            hpCurrent: 67,
            hpTemporary: 0,

            currency: {
                copper: 8,
                silver: 14,
                electrum: 0,
                gold: 125,
                platinum: 2
            },

            appearance:
                "Une haute silhouette drapée d'une armure claire, marquée par les éclats du voyage. Ses cheveux roux semblent retenir la lumière du soir.",

            history:
                "Élevée dans une maison noble, Elena a abandonné le confort des salons pour prêter serment devant un temple incendié. Elle protège les faibles avec une douceur ferme, mais supporte mal l'injustice et les promesses brisées.",

            languages:
                "Commun, Elfique, Céleste",

            heroicInspiration: false,
            shieldRaised: true,

            deathSaves: {
                successes: [false, false, false],
                failures: [false, false, false]
            }
        }
    },

    {
        id: "oren-pierrebrune",
        name: "Oren Pierrebrune",
        title: "Gardien des sentiers oubliés",

        image:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85",

        accent: "#9a7652",
        accentSoft: "#eadbc9",

        className: "Rôdeur",
        subclass: "Traqueur des ténèbres",
        level: 5,

        species: "Nain des collines",
        background: "Étranger",
        alignment: "Neutre Bon",
        experience: 6500,

        size: "M",
        age: "86 ans",
        height: "1,39 m",
        speed: 7.5,

        proficiencyBonus: 3,
        armorClass: 15,
        shieldBonus: 2,
        initiative: 3,
        passivePerception: 16,

        hitDice: "5d10",
        hitPointMaximum: 49,

        abilities: {
            strength: 14,
            dexterity: 16,
            constitution: 16,
            intelligence: 11,
            wisdom: 16,
            charisma: 9
        },

        savingThrowProficiencies: [
            "strength",
            "dexterity"
        ],

        skills: {
            acrobatics: { proficiency: 0 },
            animalHandling: { proficiency: 1 },
            arcana: { proficiency: 0 },
            athletics: { proficiency: 1 },
            deception: { proficiency: 0 },
            history: { proficiency: 0 },
            insight: { proficiency: 0 },
            intimidation: { proficiency: 0 },
            investigation: { proficiency: 1 },
            medicine: { proficiency: 0 },
            nature: { proficiency: 1 },
            perception: { proficiency: 2 },
            performance: { proficiency: 0 },
            persuasion: { proficiency: 0 },
            religion: { proficiency: 0 },
            sleightOfHand: { proficiency: 0 },
            stealth: { proficiency: 1 },
            survival: { proficiency: 2 }
        },

        attacks: [
            {
                name: "Arc long",
                bonus: "+6",
                damage: "1d8 + 3 perforants",
                details: "Portée : 45/180 m"
            },
            {
                name: "Hachette",
                bonus: "+5",
                damage: "1d6 + 2 tranchants",
                details: "Légère, lancer : 6/18 m"
            }
        ],

        proficiencies: {
            armor: "Armures légères, intermédiaires, boucliers",
            weapons: "Armes courantes, armes de guerre",
            tools: "Matériel d'herboriste"
        },

        senses:
            "Vision dans le noir 18 m, perception passive 16",

        knownSpells: [
            "assistance",
            "detection-de-la-magie",
            "soin-des-blessures",
            "pas-brumeux"
        ],

        preparedSpells: [
            "detection-de-la-magie",
            "soin-des-blessures",
            "pas-brumeux"
        ],

        spellcasting: {
            preparesSpells: false,
            ability: "Sagesse",
            saveDC: 14,
            attackBonus: 6,

            slots: {
                1: 4,
                2: 2
            }
        },

        editableDefaults: {
            hpCurrent: 43,
            hpTemporary: 5,

            currency: {
                copper: 20,
                silver: 35,
                electrum: 0,
                gold: 48,
                platinum: 0
            },

            appearance:
                "Un nain robuste aux cheveux bruns noués dans le dos. Sa cape sent le pin, la pluie froide et la fumée des anciens bivouacs.",

            history:
                "Oren parle peu, observe beaucoup et ne choisit jamais un chemin sans avoir étudié les traces qui le bordent. Il se méfie des grandes villes, mais possède une patience infinie envers les animaux et les enfants.",

            languages:
                "Commun, Nain, Gobelin",

            heroicInspiration: true,
            shieldRaised: false,

            deathSaves: {
                successes: [false, false, false],
                failures: [false, false, false]
            }
        }
    }
];

let characters = [];

const abilityLabels = {
    strength: "Force",
    dexterity: "Dextérité",
    constitution: "Constitution",
    intelligence: "Intelligence",
    wisdom: "Sagesse",
    charisma: "Charisme"
};

const abilityShortLabels = {
    strength: "FOR",
    dexterity: "DEX",
    constitution: "CON",
    intelligence: "INT",
    wisdom: "SAG",
    charisma: "CHA"
};

const skillDefinitions = {
    acrobatics: { label: "Acrobaties", ability: "dexterity" },
    animalHandling: { label: "Dressage", ability: "wisdom" },
    arcana: { label: "Arcanes", ability: "intelligence" },
    athletics: { label: "Athlétisme", ability: "strength" },
    deception: { label: "Tromperie", ability: "charisma" },
    history: { label: "Histoire", ability: "intelligence" },
    insight: { label: "Intuition", ability: "wisdom" },
    intimidation: { label: "Intimidation", ability: "charisma" },
    investigation: { label: "Investigation", ability: "intelligence" },
    medicine: { label: "Médecine", ability: "wisdom" },
    nature: { label: "Nature", ability: "intelligence" },
    perception: { label: "Perception", ability: "wisdom" },
    performance: { label: "Représentation", ability: "charisma" },
    persuasion: { label: "Persuasion", ability: "charisma" },
    religion: { label: "Religion", ability: "intelligence" },
    sleightOfHand: { label: "Escamotage", ability: "dexterity" },
    stealth: { label: "Discrétion", ability: "dexterity" },
    survival: { label: "Survie", ability: "wisdom" }
};
