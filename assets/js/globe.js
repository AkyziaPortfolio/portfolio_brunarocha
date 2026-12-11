/* Portfólio de Bruna Borges da Rocha (Analista SIG) - (c) 2026. Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização da autora. Ver LICENSE. ref: bbr-geo-7c41e9d2 */
// Globo 3D da seção "Sobre mim"
window.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("globe-container");
    if (!container || typeof Globe !== "function") return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sizeOf = () => Math.max(160, Math.min(container.clientWidth, container.clientHeight));

    requestAnimationFrame(() => {
        const globe = Globe()(container)
            .globeImageUrl("https://unpkg.com/three-globe@2.31.0/example/img/earth-blue-marble.jpg")
            .bumpImageUrl("https://unpkg.com/three-globe@2.31.0/example/img/earth-topology.png")
            .backgroundColor("rgba(0,0,0,0)")
            .width(sizeOf())
            .height(sizeOf());

        globe.camera().position.z = 380;
        globe.controls().autoRotate = !reduceMotion;
        globe.controls().autoRotateSpeed = 0.6;
        globe.controls().enableZoom = false;

        // acompanha o tamanho do bloco (giro do celular, janela redimensionada)
        new ResizeObserver(() => globe.width(sizeOf()).height(sizeOf())).observe(container);

        // pausa a animação quando o globo sai da tela (economiza bateria no celular)
        new IntersectionObserver((entries) => {
            entries.forEach((e) => (e.isIntersecting ? globe.resumeAnimation() : globe.pauseAnimation()));
        }).observe(container);
    });
});
