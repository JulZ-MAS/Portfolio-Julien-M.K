// ==================== MENU MOBILE ====================

const btnMenu = document.getElementById("btn-menu");
const navigation = document.getElementById("navigation");

if (btnMenu !== null && navigation !== null) {

    navigation.classList.add("fermee");

    btnMenu.addEventListener("click", function () {

        navigation.classList.toggle("fermee");

    });

    const liens = document.querySelectorAll(".navigation a");

    for (const lien of liens) {

        lien.addEventListener("click", function () {

            navigation.classList.add("fermee");

        });

    }

} else {

    console.log("Les éléments du menu sont introuvables.");

}