/* =====================================================================
   PASTEL & CIA — cardapio-app.js
   -----------------------------------------------------------------
   Cardápio de LEITURA: não há carrinho, checkout ou botão de compra.
   O pedido é sempre feito diretamente pelo WhatsApp (botões no topo
   e no final da página).

   Toda a página é construída a partir dos dados definidos em
   js/menu.js (window.MENU_CATEGORIAS e window.MENU_PRODUTOS).

   Organização deste arquivo:
     1. Utilitários (formatação, normalização de texto)
     2. Renderização (menu de categorias e lista de produtos)
     3. Busca (filtra por nome, descrição e categoria)
     4. Navegação: destaque da categoria ativa ao rolar a página
     5. Animação de entrada das seções
     6. Inicialização
   ===================================================================== */
(function () {
  "use strict";

  var el = {};
  var termoBuscaAtual = "";

  /* =========================================================
     1. UTILITÁRIOS
     ========================================================= */
  function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function normalizarTexto(texto) {
    return (texto || "")
      .toString()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, ""); // remove acentos
  }

  var MAPA_SELOS = {
    "mais-vendido":     { emoji: "⭐", texto: "Mais vendido",     classe: "selo-mais-vendido" },
    "novidade":         { emoji: "🔥", texto: "Novidade",         classe: "selo-novidade" },
    "picante":          { emoji: "🌶️", texto: "Picante",          classe: "selo-picante" },
    "favorito-da-casa": { emoji: "👨‍👩‍👧", texto: "Favorito da casa", classe: "selo-favorito-da-casa" }
  };

  function categoriasOrdenadas() {
    return window.MENU_CATEGORIAS.slice().sort(function (a, b) { return a.ordem - b.ordem; });
  }

  function produtosDaCategoria(categoriaId) {
    return window.MENU_PRODUTOS
      .filter(function (p) { return p.categoria === categoriaId; })
      .sort(function (a, b) { return a.ordem - b.ordem; });
  }

  function produtoCorrespondeBusca(produto, categoriaNome, termo) {
    if (!termo) return true;
    var alvo = normalizarTexto(produto.nome) + " " +
               normalizarTexto(produto.descricao) + " " +
               normalizarTexto(categoriaNome);
    return alvo.indexOf(termo) !== -1;
  }

  /* =========================================================
     2. RENDERIZAÇÃO
     ========================================================= */
  function renderNavCategorias() {
    var html = categoriasOrdenadas().map(function (cat) {
      return '<a href="#cat-' + cat.id + '" class="link-categoria-cardapio" data-categoria="' + cat.id + '">' +
        '<span aria-hidden="true">' + cat.icone + '</span> ' + cat.nome +
      '</a>';
    }).join("");

    el.navCategorias.innerHTML = html;
  }

  function itemCardapioHTML(produto) {
    var selo = produto.destaque ? MAPA_SELOS[produto.destaque] : null;

    return (
      '<div class="item-cardapio" data-nome="' + produto.nome + '">' +
        '<div class="linha-nome-preco">' +
          '<span class="nome-item-cardapio">' +
            produto.nome +
            (selo ? '<span class="selo-item ' + selo.classe + '">' + selo.emoji + ' ' + selo.texto + '</span>' : '') +
          '</span>' +
          '<span class="linha-pontilhada" aria-hidden="true"></span>' +
          '<span class="preco-item-cardapio">' + formatarPreco(produto.preco) + '</span>' +
        '</div>' +
        (produto.descricao ? '<p class="descricao-item-cardapio">' + produto.descricao + '</p>' : "") +
      '</div>'
    );
  }

  function secaoCategoriaHTML(categoria, produtos) {
    if (produtos.length === 0) return "";

    return (
      '<section class="secao-categoria-cardapio revelar-cardapio" id="cat-' + categoria.id + '">' +
        '<div class="cabecalho-categoria-cardapio">' +
          '<span class="icone-categoria" aria-hidden="true">' + categoria.icone + '</span>' +
          '<h2>' + categoria.nome + '</h2>' +
        '</div>' +
        '<p class="descricao-categoria-cardapio">' + categoria.descricao + '</p>' +
        '<div class="lista-itens-cardapio">' +
          produtos.map(itemCardapioHTML).join("") +
        '</div>' +
      '</section>'
    );
  }

  function renderCardapio() {
    var termo = normalizarTexto(termoBuscaAtual);
    var categorias = categoriasOrdenadas();
    var html = "";
    var totalEncontrado = 0;

    categorias.forEach(function (categoria) {
      var produtosFiltrados = produtosDaCategoria(categoria.id).filter(function (produto) {
        return produtoCorrespondeBusca(produto, categoria.nome, termo);
      });

      totalEncontrado += produtosFiltrados.length;
      html += secaoCategoriaHTML(categoria, produtosFiltrados);
    });

    el.listaCardapio.innerHTML = html;
    el.estadoVazio.hidden = totalEncontrado > 0;

    observarSecoesParaAnimacao();
    observarSecoesParaNavegacaoAtiva();
  }

  /* =========================================================
     3. BUSCA
     ========================================================= */
  var timeoutBusca = null;

  function bindBusca() {
    el.campoBusca.addEventListener("input", function (evento) {
      clearTimeout(timeoutBusca);
      var valor = evento.target.value;
      timeoutBusca = setTimeout(function () {
        termoBuscaAtual = valor;
        renderCardapio();
      }, 150);
    });
  }

  /* =========================================================
     4. NAVEGAÇÃO: destaque da categoria ativa ao rolar
     ========================================================= */
  var observadorNav = null;

  function observarSecoesParaNavegacaoAtiva() {
    if (observadorNav) observadorNav.disconnect();
    if (!("IntersectionObserver" in window)) return;

    var secoes = document.querySelectorAll(".secao-categoria-cardapio");
    if (secoes.length === 0) return;

    observadorNav = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (!entrada.isIntersecting) return;
          var id = entrada.target.id.replace("cat-", "");
          marcarCategoriaAtiva(id);
        });
      },
      { rootMargin: "-140px 0px -60% 0px", threshold: 0 }
    );

    secoes.forEach(function (secao) { observadorNav.observe(secao); });
  }

  function marcarCategoriaAtiva(categoriaId) {
    el.navCategorias.querySelectorAll(".link-categoria-cardapio").forEach(function (link) {
      link.classList.toggle("ativo", link.dataset.categoria === categoriaId);
    });
  }

  function bindCliqueCategorias() {
    el.navCategorias.addEventListener("click", function (evento) {
      var link = evento.target.closest(".link-categoria-cardapio");
      if (!link) return;
      // destaque otimista imediato (o observer confirma durante a rolagem)
      marcarCategoriaAtiva(link.dataset.categoria);
    });
  }

  /* =========================================================
     5. ANIMAÇÃO DE ENTRADA DAS SEÇÕES
     ========================================================= */
  var observadorAnimacao = null;

  function observarSecoesParaAnimacao() {
    if (observadorAnimacao) observadorAnimacao.disconnect();

    var secoes = document.querySelectorAll(".revelar-cardapio");

    if (!("IntersectionObserver" in window)) {
      secoes.forEach(function (secao) { secao.classList.add("mostrar"); });
      return;
    }

    observadorAnimacao = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("mostrar");
            observadorAnimacao.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    secoes.forEach(function (secao) { observadorAnimacao.observe(secao); });
  }

  /* =========================================================
     6. INICIALIZAÇÃO
     ========================================================= */
  function mapearElementos() {
    el.navCategorias  = document.getElementById("navCategoriasCardapio");
    el.listaCardapio  = document.getElementById("listaCardapio");
    el.estadoVazio    = document.getElementById("estadoVazio");
    el.campoBusca     = document.getElementById("campoBusca");
  }

  function init() {
    if (!window.MENU_PRODUTOS || !window.MENU_CATEGORIAS) {
      console.error("Pastel & Cia: dados do cardápio (menu.js) não encontrados.");
      return;
    }

    mapearElementos();
    renderNavCategorias();
    renderCardapio();
    bindBusca();
    bindCliqueCategorias();

    // marca a primeira categoria como ativa ao carregar a página
    var primeiraCategoria = categoriasOrdenadas()[0];
    if (primeiraCategoria) marcarCategoriaAtiva(primeiraCategoria.id);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
