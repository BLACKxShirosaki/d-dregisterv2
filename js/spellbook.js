let spellbookFilter = "all";
let spellbookSearch = "";

function getCharacterSpells(character) {
    const knownIds = character.knownSpells || [];

    return knownIds
        .map((id) => spellDatabase.find((spell) => spell.id === id))
        .filter(Boolean)
        .sort((a, b) => a.level - b.level || a.name.localeCompare(b.name, "fr"));
}

function getPreparedSpellIds(character, state) {
    const defaults = character.preparedSpells || [];
    return Array.isArray(state.preparedSpells) ? state.preparedSpells : defaults;
}

function isSpellPrepared(character, state, spellId) {
    return getPreparedSpellIds(character, state).includes(spellId);
}

function spellMatchesFilter(spell, character, state) {
    if (spellbookFilter === "prepared" && !isSpellPrepared(character, state, spell.id)) return false;
    if (spellbookFilter === "concentration" && !spell.concentration) return false;
    if (spellbookFilter === "ritual" && !spell.ritual) return false;
    if (spellbookFilter === "combat" && spell.category !== "Combat") return false;
    if (spellbookFilter === "utility" && spell.category === "Combat") return false;

    const haystack = [
        spell.name,
        spell.school,
        spell.category,
        spell.description,
        `niveau ${spell.level}`
    ].join(" ").toLocaleLowerCase("fr");

    return haystack.includes(spellbookSearch.toLocaleLowerCase("fr").trim());
}

function renderSpellPreparationToggle(spell, character, state) {
    const canPrepare = character.spellcasting?.preparesSpells !== false;

    if (!canPrepare || spell.level === 0) {
        return `<span class="spell-always-known">${spell.level === 0 ? "Tour de magie" : "Connu"}</span>`;
    }

    const prepared = isSpellPrepared(character, state, spell.id);

    return `
        <label class="spell-prepare" title="Préparer ou retirer ce sort">
            <input
                type="checkbox"
                data-spell-prepare="${escapeHTML(spell.id)}"
                ${prepared ? "checked" : ""}
            >
            <span class="spell-prepare-mark"></span>
            <span>${prepared ? "Préparé" : "Préparer"}</span>
        </label>
    `;
}

function renderSpellCard(spell, character, state) {
    const schoolClass = spellSchoolClasses[spell.school] || "default";
    const flags = [
        spell.concentration ? `<span class="spell-flag">Concentration</span>` : "",
        spell.ritual ? `<span class="spell-flag">Rituel</span>` : "",
        spell.category ? `<span class="spell-flag">${escapeHTML(spell.category)}</span>` : ""
    ].filter(Boolean).join("");

    return `
        <article class="spell-card school-${schoolClass}" data-spell-card="${escapeHTML(spell.id)}">
            <button class="spell-open" type="button" data-open-spell="${escapeHTML(spell.id)}">
                <span class="spell-school-rune" aria-hidden="true"></span>
                <span class="spell-card-main">
                    <span class="spell-card-heading">
                        <strong>${escapeHTML(spell.name)}</strong>
                        <span>${spell.level === 0 ? "Tour de magie" : `Niveau ${spell.level}`}</span>
                    </span>
                    <span class="spell-card-meta">
                        ${escapeHTML(spell.school)} · ${escapeHTML(spell.castingTime)} · ${escapeHTML(spell.range)}
                    </span>
                    <span class="spell-flags">${flags}</span>
                </span>
                <span class="spell-details-label">Détails</span>
            </button>
            <div class="spell-card-footer">
                ${renderSpellPreparationToggle(spell, character, state)}
                <span class="spell-components">${escapeHTML(spell.components)}</span>
            </div>
        </article>
    `;
}

