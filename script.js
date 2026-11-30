/* Portafolio: parallax de la portada, aparición de bloques y lightbox del certificado */

/* Portada: el glow baja más lento que el scroll y el hero se apaga al salir */
(function () {
    const hero = document.getElementById("hero");
    const bg = document.querySelector(".hero-bg");
    if (!hero || !bg) return;

    // Altura real del hero (por si el contenido cambia)
    const topeHero = () => hero.getBoundingClientRect().top + window.scrollY;

    function animar() {
        const y = window.scrollY;

        // Entre 0 y ~520px de scroll el hero se difumina
        const opacidad = Math.max(0, 1 - y / 520);
        hero.style.opacity = opacidad.toFixed(3);

        // El glow se mueve a media velocidad
        bg.style.transform = "translateY(" + y * 0.18 + "px)";
    }

    animar();
    window.addEventListener("scroll", animar, { passive: true });
})();

/* Cada bloque "reveal" entra con un fade suave cuando se asoma al viewport */
(function () {
    const elementos = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
        // Navegadores viejos: sin observer, se muestra todo de una
        elementos.forEach(function (el) {
            el.classList.add("visible");
        });
        return;
    }

    const observer = new IntersectionObserver(
        function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible");
                    observer.unobserve(entrada.target);
                }
            });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    elementos.forEach(function (el) {
        observer.observe(el);
    });
})();

/* Lightbox: abre el certificado sobre la misma página, sin cambiar de URL */
(function () {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;

    const imagen = lightbox.querySelector("img");
    const btnCerrar = lightbox.querySelector(".lightbox-cerrar");
    const disparadores = document.querySelectorAll("[data-lightbox]");

    function abrir(href) {
        imagen.src = href;
        lightbox.classList.add("abierto");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function cerrar() {
        lightbox.classList.remove("abierto");
        lightbox.setAttribute("aria-hidden", "true");
        imagen.src = "";
        document.body.style.overflow = "";
    }

    disparadores.forEach(function (enlace) {
        enlace.addEventListener("click", function (e) {
            e.preventDefault();
            abrir(enlace.getAttribute("href"));
        });
    });

    // Cerrar con clic en el fondo, la X o la tecla Escape
    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox || e.target === btnCerrar) cerrar();
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") cerrar();
    });
})();

/* Tema claro / oscuro: el estado se guarda para la próxima visita */
(function () {
    var root = document.documentElement;
    var boton = document.getElementById("btn-tema");
    if (!boton) return;

    function actualizar() {
        var texto = root.dataset.tema === "claro"
            ? "Cambiar a tema oscuro"
            : "Cambiar a tema claro";
        boton.setAttribute("aria-label", texto);
        boton.title = texto;
    }

    actualizar();

    boton.addEventListener("click", function () {
        var tema = root.dataset.tema === "claro" ? "oscuro" : "claro";
        root.dataset.tema = tema;
        try {
            localStorage.setItem("portfolio-tema", tema);
        } catch (e) { /* sin localStorage: el cambio dura esta visita */ }
        actualizar();
    });
})();

