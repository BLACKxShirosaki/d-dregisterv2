let activeCharacterId = localStorage.getItem("dnd-active-character");

if (!characters.some((character) => character.id === activeCharacterId)) {
    activeCharacterId = characters[0]?.id || null;
}

renderCharacterNavigation();
renderActiveCharacter();
