function renderCharacterNavigation() {
    const list =
        document.getElementById("character-list");

    list.innerHTML = characters
        .map((character) => {
            const isActive =
                character.id === activeCharacterId;

            return `
                <div class="character-entry ${isActive ? "is-active" : ""}">
                    <button
                        class="character-button ${isActive ? "is-active" : ""}"
                        type="button"
                        data-character-id="${escapeHTML(character.id)}"
                    >
                        <img
                            class="character-button-image"
                            src="${escapeHTML(character.image)}"
                            alt=""
                        >

                        <span class="character-button-copy">
                            <span class="character-button-name">
                                ${escapeHTML(character.name)}
                            </span>

                            <span class="character-button-class">
                                ${escapeHTML(character.className)}
                                · Niveau ${escapeHTML(character.level)}
                            </span>
                        </span>
                    </button>

                    <button
                        class="delete-character-button"
                        type="button"
                        data-delete-character="${escapeHTML(character.id)}"
                        aria-label="Supprimer ${escapeHTML(character.name)}"
                        title="Supprimer ce personnage"
                    >×</button>
                </div>
            `;
        })
        .join("");

    attachNavigationEvents();
}

function renderAbilities(character) {
    return Object.entries(character.abilities)
        .map(([ability, score]) => {
            const modifier = getModifier(score);

            return `
                <div class="ability">
                    <span class="ability-name">
                        ${escapeHTML(abilityLabels[ability])}
                    </span>

                    <strong class="ability-modifier">
                        ${formatModifier(modifier)}
                    </strong>

                    <span class="ability-score">
                        ${escapeHTML(score)}
                    </span>
                </div>
            `;
        })
        .join("");
}

function renderSavingThrows(character) {
    return Object.entries(character.abilities)
        .map(([ability, score]) => {
            const proficient =
                character
                    .savingThrowProficiencies
                    .includes(ability);

            const modifier =
                getModifier(score) +
                (
                    proficient
                        ? character.proficiencyBonus
                        : 0
                );

            return `
                <div class="stat-row">
                    <span
                        class="proficiency-dot ${
                            proficient
                                ? "is-proficient"
                                : ""
                        }"
                    ></span>

                    <span class="stat-bonus">
                        ${formatModifier(modifier)}
                    </span>

                    <span class="stat-name">
                        ${escapeHTML(abilityLabels[ability])}
                    </span>
                </div>
            `;
        })
        .join("");
}

function renderSkills(character) {
    return Object.entries(skillDefinitions)
        .map(([skillId, definition]) => {
            const skill =
                character.skills[skillId] || {
                    proficiency: 0
                };

            const proficiencyLevel =
                Number(skill.proficiency || 0);

            const abilityModifier =
                getModifier(
                    character.abilities[
                        definition.ability
                    ]
                );

            const total =
                abilityModifier +
                (
                    character.proficiencyBonus *
                    proficiencyLevel
                );

            let dotClass = "";

            if (proficiencyLevel === 1) {
                dotClass = "is-proficient";
            }

            if (proficiencyLevel >= 2) {
                dotClass = "is-expert";
            }

            return `
                <div class="stat-row">
                    <span
                        class="proficiency-dot ${dotClass}"
                    ></span>

                    <span class="stat-bonus">
                        ${formatModifier(total)}
                    </span>

                    <span class="stat-name">
                        ${escapeHTML(definition.label)}
                        <span class="stat-ability">
                            ${abilityShortLabels[definition.ability]}
                        </span>
                    </span>
                </div>
            `;
        })
        .join("");
}

function renderAttacks(character) {
    if (!character.attacks?.length) {
        return `
            <p class="section-note">
                Aucune attaque renseignée.
            </p>
        `;
    }

    return character.attacks
        .map((attack) => {
            return `
                <article class="attack">
                    <div>
                        <div class="attack-name">
                            ${escapeHTML(attack.name)}
                        </div>

                        <div class="attack-details">
                            ${escapeHTML(attack.damage)}
                        </div>

                        <div class="attack-details">
                            ${escapeHTML(attack.details)}
                        </div>
                    </div>

                    <div class="attack-bonus">
                        ${escapeHTML(attack.bonus)}
                    </div>
                </article>
            `;
        })
        .join("");
}

