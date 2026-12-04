// Petite boîte de confirmation dans le style de l'appli (remplace confirm()).
// askConfirm("Quitter la partie ?", "Quitter", () => { ... })

export function closeConfirm() {
    const old = document.getElementById("confirmOverlay");
    if (old) {
        old.remove();
    }
}

export function askConfirm(message, confirmLabel, onYes) {
    closeConfirm();

    const overlay = document.createElement("div");
    overlay.id = "confirmOverlay";
    overlay.className = "dialog-overlay";

    const card = document.createElement("div");
    card.className = "dialog-card";

    const text = document.createElement("p");
    text.className = "dialog-text";
    text.textContent = message;

    const actions = document.createElement("div");
    actions.className = "dialog-actions";

    const btnYes = document.createElement("button");
    btnYes.className = "danger";
    btnYes.textContent = confirmLabel;
    btnYes.addEventListener("click", () => {
        closeConfirm();
        onYes();
    });

    const btnNo = document.createElement("button");
    btnNo.textContent = "Annuler";
    btnNo.addEventListener("click", closeConfirm);

    actions.appendChild(btnYes);
    actions.appendChild(btnNo);
    card.appendChild(text);
    card.appendChild(actions);
    overlay.appendChild(card);
    document.body.appendChild(overlay);
}