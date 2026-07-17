/* =====================================================================
   PASTEL & CIA — cardapio-loader.js
   -----------------------------------------------------------------
   ESTE ARQUIVO É UM PONTO DE INTEGRAÇÃO.
   O cardápio real (produtos, categorias, preços, fotos) será
   desenvolvido em um componente separado e conectado aqui.

   NÃO implemente o cardápio neste arquivo. Ele existe apenas para:
     1) Definir o contrato (a "forma") que o componente futuro deve
        seguir, para que a integração seja simples.
     2) Mostrar, enquanto isso, o estado de placeholder já presente
        no HTML (ver seção #cardapio no index.html).
   ===================================================================== */
(function () {
  "use strict";

  var CONTAINER_ID = "cardapio-app";

  /**
   * Contrato esperado do componente de cardápio futuro:
   *
   * window.PastelCardapio = {
   *   init: function (containerId, opcoes) {
   *     // containerId: string, id do elemento onde o cardápio
   *     //              deve ser renderizado (ex: "cardapio-app")
   *     // opcoes: objeto opcional, ex:
   *     //   { categorias: [...], produtos: [...], moeda: "BRL" }
   *     //
   *     // O componente é responsável por:
   *     //   - buscar/receber os dados dos produtos
   *     //   - renderizar categorias e itens dentro do container
   *     //   - lidar com estados de carregamento e erro
   *   }
   * };
   *
   * Quando o componente estiver pronto, basta:
   *   1. Incluir o novo arquivo JS (ex: <script src="js/cardapio.js">)
   *      depois deste, no index.html.
   *   2. Chamar: window.PastelCardapio.init("cardapio-app");
   *
   * Este loader detecta automaticamente se o componente já foi
   * carregado e, em caso positivo, delega a inicialização a ele.
   * Caso contrário, mantém o placeholder visual já presente no HTML.
   */

  document.addEventListener("DOMContentLoaded", function () {
    var container = document.getElementById(CONTAINER_ID);
    if (!container) return;

    if (window.PastelCardapio && typeof window.PastelCardapio.init === "function") {
      // Componente do cardápio já disponível: inicializa normalmente.
      window.PastelCardapio.init(CONTAINER_ID);
    } else {
      // Componente ainda não implementado: nada a fazer.
      // O placeholder estático definido em index.html / style.css
      // (seção .moldura-cardapio) permanece visível para o usuário.
      container.setAttribute("data-cardapio-status", "aguardando-componente");
    }
  });
})();
