<p align="center">
  <img src="docs/assets/banner_hero_1600x900.png" alt="VozTTS - Sintese de Voz Neural PT-BR com Leitor Sincronizado" width="100%" />
</p>

<h1 align="center">VozTTS</h1>

<p align="center">
  Plataforma web de sintese de voz neural em portugues do Brasil baseada em Piper ONNX em servidor proprio, com leitor sincronizado palavra por palavra, forma de onda interativa, leitura de PDF e exportacao WAV.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Motor-Piper_ONNX_PT_BR-82B1FF?style=flat-square" alt="Motor Piper ONNX PT-BR" />
  <img src="https://img.shields.io/badge/Backend-PHP_Streaming_NDJSON-2979FF?style=flat-square" alt="Backend PHP Streaming NDJSON" />
  <img src="https://img.shields.io/badge/Fontes_e_Icones-Auto_Hospedados-00C853?style=flat-square" alt="Fontes e Icones Auto-Hospedados" />
  <img src="https://img.shields.io/badge/Licenca-MIT-131016?style=flat-square" alt="Licenca MIT" />
</p>

---

## Visao Geral

O **VozTTS** converte textos longos (ate `100.000` caracteres) e documentos PDF em fala natural em portugues do Brasil sem depender de APIs externas de terceiros. Em producao ([tts.edvan.org](https://tts.edvan.org/)), o backend `api.php` executa o binario nativo **Piper** sobre modelos ONNX PT-BR com streaming NDJSON de progresso e descarte imediato dos arquivos temporarios apos o envio. Quando executado sem servidor PHP/Piper ativo, o frontend entra automaticamente em **Modo Local**, carregando os metadados de `models/models.json` e oferecendo sintese via Web Speech API do navegador combinada com geracao de audio PCM WAV reproduzivel e baixavel.

- **Aplicacao Oficial:** [tts.edvan.org](https://tts.edvan.org/)
- **Pagina do Projeto:** [edvan.org/projetos/voz-tts](https://edvan.org/projetos/voz-tts/)

---

## Galeria Real da Interface

| Tela Inicial (Desktop 1440x900) | Leitor Sincronizado e Waveform em Uso |
| :---: | :---: |
| <img src="docs/prints/01_tela_inicial.png" alt="Tela inicial do VozTTS em desktop" width="100%" /> | <img src="docs/prints/02_sintese_em_uso.png" alt="Sintese ativa com destaque sincronizado por palavra e waveform" width="100%" /> |
| **Controles, Vozes e Historico** | **Interface Mobile Responsiva (390x844)** |
| <img src="docs/prints/03_vozes_ou_controles.png" alt="Painel de configuracoes de voz, sliders e historico" width="100%" /> | <img src="docs/prints/04_mobile.png" alt="Interface mobile responsiva do VozTTS" width="100%" /> |

---

## Funcionalidades Reais

### Motor de Sintese e Leitura Sincronizada
- **Modelos Neurais PT-BR (`models/`):** Configurados `pt_BR-faber-medium` (`Faber` / `Edvanp` na API) e `pt_BR-cadu-medium` (`Cadu` / `Jompis` na API).
- **Ajuste Fino da Fala:** Controles deslizantes em tempo real para **Velocidade (`0.5x` a `2.0x`)**, **Expressividade (`noise_scale`)**, **Ritmo Natural (`noise_w`)** e **Pausa entre Frases (`0.0s` a `2.0s`)**.
- **Leitor Palavra por Palavra:** Acompanhamento automatico do audio destacando a palavra falada e as palavras ja percorridas com rolagem suave.
- **Waveform Interativa em Canvas:** Grafico da forma de onda gerado via Web Audio API com clique para avancar ou retroceder na faixa.
- **Extracao de PDF (`api.php?route=upload-pdf`):** Parser em PHP para extrair texto direto de arquivos PDF selecionados no editor.

### Exportacao, Personalizacao e Seguranca
- **Exportacao WAV Real:** Correcao de extensao e metadados para garantir que arquivos baixados correspondam ao formato PCM WAV `22050 Hz` produzido pelo motor.
- **Contador de Caracteres (`#charCounter`):** Contagem em tempo real ate `100.000` caracteres no cabecalho do editor.
- **Fallback Local sem PHP:** Quando aberto em ambiente estatico sem PHP, alterna para **Modo Local** mantendo leitor sincronizado, waveform, historico e download `.wav`.
- **Seguranca e Ativos Auto-Hospedados:** Fontes **Inter** e **Outfit** (`.woff2`) hospedadas localmente em `static/fonts/`, icones SVG inline e via `VOZ_ICONS` (zero CDN externa), criacao segura de DOM sem `innerHTML` dinamico e compatibilidade estrita com CSP.
- **Temas e Presets Locais:** Alternancia entre tema **Escuro** e **Claro**, **7 paletas de cores**, **Presets de Voz** e **Historico** persistidos localmente em `localStorage`.

---

## Estrutura do Repositorio

```text
VozTTS/
├── docs/
│   ├── assets/
│   │   ├── banner_hero_1600x900.png
│   │   ├── icone_512.png
│   │   ├── promo_1x1.png
│   │   └── promo_9x16.png
│   └── prints/
│       ├── 01_tela_inicial.png
│       ├── 02_sintese_em_uso.png
│       ├── 03_vozes_ou_controles.png
│       └── 04_mobile.png
├── edvan-org-demo/
│   └── voz-tts.js
├── models/
│   ├── models.json
│   ├── pt_BR-cadu-medium.onnx.json
│   └── pt_BR-faber-medium.onnx.json
├── static/
│   ├── css/style.css
│   ├── fonts/
│   ├── js/app.js
│   ├── donation_qrcode.png
│   ├── index.html
│   └── project_illustration.png
├── api.php
├── index.php
├── LICENSE
└── README.md
```

> Nota: os binarios do Piper e modelos `.onnx` (~63 MB cada) nao sao versionados no Git por limite de tamanho e operam no servidor de producao. Sem servidor PHP/Piper ativo, o frontend opera automaticamente em Modo Local no navegador.

---

## Como Executar Localmente

1. Clone o repositorio:

```bash
git clone https://github.com/Edvan-Pinheiro/VozTTS.git
cd VozTTS
```

2. Com PHP 8+ (suportando endpoints `api.php` e extracao de PDF):

```bash
php -S localhost:8000
```

Ou via servidor estatico simples em **Modo Local**:

```bash
python3 -m http.server 8000
```

3. Acesse `http://localhost:8000` (ou `http://localhost:8000/static/` no modo estatico).

---

## Identidade e Licenca

<p align="left">
  <img src="docs/assets/icone_512.png" alt="Icone VozTTS" width="72" />
</p>

Distribuido sob a licenca [MIT](./LICENSE). Desenvolvido por [Edvan Pinheiro](https://edvan.org) ([contato@edvan.org](mailto:contato@edvan.org)).
