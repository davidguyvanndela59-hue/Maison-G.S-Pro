/* =========================================================
   MAISON G.S PRO - Script principal
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  initPreloader();
  initMenuMobile();
  initScrollEffects();
  initNavigationActive();
  initRevealAnimation();
  initCompteurs();
  initTilt();
  initParallaxHero();
  initLightbox();
  initAnnee();
});

/* ---------- 1. Écran de chargement ---------- */
function initPreloader() {
  var preloader = document.getElementById("preloader");

  function cacher() {
    preloader.classList.add("hidden");
  }

  window.addEventListener("load", function () {
    window.setTimeout(cacher, 400);
  });

  /* Sécurité : on cache l'écran même si une image tarde à charger */
  window.setTimeout(cacher, 3000);
}

/* ---------- 2. Menu mobile ---------- */
function initMenuMobile() {
  var bouton = document.getElementById("navToggle");
  var menu = document.getElementById("mainNav");
  var liens = menu.querySelectorAll("a");

  function fermerMenu() {
    menu.classList.remove("open");
    bouton.classList.remove("open");
    bouton.setAttribute("aria-expanded", "false");
    bouton.setAttribute("aria-label", "Ouvrir le menu");
  }

  bouton.addEventListener("click", function () {
    var estOuvert = menu.classList.toggle("open");
    bouton.classList.toggle("open", estOuvert);
    bouton.setAttribute("aria-expanded", String(estOuvert));
    bouton.setAttribute(
      "aria-label",
      estOuvert ? "Fermer le menu" : "Ouvrir le menu"
    );
  });

  liens.forEach(function (lien) {
    lien.addEventListener("click", fermerMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      fermerMenu();
    }
  });
}

/* ---------- 3. Effets au défilement ---------- */
function initScrollEffects() {
  var header = document.getElementById("header");
  var boutonHaut = document.getElementById("toTop");
  var barre = document.getElementById("scrollProgress");

  function surDefilement() {
    var position = window.scrollY;
    var hauteurTotale = document.documentElement.scrollHeight - window.innerHeight;
    var pourcentage = hauteurTotale > 0 ? (position / hauteurTotale) * 100 : 0;

    barre.style.width = pourcentage + "%";

    if (position > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    if (position > 500) {
      boutonHaut.classList.add("visible");
    } else {
      boutonHaut.classList.remove("visible");
    }
  }

  window.addEventListener("scroll", surDefilement, { passive: true });
  surDefilement();

  boutonHaut.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- 4. Lien de navigation actif ---------- */
function initNavigationActive() {
  var sections = document.querySelectorAll("main section[id]");
  var liens = document.querySelectorAll(".nav-link");

  if (!("IntersectionObserver" in window)) {
    return;
  }

  var observateur = new IntersectionObserver(
    function (entrees) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          var id = entree.target.getAttribute("id");
          liens.forEach(function (lien) {
            var correspond = lien.getAttribute("href") === "#" + id;
            lien.classList.toggle("active", correspond);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach(function (section) {
    observateur.observe(section);
  });
}

/* ---------- 5. Animation d'apparition ---------- */
function initRevealAnimation() {
  var elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(function (element) {
      element.classList.add("visible");
    });
    return;
  }

  var observateur = new IntersectionObserver(
    function (entrees, obs) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          entree.target.classList.add("visible");
          obs.unobserve(entree.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach(function (element, index) {
    element.style.transitionDelay = (index % 3) * 0.1 + "s";
    observateur.observe(element);
  });
}

/* ---------- 6. Compteurs de prix animés ---------- */
function initCompteurs() {
  var compteurs = document.querySelectorAll(".count");

  function formater(nombre) {
    return nombre.toLocaleString("fr-FR");
  }

  function animer(element) {
    var cible = parseInt(element.getAttribute("data-count"), 10);
    var duree = 1400;
    var debut = null;

    function etape(horodatage) {
      if (debut === null) {
        debut = horodatage;
      }
      var progression = Math.min((horodatage - debut) / duree, 1);
      var facilite = 1 - Math.pow(1 - progression, 3);
      element.textContent = formater(Math.floor(facilite * cible));

      if (progression < 1) {
        window.requestAnimationFrame(etape);
      } else {
        element.textContent = formater(cible);
      }
    }

    window.requestAnimationFrame(etape);
  }

  /* Valeur affichée par défaut (sans animation) */
  compteurs.forEach(function (compteur) {
    var cible = parseInt(compteur.getAttribute("data-count"), 10);
    compteur.textContent = formater(cible);
  });

  if (!("IntersectionObserver" in window)) {
    return;
  }

  var observateur = new IntersectionObserver(
    function (entrees, obs) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          animer(entree.target);
          obs.unobserve(entree.target);
        }
      });
    },
    { threshold: 0.6 }
  );

  compteurs.forEach(function (compteur) {
    observateur.observe(compteur);
  });
}

/* ---------- 7. Effet d'inclinaison 3D ---------- */
function initTilt() {
  var peutSurvoler = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!peutSurvoler || reduit) {
    return;
  }

  var elements = document.querySelectorAll("[data-tilt]");

  elements.forEach(function (element) {
    element.addEventListener("mousemove", function (event) {
      var zone = element.getBoundingClientRect();
      var x = (event.clientX - zone.left) / zone.width - 0.5;
      var y = (event.clientY - zone.top) / zone.height - 0.5;

      element.style.transition = "transform 0.1s ease-out";
      element.style.transform =
        "perspective(900px) rotateY(" + x * 12 + "deg) rotateX(" + (-y * 12) + "deg) scale(1.03)";
    });

    element.addEventListener("mouseleave", function () {
      element.style.transition = "transform 0.5s ease";
      element.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)";
    });
  });
}

