/* =====================================================================
   PASTEL & CIA — cardapio-app.js
   -----------------------------------------------------------------
   Toda a página de cardápio é construída dinamicamente a partir dos
   dados definidos em js/menu.js (window.MENU_CATEGORIAS e
   window.MENU_PRODUTOS). Nenhum produto é escrito no HTML.

   Organização deste arquivo:
     1. Configuração e estado
     2. Utilitários (formatação, normalização de texto)
     3. Ilustração automática do produto (usada quando não há foto real)
     4. Renderização (categorias, produtos, carrinho)
     5. Modal do produto
     6. Carrinho (adicionar, alterar, remover, totais)
     7. Finalização do pedido via WhatsApp
     8. Eventos e inicialização
   ===================================================================== */
(function () {
  "use strict";

  /* =========================================================
     1. CONFIGURAÇÃO E ESTADO
     ========================================================= */
  var CONFIG = {
    numeroWhatsApp: "5519995366783" // mesmo número usado na landing page
  };

  var estado = {
    categoriaAtiva: "todos",
    termoBusca: "",
    produtoModalId: null,
    quantidadeModal: 1,
    carrinho: [] // { itemId, produtoId, nome, precoUnitario, quantidade, observacao }
  };

  var proximoItemId = 1;

  // Referências DOM (preenchidas no init)
  var el = {};

  /* =========================================================
     2. UTILITÁRIOS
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

  function nomeCategoria(idCategoria) {
    var cat = window.MENU_CATEGORIAS.find(function (c) { return c.id === idCategoria; });
    return cat ? cat.nome : idCategoria;
  }

  function buscarProduto(produtoId) {
    return window.MENU_PRODUTOS.find(function (p) { return p.id === produtoId; });
  }

  var MAPA_BADGES = {
    "mais-vendido": { emoji: "⭐", texto: "Mais vendido", classe: "badge-mais-vendido" },
    "novidade":     { emoji: "🔥", texto: "Novidade",     classe: "badge-novidade" },
    "picante":      { emoji: "🌶️", texto: "Picante",      classe: "badge-picante" },
    "promocao":     { emoji: "💰", texto: "Promoção",     classe: "badge-promocao" }
  };

  /* =========================================================
     3. ILUSTRAÇÃO AUTOMÁTICA DO PRODUTO
     -----------------------------------------------------------
     Quando o produto não possui uma foto real (campo "imagem"),
     geramos uma ilustração consistente com a identidade visual
     do site (mesma linguagem do SVG usado no hero da landing
     page), colorida de acordo com a categoria. Basta preencher
     o campo "imagem" em menu.js com o caminho de uma foto real
     para que ela seja usada no lugar desta ilustração.
     ========================================================= */
  var CORES_CATEGORIA = {
    tradicionais: { a: "#F3C24A", b: "#D99A1F" },
    especiais:    { a: "#E8A23B", b: "#B5312B" },
    doces:        { a: "#F6CE7B", b: "#E2984A" },
    bebidas:      { a: "#EFE0BF", b: "#C9A66B" }
  };

  function svgIlustracaoPastel(cores) {
    return (
      '<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">' +
        '<rect width="200" height="150" fill="' + cores.a + '" opacity="0.18"/>' +
        '<g transform="translate(20 34)">' +
          '<rect x="0" y="0" width="160" height="90" rx="20" fill="' + cores.a + '"/>' +
          '<path d="M120 4 C150 12,166 32,168 58 C170 80,156 96,132 100 C118 84,112 62,118 42 C121 28,120 14,120 4Z" fill="#FFF3D6" opacity=".9"/>' +
          '<circle cx="140" cy="60" r="3" fill="#B5312B" opacity=".55"/>' +
          '<circle cx="150" cy="74" r="2.4" fill="#6B5A48" opacity=".4"/>' +
        '</g>' +
      '</svg>'
    );
  }

  function svgIlustracaoBebida(cores) {
    return (
      '<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">' +
        '<rect width="200" height="150" fill="' + cores.a + '" opacity="0.18"/>' +
        '<g transform="translate(70 26)">' +
          '<path d="M4 0h52l-8 78a10 10 0 0 1-10 9H22a10 10 0 0 1-10-9L4 0Z" fill="' + cores.b + '" opacity=".85"/>' +
          '<rect x="0" y="-2" width="60" height="12" rx="4" fill="' + cores.a + '"/>' +
          '<rect x="26" y="-22" width="6" height="26" rx="3" fill="#fff" opacity=".9"/>' +
        '</g>' +
      '</svg>'
    );
  }

  function ilustracaoProduto(produto) {
    var cores = CORES_CATEGORIA[produto.categoria] || CORES_CATEGORIA.tradicionais;
    return produto.categoria === "bebidas" ? svgIlustracaoBebida(cores) : svgIlustracaoPastel(cores);
  }

  function fotoProdutoHTML(produto) {
    if (produto.imagem) {
      // Foto real fornecida em menu.js. Se o arquivo não existir, o
      // evento onerror troca a imagem pela ilustração automática.
      return '<img src="' + produto.imagem + '" alt="' + produto.nome + '" loading="lazy">';
    }
    return ilustracaoProduto(produto);
  }

  /* =========================================================
     4. RENDERIZAÇÃO
     ========================================================= */
  function renderCategorias() {
    var categoriasOrdenadas = window.MENU_CATEGORIAS.slice().sort(function (a, b) { return a.ordem - b.ordem; });

    var html = '<button class="chip-categoria" data-categoria="todos" role="tab" aria-selected="' +
      (estado.categoriaAtiva === "todos") + '">Todos</button>';

    categoriasOrdenadas.forEach(function (cat) {
      html += '<button class="chip-categoria" data-categoria="' + cat.id + '" role="tab" aria-selected="' +
        (estado.categoriaAtiva === cat.id) + '">' + cat.nome + '</button>';
    });

    el.chipsCategorias.innerHTML = html;
  }

  function produtosFiltrados() {
    var termo = normalizarTexto(estado.termoBusca);

    return window.MENU_PRODUTOS
      .filter(function (produto) {
        var passaCategoria = estado.categoriaAtiva === "todos" || produto.categoria === estado.categoriaAtiva;
        if (!passaCategoria) return false;

        if (!termo) return true;
        var alvo = normalizarTexto(produto.nome) + " " +
                   normalizarTexto(produto.descricao) + " " +
                   normalizarTexto(nomeCategoria(produto.categoria));
        return alvo.indexOf(termo) !== -1;
      })
      .sort(function (a, b) { return a.ordem - b.ordem; });
  }

  function cartaoProdutoHTML(produto) {
    var badge = produto.badge ? MAPA_BADGES[produto.badge] : null;
    var indisponivel = produto.disponivel === false;

    var precoHTML = produto.precoAntigo
      ? '<span class="preco-antigo">' + formatarPreco(produto.precoAntigo) + '</span>' + formatarPreco(produto.preco)
      : formatarPreco(produto.preco);

    return (
      '<article class="cartao-produto' + (indisponivel ? ' indisponivel' : '') + '" data-produto-id="' + produto.id + '" tabindex="0" role="button" aria-label="Ver detalhes de ' + produto.nome + '">' +
        '<div class="foto-produto">' +
          fotoProdutoHTML(produto) +
          (badge ? '<span class="badge-produto ' + badge.classe + '">' + badge.emoji + ' ' + badge.texto + '</span>' : '') +
          (indisponivel ? '<span class="etiqueta-indisponivel">Indisponível</span>' : '') +
        '</div>' +
        '<div class="info-produto">' +
          '<h3>' + produto.nome + '</h3>' +
          '<p class="descricao-produto">' + produto.descricao + '</p>' +
          '<div class="linha-preco-acao">' +
            '<span class="preco-produto">' + precoHTML + '</span>' +
            '<button class="botao-adicionar" data-acao="adicionar-rapido" data-produto-id="' + produto.id + '" aria-label="Adicionar ' + produto.nome + '"' + (indisponivel ? " disabled" : "") + '>' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderProdutos() {
    var lista = produtosFiltrados();

    if (lista.length === 0) {
      el.gradeProdutos.innerHTML = "";
      el.estadoVazio.hidden = false;
      return;
    }

    el.estadoVazio.hidden = true;
    el.gradeProdutos.innerHTML = lista.map(cartaoProdutoHTML).join("");
  }



  /* =========================================================
     6. CARRINHO
     ========================================================= */
  function adicionarItemCarrinho(item) {

    var existente = estado.carrinho.find(function(i){
        return i.produtoId === item.produtoId &&
               i.observacao === (item.observacao || "");
    });

    if(existente){
        existente.quantidade += item.quantidade;
    }else{
        estado.carrinho.push({
            itemId: "item-" + (proximoItemId++),
            produtoId: item.produtoId,
            nome: item.nome,
            precoUnitario: item.precoUnitario,
            quantidade: item.quantidade,
            observacao: item.observacao || ""
        });
    }

    renderCarrinho();
}

  function adicionarRapido(produtoId) {
    var produto = buscarProduto(produtoId);
    if (!produto || produto.disponivel === false) return;

    adicionarItemCarrinho({
      produtoId: produto.id,
      nome: produto.nome,
      precoUnitario: produto.preco,
      quantidade: 1,
      observacao: ""
    });
    mostrarToast();
  }

  function alterarQuantidadeItem(itemId, delta) {
    var item = estado.carrinho.find(function (i) { return i.itemId === itemId; });
    if (!item) return;
    item.quantidade += delta;
    if (item.quantidade <= 0) {
      removerItemCarrinho(itemId);
      return;
    }
    renderCarrinho();
  }

  function removerItemCarrinho(itemId) {
    estado.carrinho = estado.carrinho.filter(function (i) { return i.itemId !== itemId; });
    renderCarrinho();
  }

  function totalCarrinho() {
    return estado.carrinho.reduce(function (soma, item) {
      return soma + item.precoUnitario * item.quantidade;
    }, 0);
  }

  function quantidadeTotalCarrinho() {
    return estado.carrinho.reduce(function (soma, item) { return soma + item.quantidade; }, 0);
  }

  function itemCarrinhoHTML(item) {
    return (
      '<div class="item-carrinho" data-item-id="' + item.itemId + '">' +
        '<div class="item-carrinho-info">' +
          '<h4>' + item.nome + '</h4>' +
          (item.observacao ? '<p class="item-carrinho-obs">"' + item.observacao + '"</p>' : "") +
          '<div class="item-carrinho-linha">' +
            '<div class="controle-qtd-mini">' +
              '<button data-acao="diminuir-item" data-item-id="' + item.itemId + '" aria-label="Diminuir quantidade" type="button">−</button>' +
              '<span>' + item.quantidade + '</span>' +
              '<button data-acao="aumentar-item" data-item-id="' + item.itemId + '" aria-label="Aumentar quantidade" type="button">+</button>' +
            '</div>' +
            '<span class="preco-item-carrinho">' + formatarPreco(item.precoUnitario * item.quantidade) + '</span>' +
          '</div>' +
          '<a href="#" class="remover-item" data-acao="remover-item" data-item-id="' + item.itemId + '">Remover</a>' +
        '</div>' +
      '</div>'
    );
  }

  function renderCarrinho() {
    // corpo do carrinho (sidebar / painel mobile)
    if (estado.carrinho.length === 0) {
      el.carrinhoCorpo.innerHTML =
        '<div class="carrinho-vazio">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="9" cy="21" r="1.4"/><circle cx="18" cy="21" r="1.4"/><path d="M2.5 3h2.4l2.2 11.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 7H6"/></svg>' +
          '<p>Seu carrinho está vazio.<br>Escolha um pastel para começar :)</p>' +
        '</div>';
    } else {
      el.carrinhoCorpo.innerHTML = estado.carrinho.map(itemCarrinhoHTML).join("");
    }

    var total = totalCarrinho();
    var quantidade = quantidadeTotalCarrinho();

    el.carrinhoSubtotal.textContent = formatarPreco(total);
    el.botaoFinalizar.disabled = estado.carrinho.length === 0;

    // ícone do carrinho no header
    if (quantidade > 0) {
      el.badgeCarrinho.hidden = false;
      el.badgeCarrinho.textContent = String(quantidade);
    } else {
      el.badgeCarrinho.hidden = true;
    }

    // barra fixa mobile
    if (quantidade > 0) {
      el.barraCarrinhoMobile.hidden = false;
      el.qtdBarraMobile.textContent = quantidade + (quantidade === 1 ? " item" : " itens");
      el.totalBarraMobile.textContent = formatarPreco(total);
    } else {
      el.barraCarrinhoMobile.hidden = true;
    }
  }

  function abrirCarrinho() {
    el.carrinhoPainel.classList.add("aberto");
    el.overlayGeral.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function fecharCarrinho() {
    el.carrinhoPainel.classList.remove("aberto");
    if (el.modalProduto.hidden) {
      el.overlayGeral.hidden = true;
      document.body.style.overflow = "";
    }
  }

  /* =========================================================
     7. FINALIZAÇÃO DO PEDIDO VIA WHATSAPP
     ========================================================= */
  function montarMensagemWhatsApp() {
    var linhas = ["Olá! Gostaria de fazer o seguinte pedido:", ""];

    estado.carrinho.forEach(function (item) {
      var linha = item.quantidade + "x " + item.nome + " — " + formatarPreco(item.precoUnitario * item.quantidade);
      linhas.push(linha);
      if (item.observacao) {
        linhas.push("   obs: " + item.observacao);
      }
    });

    linhas.push("");
    linhas.push("Total: " + formatarPreco(totalCarrinho()));
    linhas.push("");
    linhas.push("Aguardo a confirmação, obrigado!");

    return linhas.join("\n");
  }

  function finalizarPedido() {
    if (estado.carrinho.length === 0) return;
    var mensagem = montarMensagemWhatsApp();
    var url = "https://wa.me/" + CONFIG.numeroWhatsApp + "?text=" + encodeURIComponent(mensagem);
    window.open(url, "_blank", "noopener");
  }

  /* =========================================================
     TOAST DE FEEDBACK
     ========================================================= */
  var timeoutToast = null;
  function mostrarToast() {
    el.toastAdicionado.hidden = false;
    // força reflow para garantir a transição
    void el.toastAdicionado.offsetWidth;
    el.toastAdicionado.classList.add("visivel");

    clearTimeout(timeoutToast);
    timeoutToast = setTimeout(function () {
      el.toastAdicionado.classList.remove("visivel");
      setTimeout(function () { el.toastAdicionado.hidden = true; }, 300);
    }, 1800);
  }

  /* =========================================================
     8. EVENTOS E INICIALIZAÇÃO
     ========================================================= */
  var timeoutBusca = null;

  function bindEventos() {
    // categorias (delegação de evento)
    el.chipsCategorias.addEventListener("click", function (evento) {
      var chip = evento.target.closest(".chip-categoria");
      if (!chip) return;
      estado.categoriaAtiva = chip.dataset.categoria;
      renderCategorias();
      renderProdutos();
    });

    // busca com pequeno debounce
    el.campoBusca.addEventListener("input", function (evento) {
      clearTimeout(timeoutBusca);
      var valor = evento.target.value;
      timeoutBusca = setTimeout(function () {
        estado.termoBusca = valor;
        renderProdutos();
      }, 150);
    });

    // clique em produto (abrir modal) ou no botão de adicionar rápido
    el.gradeProdutos.addEventListener("click", function (evento) {
      var botaoRapido = evento.target.closest('[data-acao="adicionar-rapido"]');
      if (botaoRapido) {
        evento.stopPropagation();
        adicionarRapido(botaoRapido.dataset.produtoId);
        return;
      }
      var cartao = evento.target.closest(".cartao-produto");
      if (cartao) {
        abrirModalProduto(cartao.dataset.produtoId);
      }
    });

    // acessibilidade: abrir modal com Enter/Espaço no card focado
    el.gradeProdutos.addEventListener("keydown", function (evento) {
      if (evento.key !== "Enter" && evento.key !== " ") return;
      var cartao = evento.target.closest(".cartao-produto");
      if (!cartao) return;
      evento.preventDefault();
      abrirModalProduto(cartao.dataset.produtoId);
    });

    // modal: fechar
    el.fecharModal.addEventListener("click", fecharModalProduto);

    // modal: quantidade
    el.modalQtdMenos.addEventListener("click", function () { alterarQuantidadeModal(-1); });
    el.modalQtdMais.addEventListener("click", function () { alterarQuantidadeModal(1); });

    // modal: adicionar ao carrinho
    el.botaoAdicionarModal.addEventListener("click", confirmarAdicaoModal);

    // carrinho: abrir/fechar
    el.botaoCarrinhoIcone.addEventListener("click", abrirCarrinho);
    el.fecharCarrinho.addEventListener("click", fecharCarrinho);
    el.botaoContinuarMobile.addEventListener("click", abrirCarrinho);

    // overlay geral fecha modal e/ou carrinho, o que estiver aberto
    el.overlayGeral.addEventListener("click", function () {
      if (!el.modalProduto.hidden) fecharModalProduto();
      if (el.carrinhoPainel.classList.contains("aberto")) fecharCarrinho();
    });

    // carrinho: ações delegadas (aumentar, diminuir, remover)
    el.carrinhoCorpo.addEventListener("click", function (evento) {
      var aumentar = evento.target.closest('[data-acao="aumentar-item"]');
      var diminuir = evento.target.closest('[data-acao="diminuir-item"]');
      var remover = evento.target.closest('[data-acao="remover-item"]');

      if (aumentar) alterarQuantidadeItem(aumentar.dataset.itemId, 1);
      if (diminuir) alterarQuantidadeItem(diminuir.dataset.itemId, -1);
      if (remover) {
        evento.preventDefault();
        removerItemCarrinho(remover.dataset.itemId);
      }
    });

    // finalizar pedido
    el.botaoFinalizar.addEventListener("click", finalizarPedido);

    // tecla ESC fecha modal/carrinho
    document.addEventListener("keydown", function (evento) {
      if (evento.key !== "Escape") return;
      if (!el.modalProduto.hidden) fecharModalProduto();
      if (el.carrinhoPainel.classList.contains("aberto")) fecharCarrinho();
    });
  }

  function mapearElementos() {
    el.chipsCategorias     = document.getElementById("chipsCategorias");
    el.gradeProdutos       = document.getElementById("gradeProdutos");
    el.estadoVazio         = document.getElementById("estadoVazio");
    el.campoBusca          = document.getElementById("campoBusca");

    el.carrinhoPainel      = document.getElementById("carrinhoPainel");
    el.carrinhoCorpo       = document.getElementById("carrinhoCorpo");
    el.carrinhoSubtotal    = document.getElementById("carrinhoSubtotal");
    el.botaoFinalizar      = document.getElementById("botaoFinalizar");
    el.botaoCarrinhoIcone  = document.getElementById("botaoCarrinhoIcone");
    el.badgeCarrinho       = document.getElementById("badgeCarrinho");
    el.fecharCarrinho      = document.getElementById("fecharCarrinho");

    el.overlayGeral        = document.getElementById("overlayGeral");

    el.barraCarrinhoMobile = document.getElementById("barraCarrinhoMobile");
    el.qtdBarraMobile      = document.getElementById("qtdBarraMobile");
    el.totalBarraMobile    = document.getElementById("totalBarraMobile");
    el.botaoContinuarMobile= document.getElementById("botaoContinuarMobile");

    el.modalProduto         = document.getElementById("modalProduto");
    el.modalFoto            = document.getElementById("modalFoto");
    el.modalBadge           = document.getElementById("modalBadge");
    el.modalProdutoNome     = document.getElementById("modalProdutoNome");
    el.modalDescricao       = document.getElementById("modalDescricao");
    el.modalPreco           = document.getElementById("modalPreco");
    el.modalObs             = document.getElementById("modalObs");
    el.modalQtdMenos        = document.getElementById("modalQtdMenos");
    el.modalQtdMais         = document.getElementById("modalQtdMais");
    el.modalQtdValor        = document.getElementById("modalQtdValor");
    el.modalSubtotal        = document.getElementById("modalSubtotal");
    el.botaoAdicionarModal  = document.getElementById("botaoAdicionarModal");
    el.fecharModal          = document.getElementById("fecharModal");

    el.toastAdicionado      = document.getElementById("toastAdicionado");
  }

  function init() {
    if (!window.MENU_PRODUTOS || !window.MENU_CATEGORIAS) {
      console.error("Pastel & Cia: dados do cardápio (menu.js) não encontrados.");
      return;
    }

    mapearElementos();
    renderCategorias();
    renderProdutos();
    renderCarrinho();
    bindEventos();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
