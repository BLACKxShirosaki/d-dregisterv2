function attachNavigationEvents() {
    document
        .querySelectorAll("[data-character-id]")
        .forEach((button) => {
            button.addEventListener("click", () => {
                activeCharacterId =
                    button.dataset.characterId;

                localStorage.setItem(
                    "dnd-active-character",
                    activeCharacterId
                );

                renderCharacterNavigation();
                renderActiveCharacter();
            });
        });

    document
        .querySelectorAll("[data-delete-character]")
        .forEach((button) => {
            button.addEventListener("click", (event) => {
                event.stopPropagation();

                const characterId = button.dataset.deleteCharacter;
                const character = characters.find(
                    (entry) => entry.id === characterId
                );

                const confirmed = window.confirm(
                    `Supprimer ${character?.name || "ce personnage"} du registre ?`
                );

                if (!confirmed) {
                    return;
                }

                removeCharacter(characterId);

                if (activeCharacterId === characterId) {
                    activeCharacterId = characters[0]?.id || null;
                    localStorage.setItem(
                        "dnd-active-character",
                        activeCharacterId || ""
                    );
                }

                renderCharacterNavigation();
                renderActiveCharacter();
            });
        });
}

function attachEditableEvents(character, state, options = {}) {
    const fields = document.querySelectorAll(
        "[data-edit-path]"
    );

    fields.forEach((field) => {
        const eventName =
            field.type === "checkbox"
                ? "change"
                : "input";

        field.addEventListener(eventName, () => {
            let value;

            if (field.type === "checkbox") {
                value = field.checked;
            } else if (field.type === "number") {
                value =
                    field.value === ""
                        ? 0
                        : Number(field.value);
            } else {
                value = field.value;
            }

            setNestedValue(
                state,
                field.dataset.editPath,
                value
            );

            saveEditableState(
                character.id,
                state
            );

            if (
                field.dataset.editPath ===
                "shieldRaised"
            ) {
                updateArmorClass(
                    character,
                    state
                );
            }
        });
    });

    if (options.spellbookOnly) {
        return;
    }

    document
        .getElementById("save-character")
        ?.addEventListener("click", () => {
            saveEditableState(
                character.id,
                state
            );

            showSavedFeedback();
        });

    document
        .getElementById("reset-character")
        ?.addEventListener("click", () => {
            const confirmed = window.confirm(
                "Réinitialiser toutes les valeurs modifiables de cette fiche ?"
            );

            if (!confirmed) {
                return;
            }

            resetEditableState(character.id);
            renderActiveCharacter();
        });
}

function updateArmorClass(character, state) {
    const armorClassElement =
        document.querySelector(".ac-value");

    if (!armorClassElement) {
        return;
    }

    armorClassElement.textContent =
        character.armorClass +
        (
            state.shieldRaised
                ? Number(character.shieldBonus || 0)
                : 0
        );
}

function showSavedFeedback() {
    const button =
        document.getElementById("save-character");

    if (!button) {
        return;
    }

    const initialText = button.textContent;

    button.textContent = "Fiche enregistrée";
    button.disabled = true;

    window.setTimeout(() => {
        button.textContent = initialText;
        button.disabled = false;
    }, 1300);
}
