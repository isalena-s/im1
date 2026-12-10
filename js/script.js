/* Theme */
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("#toggle-theme");
    if (!toggle) return;
    const saved = localStorage.getItem("theme") || "light";
    document.body.dataset.theme = saved;
    toggle.addEventListener("click", () => {
        const next = document.body.dataset.theme === "light" ? "dark" : "light";
        document.body.dataset.theme = next;
        localStorage.setItem("theme", next);
    });
});

/* Punkte */
document.querySelectorAll('.infopoint').forEach(point => {
    point.addEventListener('click', (e) => {
        e.stopPropagation();

        // Alle anderen schließen
        document.querySelectorAll('.infopoint.active').forEach(p => {
            if (p !== point) p.classList.remove('active');
        });

        // Diesen umschalten
        point.classList.toggle('active');
    });
});

// Klick ausserhalb schliesst alles
document.addEventListener('click', () => {
    document.querySelectorAll('.infopoint.active').forEach(p => {
        p.classList.remove('active');
    });
});

/* Statistik */

function zeigeStatistik(art) {
    const container = document.getElementById('buttons-statistik');
    const buttons = document.querySelectorAll('.toggle-btn');
    buttons.forEach(b => b.classList.remove('active'));

    if (art === "herz") {
        container.classList.remove('slider-right');
        buttons[0].classList.add('active');
        document.getElementById("zahl").textContent = "−41 %";
        document.getElementById("beschreibung").textContent =
            "Geringere Herz-Kreislauf-Sterblichkeit";
        document.getElementById("vergleich").textContent =
            "Vergleichswert: 100 % | Schwimmen: 59 %";
    } else {
        container.classList.add('slider-right');
        buttons[1].classList.add('active');
        document.getElementById("zahl").textContent = "−28 %";
        document.getElementById("beschreibung").textContent =
            "Geringere Gesamtsterblichkeit";
        document.getElementById("vergleich").textContent =
            "Vergleichswert: 100 % | Schwimmen: 72 %";
    }
}