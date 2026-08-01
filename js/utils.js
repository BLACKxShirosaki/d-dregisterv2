function escapeHTML(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function getModifier(score) {
    return Math.floor((Number(score) - 10) / 2);
}

function formatModifier(value) {
    const number = Number(value);
    return number >= 0 ? `+${number}` : `${number}`;
}

function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
}

function deepMerge(target, source) {
    const output = deepClone(target);

    if (!source || typeof source !== "object") {
        return output;
    }

    Object.keys(source).forEach((key) => {
        const sourceValue = source[key];

        if (
            sourceValue &&
            typeof sourceValue === "object" &&
            !Array.isArray(sourceValue)
        ) {
            output[key] = deepMerge(
                output[key] || {},
                sourceValue
            );
        } else {
            output[key] = sourceValue;
        }
    });

    return output;
}

function setNestedValue(object, path, value) {
    const keys = path.split(".");
    let current = object;

    keys.forEach((key, index) => {
        const isLast = index === keys.length - 1;

        if (isLast) {
            current[key] = value;
            return;
        }

        if (
            current[key] === undefined ||
            current[key] === null
        ) {
            current[key] = {};
        }

        current = current[key];
    });
}
