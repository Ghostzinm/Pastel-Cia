/* =====================================================================
   PASTEL & CIA — menu.js
   -----------------------------------------------------------------
   ÚNICA FONTE DE DADOS DO CARDÁPIO.
   Nenhum produto deve ser escrito diretamente no HTML: toda a página
   de cardápio (cardapio.html) é montada dinamicamente a partir dos
   dados definidos aqui, pelo script js/cardapio-app.js.

   Para adicionar, remover ou editar produtos, edite apenas este
   arquivo — o restante do site se atualiza automaticamente.
   ===================================================================== */

/* ---------------------------------------------------------------------
   CATEGORIAS
   id     -> identificador único, usado internamente e nos filtros
   nome   -> nome exibido nos chips de categoria
   ordem  -> posição de exibição (crescente)
--------------------------------------------------------------------- */
window.MENU_CATEGORIAS = [
  { id: "tradicionais", nome: "Tradicionais", ordem: 1 },
  { id: "especiais",    nome: "Especiais",    ordem: 2 },
  { id: "doces",        nome: "Doces",        ordem: 3 },
  { id: "bebidas",      nome: "Bebidas",      ordem: 4 },
  { id: "porcoes",      nome: "Porções",      ordem: 5 },
  { id: "caldo-de-cana", nome: "Caldo de Cana", ordem: 6 }
];

