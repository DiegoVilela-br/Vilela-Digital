// Animação de entrada: seções e cartões surgem ao rolar
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
            observador.unobserve(entrada.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('section, .card, .projeto').forEach((elemento, indice) => {
    elemento.classList.add('revelar');
    elemento.style.transitionDelay = `${(indice % 3) * 0.12}s`;
    observador.observe(elemento);
});

// Parallax do céu: a foto desce mais devagar que a página
const inicio = document.querySelector('#inicio');
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (inicio && !semMovimento) {
    let aguardando = false;
    window.addEventListener('scroll', () => {
        if (!aguardando) {
            aguardando = true;
            requestAnimationFrame(() => {
                const deslocamento = Math.min(window.scrollY * 0.25, 120);
                inicio.style.setProperty('--parallax', `${deslocamento}px`);
                aguardando = false;
            });
        }
    }, { passive: true });
}