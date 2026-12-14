// ==================== CHANGEMENT DE LANGUE ====================

export let langue = "fr";

const btnFr = document.getElementById("btn-fr");
const btnEn = document.getElementById("btn-en");

const traductions = {

    fr: {

        "nav-accueil": "Accueil",
        "nav-apropos": "À propos",
        "nav-competences": "Compétences",
        "nav-projets": "Projets",
        "nav-contact": "Contact",

        "statut-profil": "Développeur junior",
        "reseau-courriel": "Courriel",
        "btn-contact": "Me contacter",
        "btn-cv":"Télécharger mon CV",

        "salutation": "Salut, je suis",

        "titre-professionnel":
            "Étudiant en programmation informatique.",

        "accroche":
            "Là où la logique rencontre la créativité.",

        "description-accueil":
            "Étudiant au Collège La Cité à Ottawa, je développe mes compétences en programmation et en création de solutions numériques.",

        "btn-projets": "Explorer mes projets",
        "btn-decouvrir": "Découvrir mon parcours",

        "disponibilite":
            "Ouvert aux nouvelles opportunités et collaborations.",

        "titre-apropos": "Au-delà du code.",

        "biographie-1":
            "Je m'appelle Julien Masembe Kakule. Je suis étudiant international en programmation informatique au Collège La Cité, à Ottawa.",

        "biographie-2":
            "Je m'intéresse aux nouvelles technologies, au développement logiciel, à la programmation web et à la création d'applications mobiles.",

        "biographie-3":
            "Mon objectif est de développer des solutions fonctionnelles tout en associant la logique, la créativité et l'expérience utilisateur.",

        "titre-parcours": "Mon parcours",
        "nom-formation": "Programmation informatique",
        "statut-formation": "Formation en cours",

        "stat-technologies": "Technologies étudiées",
        "stat-projets": "Projets à découvrir",
        "stat-langues": "Langues du portfolio",

        "titre-competences": "Ma boîte à outils.",

        "description-competences":
            "Les technologies que j'utilise et que j'apprends au cours de ma formation.",

        "description-html":
            "Structure des pages web.",

        "description-css":
            "Design et mise en page.",

        "description-js":
            "Interactivité des pages web.",

        "description-csharp":
            "Développement d'applications.",

        "description-sql":
            "Gestion des bases de données.",

        "description-kotlin":
            "Développement mobile Android.",

        "description-git":
            "Gestion de versions du code.",

        "titre-projets":
            "Du concept à la réalisation.",

        "description-projets":
            "Une sélection de projets réalisés au cours de ma formation.",

        "filtre-tous": "Tous",
        "filtre-web": "Web",
        "filtre-mobile": "Mobile",
        "filtre-logiciel": "Logiciel",

        "categorie-projet-1": "Développement web",
        "titre-projet-1": "Portfolio personnel",

        "description-projet-1":
            "Conception et développement d'un site web personnel présentant mon parcours, mes compétences et mes réalisations.",

        "categorie-projet-2": "Développement mobile",

        "titre-projet-2":
            "Application de gestion des étudiants",

        "description-projet-2":
            "Développement d'une application Android permettant d'ajouter, de supprimer et de consulter des étudiants.",

        "categorie-projet-3": "Développement logiciel",

        "titre-projet-3":
            "Application de jeu en C#",

        "description-projet-3":
            "Analyse et correction des bogues d'une application de jeu dans le cadre d'un laboratoire de programmation.",

        "titre-contact":
            "Créons quelque chose ensemble.",

        "description-contact":
            "Une question, une opportunité ou simplement envie d'échanger ? N'hésitez pas à me contacter.",

        "titre-courriel": "Courriel",
        "titre-localisation": "Localisation",

        "label-nom": "Nom complet",
        "label-courriel": "Adresse courriel",
        "label-sujet": "Sujet",
        "label-message": "Votre message",

        "btn-envoyer": "Envoyer le message",

        "footer-contact": "Me contacter",
        "retour-haut": "Retour en haut ↑"

    },


    en: {

        "nav-accueil": "Home",
        "nav-apropos": "About",
        "nav-competences": "Skills",
        "nav-projets": "Projects",
        "nav-contact": "Contact",

        "statut-profil": "Junior Developer",
        "reseau-courriel": "Email",
        "btn-contact": "Contact me",
        "btn-cv":"Download my résumé",

        "salutation": "Hi, I'm",

        "titre-professionnel":
            "Computer Programming Student.",

        "accroche":
            "Where logic meets creativity.",

        "description-accueil":
            "As a student at Collège La Cité in Ottawa, I am developing my programming skills and learning to create digital solutions.",

        "btn-projets": "Explore my projects",
        "btn-decouvrir": "Discover my journey",

        "disponibilite":
            "Open to new opportunities and collaborations.",

        "titre-apropos": "Beyond the code.",

        "biographie-1":
            "My name is Julien Masembe Kakule. I am an international computer programming student at Collège La Cité in Ottawa.",

        "biographie-2":
            "I am interested in emerging technologies, software development, web programming and mobile application development.",

        "biographie-3":
            "My goal is to develop functional solutions by combining logic, creativity and user experience.",

        "titre-parcours": "My journey",
        "nom-formation": "Computer Programming",
        "statut-formation": "Currently studying",

        "stat-technologies": "Technologies studied",
        "stat-projets": "Featured projects",
        "stat-langues": "Portfolio languages",

        "titre-competences": "My toolkit.",

        "description-competences":
            "The technologies I use and learn throughout my studies.",

        "description-html":
            "Web page structure.",

        "description-css":
            "Design and layout.",

        "description-js":
            "Web page interactivity.",

        "description-csharp":
            "Application development.",

        "description-sql":
            "Database management.",

        "description-kotlin":
            "Android mobile development.",

        "description-git":
            "Source code version control.",

        "titre-projets":
            "From concept to creation.",

        "description-projets":
            "A selection of projects completed throughout my studies.",

        "filtre-tous": "All",
        "filtre-web": "Web",
        "filtre-mobile": "Mobile",
        "filtre-logiciel": "Software",

        "categorie-projet-1": "Web Development",
        "titre-projet-1": "Personal Portfolio",

        "description-projet-1":
            "Design and development of a personal website showcasing my background, skills and projects.",

        "categorie-projet-2": "Mobile Development",

        "titre-projet-2":
            "Student Management Application",

        "description-projet-2":
            "Development of an Android application allowing users to add, remove and view students.",

        "categorie-projet-3": "Software Development",

        "titre-projet-3":
            "C# Game Application",

        "description-projet-3":
            "Analysis and debugging of a game application as part of a programming laboratory.",

        "titre-contact":
            "Let's create something together.",

        "description-contact":
            "Have a question, an opportunity or simply want to connect? Feel free to contact me.",

        "titre-courriel": "Email",
        "titre-localisation": "Location",

        "label-nom": "Full name",
        "label-courriel": "Email address",
        "label-sujet": "Subject",
        "label-message": "Your message",

        "btn-envoyer": "Send message",

        "footer-contact": "Contact me",
        "retour-haut": "Back to top ↑"

    }

};


