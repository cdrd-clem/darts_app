// Fenêtre d'affichage des règles d'un mode (voir rules.js).
// showRules("shanghai")

import { RULES } from "./rules.js";

export function closeRules() {
    const old = document.getElementById("rulesOverlay");
    if (old) {
        old.remove();
    }
}

export function showRules(key) {
    closeRules();

    const rules = RULES[key];
    if (!rules) {
        return;
    }

    const overlay = document.createElement("div");
    overlay.id = "rulesOverlay";
    overlay.className = "dialog-overlay";
    // un clic à côté de la fenêtre la ferme
    overlay.addEventListener("click", (event) => {
        if (event.target === overlay) {
            closeRules();
        }
    });

    const card = document.createElement("div");
    card.className = "dialog-card rules-card";

    const title = document.createElement("h2");
    title.textContent = `Règles : ${rules.title}`;
    card.appendChild(title);

    const content = document.createElement("div");
    content.className = "rules-content";
    for (const section of rules.sections) {
        const heading = document.createElement("h3");
        heading.textContent = section.heading;
        content.appendChild(heading);

        const list = document.createElement("ul");
        for (const line of section.lines) {
            const item = document.createElement("li");
            item.textContent = line;
            list.appendChild(item);
        }
        content.appendChild(list);
    }
    card.appendChild(content);

    const btnClose = document.createElement("button");
    btnClose.className = "primary";
    btnClose.textContent = "Fermer";
    btnClose.addEventListener("click", closeRules);
    card.appendChild(btnClose);

    overlay.appendChild(card);
    document.body.appendChild(overlay);
}