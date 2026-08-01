const spellDatabase = [
    ...SRD_SPELLS_LEVEL_0, ...SRD_SPELLS_LEVEL_1, ...SRD_SPELLS_LEVEL_2,
    ...SRD_SPELLS_LEVEL_3, ...SRD_SPELLS_LEVEL_4, ...SRD_SPELLS_LEVEL_5,
    ...SRD_SPELLS_LEVEL_6, ...SRD_SPELLS_LEVEL_7, ...SRD_SPELLS_LEVEL_8,
    ...SRD_SPELLS_LEVEL_9, ...CUSTOM_SPELLS
];

const spellSchoolClasses = {
    "Abjuration": "abjuration", "Invocation": "invocation", "Divination": "divination",
    "Enchantement": "enchantement", "Évocation": "evocation", "Illusion": "illusion",
    "Nécromancie": "necromancie", "Transmutation": "transmutation"
};

function normalizeSpellSearch(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function findSpellByNameOrId(value) {
    const needle = normalizeSpellSearch(value);
    return spellDatabase.find((spell) => normalizeSpellSearch(spell.id) === needle || normalizeSpellSearch(spell.name) === needle);
}