function renderSpellSlotsInline(character, state, level) {
    if (level === 0) return "";

    const maximum = Number(character.spellcasting?.slots?.[level] || 0);
    if (!maximum) return "";

    const currentValues = state.spellSlots?.[level] || Array.from({ length: maximum }, () => false);
    const remaining = maximum - currentValues.filter(Boolean).length;

    const checks = Array.from({ length: maximum }, (_, index) => `
        <label class="grimoire-slot" title="Cocher lorsque l'emplacement est dépensé">
            <input
                type="checkbox"
                ${currentValues[index] ? "checked" : ""}
                data-edit-path="spellSlots.${level}.${index}"
            >
            <span></span>
        </label>
    `).join("");

    return `
        <div class="grimoire-level-slots">
            <span>${remaining}/${maximum} disponibles</span>
            <div>${checks}</div>
        </div>
    `;
}

function renderSpellbook(character, state) {
    const allSpells = getCharacterSpells(character);

    if (!allSpells.length) {
        return "";
    }

    const filtered = allSpells.filter((spell) => spellMatchesFilter(spell, character, state));
    const levels = [...new Set(allSpells.map((spell) => spell.level))].sort((a, b) => a - b);

    const levelSections = levels.map((level) => {
        const spells = filtered.filter((spell) => spell.level === level);
        if (!spells.length) return "";

        const label = level === 0 ? "Tours de magie" : `Niveau ${level}`;

        return `
            <details class="spell-level" open>
                <summary>
                    <span>
                        <strong>${label}</strong>
                        <small>${spells.length} sort${spells.length > 1 ? "s" : ""}</small>
                    </span>
                    ${renderSpellSlotsInline(character, state, level)}
                </summary>
                <div class="spell-list">
                    ${spells.map((spell) => renderSpellCard(spell, character, state)).join("")}
                </div>
            </details>
        `;
    }).join("");

    return `
        <section class="card spellbook-card">
            <div class="spellbook-heading">
                <div>
                    <p class="hero-eyebrow">Magie & incantations</p>
                    <h2 class="spellbook-title">Grimoire</h2>
                    <p class="spellbook-subtitle">
                        ${escapeHTML(character.spellcasting?.ability || "Caractéristique inconnue")} · DD ${escapeHTML(character.spellcasting?.saveDC || "—")} · Attaque ${character.spellcasting?.attackBonus !== undefined ? formatModifier(character.spellcasting.attackBonus) : "—"}
                    </p>
                </div>
                <div class="spellbook-count">
                    <strong>${allSpells.length}</strong>
                    <span>sort${allSpells.length > 1 ? "s" : ""} connu${allSpells.length > 1 ? "s" : ""}</span>
                </div>
            </div>

            <div class="spellbook-toolbar">
                <label class="spell-search">
                    <span aria-hidden="true">⌕</span>
                    <input
                        id="spell-search-input"
                        type="search"
                        value="${escapeHTML(spellbookSearch)}"
                        placeholder="Rechercher un sort, une école, un effet…"
                    >
                </label>

                <div class="spell-filters" role="group" aria-label="Filtres de sorts">
                    ${[
                        ["all", "Tous"],
                        ["prepared", "Préparés"],
                        ["concentration", "Concentration"],
                        ["ritual", "Rituels"],
                        ["combat", "Combat"],
                        ["utility", "Utilitaires"]
                    ].map(([id, label]) => `
                        <button
                            class="spell-filter ${spellbookFilter === id ? "is-active" : ""}"
                            type="button"
                            data-spell-filter="${id}"
                        >${label}</button>
                    `).join("")}
                </div>
            </div>

            <div id="spellbook-results">
                ${levelSections || `<div class="spell-empty">Aucun sort ne correspond à cette recherche.</div>`}
            </div>
        </section>

        <div class="spell-modal" id="spell-modal" aria-hidden="true">
            <div class="spell-modal-backdrop" data-close-spell></div>
            <article class="spell-modal-panel" role="dialog" aria-modal="true" aria-labelledby="spell-modal-title">
                <button class="spell-modal-close" type="button" data-close-spell aria-label="Fermer">×</button>
                <div id="spell-modal-content"></div>
            </article>
        </div>
    `;
}

