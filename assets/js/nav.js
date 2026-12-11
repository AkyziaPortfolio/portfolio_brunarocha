/* Portfólio de Bruna Borges da Rocha (Analista SIG) - (c) 2026. Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização da autora. Ver LICENSE. ref: bbr-geo-7c41e9d2 */
// Menu principal: botão para celular e destaque da página atual
(function () {
    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('site-menu');
    if (!toggle || !nav) return;

    function setOpen(open) {
        nav.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        var en = window.I18N && I18N.lang === 'en';
        toggle.setAttribute('aria-label', open ? (en ? 'Close menu' : 'Fechar menu') : (en ? 'Open menu' : 'Abrir menu'));
    }
    // atualiza o texto do botão quando o idioma muda
    document.addEventListener('idioma', function () { setOpen(nav.classList.contains('open')); });
    setOpen(false);
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    window.matchMedia('(min-width: 1280px)').addEventListener('change', function (e) { if (e.matches) setOpen(false); });

    // destaca o link da página atual
    var page = location.pathname.split('/').pop() || 'index.html';
    nav.querySelectorAll('a').forEach(function (a) {
        var href = a.getAttribute('href');
        if (href === page && !location.hash) a.classList.add('active');
        if (href === page) a.setAttribute('aria-current', 'page');
    });
})();