function renderCurrency(state) {
    const currencies = [
        ["copper", "PC"],
        ["silver", "PA"],
        ["electrum", "PE"],
        ["gold", "PO"],
        ["platinum", "PP"]
    ];

    return currencies
        .map(([key, label]) => {
            return `
                <div class="currency-field">
                    <label for="currency-${key}">
                        ${label}
                    </label>

                    <input
                        id="currency-${key}"
                        type="number"
                        min="0"
                        step="1"
                        value="${Number(state.currency?.[key] || 0)}"
                        data-edit-path="currency.${key}"
                        aria-label="${label}"
                    >
                </div>
            `;
        })
        .join("");
}

function renderDeathSaves(state) {
    const successes =
        state.deathSaves?.successes ||
        [false, false, false];

    const failures =
        state.deathSaves?.failures ||
        [false, false, false];

    const makeChecks = (values, path) => {
        return values
            .map((checked, index) => {
                return `
                    <label class="round-check">
                        <input
                            type="checkbox"
                            ${checked ? "checked" : ""}
                            data-edit-path="${path}.${index}"
                        >

                        <span class="round-check-mark"></span>
                    </label>
                `;
            })
            .join("");
    };

    return `
        <div class="death-save-group">
            <span class="death-save-label is-success">
                Réussites
            </span>

            <div class="check-row">
                ${makeChecks(
                    successes,
                    "deathSaves.successes"
                )}
            </div>
        </div>

        <div class="death-save-group">
            <span class="death-save-label is-failure">
                Échecs
            </span>

            <div class="check-row">
                ${makeChecks(
                    failures,
                    "deathSaves.failures"
                )}
            </div>
        </div>
    `;
}

function renderSpellSlots(character, state) {
    const slotEntries = Object.entries(
        character.spellcasting?.slots || {}
    );

    if (!slotEntries.length) {
        return `
            <p class="section-note">
                Ce personnage ne possède aucun emplacement de sort.
            </p>
        `;
    }

    return slotEntries
        .map(([level, maximum]) => {
            const currentValues =
                state.spellSlots?.[level] ||
                Array.from(
                    { length: maximum },
                    () => false
                );

            const checks = Array.from(
                { length: maximum },
                (_, index) => {
                    const checked =
                        Boolean(currentValues[index]);

                    return `
                        <label class="slot-check">
                            <input
                                type="checkbox"
                                ${checked ? "checked" : ""}
                                data-edit-path="spellSlots.${level}.${index}"
                                aria-label="Emplacement de niveau ${level}"
                            >

                            <span class="slot-mark"></span>
                        </label>
                    `;
                }
            ).join("");

            return `
                <div class="spell-slot-level">
                    <div class="spell-slot-label">
                        <strong>
                            Niveau ${escapeHTML(level)}
                        </strong>

                        <span>
                            ${escapeHTML(maximum)}
                            emplacement${maximum > 1 ? "s" : ""}
                        </span>
                    </div>

                    <div class="slot-checks">
                        ${checks}
                    </div>
                </div>
            `;
        })
        .join("");
}


function renderTextItems(items, emptyText = "Aucun élément renseigné.") {
    const values = Array.isArray(items) ? items : [];
    return values.length ? `<div class="feature-list">${values.map(item => `<div class="feature-item">${escapeHTML(item)}</div>`).join("")}</div>` : `<p class="section-note">${escapeHTML(emptyText)}</p>`;
}

