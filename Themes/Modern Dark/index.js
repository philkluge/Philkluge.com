//V.2.0 Modern Dark
// Die index.html ist für alle Themes gleich. Was dieses Theme anders anordnet,
// baut es hier per JavaScript um - so muss die index.html nicht angepasst werden.

class Topbar {
    // Baut die Leiste oben: Logo + "Software Developer" links, Theme-/Sprachauswahl rechts.
    // Nur auf der Startseite (nur dort gibt es #theme-switcher).
    init() {
        const switcher = document.getElementById('theme-switcher');
        if (!switcher) return;

        const bar = document.createElement('header');
        bar.className = 'topbar';
        bar.innerHTML = `
            <a class="brand" href="/">
                <img src="/SRC/PK Logo.png" alt="" width="28" height="28">
                <span data-i18n="hero-subtitle">Software Developer</span>
            </a>`;

        bar.appendChild(switcher);
        document.body.prepend(bar);
    }
}

class FirstScreen {
    // Packt Name (Hero) und Projekte zusammen in einen Bereich, der einen Bildschirm hoch ist
    // und beides senkrecht in der Mitte hält.
    init() {
        const hero     = document.querySelector('.hero');
        const projects = document.getElementById('projects');
        if (!hero || !projects) return;

        const screen = document.createElement('div');
        screen.className = 'first-screen';

        const main = document.createElement('div');
        main.className = 'first-screen-main';

        hero.parentNode.insertBefore(screen, hero);
        main.appendChild(hero);
        main.appendChild(projects);
        screen.appendChild(main);
    }
}

class ProjectCardHandler {
    // Klick auf eine Projektkarte: Karte / "More" -> Projektseite, "GitHub" -> GitHub-Repo,
    // Button mit data-link (z. B. Store-Button) -> genau dieser Link.
    // Nur die eigenen Projekte - die Featured-Karten haben eigene Links.
    init() {
        document.querySelectorAll('#projects .project-card').forEach(card => {
            card.addEventListener('click', e => {
                const projectName = card.dataset.project;

                if (e.target.dataset.link) {
                    window.location.href = e.target.dataset.link;
                    return;
                }

                if (e.target.classList.contains('github-btn')) {
                    window.location.href = `https://github.com/philkluge/${projectName}`;
                    return;
                }

                window.location.href = `projects/${projectName}/index.html`;
            });
        });
    }
}

class CardSpotlight {
    // Gibt der Karte die Mausposition als CSS-Variablen (--x / --y) für den Lichtfleck.
    init() {
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--x', `${e.clientX - rect.left}px`);
                card.style.setProperty('--y', `${e.clientY - rect.top}px`);
            });
        });
    }
}

class ScreenshotModal {
    // Projektseiten: Klick auf einen Screenshot zeigt ihn groß an.
    constructor() {
        this.modal = null;
        this.createModal();
        this.bindEvents();
    }

    createModal() {
        this.modal = document.createElement('div');
        this.modal.className = 'screenshot-modal';
        this.modal.innerHTML = `
            <div class="modal-content">
                <span class="modal-close" role="button" aria-label="Close">&times;</span>
                <img class="modal-img" src="" alt="Screenshot">
            </div>`;
        document.body.appendChild(this.modal);
    }

    bindEvents() {
        document.querySelectorAll('.screenshot-item').forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img');
                if (img) this.open(img.src);
            });
        });

        this.modal.querySelector('.modal-close').addEventListener('click', () => this.close());
        this.modal.addEventListener('click', e => { if (e.target === this.modal) this.close(); });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) this.close();
        });
    }

    open(src) {
        this.modal.querySelector('.modal-img').src = src;
        this.modal.classList.add('active');
    }

    close() {
        this.modal.classList.remove('active');
    }
}

// Läuft vor /SRC/ui.js (dieses Skript wird im <head> geladen),
// daher wird "Software Developer" in der Topbar danach ganz normal übersetzt.
document.addEventListener('DOMContentLoaded', () => {
    // Die Projektseiten verlinken "BACK TO MAIN" auf index.html#projects. In diesem Theme
    // stehen die Projekte schon auf dem ersten Bildschirm, darum lieber ganz nach oben.
    if (location.hash === '#projects') {
        history.replaceState(null, '', location.pathname);
        window.scrollTo(0, 0);
        window.addEventListener('load', () => window.scrollTo(0, 0));
    }

    new Topbar().init();
    new FirstScreen().init();
    new ProjectCardHandler().init();
    new CardSpotlight().init();

    // Screenshot-Popup (nur auf Projektseiten vorhanden)
    if (document.querySelector('.screenshot-item')) {
        new ScreenshotModal();
    }
});
