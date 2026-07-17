# Componente do Cardápio — integração futura

Esta pasta está reservada para o componente independente do cardápio,
que será desenvolvido separadamente.

## Onde o cardápio se conecta ao site

- **HTML:** seção `#cardapio` em `index.html`, dentro de
  `<div id="cardapio-app"></div>`.
- **CSS:** a seção já possui estilos em `css/style.css`
  (classes `.secao-cardapio`, `.moldura-cardapio`, `#cardapio-app`).
  O novo componente pode ter seu próprio CSS (ex: `css/cardapio.css`)
  sem conflitar com o restante do site.
- **JS:** `js/cardapio-loader.js` já contém o contrato esperado:

  ```js
  window.PastelCardapio = {
    init: function (containerId, opcoes) {
      // renderiza os produtos dentro do elemento #cardapio-app
    }
  };
  ```

## Passos para integrar o cardápio quando estiver pronto

1. Criar o componente (ex: `components/cardapio.js` e, se necessário,
   `components/cardapio.css`).
2. Implementar `window.PastelCardapio.init(containerId, opcoes)`.
3. Incluir o novo script no `index.html`, **depois** de
   `js/cardapio-loader.js`:

   ```html
   <script src="js/cardapio-loader.js"></script>
   <script src="components/cardapio.js"></script>
   <script src="js/main.js"></script>
   ```

4. Nenhuma outra alteração é necessária — o loader detecta o
   componente automaticamente e substitui o placeholder.

## Sugestão de estrutura de dados dos produtos

```json
{
  "categorias": [
    {
      "id": "salgados",
      "nome": "Pastéis Salgados",
      "produtos": [
        {
          "id": "carne",
          "nome": "Pastel de Carne",
          "descricao": "Recheio generoso de carne moída temperada.",
          "preco": 12.5,
          "imagem": "assets/img/pastel-carne.jpg"
        }
      ]
    },
    {
      "id": "doces",
      "nome": "Pastéis Doces",
      "produtos": []
    },
    {
      "id": "bebidas",
      "nome": "Bebidas",
      "produtos": []
    }
  ]
}
```

Esse formato é apenas uma sugestão — o componente futuro pode adaptar
conforme necessário, desde que respeite o ponto de montagem
(`#cardapio-app`) e o contrato de inicialização descrito acima.
