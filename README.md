# Busca de Fichas – GitHub Pages

Este repositório contém a página de busca de fichas (PDF) do Colégio São Raimundo.

## Estrutura
- `index.html`, `style.css`, `app.js`: página estática (frontend).
- `pdfs/`: coloque aqui **todos os PDFs**.
- `assets/logo.png`: logomarca exibida no topo.
- `data/index.json`: **gerado automaticamente** pelo GitHub Action a cada alteração em `pdfs/`.
- `.github/workflows/build-index.yml`: workflow que cria/atualiza `data/index.json`.

## Publicação (GitHub Pages)
1. Ative **Settings → Pages → Build and deployment → Source: Deploy from a branch** e selecione `main` e pasta **/ (root)**.
2. Envie os PDFs para `pdfs/`.
3. O Action vai gerar `data/index.json`. Aguarde a execução concluir em **Actions**.
4. Acesse a URL do GitHub Pages (ex.: `https://seu-usuario.github.io/busca-fichas/`).

## Dica de nomes dos arquivos
Nomeie os PDFs como `Nome_Sobrenome.pdf` (com `_` ou `-`). O workflow converte para um nome amigável (ex.: `Aline_Silva.pdf` → `Aline Silva`).
