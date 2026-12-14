
/* =========================================
   PORTAL: NOT A LIE
   DEVELOPMENT STATUS
========================================= */


/* =========================================
   INFORMATIONS DU PROJET
========================================= */

const projectStatus = {

    development: "En développement",

    engine: "À déterminer",

    panorama: "À confirmer",

    shaders: "À confirmer"

};


/* =========================================
   AFFICHAGE DES INFORMATIONS
========================================= */

function updateStatus(elementId, value) {

    const element = document.getElementById(elementId);

    if (element) {

        element.textContent = value;

    }

}


/* =========================================
   MISE À JOUR DE LA PAGE
========================================= */

updateStatus(
    "development-status",
    projectStatus.development
);

updateStatus(
    "engine-status",
    projectStatus.engine
);

updateStatus(
    "panorama-status",
    projectStatus.panorama
);

updateStatus(
    "shaders-status",
    projectStatus.shaders
);