// Fonction de traduction

function changerLangue(nouvelleLangue) {

    langue = nouvelleLangue;

    const textes = traductions[langue];

    for (const id in textes) {

        const element = document.getElementById(id);

        if (element !== null) {

            element.textContent = textes[id];

        }

    }

    document.documentElement.lang = langue;
    
    // Sélection du CV selon la langue

const btnCv = document.getElementById("btn-cv");

if (btnCv !== null) {

    if (langue === "fr") {

        btnCv.href =
            "assets/cv/CV_Julien_Masembe_Kakule_FR.pdf";

    } else {

        btnCv.href =
            "assets/cv/CV_Julien_Masembe_Kakule_EN.pdf";

    }

}

    if (langue === "fr") {

        btnFr.classList.add("active");
        btnEn.classList.remove("active");

    } else {

        btnEn.classList.add("active");
        btnFr.classList.remove("active");

    }

    const message = document.getElementById("message-formulaire");

    if (message !== null) {

        message.textContent = "";

    }

}


// Événements des boutons

if (btnFr !== null && btnEn !== null) {

    btnFr.addEventListener("click", function () {

        changerLangue("fr");

    });

    btnEn.addEventListener("click", function () {

        changerLangue("en");

    });

    changerLangue("fr");

} else {

    console.log("Les boutons de langue sont introuvables.");

}