/* Idioma: textos predefinidos en español e inglés, sin recargar la página */
(function () {
    var DICC = {
        es: {
            "nav.sobre": "Sobre mí",
            "nav.competencias": "Competencias",
            "nav.proyectos": "Proyectos",
            "nav.contacto": "Contacto",
            "edicion": "Edición N°1",
            "hero.bajada": "Estudiante de desarrollo de software · Técnico en desarrollo web",
            "hero.cintillo": "Tecnologías adquiridas",
            "about.kicker": "La pluma",
            "about.titulo": "Sobre mí",
            "about.p1": "esarrollador Full Stack, técnico en Desarrollo Web certificado y estudiante de Desarrollo de Software, enfocado en la creación de sistemas y aplicaciones web funcionales orientadas a resolver problemas reales.",
            "about.p2": "Cuento con experiencia en frontend con HTML, CSS y JavaScript; backend con Python y FastAPI, trabajando también con SQL y SQLite. Manejo Git y GitHub para el control de versiones y los flujos de trabajo,  conocimientos en deploy de aplicaciones y sistemas web.",
            "about.p3": "A través de mis proyectos trabajé con interfaces web, APIs, bases de datos y lógica de negocio, aplicando lógicas de ingeniería como ciclos de vida del software, metodologías ágiles e ingeniería de requisitos. Construyo aplicaciones desde cero y resuelvo los problemas de los clientes.",
            "about.p4": "Me caracterizo por la atención al detalle, el enfoque en la resolución de problemas y el aprendizaje práctico y constante: me gusta entender cómo funcionan las herramientas que utilizo y convertir lo aprendido en proyectos reales.",
            "about.p5": "Actualmente busco seguir creciendo profesionalmente, tanto formando parte de equipos de desarrollo como realizando proyectos para clientes.",
            "skills.kicker": "Competencias",
            "skills.titulo": "Formación y habilidades",
            "skills.tecnicas": "Técnicas",
            "skills.tecnico": "Técnico Superior en Desarrollo de Software",
            "skills.curso": "En curso · Iniciado en marzo de 2026",
            "skills.diploma": "Diplomatura en Desarrollo Web — Coderhouse",
            "skills.verDiploma": "Ver diploma",
            "skills.idiomas": "Idiomas",
            "skills.ingles": "Inglés — B2 · En formación hacia C1",
            "skills.excel": "Microsoft Excel / Google Sheets — Intermedio",
            "skills.blandas": "Blandas",
            "blanda.1": "Comunicación",
            "blanda.2": "Resolución de problemas",
            "blanda.3": "Pensamiento lógico",
            "blanda.4": "Aprendizaje autodidacta",
            "blanda.5": "Trabajo en equipo",
            "blanda.6": "Adaptabilidad",
            "projects.kicker": "Archivo de proyectos",
            "projects.titulo": "Notas de tapa",
            "p1.alt": "Captura del e-commerce Mundo Gamer",
            "p1.caption": "Mundo Gamer — del HTML a mano a la versión actual",
            "p1.kicker": "Primer proyecto · 2025",
            "p1.desc": "Mi primer proyecto, nacido en 2025 durante el curso de Coderhouse. Empecé con HTML a mano y Bootstrap; hoy está reconstruido con Astro, Sass y JavaScript: carrito real con localStorage, checkout simulado, accesibilidad y SEO cuidados.",
            "p1.evidencia": "Evidencia: un mismo proyecto llevado del HTML a mano a una arquitectura con componentes, mejorando código, accesibilidad y SEO.",
            "p2.alt": "Captura de la calculadora ¿Le ganaste a la inflación?",
            "p2.caption": "El ticket en vivo — datos oficiales del INDEC",
            "p2.kicker": "Calculadora · 2026",
            "p2.titulo": "¿Le ganaste a la inflación?",
            "p2.desc": "Calculadora 100% frontend, sin frameworks ni build. Trae al día los datos oficiales del INDEC, aplica una regla de negocio auditable —aumento nominal contra inflación acumulada, con la fórmula documentada— y lo presenta como un ticket térmico: historial en localStorage, export a CSV en formato es-AR y descarga del ticket como imagen.",
            "p2.stack": "Datos INDEC",
            "p2.evidencia": "Evidencia: datos oficiales en vivo, lógica de negocio documentada y pruebas automatizadas —102 asserts (unit + E2E) corriendo en CI ante cada cambio.",
            "p3.alt": "Captura del dashboard de Finanzas Personales",
            "p3.caption": "El dashboard en vivo — creado, deployado y probado de principio a fin",
            "p3.desc": "Mi primera aplicación completa: backend con FastAPI y SQLite, validaciones con Pydantic, autenticación propia (passwords con PBKDF2 y sesiones por cookie) y un frontend vanilla con Chart.js. Ingresos y gastos, presupuestos por categoría con reglas de negocio reales (pasarte del límite enciende la alerta roja), gráficos, export a CSV y navegación por día, semana o mes. Hospedada en PythonAnywhere, con HTTPS y disco persistente.",
            "p3.evidencia": "Evidencia: 33 tests sobre la API (auth, presupuestos, CSV y aislamiento entre usuarios) respaldan cada pantalla; frontend, backend y base de datos servidos por un solo proceso.",
            "p4.alt": "Captura de la Calculadora de Amigurumis desarrollada para Daisy Acctejidos",
            "p4.caption": "La calculadora en vivo — costos y stock para el taller de Daisy Acctejidos",
            "p4.kicker": "Cliente real · 2026",
            "p4.titulo": "Calculadora de Amigurumis",
            "p4.desc1": "Desarrollé esta aplicación para ",
            "p4.desc2": ", una emprendedora de amigurumis. Calcula el costo real de cada pieza —lana, relleno, componentes y mano de obra—, descuenta stock de los materiales vinculados al inventario y guarda proyectos y patrones. También incluye planificador, backups, exportaciones y funcionamiento offline como PWA.",
            "p4.evidencia": "Evidencia: software real para un emprendimiento, con inventario vinculado por ID, snapshots de proyectos y 57/57 tests automatizados en verde.",
            "enlace.demo": "Ver demo en vivo",
            "enlace.app": "Ver app en vivo",
            "enlace.codigo": "Ver código",
            "contacto.kicker": "Correo de lectores",
            "contacto.titulo": "Contacto",
            "contacto.colofon": "¿Tenés un proyecto en mente o querés trabajar juntos? Escribime.",
            "contacto.pie": "Fin del ejemplar · Construido en HTML, CSS y JavaScript",
            "contacto.cv": "Descargar CV (ES)",
            "lightbox.cerrar": "Cerrar",
            "lightbox.alt": "Certificado de Diplomatura en Desarrollo Web — Coderhouse",
            "meta.titulo": "Ignacio Urbano — Portfolio · Web Development",
            "meta.descripcion": "Portafolio de Ignacio Urbano, Full Stack Developer · Web Development. Técnico en desarrollo web y estudiante de desarrollo de software: proyectos reales con HTML, CSS, JavaScript, Python y SQL, incluida una app para un emprendimiento de amigurumis.",
            "meta.social": "Cuatro proyectos reales con tests y deploys en vivo: e-commerce, datos oficiales del INDEC, una app full stack y una herramienta para emprendedores."
        },
        en: {
            "nav.sobre": "About me",
            "nav.competencias": "Skills",
            "nav.proyectos": "Projects",
            "nav.contacto": "Contact",
            "edicion": "Issue N°1",
            "hero.bajada": "Software development student · Web development technician",
            "hero.cintillo": "Technologies I've worked with",
            "about.kicker": "The pen",
            "about.titulo": "About me",
            "about.p1": "eveloper Full Stack, certified Web Development technician and Software Development student, focused on building functional web systems and applications that solve real problems.",
            "about.p2": "I have frontend experience with HTML, CSS and JavaScript; backend with Python and FastAPI, also working with SQL and SQLite. I use Git and GitHub for version control and workflows, and have knowledge of deploying applications and web systems.",
            "about.p3": "Through my projects I've worked with web interfaces, APIs, databases and business logic, applying engineering practices such as software lifecycles, agile methodologies and requirements engineering. I build applications from scratch and solve clients' problems.",
            "about.p4": "I'm characterized by attention to detail, a problem-solving focus and constant hands-on learning: I like understanding how the tools I use work and turning what I learn into real projects.",
            "about.p5": "I'm currently looking to keep growing professionally, both by joining development teams and by taking on projects for clients.",
            "skills.kicker": "Skills",
            "skills.titulo": "Education & skills",
            "skills.tecnicas": "Technical",
            "skills.tecnico": "Higher Technician in Software Development",
            "skills.curso": "In progress · Started March 2026",
            "skills.diploma": "Web Development Diploma — Coderhouse",
            "skills.verDiploma": "View certificate",
            "skills.idiomas": "Languages",
            "skills.ingles": "English — B2 · Working towards C1",
            "skills.excel": "Microsoft Excel / Google Sheets — Intermediate",
            "skills.blandas": "Soft skills",
            "blanda.1": "Communication",
            "blanda.2": "Problem solving",
            "blanda.3": "Logical thinking",
            "blanda.4": "Self-taught learning",
            "blanda.5": "Teamwork",
            "blanda.6": "Adaptability",
            "projects.kicker": "Project archive",
            "projects.titulo": "Featured stories",
            "p1.alt": "Screenshot of the Mundo Gamer e-commerce site",
            "p1.caption": "Mundo Gamer — from hand-written HTML to the current version",
            "p1.kicker": "First project · 2025",
            "p1.desc": "My first project, born in 2025 during the Coderhouse course. I started with hand-written HTML and Bootstrap; today it's rebuilt with Astro, Sass and JavaScript: a real cart with localStorage, simulated checkout, accessibility and careful SEO.",
            "p1.evidencia": "Evidence: the same project taken from hand-written HTML to a component-based architecture, improving code, accessibility and SEO.",
            "p2.alt": "Screenshot of the Did you beat inflation? calculator",
            "p2.caption": "The live ticket — official INDEC data",
            "p2.kicker": "Calculator · 2026",
            "p2.titulo": "Did you beat inflation?",
            "p2.desc": "A 100% frontend calculator, no frameworks or build step. It pulls up-to-date official INDEC data, applies an auditable business rule —nominal increase against accumulated inflation, with the formula documented— and presents it as a thermal ticket: localStorage history, CSV export in es-AR format and ticket download as an image.",
            "p2.stack": "INDEC data",
            "p2.evidencia": "Evidence: live official data, documented business logic and automated tests —102 asserts (unit + E2E) running in CI on every change.",
            "p3.alt": "Screenshot of the Personal Finances dashboard",
            "p3.caption": "The live dashboard — built, deployed and tested end to end",
            "p3.desc": "My first complete application: backend with FastAPI and SQLite, Pydantic validation, custom authentication (PBKDF2 passwords and cookie sessions) and a vanilla frontend with Chart.js. Income and expenses, category budgets with real business rules (going over the limit triggers the red alert), charts, CSV export and navigation by day, week or month. Hosted on PythonAnywhere, with HTTPS and persistent storage.",
            "p3.evidencia": "Evidence: 33 tests on the API (auth, budgets, CSV and user isolation) back every screen; frontend, backend and database served by a single process.",
            "p4.alt": "Screenshot of the Amigurumi Calculator built for Daisy Acctejidos",
            "p4.caption": "The live calculator — costs and stock for Daisy Acctejidos' workshop",
            "p4.kicker": "Real client · 2026",
            "p4.titulo": "Amigurumi Calculator",
            "p4.desc1": "I built this application for ",
            "p4.desc2": ", an amigurumi entrepreneur. It calculates the real cost of each piece —yarn, stuffing, components and labor—, deducts stock from linked inventory materials and saves projects and patterns. It also includes a planner, backups, exports and offline support as a PWA.",
            "p4.evidencia": "Evidence: real software for a small business, with ID-linked inventory, project snapshots and 57/57 automated tests passing.",
            "enlace.demo": "View live demo",
            "enlace.app": "View live app",
            "enlace.codigo": "View code",
            "contacto.kicker": "Reader mail",
            "contacto.titulo": "Contact",
            "contacto.colofon": "Do you have a project in mind or want to work together? Drop me a line.",
            "contacto.pie": "End of issue · Built with HTML, CSS and JavaScript",
            "contacto.cv": "Download CV (EN)",
            "lightbox.cerrar": "Close",
            "lightbox.alt": "Web Development Diploma certificate — Coderhouse",
            "meta.titulo": "Ignacio Urbano — Portfolio · Web Development",
            "meta.descripcion": "Portfolio of Ignacio Urbano, Full Stack Developer · Web Development. Web development technician and software development student: real projects with HTML, CSS, JavaScript, Python and SQL, including an app for an amigurumi business.",
            "meta.social": "Four real projects with tests and live deploys: e-commerce, official INDEC data, a full stack app and a tool for entrepreneurs."
        }
    };

    var root = document.documentElement;
    var boton = document.getElementById("btn-idioma");
    if (!boton) return;

    function aplicar(idioma) {
        var d = DICC[idioma] || DICC.es;
        root.lang = idioma;
        root.dataset.idioma = idioma;

        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            var valor = d[el.dataset.i18n];
            if (valor !== undefined) el.textContent = valor;
        });

        document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
            var valor = d[el.dataset.i18nAlt];
            if (valor !== undefined) el.setAttribute("alt", valor);
        });

        var cerrar = document.querySelector(".lightbox-cerrar");
        if (cerrar) cerrar.setAttribute("aria-label", d["lightbox.cerrar"]);

        var descripcion = document.querySelector('meta[name="description"]');
        if (descripcion) descripcion.setAttribute("content", d["meta.descripcion"]);
        document.querySelectorAll('meta[property="og:description"], meta[name="twitter:description"]').forEach(function (meta) {
            meta.setAttribute("content", d["meta.social"]);
        });
        document.title = d["meta.titulo"];

        var cv = document.getElementById("enlace-cv");
        if (cv) {
            var archivo = idioma === "es" ? "Ignacio_Urbano_CV_ES.pdf" : "Ignacio_Urbano_CV_EN.pdf";
            cv.setAttribute("href", "cv/" + archivo);
            cv.setAttribute("download", archivo);
        }

        boton.textContent = idioma === "es" ? "EN" : "ES";
        var accion = idioma === "es" ? "Switch to English" : "Cambiar a español";
        boton.setAttribute("aria-label", accion);
        boton.title = accion;
    }

    aplicar(root.dataset.idioma || "es");

    boton.addEventListener("click", function () {
        var siguiente = (root.dataset.idioma || "es") === "es" ? "en" : "es";
        aplicar(siguiente);
        try {
            localStorage.setItem("portfolio-idioma", siguiente);
        } catch (e) { /* sin localStorage: el cambio dura esta visita */ }
    });
})();