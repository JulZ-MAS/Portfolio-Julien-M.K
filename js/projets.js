// ==================== FILTRAGE DES PROJETS ====================

const projets = document.querySelectorAll(".projet");

const boutons = document.querySelectorAll(".filtres button");

const filtreTous = document.getElementById("filtre-tous");
const filtreWeb = document.getElementById("filtre-web");
const filtreMobile = document.getElementById("filtre-mobile");
const filtreLogiciel = document.getElementById("filtre-logiciel");

// Fonction de filtrage

function filtrerProjets(categorie, bouton) {

    for (const projet of projets) {

        if (categorie === "tous") {

            projet.classList.remove("masque");

        } else if (projet.classList.contains(categorie)) {

            projet.classList.remove("masque");

        } else {

            projet.classList.add("masque");

        }

    }

    for (const filtre of boutons) {

        filtre.classList.remove("active");

    }

    bouton.classList.add("active");

}

// Événements

if (filtreTous !== null &&
    filtreWeb !== null &&
    filtreMobile !== null &&
    filtreLogiciel !== null) {

    filtreTous.addEventListener("click", function () {

        filtrerProjets("tous", filtreTous);

    });

    filtreWeb.addEventListener("click", function () {

        filtrerProjets("web", filtreWeb);

    });

    filtreMobile.addEventListener("click", function () {

        filtrerProjets("mobile", filtreMobile);

    });

    filtreLogiciel.addEventListener("click", function () {

        filtrerProjets("logiciel", filtreLogiciel);

    });

    filtrerProjets("tous", filtreTous);

} else {

    console.log("Les boutons de filtrage sont introuvables.");

}

// ==================== DETAILS DES PROJETS ====================

const boutonsDetails = document.querySelectorAll(".btn-details");

for (const bouton of boutonsDetails) {

    bouton.addEventListener("click", function () {

        const idDetails = bouton.getAttribute("aria-controls");

        const details = document.getElementById(idDetails);

        details.classList.toggle("masque");

        if (details.classList.contains("masque")) {

            bouton.textContent = "Détails";

            bouton.setAttribute("aria-expanded", "false");

        } else {

            bouton.textContent = "Masquer";

            bouton.setAttribute("aria-expanded", "true");

        }

    });

}