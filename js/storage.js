function getCharacterStorageKey(characterId) {
    return `dnd-character-${characterId}`;
}

function createDefaultSpellSlots(character) {
    const result = {};

    Object.entries(
        character.spellcasting?.slots || {}
    ).forEach(([level, maximum]) => {
        result[level] = Array.from(
            { length: maximum },
            () => false
        );
    });

    return result;
}

function getDefaultEditableState(character) {
    return {
        ...deepClone(character.editableDefaults),
        preparedSpells: deepClone(character.preparedSpells || []),
        spellSlots: createDefaultSpellSlots(character)
    };
}

function getEditableState(character) {
    const defaults = getDefaultEditableState(character);

    try {
        const saved = JSON.parse(
            localStorage.getItem(
                getCharacterStorageKey(character.id)
            )
        );

        return deepMerge(defaults, saved);
    } catch (error) {
        return defaults;
    }
}

function saveEditableState(characterId, state) {
    localStorage.setItem(
        getCharacterStorageKey(characterId),
        JSON.stringify(state)
    );
}

function resetEditableState(characterId) {
    localStorage.removeItem(
        getCharacterStorageKey(characterId)
    );
}
