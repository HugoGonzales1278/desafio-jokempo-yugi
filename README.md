# desafio-jokempo-yugi
Jogo responsivo, interativo de jokempo

<div align="center">

```
██╗   ██╗██╗   ██╗      ██████╗ ██╗      ██████╗ ██╗  ██╗
╚██╗ ██╔╝██║   ██║     ██╔════╝ ██║     ██╔═══██╗██║  ██║
 ╚████╔╝ ██║   ██║     ██║  ███╗██║     ██║   ██║███████║
  ╚██╔╝  ██║   ██║     ██║   ██║██║     ██║   ██║██╔══██║
   ██║   ╚██████╔╝     ╚██████╔╝██║     ╚██████╔╝██║  ██║
   ╚═╝    ╚═════╝       ╚═════╝ ╚═╝      ╚═════╝ ╚═╝  ╚═╝
```

# ⚔️ Yu-Gi-Oh! Ultimate Duel — Jokenpô Edition ⚔️

**Um jogo de Jokenpô temático de Yu-Gi-Oh! construído com HTML, CSS e JavaScript puro.**  
Sem frameworks. Sem dependências. Apenas magia do duelo. 🃏

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-gold?style=for-the-badge)](LICENSE)

</div>

---

## 📖 Sobre o Projeto

**Yu-Gi-Oh! Ultimate Duel** é um jogo de Jokenpô (Pedra, Papel e Tesoura) com temática de Yu-Gi-Oh!, onde cada escolha corresponde a um tipo de carta do universo do duelo:

| Carta | Tipo Jokenpô | Derrota |
|-------|-------------|---------|
| 🐉 **Monstro** | ✊ Pedra | ⚙️ Armadilha |
| ✨ **Magia** | 📄 Papel | 🐉 Monstro |
| ⚙️ **Armadilha** | ✂️ Tesoura | ✨ Magia |

O jogador enfrenta uma IA que escolhe cartas aleatoriamente. O placar registra vitórias, derrotas e empates de forma independente para cada lado, com histórico completo de rodadas.

---

## 🎮 Funcionalidades

### Interface
- **Layout responsivo** em grid com dois painéis: placar à esquerda, arena de batalha à direita
- **Painel do Jogador 1** no topo com seleção de cartas (Monstro / Magia / Armadilha)
- **Barra VS** central com banner animado de resultado
- **Painel da IA** na base, revelando a carta escolhida após o duelo
- **Scoreboard** detalhado com contadores independentes de vitórias, derrotas e empates para cada jogador
- **Histórico de rodadas** rolável com as últimas 20 partidas, colorido por resultado

### Efeitos Visuais
- 🌌 Background com grid animado e gradientes radiais
- ✨ Sistema de partículas flutuantes coloridas
- 🃏 Cards com efeito `hover` (elevação + brilho dourado)
- 💡 Tooltip ao passar o mouse, mostrando a regra de cada carta
- 🏆 Efeito de fogos de artifício na vitória
- 💚 Glow verde na zona do vencedor
- 📳 Animação de tremor (shake) na zona do derrotado
- 🎬 Banner de resultado com animação pop-in

### Efeitos Sonoros
Gerados via **Web Audio API** (sem arquivos externos):

| Evento | Som |
|--------|-----|
| Selecionar carta | Tom agudo curto |
| Iniciar duelo | Sequência grave dramática |
| Vitória | Fanfarra ascendente |
| Derrota | Nota descendente melancólica |
| Empate | Acorde neutro |

---

## 🗂️ Estrutura do Projeto

```
yugioh-jokenpo/
│
├── index.html              # Estrutura principal da página
├── style.css               # Estilos, animações e responsividade
├── yugioh-arrojado.js      # Lógica do jogo (estado, batalha, áudio, partículas)
│
├── imagens/
│   ├── dragon.png          # Ícone carta Monstro
│   ├── card.magic.png      # Ícone carta Magia
│   ├── card.armadilha.png  # Ícone carta Armadilha
│   ├── millenium2.png      # Símbolo VS central
│   ├── yugicursor.png      # Cursor personalizado padrão
│   ├── yamiyugicursorGLOW.png  # Cursor personalizado hover
│   └── Favicon.ico
│
├── video/
│   └── Return of the pharaoh - Yu-Gi-Oh! _ The Dark Side of Dimensions.mp4
│
└── README.md
```

