/* Portfólio de Bruna Borges da Rocha (Analista SIG) - (c) 2026. Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização da autora. Ver LICENSE. ref: bbr-geo-7c41e9d2 */
// Janela única para assistir vídeos e ampliar mapas
(function () {
    var modal = document.getElementById('modal');
    if (!modal) return;
    var box = modal.querySelector('.modal-media');
    var title = modal.querySelector('.modal-title');
    var closeBtn = modal.querySelector('.modal-close');
    var lastFocus = null;

    function open(html, label) {
        lastFocus = document.activeElement;
        box.innerHTML = html;
        title.textContent = label || '';
        modal.classList.add('open');
        document.body.classList.add('modal-aberto');
        closeBtn.focus();
        var v = box.querySelector('video');
        if (v) v.play().catch(function () {});
    }
    function close() {
        var v = box.querySelector('video');
        if (v) v.pause();
        box.innerHTML = '';
        modal.classList.remove('open');
        document.body.classList.remove('modal-aberto');
        if (lastFocus) lastFocus.focus();
    }

    document.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-video], [data-image]');
        if (!btn) return;
        var label = btn.getAttribute('data-title');
        if (btn.dataset.video) {
            open('<video controls playsinline preload="metadata" src="' + encodeURI(btn.dataset.video) + '"></video>', label);
        } else {
            open('<img src="' + encodeURI(btn.dataset.image) + '" alt="' + (label || '').replace(/"/g, '&quot;') + '">', label);
        }
    });
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
})();

// Prévias dos vídeos nos cartões: tocam sem som enquanto o cartão está visível na tela
(function () {
    var previews = document.querySelectorAll('video.preview');
    if (!previews.length) return;
    var reduzir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

    function tocar(v) {
        if (reduzir && reduzir.matches) return;
        var modal = document.getElementById('modal');
        if (modal && modal.classList.contains('open')) return;
        v.muted = true;
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
    }

    if (!('IntersectionObserver' in window)) {
        previews.forEach(function (v) { v.preload = 'auto'; tocar(v); });
        return;
    }

    var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            var v = e.target;
            if (e.isIntersecting) { v.dataset.visivel = '1'; tocar(v); }
            else { v.dataset.visivel = ''; v.pause(); }
        });
    }, { threshold: 0.35 });
    previews.forEach(function (v) { obs.observe(v); });

    // Pausa as prévias enquanto o vídeo completo está aberto e retoma ao fechar
    var modal = document.getElementById('modal');
    if (modal && 'MutationObserver' in window) {
        new MutationObserver(function () {
            var aberto = modal.classList.contains('open');
            previews.forEach(function (v) {
                if (aberto) v.pause();
                else if (v.dataset.visivel === '1') tocar(v);
            });
        }).observe(modal, { attributes: true, attributeFilter: ['class'] });
    }
})();
