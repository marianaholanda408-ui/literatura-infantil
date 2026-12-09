const livro = document.querySelector('.livro');
const paginas = document.querySelectorAll('.pagina');
const btnProxima = document.getElementById('proxima');
const btnAnterior = document.getElementById('anterior');

let paginaAtual = 0;
const totalPaginas = paginas.length;

// Define o z-index inicial de todas as páginas automaticamente
paginas.forEach((pagina, index) => {
  pagina.style.zIndex = totalPaginas - index;
});

// Controla a centralização do livro (fechado no início, aberto ou fechado no fim)
function atualizarPosicaoLivro() {
  livro.classList.remove('aberto', 'fechado-fim');

  if (paginaAtual > 0 && paginaAtual < totalPaginas) {
    livro.classList.add('aberto');
  } else if (paginaAtual === totalPaginas) {
    livro.classList.add('fechado-fim');
  }
}

function virarProxima() {
  if (paginaAtual < totalPaginas) {
    const pagina = paginas[paginaAtual];
    pagina.classList.add('virada');
    pagina.style.zIndex = paginaAtual + 1;
    paginaAtual++;
    atualizarPosicaoLivro();
  }
}

function virarAnterior() {
  if (paginaAtual > 0) {
    paginaAtual--;
    const pagina = paginas[paginaAtual];
    pagina.classList.remove('virada');
    pagina.style.zIndex = totalPaginas - paginaAtual;
    atualizarPosicaoLivro();
  }
}

btnProxima.addEventListener('click', virarProxima);
btnAnterior.addEventListener('click', virarAnterior);

paginas.forEach((pagina, index) => {
  pagina.addEventListener('click', () => {
    if (pagina.classList.contains('virada')) {
      paginaAtual = index + 1;
      virarAnterior();
    } else {
      paginaAtual = index;
      virarProxima();
    }
  });
});