> **Nota:** O arquivo `yugioh-duel.html` é a versão **standalone** (tudo em um único arquivo), sem dependências externas de imagens ou vídeo.

---

## 🚀 Como Rodar

### Método 1 — Arquivo único (recomendado para testar rápido)

Baixe o arquivo `yugioh-duel.html` e abra diretamente no navegador. Nenhuma instalação necessária.

### Método 2 — Projeto completo

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/yugioh-jokenpo.git

# Entre na pasta
cd yugioh-jokenpo

# Abra no navegador (ou use Live Server no VS Code)
open index.html
```

> ⚠️ **Importante:** Para carregar o vídeo de fundo e as imagens locais, abra via servidor local (ex: extensão **Live Server** no VS Code), não diretamente como `file://`.

---

## 🧠 Lógica do Jogo

```
MONSTRO  (Pedra)   vence  ARMADILHA (Tesoura)
MAGIA    (Papel)   vence  MONSTRO   (Pedra)
ARMADILHA(Tesoura) vence  MAGIA     (Papel)
```

A cada rodada:
1. Jogador 1 seleciona uma carta
2. IA sorteia uma carta aleatória do mesmo banco de dados
3. O resultado é calculado e exibido com animações e som
4. Placar e histórico são atualizados
5. Nova rodada começa automaticamente após 3 segundos

---

## 🎨 Paleta de Cores

| Variável | Cor | Uso |
|----------|-----|-----|
| `--gold` | `#ffd700` | Bordas, títulos, destaques |
| `--red` | `#ff0040` | IA, derrotas, alertas |
| `--blue` | `#00d4ff` | Jogador 1, seleção |
| `--purple` | `#b026ff` | Acentos, gradientes |
| `--green` | `#00ff88` | Vitórias, brilho de sucesso |
| `--dark` | `#0a0a0f` | Background base |

---

## 🖼️ Fontes

- **[Orbitron](https://fonts.google.com/specimen/Orbitron)** — Títulos, placares e botões (estilo futurista)
- **[Rajdhani](https://fonts.google.com/specimen/Rajdhani)** — Corpo do texto (legível e temático)

---

## 📱 Responsividade

| Breakpoint | Layout |
|------------|--------|
| `> 1024px` | Grid lateral: placar 220px + arena |
| `768px – 1024px` | Grid lateral: placar 180px + arena |
| `< 768px` | Coluna única: placar no topo, arena abaixo |

---

## 🔊 Web Audio API

Os sons são gerados sinteticamente via `AudioContext` — sem arquivos `.mp3` ou `.ogg`. Isso torna o projeto totalmente portátil e sem dependências de áudio externas.

```js
// Exemplo: tom de vitória
[523, 659, 784, 1047].forEach((freq, i) =>
  setTimeout(() => tone(freq, 0.2, 'sine', 0.2), i * 130)
);
```

> O contexto de áudio é inicializado no primeiro clique do usuário, respeitando as políticas de autoplay dos navegadores modernos.

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se livre para:

- 🐛 Reportar bugs via [Issues](https://github.com/seu-usuario/yugioh-jokenpo/issues)
- 💡 Sugerir novas funcionalidades
- 🃏 Adicionar mais cartas ao banco de dados
- 🎨 Melhorar animações ou efeitos sonoros

```bash
# Faça um fork, crie uma branch e abra um Pull Request
git checkout -b feature/nova-funcionalidade
git commit -m "feat: adiciona modo multiplayer local"
git push origin feature/nova-funcionalidade
```

---

## 📄 Licença

Distribuído sob a licença **MIT**. Veja `LICENSE` para mais informações.

---

## ⚠️ Aviso

Este projeto é **fan-made** e não tem afiliação oficial com Konami, Yu-Gi-Oh! ou qualquer marca registrada relacionada. Feito apenas para fins educacionais e de entretenimento.

---

<div align="center">

**Feito com 💛 e muito café por um duelista**

*"É hora de duelar!"* — Yugi Muto

⭐ Se curtiu o projeto, deixe uma estrela no repositório!

</div>
