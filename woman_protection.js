function showSection(id) {
    const sections = document.querySelectorAll("section");
    sections.forEach(sec => sec.classList.remove("visible"));
    document.getElementById(id).classList.add("visible");
}

function exitQuick() {
    window.open("https://www.google.com", "_self");
}

function calculateRisk() {
    const form = document.getElementById("quizForm");
    let score = 0;

    for (let i = 0; i < form.length; i++) {
        if (form[i].value === "Sim") score++;
    }

    const result = document.getElementById("result");

    if (score >= 3) {
        result.textContent =
            "⚠ Você pode estar em situação de risco. Procure ajuda quando se sentir segura. Veja a aba 'Canais de Ajuda'.";
        result.style.color = "red";
    } else {
        result.textContent =
            "Parece que não há sinais fortes, mas fique sempre atenta. Você merece viver em segurança.";
        result.style.color = "green";
    }
}
