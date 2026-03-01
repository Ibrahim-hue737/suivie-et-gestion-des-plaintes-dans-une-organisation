// Données simulées (temporaire)
let animaux = JSON.parse(localStorage.getItem("animaux")) || [];
let cultures = JSON.parse(localStorage.getItem("cultures")) || [];
let stock = JSON.parse(localStorage.getItem("stock")) || [];
let finances = JSON.parse(localStorage.getItem("finances")) || [];

// Mise à jour du tableau de bord
function mettreAJourDashboard() {

    document.getElementById("totalAnimaux").textContent = animaux.length;
    document.getElementById("totalCultures").textContent = cultures.length;
    document.getElementById("totalStock").textContent = stock.length;

    let benefice = 0;

    finances.forEach(element => {
        if (element.type === "recette") {
            benefice += parseFloat(element.montant);
        } else {
            benefice -= parseFloat(element.montant);
        }
    });

    document.getElementById("beneficeTotal").textContent = benefice + " FCFA";
}

// Charger au démarrage
document.addEventListener("DOMContentLoaded", mettreAJourDashboard);
