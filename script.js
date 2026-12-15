// Encantos Literários — revela os itens em sequência conforme entram na tela.
// Cada elemento .revelar ganha um atraso progressivo dentro do seu grupo,
// criando o efeito de "um depois do outro" ao rolar a página.

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".kit-itens, .grade-planos").forEach((grupo) => {
  grupo.querySelectorAll(".revelar").forEach((item, indice) => {
    item.style.setProperty("--atraso", `${indice * 0.12}s`);
    observador.observe(item);
  });
});
