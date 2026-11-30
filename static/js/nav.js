// Menú de navegación: botón hamburguesa (móvil) y dropdown de Catálogo.
(function () {
    var header = document.querySelector(".site-header");
    if (!header) return;

    var navToggle = header.querySelector(".nav-toggle");
    var menu = document.getElementById("nav-menu");
    var dropdowns = header.querySelectorAll(".has-dropdown");

    function setMenu(open) {
        if (!navToggle || !menu) return;
        menu.classList.toggle("is-open", open);
        navToggle.setAttribute("aria-expanded", String(open));
        navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
        var icon = navToggle.querySelector("i");
        if (icon) icon.className = open ? "bi bi-x-lg" : "bi bi-list";
    }

    function setDropdown(item, open) {
        item.classList.toggle("is-open", open);
        var btn = item.querySelector(".dropdown-toggle");
        if (btn) btn.setAttribute("aria-expanded", String(open));
    }

    function closeDropdowns(except) {
        Array.prototype.forEach.call(dropdowns, function (item) {
            if (item !== except) setDropdown(item, false);
        });
    }

    if (navToggle && menu) {
        navToggle.addEventListener("click", function () {
            var open = !menu.classList.contains("is-open");
            setMenu(open);
            if (!open) closeDropdowns();
        });
    }

    Array.prototype.forEach.call(dropdowns, function (item) {
        var btn = item.querySelector(".dropdown-toggle");
        if (!btn) return;
        btn.addEventListener("click", function () {
            var open = !item.classList.contains("is-open");
            closeDropdowns(item);
            setDropdown(item, open);
        });
    });

    // Al elegir una categoría (p. ej. estando ya en /servicios) se cierran
    // el dropdown y el menú móvil para que la sección quede visible.
    Array.prototype.forEach.call(header.querySelectorAll(".dropdown-menu a"), function (link) {
        link.addEventListener("click", function () {
            closeDropdowns();
            setMenu(false);
            if (document.activeElement) document.activeElement.blur();
        });
    });

    // Clic fuera del header: cierra todo.
    document.addEventListener("click", function (e) {
        if (!header.contains(e.target)) {
            closeDropdowns();
            setMenu(false);
        }
    });

    // Escape: cierra primero el dropdown y luego el menú móvil.
    document.addEventListener("keydown", function (e) {
        if (e.key !== "Escape") return;
        var abierto = header.querySelector(".has-dropdown.is-open");
        if (abierto) {
            setDropdown(abierto, false);
            abierto.querySelector(".dropdown-toggle").focus();
        } else if (menu && menu.classList.contains("is-open")) {
            setMenu(false);
            navToggle.focus();
        }
    });

    // Al pasar a escritorio se reinicia el estado del menú móvil.
    var escritorio = window.matchMedia("(min-width: 901px)");
    function alCambiar(ev) {
        if (ev.matches) {
            setMenu(false);
            closeDropdowns();
        }
    }
    if (escritorio.addEventListener) escritorio.addEventListener("change", alCambiar);
    else if (escritorio.addListener) escritorio.addListener(alCambiar);
})();
