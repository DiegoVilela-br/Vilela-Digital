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