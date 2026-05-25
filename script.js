document.addEventListener("DOMContentLoaded", () => {
    
    // Configuration de l'observateur
    const options = {
        root: null,         // Utilise le viewport de l'écran comme zone de détection
        rootMargin: "0px",  // Pas de marge supplémentaire
        threshold: 0.15     // Déclenche l'animation quand 15% de l'élément est visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Si l'élément entre dans l'écran
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                // On arrête d'observer une fois l'animation jouée pour éviter les répétitions
                observer.unobserve(entry.target); 
            }
        });
    }, options);

    // On cible tous les éléments qui possèdent la classe .reveal
    const elementsToReveal = document.querySelectorAll(".reveal");
    elementsToReveal.forEach(element => {
        observer.observe(element);
    });
    
});

document.addEventListener("DOMContentLoaded", () => {
    
    // Configuration de l'observateur pour les animations au scroll
    const options = {
        root: null,         // Utilise le viewport de l'écran
        rootMargin: "-50px 0px -50px 0px", // Légère marge pour éviter les déclenchements trop brusques aux bords de l'écran
        threshold: 0.1      // Déclenche dès que 10% de l'élément est visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Quand l'élément entre dans l'écran (Scroll descendant OU ascendant)
                entry.target.classList.add("revealed");
            } else {
                // MODIFICATION : Quand l'élément sort de l'écran, on lui retire la classe
                // Cela permet de rejouer l'animation à l'infini dans les deux sens de scroll
                entry.target.classList.remove("revealed");
            }
        });
    }, options);

    // Cible tous les éléments à animer
    const elementsToReveal = document.querySelectorAll(".reveal");
    elementsToReveal.forEach(element => {
        observer.observe(element);
    });
    
});

document.addEventListener("DOMContentLoaded", () => {
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenus = document.querySelectorAll('.nav-menu');

    // TEST 1 : Est-ce que le fichier JS se charge ?
    console.log("Le fichier script.js est bien chargé et actif !");

    if (!burgerBtn) {
        console.error("Erreur : Le bouton avec l'ID 'burgerBtn' n'a pas été trouvé dans le HTML.");
        return;
    }

    burgerBtn.addEventListener('click', () => {
        // TEST 2 : Est-ce que le clic fonctionne ?
        console.log("Clic détecté sur le bouton burger !");
        
        // On bascule les classes active
        burgerBtn.classList.toggle('active');
        navMenus.forEach(menu => {
            menu.classList.toggle('active');
        });
        
        // Optionnel : décommente la ligne du dessous pour afficher un pop-up au clic si tu veux être sûr à 100%
        // alert("Le JavaScript fonctionne, les classes .active ont été ajoutées !");
    });
});