# PC Certo — montador de PC ideal

Assistente estático (HTML + CSS + JS, sem build) que monta um PC gamer completo em 7 perguntas:
8 peças, conferência de compatibilidade, preço-alvo de cada peça, curva de preço, PCs salvos no
navegador, link compartilhável (`#pc=...`), PDF (imprimir) e modo "Eu sei montar".

**Site:** https://srdkeijo.github.io/teste1/

## Estrutura
- `index.html` — página única (`404.html` é uma cópia, para links diretos)
- `assets/style.css` — tema escuro/claro, responsivo, estilos de impressão
- `assets/app.js` — catálogo de exemplo, motor de recomendação, interface e modo manual
- `.github/workflows/pages.yml` — publica no GitHub Pages a cada push em `main`

## Personalizar
No começo de `assets/app.js`: `BRAND` (nome, links, vídeo) e `CAT` (catálogo).
Os preços são **de exemplo**; troque pela sua fonte de preços mantendo a forma da função `mk()`.

## Rodar local
`python3 -m http.server 8000` e abra http://localhost:8000
