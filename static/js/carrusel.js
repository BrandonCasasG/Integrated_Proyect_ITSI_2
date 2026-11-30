// Carrusel "Nuestros Trabajos": anterior/siguiente, indicadores,
// avance automático (pausa al pasar el cursor o enfocar) y deslizamiento táctil.
(function () {
    var carruseles = document.querySelectorAll("[data-carrusel]");
    var reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

    Array.prototype.forEach.call(carruseles, function (root) {
        var track = root.querySelector(".carrusel-track");
        var slides = root.querySelectorAll(".carrusel-slide");
        var dots = root.querySelectorAll(".carrusel-dot");
        var prev = root.querySelector(".carrusel-prev");
        var next = root.querySelector(".carrusel-next");
        var intervalo = parseInt(root.getAttribute("data-intervalo"), 10) || 5000;
        var total = slides.length;
        var actual = 0;
        var timer = null;
        var hover = false;
        var foco = false;

        if (!track || total === 0) return;
        root.classList.add("is-ready");

        function ir(indice) {
            actual = (indice + total) % total;
            track.style.transform = "translateX(" + (-actual * 100) + "%)";
            Array.prototype.forEach.call(slides, function (slide, i) {
                var visible = i === actual;
                slide.setAttribute("aria-hidden", String(!visible));
                // Evita que el tabulador entre en diapositivas ocultas
                if ("inert" in slide) slide.inert = !visible;
            });
            Array.prototype.forEach.call(dots, function (dot, i) {
                var activo = i === actual;
                dot.classList.toggle("is-active", activo);
                if (activo) dot.setAttribute("aria-current", "true");
                else dot.removeAttribute("aria-current");
            });
        }

        function detener() {
            if (timer) { clearInterval(timer); timer = null; }
        }

        function iniciar() {
            detener();
            if (total < 2 || hover || foco || document.hidden) return;
            timer = setInterval(function () { ir(actual + 1); }, intervalo);
        }

        // Interacción manual: avanza y reinicia el contador de 5 s
        function manual(indice) {
            ir(indice);
            iniciar();
        }

        if (prev) prev.addEventListener("click", function () { manual(actual - 1); });
        if (next) next.addEventListener("click", function () { manual(actual + 1); });
        Array.prototype.forEach.call(dots, function (dot, i) {
            dot.addEventListener("click", function () { manual(i); });
        });

        // Pausa al pasar el cursor o al navegar con teclado dentro del carrusel
        root.addEventListener("mouseenter", function () { hover = true; detener(); });
        root.addEventListener("mouseleave", function () { hover = false; iniciar(); });
        root.addEventListener("focusin", function () { foco = true; detener(); });
        root.addEventListener("focusout", function (e) {
            if (!root.contains(e.relatedTarget)) { foco = false; iniciar(); }
        });

        // Flechas del teclado cuando el foco está en el carrusel
        root.addEventListener("keydown", function (e) {
            if (e.key === "ArrowLeft") { e.preventDefault(); manual(actual - 1); }
            else if (e.key === "ArrowRight") { e.preventDefault(); manual(actual + 1); }
        });

        // Deslizar con el dedo en móvil
        var inicioX = null;
        var viewport = root.querySelector(".carrusel-viewport");
        viewport.addEventListener("touchstart", function (e) {
            inicioX = e.touches[0].clientX;
            detener();
        }, { passive: true });
        viewport.addEventListener("touchend", function (e) {
            if (inicioX === null) return;
            var dx = e.changedTouches[0].clientX - inicioX;
            inicioX = null;
            if (Math.abs(dx) > 40) manual(dx < 0 ? actual + 1 : actual - 1);
            else iniciar();
        });

        // No avanza mientras la pestaña está oculta
        document.addEventListener("visibilitychange", function () {
            if (document.hidden) detener();
            else iniciar();
        });

        if (reducirMovimiento.matches) root.classList.add("sin-animacion");

        ir(0);
        iniciar();
    });
})();