/* ---------------------------------------------------------------------
   PRODUTOS

   id          -> identificador único (string)
   categoria   -> deve corresponder a um "id" de MENU_CATEGORIAS
   nome        -> nome do produto
   descricao   -> descrição curta (aparece no card e no modal)
   preco       -> número (ponto como separador decimal)
   precoAntigo -> opcional. Se definido, mostra preço "de/por" (promoção)
   imagem      -> caminho de uma foto real (ex: "assets/img/carne.jpg").
                  Deixe como null para usar a ilustração padrão gerada
                  automaticamente pelo cardapio-app.js.
   badge       -> opcional: "mais-vendido" | "novidade" | "picante" | "promocao"
   disponivel  -> true/false. Produtos indisponíveis aparecem esmaecidos
                  e não podem ser adicionados ao carrinho.
   ordem       -> posição de exibição dentro da categoria (crescente)
--------------------------------------------------------------------- */
window.MENU_PRODUTOS = [
  {
    id: "carne",
    categoria: "tradicionais",
    nome: "Pastel de Carne",
    descricao: "Recheio generoso de carne moída temperada com cebola e tempero verde.",
    preco: 11.5,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 1
  },
  {
    id: "carne/queijo",
    categoria: "tradicionais",
    nome: "Pastel de Carne com Queijo",
    descricao: "Recheio generoso de carne moída temperada e com queijo mussarela.",
    preco: 13.5,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 2
  },

  {
    id: "carne/azeitona",
    categoria: "tradicionais",
    nome: "Pastel de Carne com Azeitona",
    descricao: "Recheio generoso de carne moída temperada junto com azeitonas.",
    preco: 15,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 3
  },

  {
    id: "carne/ovo",
    categoria: "tradicionais",
    nome: "Pastel de Carne com Ovo",
    descricao: "Recheio generoso de carne moída temperada e com ovo cozido.",
    preco: 15.0,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 4
  },

  {
    id: "carne/queijo/bacon",
    categoria: "tradicionais",
    nome: "Pastel de Carne com Queijo e Bacon",
    descricao: "Recheio generoso de carne moída temperada com queijo mussarela e bacon picado.",
    preco: 16.0,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 1
  },

  {
    id: "carne/catupiry",
    categoria: "tradicionais",
    nome: "Pastel de Carne com Catupiry",
    descricao: "Recheio generoso de carne moída temperada e com catupiry.",
    preco: 15.5,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 1
  },

  {
    id: "carne seca/queijo",
    categoria: "tradicionais",
    nome: "Pastel de Carne Seca com Queijo",
    descricao: "Recheio generoso de carne seca temperada e com queijo mussarela.",
    preco: 18.5,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 1
  },

  {
    id: "carne seca/cabotia",
    categoria: "tradicionais",
    nome: "Pastel de Carne Seca com Cabotia",
    descricao: "Recheio generoso de carne seca com cabotia.",
    preco: 19.5,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 1
  },

  {
    id: "calabresa/queijo",
    categoria: "tradicionais",
    nome: "Pastel de Calabresa com Queijo",
    descricao: "Recheio generoso de calabresa temperada com queijo mussarela.",
    preco: 18.5,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 1
  },

  {
    id: "costela/queijo",
    categoria: "tradicionais",
    nome: "Pastel de Costela com Queijo",
    descricao: "Recheio generoso de costela desfiada com queijo mussarela.",
    preco: 17.5,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 1
  },

  {
    id: "queijo",
    categoria: "tradicionais",
    nome: "Pastel de Queijo",
    descricao: "Muçarela derretida do jeito certo, puxando fio a cada mordida.",
    preco: 11.0,
    imagem: null,
    badge: null,
    disponivel: true,
    ordem: 2
  },
  {
    id: "frango/catupiry",
    categoria: "tradicionais",
    nome: "Pastel de Frango com Catupiry",
    descricao: "Frango desfiado cremoso com catupiry original.",
    preco: 13.0,
    precoAntigo: 15.0,
    imagem: null,
    badge: "promocao",
    disponivel: true,
    ordem: 3
  },

  {
    id: "camarao",
    categoria: "especiais",
    nome: "Pastel de Camarão",
    descricao: "Camarões refogados no alho e ervas finas, recheio nobre e suculento.",
    preco: 23.5,
    imagem: null,
    badge: "novidade",
    disponivel: true,
    ordem: 1
  },
  
  {
    id: "frango/milho",
    categoria: "tradicionais",
    nome: "Pastel de Frango com Milho",
    descricao: "Recheio Frango desfiado com milho verde com mussarela, recheio cremoso e saboroso.",
    preco: 15.5,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 1
  },

  {
    id: "novidade",
    categoria: "tradicionais",
    nome: "Pastel de Carne",
    descricao: "Recheio generoso de  Cream chesse, com bacon temperado com oregano e queijo mussarela.",
    preco: 16.5,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 1
  },

  {
    id: "pernil",
    categoria: "tradicionais",
    nome: "Pastel de Pernil",
    descricao: "Recheio generoso de pernil desfiado com cream chesse.",
    preco: 16.5,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 1
  },

  {
    id: "salame",
    categoria: "tradicionais",
    nome: "Pastel de Salame",
    descricao: "Recheio generoso de salame artesanal com queijo mussarela.",
    preco: 17.5,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 1
  },

  {
    id: "vegetariano",
    categoria: "especiais",
    nome: "Pastel Vegetariano",
    descricao: "Mix de legumes salteados com temperos frescos e um toque de queijo.",
    preco: 13.5,
    imagem: null,
    badge: null,
    disponivel: false,
    ordem: 4
  },

  {
    id: "chocolate-morango",
    categoria: "doces",
    nome: "Pastel de Chocolate com Morango",
    descricao: "Chocolate meio amargo derretido com pedaços de morango fresco.",
    preco: 12.0,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 1
  },
  {
    id: "banana-canela",
    categoria: "doces",
    nome: "Pastel de Banana com Canela",
    descricao: "Banana caramelizada com um toque de canela em pó.",
    preco: 11.0,
    imagem: null,
    badge: null,
    disponivel: true,
    ordem: 2
  },
  {
    id: "doce-de-leite",
    categoria: "doces",
    nome: "Pastel de Doce de Leite",
    descricao: "Recheio farto de doce de leite cremoso, direto da roça.",
    preco: 11.5,
    imagem: null,
    badge: null,
    disponivel: true,
    ordem: 3
  },

  {
    id: "caldo-de-cana",
    categoria: "bebidas",
    nome: "Caldo de Cana Natural",
    descricao: "Cana moída na hora, sem conservantes. Copo de 400ml.",
    preco: 8.0,
    imagem: null,
    badge: "mais-vendido",
    disponivel: true,
    ordem: 1
  },
  {
    id: "caldo-de-cana-limao",
    categoria: "bebidas",
    nome: "Caldo de Cana com Limão",
    descricao: "O clássico caldo de cana com um toque cítrico refrescante.",
    preco: 8.5,
    imagem: null,
    badge: null,
    disponivel: true,
    ordem: 2
  },
  {
    id: "refrigerante-lata",
    categoria: "bebidas",
    nome: "Refrigerante Lata",
    descricao: "Lata 350ml, gelada. Sabores variados disponíveis no balcão.",
    preco: 6.0,
    imagem: null,
    badge: null,
    disponivel: true,
    ordem: 3
  },
  {
    id: "agua-mineral",
    categoria: "bebidas",
    nome: "Água Mineral",
    descricao: "Garrafa 500ml, com ou sem gás.",
    preco: 4.0,
    imagem: null,
    badge: null,
    disponivel: true,
    ordem: 4
  },

  /* ---------------- PORÇÕES ---------------- */
  { id: "batata-frita", categoria: "porcoes", nome: "Batata Frita", descricao: "Porção crocante, servida com molho especial da casa.", preco: 16.0, destaque: "mais-vendido", ordem: 1 },
  { id: "mandioca-frita", categoria: "porcoes", nome: "Mandioca Frita", descricao: "Macia por dentro, crocante por fora.", preco: 15.0, ordem: 2 },
  { id: "isca-de-frango", categoria: "porcoes", nome: "Isca de Frango", descricao: "Tirinhas de frango empanadas, douradas na fritadeira.", preco: 19.0, ordem: 3 },
  { id: "aneis-de-cebola", categoria: "porcoes", nome: "Anéis de Cebola", descricao: "Empanados e crocantes, servidos com molho barbecue.", preco: 17.0, ordem: 4 },

  /* ---------------- BEBIDAS ---------------- */
  { id: "refrigerante-lata", categoria: "bebidas", nome: "Refrigerante Lata", descricao: "Lata 350ml, sabores variados disponíveis no balcão.", preco: 6.0, ordem: 1 },
  { id: "agua-mineral", categoria: "bebidas", nome: "Água Mineral", descricao: "Garrafa 500ml, com ou sem gás.", preco: 4.0, ordem: 2 },
  { id: "suco-natural", categoria: "bebidas", nome: "Suco Natural", descricao: "Feito na hora, sabores da estação.", preco: 9.0, ordem: 3 },
  { id: "agua-de-coco", categoria: "bebidas", nome: "Água de Coco", descricao: "Geladinha, copo 300ml.", preco: 8.0, ordem: 4 },

  /* ---------------- DOCES ---------------- */
  { id: "chocolate-morango", categoria: "doces", nome: "Chocolate com Morango", descricao: "Chocolate meio amargo derretido com pedaços de morango fresco.", preco: 12.0, destaque: "mais-vendido", ordem: 1 },
  { id: "banana-canela", categoria: "doces", nome: "Banana com Canela", descricao: "Banana caramelizada com um toque de canela em pó.", preco: 11.0, ordem: 2 },
  { id: "doce-de-leite", categoria: "doces", nome: "Doce de Leite", descricao: "Recheio farto de doce de leite cremoso, direto da roça.", preco: 11.5, ordem: 3 },
  { id: "romeu-e-julieta", categoria: "doces", nome: "Romeu e Julieta", descricao: "Goiabada derretida com queijo minas.", preco: 11.5, ordem: 4 },

  /* ---------------- CALDO DE CANA ---------------- */
  { id: "caldo-de-cana-natural", categoria: "caldo-de-cana", nome: "Caldo de Cana Natural", descricao: "Cana moída na hora, sem conservantes. Copo 400ml.", preco: 8.0, destaque: "mais-vendido", ordem: 1 },
  { id: "caldo-de-cana-limao", categoria: "caldo-de-cana", nome: "Caldo de Cana com Limão", descricao: "O clássico caldo de cana com um toque cítrico refrescante.", preco: 8.5, ordem: 2 },
  { id: "caldo-de-cana-gengibre", categoria: "caldo-de-cana", nome: "Caldo de Cana com Gengibre", descricao: "Um toque picante e aromático para quem gosta de novidade.", preco: 8.5, destaque: "novidade", ordem: 3 },
  { id: "caldo-de-cana-1litro", categoria: "caldo-de-cana", nome: "Caldo de Cana 1 Litro", descricao: "Garrafa de 1 litro, ideal para compartilhar.", preco: 16.0, ordem: 4 }

  
];