function renderActiveCharacter() {
    const container =
        document.getElementById("sheet-container");

    const character = characters.find(
        (entry) => entry.id === activeCharacterId
    );

    if (!character) {
        container.innerHTML = `
            <div class="empty-state">
                Aucun personnage n'a été trouvé.
            </div>
        `;
        return;
    }

    const state = getEditableState(character);

    const effectiveArmorClass =
        character.armorClass +
        (
            state.shieldRaised
                ? Number(character.shieldBonus || 0)
                : 0
        );

    container.style.setProperty(
        "--character-accent",
        character.accent || "#c56f52"
    );

    container.style.setProperty(
        "--character-accent-soft",
        character.accentSoft || "#f4d7c9"
    );

    container.innerHTML = `
        <header class="character-hero">
            <img
                class="portrait"
                src="${escapeHTML(character.image)}"
                alt="Portrait de ${escapeHTML(character.name)}"
            >

            <div class="hero-content">
                <p class="hero-eyebrow">
                    ${escapeHTML(character.title)}
                </p>

                <h1 class="hero-title">
                    ${escapeHTML(character.name)}
                </h1>

                <p class="hero-subtitle">
                    ${escapeHTML(character.species)}
                    ·
                    ${escapeHTML(character.className)}
                    ${
                        character.subclass
                            ? `— ${escapeHTML(character.subclass)}`
                            : ""
                    }
                    · Niveau ${escapeHTML(character.level)}
                </p>

                <div class="hero-tags">
                    <span class="tag">
                        ${escapeHTML(character.background)}
                    </span>

                    <span class="tag">
                        ${escapeHTML(character.alignment)}
                    </span>

                    <span class="tag">
                        ${escapeHTML(character.age)}
                    </span>

                    <span class="tag">
                        ${escapeHTML(character.height)}
                    </span>
                </div>

                <div class="hero-actions">
                    <button
                        class="button button-primary"
                        type="button"
                        id="save-character"
                    >
                        Enregistrer
                    </button>

                    <button
                        class="button"
                        type="button"
                        id="reset-character"
                    >
                        Réinitialiser la fiche
                    </button>
                </div>
            </div>
        </header>

        <section class="summary-grid">
            <div class="summary-stat">
                <strong class="summary-stat-value ac-value">
                    ${effectiveArmorClass}
                </strong>

                <span class="summary-stat-label">
                    Classe d'armure
                </span>
            </div>

            <div class="summary-stat">
                <strong class="summary-stat-value">
                    ${formatModifier(character.initiative)}
                </strong>

                <span class="summary-stat-label">
                    Initiative
                </span>
            </div>

            <div class="summary-stat">
                <strong class="summary-stat-value">
                    ${escapeHTML(character.speed)} m
                </strong>

                <span class="summary-stat-label">
                    Vitesse
                </span>
            </div>

            <div class="summary-stat">
                <strong class="summary-stat-value">
                    +${escapeHTML(character.proficiencyBonus)}
                </strong>

                <span class="summary-stat-label">
                    Maîtrise
                </span>
            </div>
        </section>

        <div class="sheet-grid">
            <div class="column">
                <section class="card">
                    <div class="card-header">
                        <h2 class="card-title">
                            Caractéristiques
                        </h2>

                        <span class="card-kicker">
                            Valeurs
                        </span>
                    </div>

                    <div class="abilities-grid">
                        ${renderAbilities(character)}
                    </div>
                </section>

                <section class="card">
                    <div class="card-header">
                        <h2 class="card-title">
                            Jets de sauvegarde
                        </h2>
                    </div>

                    <div class="stat-list">
                        ${renderSavingThrows(character)}
                    </div>
                </section>

                <section class="card">
                    <div class="card-header">
                        <h2 class="card-title">
                            Compétences
                        </h2>
                    </div>

                    <div class="stat-list">
                        ${renderSkills(character)}
                    </div>
                </section>

                <section class="card"><div class="card-header"><h2 class="card-title">Aptitudes de classe</h2></div>${renderTextItems(character.classFeatures)}</section>
                <section class="card"><div class="card-header"><h2 class="card-title">Traits de classe</h2></div>${renderTextItems(character.classTraits)}</section>
                <section class="card"><div class="card-header"><h2 class="card-title">Dons</h2></div>${renderTextItems(character.feats)}</section>
            </div>

            <div class="column">
                <section class="card">
                    <div class="card-header">
                        <h2 class="card-title">
                            Vitalité
                        </h2>

                        <span class="card-kicker">
                            Modifiable
                        </span>
                    </div>

                    <div class="health-panel">
                        <div class="health-box health-box-primary">
                            <div class="health-heading">
                                <span>Points de vie actuels</span>

                                <span>
                                    Maximum :
                                    ${escapeHTML(character.hitPointMaximum)}
                                </span>
                            </div>

                            <input
                                class="health-input"
                                type="number"
                                min="0"
                                max="${escapeHTML(character.hitPointMaximum)}"
                                value="${Number(state.hpCurrent || 0)}"
                                data-edit-path="hpCurrent"
                                aria-label="Points de vie actuels"
                            >
                        </div>

                        <div class="health-box">
                            <div class="health-heading">
                                <span>PV temporaires</span>
                            </div>

                            <input
                                class="health-input"
                                type="number"
                                min="0"
                                value="${Number(state.hpTemporary || 0)}"
                                data-edit-path="hpTemporary"
                                aria-label="Points de vie temporaires"
                            >
                        </div>

                        <div class="health-box">
                            <div class="health-heading">
                                <span>Dés de vie</span>
                            </div>

                            <div class="health-input">
                                ${escapeHTML(character.hitDice)}
                            </div>
                        </div>
                    </div>
                </section>

                <section class="card">
                    <div class="card-header">
                        <h2 class="card-title">
                            États héroïques
                        </h2>

                        <span class="card-kicker">
                            Modifiable
                        </span>
                    </div>

                    <div class="toggle-list">
                        <label class="toggle">
                            <span class="toggle-copy">
                                <strong>
                                    Inspiration héroïque
                                </strong>

                                <span>
                                    Disponible pour le personnage
                                </span>
                            </span>

                            <input
                                class="toggle-input"
                                type="checkbox"
                                ${state.heroicInspiration ? "checked" : ""}
                                data-edit-path="heroicInspiration"
                            >

                            <span class="toggle-control"></span>
                        </label>

                        <label class="toggle">
                            <span class="toggle-copy">
                                <strong>
                                    Bouclier levé
                                </strong>

                                <span>
                                    Ajoute
                                    +${escapeHTML(character.shieldBonus || 0)}
                                    à la classe d'armure
                                </span>
                            </span>

                            <input
                                class="toggle-input"
                                type="checkbox"
                                ${state.shieldRaised ? "checked" : ""}
                                data-edit-path="shieldRaised"
                            >

                            <span class="toggle-control"></span>
                        </label>
                    </div>
                </section>

                <section class="card">
                    <div class="card-header">
                        <h2 class="card-title">
                            Attaques et actions
                        </h2>
                    </div>

                    <div class="attack-list">
                        ${renderAttacks(character)}
                    </div>
                </section>

                <section class="card">
                    <div class="card-header">
                        <h2 class="card-title">
                            Aspect du personnage
                        </h2>

                        <span class="card-kicker">
                            Modifiable
                        </span>
                    </div>

                    <textarea
                        class="editable-textarea"
                        data-edit-path="appearance"
                        placeholder="Décrivez l'apparence du personnage..."
                    >${escapeHTML(state.appearance)}</textarea>
                </section>

                <section class="card">
                    <div class="card-header">
                        <h2 class="card-title">
                            Passé et personnalité
                        </h2>

                        <span class="card-kicker">
                            Modifiable
                        </span>
                    </div>

                    <textarea
                        class="editable-textarea"
                        data-edit-path="history"
                        placeholder="Racontez son histoire, ses idéaux, ses liens et ses défauts..."
                    >${escapeHTML(state.history)}</textarea>
                </section>
            </div>

            <div class="column">
                <section class="card">
                    <div class="card-header">
                        <h2 class="card-title">
                            Informations
                        </h2>
                    </div>

                    <div class="information-list">
                        <div class="information-row">
                            <span class="information-label">
                                Classe
                            </span>

                            <span class="information-value">
                                ${escapeHTML(character.className)}
                            </span>
                        </div>

                        <div class="information-row">
                            <span class="information-label">
                                Archétype
                            </span>

                            <span class="information-value">
                                ${escapeHTML(character.subclass)}
                            </span>
                        </div>

                        <div class="information-row">
                            <span class="information-label">
                                Historique
                            </span>

                            <span class="information-value">
                                ${escapeHTML(character.background)}
                            </span>
                        </div>

                        <div class="information-row">
                            <span class="information-label">
                                Taille
                            </span>

                            <span class="information-value">
                                ${escapeHTML(character.size)}
                            </span>
                        </div>

                        <div class="information-row">
                            <span class="information-label">
                                Expérience
                            </span>

                            <span class="information-value">
                                ${escapeHTML(character.experience)}
                            </span>
                        </div>

                        <div class="information-row">
                            <span class="information-label">
                                Perception passive
                            </span>

                            <span class="information-value">
                                ${escapeHTML(character.passivePerception)}
                            </span>
                        </div>
                    </div>
                </section>

                <section class="card">
                    <div class="card-header">
                        <h2 class="card-title">
                            Monnaie
                        </h2>

                        <span class="card-kicker">
                            Modifiable
                        </span>
                    </div>

                    <div class="currency-grid">
                        ${renderCurrency(state)}
                    </div>
                </section>

                <section class="card">
                    <div class="card-header">
                        <h2 class="card-title">
                            Jets contre la mort
                        </h2>

                        <span class="card-kicker">
                            Modifiable
                        </span>
                    </div>

                    ${renderDeathSaves(state)}
                </section>
<section class="card">
                    <div class="card-header">
                        <h2 class="card-title">
                            Incantation
                        </h2>
                    </div>

                    <div class="information-list">
                        <div class="information-row">
                            <span class="information-label">
                                Caractéristique
                            </span>

                            <span class="information-value">
                                ${escapeHTML(character.spellcasting?.ability || "—")}
                            </span>
                        </div>

                        <div class="information-row"><span class="information-label">Modificateur</span><span class="information-value">${character.spellcasting?.modifier !== undefined ? formatModifier(character.spellcasting.modifier) : "—"}</span></div>

                        <div class="information-row">
                            <span class="information-label">
                                DD de sauvegarde
                            </span>

                            <span class="information-value">
                                ${escapeHTML(character.spellcasting?.saveDC || "—")}
                            </span>
                        </div>

                        <div class="information-row">
                            <span class="information-label">
                                Bonus d'attaque
                            </span>

                            <span class="information-value">
                                ${
                                    character.spellcasting?.attackBonus !== undefined
                                        ? formatModifier(character.spellcasting.attackBonus)
                                        : "—"
                                }
                            </span>
                        </div>
                    </div>
                </section>

                <section class="card">
                    <div class="card-header">
                        <h2 class="card-title">
                            Langues
                        </h2>

                        <span class="card-kicker">
                            Modifiable
                        </span>
                    </div>

                    <textarea
                        class="editable-textarea"
                        data-edit-path="languages"
                        placeholder="Commun, Elfique, Draconique..."
                    >${escapeHTML(state.languages)}</textarea>
                </section>

                <section class="card">
                    <div class="card-header">
                        <h2 class="card-title">
                            Maîtrises
                        </h2>
                    </div>

                    <div class="information-list">
                        <div class="information-row">
                            <span class="information-label">
                                Armures
                            </span>

                            <span class="information-value">
                                ${escapeHTML(character.proficiencies.armor)}
                            </span>
                        </div>

                        <div class="information-row">
                            <span class="information-label">
                                Armes
                            </span>

                            <span class="information-value">
                                ${escapeHTML(character.proficiencies.weapons)}
                            </span>
                        </div>

                        <div class="information-row">
                            <span class="information-label">
                                Outils
                            </span>

                            <span class="information-value">
                                ${escapeHTML(character.proficiencies.tools)}
                            </span>
                        </div>

                        <div class="information-row">
                            <span class="information-label">
                                Sens
                            </span>

                            <span class="information-value">
                                ${escapeHTML(character.senses)}
                            </span>
                        </div>
                    </div>
                </section>
            </div>
        </div>

        ${renderSpellbook(character, state)}
    `;

    attachEditableEvents(character, state);
    attachSpellbookEvents(character, state);
}
