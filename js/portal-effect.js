
/* =========================================
   PORTAL EFFECT
========================================= */


/* =========================================
   LUMIÈRE QUI SUIT LA SOURIS
========================================= */

const cursorGlow = document.getElementById("cursor-glow");

if (
    cursorGlow &&
    window.matchMedia("(pointer: fine)").matches
) {

    document.addEventListener("mousemove", event => {

        cursorGlow.style.left = `${event.clientX}px`;
        cursorGlow.style.top = `${event.clientY}px`;

    });


    document.addEventListener("mouseleave", () => {

        cursorGlow.style.opacity = "0";

    });


    document.addEventListener("mouseenter", () => {

        cursorGlow.style.opacity = "1";

    });

}


/* =========================================
   ONDE LUMINEUSE AU CLIC
========================================= */

document.addEventListener("click", event => {

    // Ne pas créer d'onde sur les éléments interactifs
    if (event.target.closest("a, button, input, summary")) {
        return;
    }

    const pulse = document.createElement("div");

    pulse.className = "portal-pulse";

    pulse.style.left = `${event.clientX}px`;
    pulse.style.top = `${event.clientY}px`;

    document.body.appendChild(pulse);


    pulse.addEventListener("animationend", () => {

        pulse.remove();

    });

});
