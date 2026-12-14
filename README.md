# ⛅ App de Previsão do Tempo

Aplicação web responsiva de previsão do tempo em tempo real, desenvolvida com **HTML5**, **CSS3**, **Bootstrap 5** e **JavaScript puro (Vanilla JS)**, consumindo as APIs gratuitas da **Open-Meteo**.

> 🔗 **[Acesse o projeto online aqui](https://previsao-do-tempo-pi-lyart.vercel.app/)**

---

## ✨ Funcionalidades

- **Busca por cidade:** Pesquisa de localidades utilizando a Geocoding API da Open-Meteo.
- **Clima atual detalhado:** Exibe temperatura atual, sensação térmica, umidade relativa do ar, velocidade do vento (km/h) e descrição do clima em português.
- **Tradução de códigos WMO:** Converte os códigos meteorológicos numéricos da API para descrições legíveis em português (*Céu limpo*, *Parcialmente nublado*, *Chuva moderada*, etc.).
- **Previsão para os próximos 5 dias:** Renderização dinâmica de cards com dia da semana, condição climática e temperaturas máxima e mínima.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** — Estrutura semântica da aplicação
- **CSS3** — Estilização customizada (arredondamento dos cards e cor de fundo da página)
- **Bootstrap 5** — Layout responsivo e componentes de UI
- **JavaScript (ES6+)** — Consumo de APIs assíncronas (`async`/`await`, `fetch`), manipulação do DOM e formatação de datas (`toLocaleDateString`)
- **Open-Meteo API** — APIs públicas e gratuitas (sem necessidade de chave de autenticação):
  - [Geocoding API](https://open-meteo.com/en/docs/geocoding-api) — Conversão do nome da cidade em coordenadas geográficas (latitude e longitude)
  - [Weather Forecast API](https://open-meteo.com/en/docs) — Dados meteorológicos atuais e previsão diária

---

## ⚙️ Como Funciona

A consulta do clima acontece em duas etapas assíncronas:

1. **Geocodificação (`buscaCidade`):** O usuário digita o nome da cidade e a aplicação consulta a *Geocoding API*, retornando os dados da localidade, latitude e longitude.
2. **Previsão do Tempo (`buscarClima`):** Com a latitude e longitude em mãos, a aplicação consulta a *Forecast API* solicitando os dados atuais (`current`) e a previsão diária (`daily`), atualizando a interface dinamicamente.

---

## 📂 Estrutura do Projeto

```text
📁 previsao-do-tempo
├── 📁 css
│   └── style.css    # Estilização customizada
├── 📁 js
│   └── script.js    # Lógica de consumo das APIs, tradução de códigos WMO e previsão de 5 dias
├── index.html       # Estrutura da página e cards
└── README.md        # Documentação do projeto
