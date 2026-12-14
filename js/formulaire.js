// ==================== FORMULAIRE DE CONTACT ====================

import { langue } from "./langue.js";

const formulaire = document.getElementById("formulaire-contact");

const champNom = document.getElementById("nom");
const champCourriel = document.getElementById("courriel");
const champSujet = document.getElementById("sujet");
const champMessage = document.getElementById("message");

const resultat = document.getElementById("message-formulaire");


// Validation du formulaire

if (formulaire !== null &&
    champNom !== null &&
    champCourriel !== null &&
    champSujet !== null &&
    champMessage !== null &&
    resultat !== null) {

    formulaire.addEventListener("submit", function (event) {

        event.preventDefault();

        const nom = champNom.value.trim();
        const courriel = champCourriel.value.trim();
        const sujet = champSujet.value.trim();
        const message = champMessage.value.trim();


        // Vérification des champs

        if (nom === "" ||
            courriel === "" ||
            sujet === "" ||
            message === "") {

            resultat.classList.add("erreur");

            if (langue === "fr") {

                resultat.textContent =
                    "Veuillez remplir tous les champs.";

            } else {

                resultat.textContent =
                    "Please complete all fields.";

            }

        } else if (message.length < 10) {

            resultat.classList.add("erreur");

            if (langue === "fr") {

                resultat.textContent =
                    "Votre message doit contenir au moins 10 caractères.";

            } else {

                resultat.textContent =
                    "Your message must contain at least 10 characters.";

            }

        } else {

            resultat.classList.remove("erreur");

            if (langue === "fr") {

                resultat.textContent =
                    "Merci " + nom + " ! Votre formulaire a été validé. Aucun courriel n'a été envoyé.";

            } else {

                resultat.textContent =
                    "Thank you, " + nom + "! Your form has been validated. No email has been sent.";

            }

            formulaire.reset();

        }

    });

} else {

    console.log("Les éléments du formulaire sont introuvables.");

}