/* ---------- 8. Effet de profondeur sur le hero ---------- */
function initParallaxHero() {
  var peutSurvoler = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hero = document.getElementById("accueil");
  var visuel = document.getElementById("heroVisual");

  if (!peutSurvoler || reduit || !hero || !visuel) {
    return;
  }

  hero.addEventListener("mousemove", function (event) {
    var x = (event.clientX / window.innerWidth - 0.5) * 20;
    var y = (event.clientY / window.innerHeight - 0.5) * 20;
    visuel.style.transform = "translate(" + x + "px, " + y + "px)";
  });

  hero.addEventListener("mouseleave", function () {
    visuel.style.transform = "translate(0, 0)";
  });
}

/* ---------- 9. Visionneuse d'images ---------- */
function initLightbox() {
  var boite = document.getElementById("lightbox");
  var image = document.getElementById("lbImage");
  var legende = document.getElementById("lbCaption");
  var boutonFermer = document.getElementById("lbClose");
  var boutonPrecedent = document.getElementById("lbPrev");
  var boutonSuivant = document.getElementById("lbNext");
  var elements = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
  var indexActuel = 0;
  var dernierBouton = null;

  function afficher(index) {
    var element = elements[index];
    var vignette = element.querySelector("img");

    indexActuel = index;
    image.src = element.getAttribute("data-full");
    image.alt = vignette ? vignette.alt : "";
    legende.textContent =
      element.getAttribute("data-caption") + " (" + (index + 1) + "/" + elements.length + ")";
  }

  function ouvrir(index, declencheur) {
    dernierBouton = declencheur;
    afficher(index);
    boite.hidden = false;
    window.requestAnimationFrame(function () {
      boite.classList.add("open");
    });
    document.body.classList.add("no-scroll");
    boutonFermer.focus();
  }

  function fermer() {
    boite.classList.remove("open");
    document.body.classList.remove("no-scroll");
    window.setTimeout(function () {
      if (!boite.classList.contains("open")) {
        boite.hidden = true;
      }
    }, 400);
    if (dernierBouton) {
      dernierBouton.focus();
    }
  }

  function precedent() {
    afficher((indexActuel - 1 + elements.length) % elements.length);
  }

  function suivant() {
    afficher((indexActuel + 1) % elements.length);
  }

  elements.forEach(function (element, index) {
    element.addEventListener("click", function () {
      ouvrir(index, element);
    });
  });

  boutonFermer.addEventListener("click", fermer);
  boutonPrecedent.addEventListener("click", precedent);
  boutonSuivant.addEventListener("click", suivant);

  boite.addEventListener("click", function (event) {
    if (event.target === boite) {
      fermer();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (!boite.classList.contains("open")) {
      return;
    }
    if (event.key === "Escape") {
      fermer();
    } else if (event.key === "ArrowLeft") {
      precedent();
    } else if (event.key === "ArrowRight") {
      suivant();
    }
  });

  /* Balayage tactile (téléphone) */
  var departX = 0;

  boite.addEventListener(
    "touchstart",
    function (event) {
      departX = event.changedTouches[0].clientX;
    },
    { passive: true }
  );

  boite.addEventListener(
    "touchend",
    function (event) {
      var difference = event.changedTouches[0].clientX - departX;
      if (Math.abs(difference) > 60) {
        if (difference > 0) {
          precedent();
        } else {
          suivant();
        }
      }
    },
    { passive: true }
  );
}

/* ---------- 10. Année du pied de page ---------- */
function initAnnee() {
  var zoneAnnee = document.getElementById("annee");
  if (zoneAnnee) {
    zoneAnnee.textContent = new Date().getFullYear();
  }
}