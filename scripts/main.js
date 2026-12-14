(function () {
    var prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* --- Menú móvil accesible --- */
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("primary-nav");

    if (toggle && nav) {
        function closeNav() {
            nav.dataset.open = "false";
            toggle.setAttribute("aria-expanded", "false");
        }

        function openNav() {
            nav.dataset.open = "true";
            toggle.setAttribute("aria-expanded", "true");
        }

        toggle.addEventListener("click", function () {
            var isOpen = toggle.getAttribute("aria-expanded") === "true";
            isOpen ? closeNav() : openNav();
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeNav);
        });

        document.addEventListener("click", function (event) {
            if (window.innerWidth <= 900 && !nav.contains(event.target) && !toggle.contains(event.target)) {
                closeNav();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeNav();
                toggle.focus();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 900) {
                closeNav();
            }
        });
    }

    /* --- Efecto de paralaje del orbe --- */
    var orb = document.querySelector(".orb");

    // Hacer que el orb te siga por toda la pantalla

    if (orb && !prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener("mousemove", function (event) {
            orb.style.left = event.clientX + "px";
            orb.style.top = event.clientY + "px";
        });
    }

    /* --- Aparición al hacer scroll --- */
    var revealTargets = document.querySelectorAll(
        ".card, .timeline-item, .contact-box"
    );

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        revealTargets.forEach(function (element) {
            element.classList.add("visible");
        });
    } else {
        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );

        revealTargets.forEach(function (element) {
            element.classList.add("hidden");
            observer.observe(element);
        });
    }
})();
