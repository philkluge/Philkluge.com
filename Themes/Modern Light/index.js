//V.3.0 Modern Light

document.addEventListener('DOMContentLoaded', function ()
{
    // Klick auf eine Projektkarte -> Projektseite. Links (link-btn) öffnen sich selbst in einem neuen Tab.
    var cards = document.querySelectorAll('#projects .project-card, #collaborations .project-card');

    for (var i = 0; i < cards.length; i++)
    {
        cards[i].addEventListener('click', function (e)
        {
            if (e.target.classList.contains('link-btn')) return;

            window.location.href = 'projects/' + this.dataset.project + '/index.html';
        });
    }

    // Lichtfleck auf den Karten folgt der Maus
    var allCards = document.querySelectorAll('.project-card');

    for (var j = 0; j < allCards.length; j++)
    {
        allCards[j].addEventListener('mousemove', function (e)
        {
            var rect = this.getBoundingClientRect();
            this.style.setProperty('--x', (e.clientX - rect.left) + 'px');
            this.style.setProperty('--y', (e.clientY - rect.top) + 'px');
        });
    }

    // Screenshots auf den Projektseiten groß anzeigen
    var screenshots = document.querySelectorAll('.screenshot-item');
    if (screenshots.length === 0) return;

    var modal = document.createElement('div');
    modal.className = 'screenshot-modal';
    modal.innerHTML =
        '<div class="modal-content">' +
            '<span class="modal-close" role="button" aria-label="Close">&times;</span>' +
            '<img class="modal-img" src="" alt="Screenshot">' +
        '</div>';
    document.body.appendChild(modal);

    var modalImg = modal.querySelector('.modal-img');

    for (var k = 0; k < screenshots.length; k++)
    {
        screenshots[k].addEventListener('click', function ()
        {
            var img = this.querySelector('img');
            if (!img) return; // Video statt Bild

            modalImg.src = img.src;
            modal.classList.add('active');
        });
    }

    // Schließen: X, Klick neben das Bild oder Escape
    modal.addEventListener('click', function (e)
    {
        if (e.target === modal || e.target.classList.contains('modal-close'))
        {
            modal.classList.remove('active');
        }
    });

    document.addEventListener('keydown', function (e)
    {
        if (e.key === 'Escape')
        {
            modal.classList.remove('active');
        }
    });
});
