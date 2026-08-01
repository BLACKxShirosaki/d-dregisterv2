const CUSTOM_CHARACTERS_KEY = "dnd-custom-characters";
const HIDDEN_CHARACTERS_KEY = "dnd-hidden-characters";

function readLocalArray(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value : [];
    } catch (error) {
        return [];
    }
}

function writeLocalArray(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function loadCharacterRoster() {
    const customCharacters = readLocalArray(CUSTOM_CHARACTERS_KEY);
    const hiddenIds = new Set(readLocalArray(HIDDEN_CHARACTERS_KEY));

    characters = [
        ...defaultCharacters.filter((character) => !hiddenIds.has(character.id)),
        ...customCharacters
    ];
}

function slugifyCharacterName(name) {
    return String(name || "personnage")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "personnage";
}

function makeUniqueCharacterId(name) {
    const base = slugifyCharacterName(name);
    const used = new Set([
        ...defaultCharacters.map((character) => character.id),
        ...readLocalArray(CUSTOM_CHARACTERS_KEY).map((character) => character.id)
    ]);

    if (!used.has(base)) {
        return base;
    }

    let index = 2;
    while (used.has(`${base}-${index}`)) {
        index += 1;
    }

    return `${base}-${index}`;
}

function saveCustomCharacter(character) {
    const customCharacters = readLocalArray(CUSTOM_CHARACTERS_KEY);
    customCharacters.push(character);
    writeLocalArray(CUSTOM_CHARACTERS_KEY, customCharacters);
}

function removeCharacter(characterId) {
    const isDefault = defaultCharacters.some(
        (character) => character.id === characterId
    );

    if (isDefault) {
        const hiddenIds = new Set(readLocalArray(HIDDEN_CHARACTERS_KEY));
        hiddenIds.add(characterId);
        writeLocalArray(HIDDEN_CHARACTERS_KEY, [...hiddenIds]);
    } else {
        const customCharacters = readLocalArray(CUSTOM_CHARACTERS_KEY)
            .filter((character) => character.id !== characterId);
        writeLocalArray(CUSTOM_CHARACTERS_KEY, customCharacters);
    }

    localStorage.removeItem(getCharacterStorageKey(characterId));
    loadCharacterRoster();
}

function restoreDefaultCharacters() {
    localStorage.removeItem(HIDDEN_CHARACTERS_KEY);
    loadCharacterRoster();
}

loadCharacterRoster();
