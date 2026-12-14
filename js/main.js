
/* =========================================
   PORTAL: NOT A LIE
   SCRIPT PRINCIPAL
========================================= */


/* =========================================
   MENU MOBILE
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });


    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


/* =========================================
   APPARITION AU DÉFILEMENT
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.08,
            rootMargin: "0px 0px -35px 0px"
        }
    );


    revealElements.forEach((element, index) => {

        // Petit décalage entre les éléments proches
        element.style.transitionDelay = `${(index % 4) * 100}ms`;

        revealObserver.observe(element);

    });

} else {

    // Compatibilité avec les anciens navigateurs
    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


/* =========================================
   FAQ
========================================= */

const faqItems = document.querySelectorAll(".faq-item");

const FAQ_ANIMATION_DURATION = 400;

function closeFaq(item) {

    if (!item.open || item.classList.contains("closing")) {
        return;
    }

    item.classList.add("closing");

    window.setTimeout(() => {

        item.open = false;
        item.classList.remove("closing");

    }, FAQ_ANIMATION_DURATION);

}


faqItems.forEach(item => {

    const summary = item.querySelector("summary");

    if (!summary) return;

    summary.addEventListener("click", event => {

        event.preventDefault();

        // Si la question est déjà ouverte, on la ferme
        if (item.open) {

            closeFaq(item);

            return;

        }

        // On ferme les autres questions
        faqItems.forEach(otherItem => {

            if (otherItem !== item) {
                closeFaq(otherItem);
            }

        });

        // On ouvre la question sélectionnée
        item.open = true;

        item.classList.remove("closing");

    });

});


/* =========================================
   CONSOLE
========================================= */

console.log(
    "%cPORTAL: NOT A LIE",
    "color: #3e93d3; font-size: 22px; font-weight: bold;"
);

console.log(
    "%cBienvenue dans le système Aperture Science.",
    "color: #65b5f0;"
);
