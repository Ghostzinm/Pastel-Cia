# Pastel & Cia — Site + Cardápio

Site institucional da pastelaria **Pastel & Cia**, especializada em
pastéis artesanais e caldo de cana, com uma página de cardápio digital
no formato de **cardápio de leitura** — sem carrinho, sem checkout,
sem botão de compra. O pedido é sempre feito diretamente pelo
WhatsApp.

## Estrutura do projeto

```
pastel-e-cia/
├── index.html               → landing page (institucional)
├── cardapio.html             → página do cardápio (leitura, estilo
│                                cardápio de restaurante)
├── css/
│   ├── style.css             → identidade visual compartilhada (cores,
│   │                            tipografia, botões, animações)
│   └── cardapio.css          → estilos exclusivos da página de cardápio
├── js/
│   ├── main.js                → interações da landing page (navbar,
│   │                             menu mobile, scroll reveal)
│   ├── menu.js                → ÚNICA fonte de dados do cardápio
│   │                             (categorias e produtos)
│   └── cardapio-app.js       → lógica do cardápio: renderização das
│                                 categorias/itens, busca instantânea,
│                                 navegação por âncora e destaque da
│                                 categoria ativa ao rolar a página
└── README.md
```

## Landing page (`index.html`)

Hero com ilustração autoral do pastel, seção de diferenciais,
avaliações, história da pastelaria, localização com mapa e rodapé.
O botão "Ver Cardápio" (menu, hero, seção de cardápio e rodapé) leva
para `cardapio.html`.

## Cardápio (`cardapio.html`)

Um cardápio digital para **ler e escolher**, não para comprar:

- **Cabeçalho fixo** com logo, botão Voltar, título "Nosso Cardápio" e
  botão "Pedir pelo WhatsApp".
- **Menu de categorias** (🥟 Pastéis, 🍟 Porções, 🥤 Bebidas, 🍫 Doces,
  🌽 Caldo de Cana) com rolagem suave até a seção correspondente e
  destaque automático da categoria visível.
- **Busca instantânea** por nome, descrição ou categoria.
- **Listagem no estilo cardápio impresso**: nome do produto, linha
  pontilhada, preço em destaque à direita e descrição logo abaixo —
  sem cards grandes, sem botões de compra.
- **Selos discretos**: ⭐ Mais vendido, 🔥 Novidade, 🌶️ Picante,
  👨‍👩‍👧 Favorito da casa.
- **Apenas dois botões de ação** em toda a página: "Pedir pelo
  WhatsApp" no topo e no final — nenhum outro botão de compra existe.

### Como editar o cardápio

Todo o conteúdo é gerado a partir de `js/menu.js`. Para adicionar,
remover ou alterar um produto, categoria, preço ou selo, edite apenas
esse arquivo — nenhuma alteração em HTML é necessária.

Cada **categoria** possui: `id`, `nome`, `icone` (emoji), `descricao`
e `ordem`.

Cada **produto** possui: `id`, `categoria`, `nome`, `descricao`,
`preco`, `imagem` (opcional, não utilizado nesta versão de leitura),
`destaque` (opcional) e `ordem`.

## Personalização rápida

- **WhatsApp:** troque o número `5511999999999` em `index.html` e em
  `cardapio.html` (botões do topo e do final da página).
- **Endereço, horário e mapa:** seção `#localizacao` em `index.html`.
- **Produtos, preços e categorias:** `js/menu.js`.

## Como visualizar

Abra `index.html` ou `cardapio.html` diretamente em um navegador. Não
há dependências de build — HTML, CSS e JS puros, com fontes carregadas
via Google Fonts (Fraunces, Work Sans e Caveat).
