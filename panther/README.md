# Panther: Terra em Chamas

Jogo 3D para navegador (feito para celular) em que o caminhão de bombeiro **Rosenbauer Panther 4x4** apaga focos de incêndio em um mundo infinito — dirigindo como caminhão ou se transformando em robô com canhão d'água no braço.

## Como jogar
- **Polegar esquerdo:** para cima acelera/anda, para baixo dá ré, para os lados vira (tudo para cima: o robô corre).
- **Polegar direito:** arraste para mirar; o jato sai enquanto segura. A mira gruda no foco mais próximo.
- **Botão amarelo:** transforma caminhão ⇄ robô.
- **Computador:** WASD move, mouse mira, clique segurado joga água, Espaço transforma, P pausa.

Não deixe a **temperatura da Terra** chegar a 100%.

## O que tem no jogo
- **Tanque de água:** o jato gasta água (o robô gasta mais). Reabasteça o caminhão parado perto de um **hidrante** (poste azul) ou dentro de um **lago**.
- **Mundo com bairros:** cidade (casas, carros na rua, postos), floresta (árvores e lagos), campo e aeroporto (pista e aviões), ligados por estradas.
- **Eventos:** vento que espalha o fogo, **posto que explode** se demorar, **pessoas para resgatar** com o robô e levar até a ambulância, **queda de avião** (chefe a cada 3 níveis), **chuva** e ciclo de **dia e noite** (faróis acendem).
- **Ajuda na tela:** barra de vida em cada foco, seta para o foco mais próximo fora da tela e radar com hidrantes, lagos, pessoas e ambulância.
- **Tutorial** na primeira partida (pode ser refeito nas configurações).
- **Melhorias** compradas com créditos (pontos de cada partida): tanque, jato, motor e bomba.
- **Missões do dia:** três missões novas por dia que dão créditos.
- **Configurações:** volume da música e dos efeitos, sensibilidade da mira, modo canhoto e qualidade gráfica.

## Multijogador (competição no celular)
- Toque em **Multijogador**, escolha nome e cor do Panther.
- Um jogador toca em **Criar partida**: aparece um código de 5 letras e um QR code.
- Os outros tocam em **Multijogador → Entrar numa partida** e digitam o código, ou leem o QR code com a câmera.
- Até **6 jogadores**, Android e iPhone juntos. A partida dura **5 minutos** e ganha quem fizer mais pontos.
- Os pontos de cada foco são divididos pela quantidade de água que cada um jogou, com um bônus para quem apagar por último.
- O celular de quem criou a partida comanda o jogo (focos, vento, chuva e placar). Se ele sair, a partida acaba.
- A conexão é direta entre os celulares (WebRTC, pela biblioteca PeerJS). A internet só é usada para os celulares se acharem; no mesmo Wi-Fi os dados passam direto entre eles.
- No multijogador as melhorias compradas ficam desligadas, para todos jogarem iguais. Não há pausa, resgate de pessoas nem queda de avião.
- Se alguma rede bloquear a conexão direta (algumas redes de empresa ou 4G com bloqueio), tente todos no mesmo Wi-Fi.

## Estrutura
```
index.html                 o jogo (three.js via CDN jsDelivr)
manifest.webmanifest       dados do app (nome, ícones, tela cheia na horizontal)
sw.js                      service worker: instalação e jogo offline
assets/models/             modelo 3D do Panther: panther_lite.glb (leve, padrão), panther_transformer.glb (completo, qualidade Alta), house_model.glb e airplane_model.glb (casa e avião usados em parte das construções e aeronaves)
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

## Créditos dos modelos
Casa: *Quaternius* (CC0). Avião: *arunangshubanerjee* (airplane). Confira a licença do avião na página de origem antes de publicar.

## Créditos dos sons
Os efeitos sonoros e as músicas vieram de bancos de áudio (nomes de origem: *breaking-news*, *liecio collect-points* e *diamond-found*, *freesound_community 3-legged-robot-walker*, *big-truck-engine* e *transformation-3*, *mori_sound-fx game-over*, *paulyudin game music*). Confira a licença de cada um na página de origem antes de publicar.
