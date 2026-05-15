# 🏈 NFL London Games 2026 — Landing Page

> **Eagles vs Jaguars · 11 Out 2026 · Tottenham Hotspur Stadium**

Landing page moderna para o 2026 NFL London Games, construída com **React + Vite** e integração de **IA via Claude API**.

---

## 🚀 Como rodar localmente

```bash
# 1. Instale as dependências
npm install

# 2. Rode o servidor de desenvolvimento
npm run dev

# 3. Acesse http://localhost:5173
```

## 📦 Build para produção

```bash
npm run build
npm run preview
```

---

## 🌐 Deploy no Vercel

1. Suba o projeto no **GitHub**
2. Acesse [vercel.com](https://vercel.com) e clique em **"Add New Project"**
3. Importe o repositório do GitHub
4. Framework: **Vite** (detectado automaticamente)
5. Clique em **Deploy** ✅

---

## 🤖 Funcionalidade de IA

A seção **"Previsão & Análise com IA"** usa a [API da Anthropic](https://docs.anthropic.com) (Claude Sonnet) para responder perguntas sobre o jogo em tempo real.

---

## 📁 Estrutura do projeto

```
src/
├── assets/
│   └── banner.webp          # Banner oficial NFL London 2026
├── components/
│   ├── Navbar.jsx / .css
│   ├── Hero.jsx / .css      # Hero com countdown
│   ├── GameInfo.jsx / .css  # Data, horário, local
│   ├── Teams.jsx / .css     # Eagles vs Jaguars
│   ├── Stadium.jsx / .css   # Tottenham Hotspur Stadium
│   ├── AIPrediction.jsx / .css  # 🤖 IA integrada
│   ├── Tickets.jsx / .css
│   └── Footer.jsx / .css
├── App.jsx
├── App.css
├── index.css                # CSS global + variáveis de design
└── main.jsx
```

---

## 🎨 Stack & Design

- **React 18** + **Vite 5**
- **Fontes:** Bebas Neue (display) + Barlow Condensed + Barlow
- **Paleta:** Preto premium + Dourado NFL
- **Ícones:** Lucide React
- **IA:** Claude Sonnet via Anthropic API

---

*Projeto acadêmico — não afiliado oficialmente à NFL.*
