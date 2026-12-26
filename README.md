# VozTTS

<p align="left">
  <img src="https://img.shields.io/badge/Linguagem-PHP-0088FF?style=flat-square" alt="Linguagem PHP" />
  <img src="https://img.shields.io/badge/Licenca-MIT-0D1117?style=flat-square" alt="Licenca MIT" />
  <img src="https://img.shields.io/badge/Release-v1.0.0-0088FF?style=flat-square" alt="Release v1.0.0" />
  <a href="https://tts.edvan.org/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Demo-Online-0D1117?style=flat-square" alt="Demonstracao ao Vivo" /></a>
</p>

Plataforma web de sintese de voz neural em portugues do Brasil baseada em modelos Piper ONNX (`pt_BR-faber-medium` e `pt_BR-cadu-medium`), com backend leve em PHP (`api.php`), destaque sincronizado e foco em privacidade.

---

## Funcionalidades

- Suporte configurado para vozes neurais PT-BR Piper ONNX (`models/models.json`, Faber e Cadu).
- Endpoint de sintese em PHP (`api.php`) e entrada principal (`index.php`) integrados ao front-end em `static/`.
- Arquitetura orientada a acessibilidade e privacidade sem retencao externa dos textos enviados.
- Inclui modulo de demonstracao interativa em `edvan-org-demo/voz-tts.js`.

---

## Tecnologias

| Tecnologia | Papel no Projeto |
| :--- | :--- |
| **PHP** | Roteamento (`index.php`) e API de sintese (`api.php`) |
| **Piper ONNX (JSON Config)** | Metadados das vozes neurais PT-BR em `models/` |
| **HTML5 / CSS3 / JavaScript** | Interface web em `static/` e demonstracao em `edvan-org-demo/` |

---

## Estrutura do Projeto

```text
VozTTS/
├── edvan-org-demo/
│   └── voz-tts.js
├── models/
│   ├── models.json
│   ├── pt_BR-cadu-medium.onnx.json
│   └── pt_BR-faber-medium.onnx.json
├── static/
│   ├── css/
│   ├── fonts/
│   ├── js/
│   ├── donation_qrcode.png
│   ├── index.html
│   └── ... (+1 arquivos)
├── api.php
├── index.php
├── LICENSE
└── README.md
```

---

## Como Executar Localmente

1. Clone o repositorio ou baixe o pacote ZIP da Release `v1.0.0`:

```bash
git clone https://github.com/Edvan-Pinheiro/VozTTS.git
cd VozTTS
```

2. Inicie o servidor embutido do PHP 8+ na raiz do projeto:

```bash
php -S localhost:8000
```

3. Acesse `http://localhost:8000` no navegador (para sintese completa, configure o binario Piper ONNX e os modelos descritos em `models/models.json`).

---

## Demonstracao ao Vivo

- **Aplicacao / Demo:** [https://tts.edvan.org/](https://tts.edvan.org/)
- **Pagina do Projeto:** [https://edvan.org/projetos/voz-tts/](https://edvan.org/projetos/voz-tts/)
- **Portfolio Oficial:** [edvan.org](https://edvan.org)

---

## Licenca

Distribuido sob a licenca **MIT**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.

---

Desenvolvido por **[Edvan Pinheiro](https://edvan.org)** · [oi.edvan.org](https://oi.edvan.org) · [contato@edvan.org](mailto:contato@edvan.org)
