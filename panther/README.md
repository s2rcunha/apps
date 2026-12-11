# Panther: Terra em Chamas

Jogo 3D para navegador (feito para celular) em que o caminhão de bombeiro **Rosenbauer Panther 4x4** apaga focos de incêndio em um mundo infinito — dirigindo como caminhão ou se transformando em robô com canhão d'água no braço.

## Como jogar
- **Polegar esquerdo:** para cima acelera/anda, para baixo dá ré, para os lados vira (tudo para cima: o robô corre).
- **Polegar direito:** arraste para mirar; o jato sai enquanto segura. A mira gruda no foco mais próximo.
- **Botão amarelo:** transforma caminhão ⇄ robô.
- **Computador:** WASD move, mouse mira, clique segurado joga água, Espaço transforma, P pausa.

Não deixe a **temperatura da Terra** chegar a 100%.

## Estrutura
```
index.html                 o jogo (three.js via CDN jsDelivr)
manifest.webmanifest       dados do app (nome, ícones, tela cheia na horizontal)
sw.js                      service worker: instalação e jogo offline
assets/models/             modelo 3D do Panther (GLB)
assets/audio/              músicas e efeitos sonoros
assets/icons/              ícones do app
.nojekyll                  faz o GitHub Pages servir os arquivos sem processar
```

## Publicar no GitHub Pages
1. Envie todos os arquivos desta pasta para a raiz de um repositório (ex.: `panther-terra-em-chamas`).
2. No GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Em 1–2 minutos o jogo fica em `https://SEU-USUARIO.github.io/panther-terra-em-chamas/`.

## Instalar como app (PWA)
- **Android / computador (Chrome, Edge):** na tela inicial do jogo aparece o botão **Instalar o jogo** (ou use o menu do navegador → *Instalar app*).
- **iPhone (Safari):** Compartilhar → *Adicionar à Tela de Início*.

Depois de aberto uma vez com internet, o jogo funciona **offline**.

### Publicando uma atualização
Ao mudar qualquer arquivo, abra `sw.js` e aumente `VERSION` (ex.: `'v1'` → `'v2'`). Assim o celular de quem já instalou baixa os arquivos novos.

## Rodar localmente
```
python -m http.server 8000
```
e abra `http://localhost:8000/`. (Abrir o `index.html` direto com duplo clique não funciona nesta versão, porque o navegador bloqueia o carregamento do modelo e dos sons por `file://`.)

## Créditos dos sons
Os efeitos sonoros e as músicas vieram de bancos de áudio (nomes de origem: *breaking-news*, *liecio collect-points* e *diamond-found*, *freesound_community 3-legged-robot-walker*, *big-truck-engine* e *transformation-3*, *mori_sound-fx game-over*, *paulyudin game music*). Confira a licença de cada um na página de origem antes de publicar.