function renderSpellModal(spell) {
    const schoolClass = spellSchoolClasses[spell.school] || "default";
    const levelLabel = spell.level === 0 ? "Tour de magie" : `Sort de niveau ${spell.level}`;

    return `
        <div class="spell-modal-header school-${schoolClass}">
            <span class="spell-modal-school">${escapeHTML(spell.school)}</span>
            <h2 id="spell-modal-title">${escapeHTML(spell.name)}</h2>
            <p>${levelLabel} · ${escapeHTML(spell.school)}</p>
        </div>

        <div class="spell-modal-body">
            <div class="spell-detail-grid">
                <div><span>Incantation</span><strong>${escapeHTML(spell.castingTime)}</strong></div>
                <div><span>Portée</span><strong>${escapeHTML(spell.range)}</strong></div>
                <div><span>Composantes</span><strong>${escapeHTML(spell.components)}</strong></div>
                <div><span>Durée</span><strong>${escapeHTML(spell.duration)}</strong></div>
                <div><span>Concentration</span><strong>${spell.concentration ? "Oui" : "Non"}</strong></div>
                <div><span>Rituel</span><strong>${spell.ritual ? "Oui" : "Non"}</strong></div>
            </div>

            ${spell.material && spell.material !== "—" ? `<div class="spell-material"><span>Composante matérielle</span><p>${escapeHTML(spell.material)}</p></div>` : ""}

            <div class="spell-effect-strip">
                <div><span>Attaque / sauvegarde</span><strong>${escapeHTML(spell.attack)}</strong></div>
                <div><span>Dégâts / effet</span><strong>${escapeHTML(spell.damage)}</strong></div>
            </div>

            <section class="spell-prose">
                <h3>Description</h3>
                <p>${escapeHTML(spell.description)}</p>
            </section>

            ${spell.higherLevels && spell.higherLevels !== "—" ? `
                <section class="spell-prose spell-higher-levels">
                    <h3>À plus haut niveau</h3>
                    <p>${escapeHTML(spell.higherLevels)}</p>
                </section>
            ` : ""}
        </div>
    `;
}

function refreshSpellbook(character, state) {
    const oldSection = document.querySelector(".spellbook-card");
    const oldModal = document.getElementById("spell-modal");
    if (!oldSection) return;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = renderSpellbook(character, state);
    oldSection.replaceWith(wrapper.firstElementChild);
    if (oldModal) oldModal.replaceWith(wrapper.lastElementChild);

    attachSpellbookEvents(character, state);
    attachEditableEvents(character, state, { spellbookOnly: true });
}

function attachSpellbookEvents(character, state) {
    document.getElementById("spell-search-input")?.addEventListener("input", (event) => {
        spellbookSearch = event.target.value;
        refreshSpellbook(character, state);
        const search = document.getElementById("spell-search-input");
        search?.focus();
        search?.setSelectionRange(search.value.length, search.value.length);
    });

    document.querySelectorAll("[data-spell-filter]").forEach((button) => {
        button.addEventListener("click", () => {
            spellbookFilter = button.dataset.spellFilter;
            refreshSpellbook(character, state);
        });
    });

    document.querySelectorAll("[data-open-spell]").forEach((button) => {
        button.addEventListener("click", () => {
            const spell = spellDatabase.find((entry) => entry.id === button.dataset.openSpell);
            const modal = document.getElementById("spell-modal");
            const content = document.getElementById("spell-modal-content");
            if (!spell || !modal || !content) return;

            content.innerHTML = renderSpellModal(spell);
            modal.classList.add("is-open");
            modal.setAttribute("aria-hidden", "false");
            document.body.classList.add("modal-open");
            modal.querySelector(".spell-modal-close")?.focus();
        });
    });

    document.querySelectorAll("[data-close-spell]").forEach((button) => {
        button.addEventListener("click", closeSpellModal);
    });

    document.querySelectorAll("[data-spell-prepare]").forEach((input) => {
        input.addEventListener("change", () => {
            const id = input.dataset.spellPrepare;
            const prepared = new Set(getPreparedSpellIds(character, state));
            input.checked ? prepared.add(id) : prepared.delete(id);
            state.preparedSpells = [...prepared];
            saveEditableState(character.id, state);
            refreshSpellbook(character, state);
        });
    });
}

function closeSpellModal() {
    const modal = document.getElementById("spell-modal");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeSpellModal();
});
