<!DOCTYPE html>
<html lang="pt-BR" data-theme="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="VozTTS - Sistema de sintese de voz neural para Portugues do Brasil.">
    <title>VozTTS - Sintese de Voz</title>
    <link rel="stylesheet" href="static/fonts/fonts.css">
    <link rel="stylesheet" href="static/fonts/icons.css">
    <link rel="stylesheet" href="static/css/style.css">
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%236750A4'><path d='M7 18h2V6H7v12zm4 4h2V2h-2v20zm-8-8h2v-4H3v4zm12 4h2V6h-2v12zm4-8v4h2v-4h-2z'/></svg>">
</head>
<body>
    <!-- ═══ BACKGROUND LIGHTS ═══ -->
    <div class="bg-lights">
        <div class="light light-1"></div>
        <div class="light light-2"></div>
        <div class="light light-3"></div>
        <div class="light light-4"></div>
    </div>
    <!-- ═══ HEADER ═══ -->
    <header class="top-app-bar">
        <div class="top-app-bar__leading">
            <div class="logo-mark"><span class="material-symbols-rounded logo-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M7 18h2V6H7v12zm4 4h2V2h-2v20zm-8-8h2v-4H3v4zm12 4h2V6h-2v12zm4-8v4h2v-4h-2z"/></svg></span></div>
            <div class="top-app-bar__title">
                <h1>VozTTS</h1>
                <span class="top-app-bar__subtitle">Sintese de voz neural PT-BR</span>
            </div>
        </div>
        <div class="top-app-bar__actions">
            <div class="status-chip" id="statusChip">
                <span class="status-chip__dot"></span>
                <span class="status-chip__label">Carregando...</span>
            </div>
            <button class="icon-button" id="themeToggle" aria-label="Alternar tema" title="Alternar tema">
                <span class="material-symbols-rounded" id="themeIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/></svg></span>
            </button>
        </div>
    </header>

    <!-- ═══ MAIN LAYOUT ═══ -->
    <main class="app-layout">
        <!-- ─── LEFT COLUMN ─── -->
        <div class="col-main">
            <!-- Text editor -->
            <div class="card card--elevated synth-card">
                <div class="card__header">
                    <span class="material-symbols-rounded card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M3 18h12v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg></span>
                    <h2 class="card__title">Texto para sintetizar</h2>
                    <span class="text-counter" id="charCounter">0 / 100.000</span>
                </div>
                <div class="text-field-container">
                    <textarea id="textInput" class="text-field" maxlength="100000" placeholder="Digite ou cole seu texto em portugues aqui... (Ctrl+Enter para gerar)"></textarea>
                </div>
                <div class="synth-toolbar">
                    <div class="toolbar-secondary-actions">
                        <button class="chip-btn" id="uploadPdfBtn" title="Importar texto de PDF">
                            <span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v2h-1.5V7h3v1.5zM9 9.5h1v-1H9v1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm10 5.5h1v-3h-1v3z"/></svg></span>Importar PDF
                        </button>
                        <input type="file" id="pdfFileInput" accept=".pdf" hidden>
                        <button class="chip-btn" id="clearTextBtn" title="Limpar texto">
                            <span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M22 3H7c-.69 0-1.23.35-1.59.88L0 12l5.41 8.11c.36.53.9.89 1.59.89h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-3 12.59L17.59 17 14 13.41 10.41 17 9 15.59 12.59 12 9 8.41 10.41 7 14 10.59 17.59 7 19 8.41 15.41 12 19 15.59z"/></svg></span>Limpar
                        </button>
                    </div>
                    <div class="toolbar-spacer"></div>
                    <button class="fab-extended" id="synthesizeBtn">
                        <div class="fab-extended__icon"><span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M7 18h2V6H7v12zm4 4h2V2h-2v20zm-8-8h2v-4H3v4zm12 4h2V6h-2v12zm4-8v4h2v-4h-2z"/></svg></span></div>
                        <span class="fab-extended__label">Gerar Voz</span>
                    </button>
                </div>
            </div>

            <!-- Word-by-word reader -->
            <div class="card card--elevated reader-card hidden" id="readerCard">
                <div class="card__header">
                    <span class="material-symbols-rounded card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z"/></svg></span>
                    <h2 class="card__title">Leitor</h2>
                    <div class="result-badges" id="resultMeta"></div>
                </div>
                <div class="reader-text" id="readerText"></div>
                <div class="waveform-container" id="waveformContainer">
                    <canvas id="waveformCanvas" class="waveform-canvas"></canvas>
                    <div class="waveform-progress" id="waveformProgress"></div>
                </div>
                <div class="player-controls">
                    <button class="player-btn player-btn--play" id="playBtn">
                        <span class="material-symbols-rounded" id="playIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l10.67-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14z"/></svg></span>
                    </button>
                    <span class="player-time" id="currentTime">0:00</span>
                    <div class="player-progress-bar" id="progressBar">
                        <div class="player-progress-bar__track"></div>
                        <div class="player-progress-bar__fill" id="progressFill"></div>
                        <div class="player-progress-bar__thumb" id="progressThumb"></div>
                    </div>
                    <span class="player-time" id="totalTime">0:00</span>
                    <button class="icon-button" id="downloadBtn" title="Baixar audio">
                        <span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z"/></svg></span>
                    </button>
                </div>
            </div>
        </div>

        <!-- ─── RIGHT COLUMN ─── -->
        <div class="col-side">
            <!-- Settings -->
            <details class="card card--outlined settings-card">
                <summary class="card__header">
                    <span class="material-symbols-rounded card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z"/></svg></span>
                    <h2 class="card__title">Configuracoes</h2>
                    <span class="material-symbols-rounded accordion-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6-1.41-1.41z"/></svg></span>
                </summary>

                <div class="card__content">
                    <!-- Color Theme -->
                    <div class="setting-group">
                        <label class="setting-label"><span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg></span>Cor do Tema</label>
                        <div class="color-selector" id="colorSelector">
                            <button class="color-btn" data-color="purple" style="--btn-color: #651FFF" title="Roxo"></button>
                            <button class="color-btn active" data-color="blue" style="--btn-color: #2979FF" title="Azul"></button>
                            <button class="color-btn" data-color="green" style="--btn-color: #00C853" title="Verde"></button>
                            <button class="color-btn" data-color="orange" style="--btn-color: #FF6D00" title="Laranja"></button>
                            <button class="color-btn" data-color="pink" style="--btn-color: #F50057" title="Rosa"></button>
                            <button class="color-btn" data-color="yellow" style="--btn-color: #FFAB00" title="Amarelo"></button>
                            <button class="color-btn" data-color="red" style="--btn-color: #D50000" title="Vermelho"></button>
                        </div>
                    </div>
                    <div class="setting-divider"></div>

                    <!-- Voice model -->
                    <div class="setting-group">
                        <label class="setting-label"><span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M9 13c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4zm7.76-9.64-1.68 1.69c.84 1.18.84 2.71 0 3.89l1.68 1.69c2.02-2.02 2.02-5.07 0-7.27zM20.07 2l-1.63 1.63c2.77 3.02 2.77 7.56 0 10.74L20.07 16c3.9-3.89 3.91-9.95 0-14z"/></svg></span>Modelo de Voz</label>
                        <select id="modelSelect" class="setting-select"></select>
                        <p class="setting-hint" id="modelDescription"></p>
                    </div>
                    <div class="setting-divider"></div>

                    <!-- Speed -->
                    <div class="setting-group">
                        <div class="setting-label-row">
                            <label class="setting-label"><span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M20.38 8.57l-1.23 1.85a8 8 0 0 1-.22 7.58H5.07A8 8 0 0 1 15.58 6.85l1.85-1.23A10 10 0 0 0 3.35 19a2 2 0 0 0 1.72 1h13.85a2 2 0 0 0 1.74-1 10 10 0 0 0-.27-10.44zm-9.79 6.84a2 2 0 0 0 2.83 0l5.66-8.49-8.49 5.66a2 2 0 0 0 0 2.83z"/></svg></span>Velocidade</label>
                            <span class="range-value" id="speedValue">1.2x</span>
                        </div>
                        <div class="mobile-slider">
                            <input type="range" id="speedRange" min="0.5" max="2.0" step="0.1" value="1.2">
                        </div>
                    </div>

                    <!-- Expressiveness -->
                    <div class="setting-group">
                        <div class="setting-label-row">
                            <label class="setting-label"><span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg></span>Expressividade</label>
                            <span class="range-value" id="noiseScaleValue">0.50</span>
                        </div>
                        <div class="mobile-slider">
                            <input type="range" id="noiseScale" min="0.0" max="1.0" step="0.05" value="0.5">
                        </div>
                    </div>

                    <!-- Rhythm -->
                    <div class="setting-group">
                        <div class="setting-label-row">
                            <label class="setting-label"><span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M17 16.99c-1.35 0-2.2.42-2.95.8-.65.33-1.18.6-2.05.6-.9 0-1.4-.25-2.05-.6-.75-.38-1.57-.8-2.95-.8s-2.2.42-2.95.8c-.65.33-1.17.6-2.05.6v1.95c1.35 0 2.2-.42 2.95-.8.65-.33 1.17-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.57.8 2.95.8s2.2-.42 2.95-.8c.65-.33 1.18-.6 2.05-.6.9 0 1.4.25 2.05.6.75.38 1.58.8 2.95.8v-1.95c-.9 0-1.4-.25-2.05-.6-.75-.38-1.6-.8-2.95-.8zm0-4.45c-1.35 0-2.2.43-2.95.8-.65.32-1.18.6-2.05.6-.9 0-1.4-.25-2.05-.6-.75-.38-1.57-.8-2.95-.8s-2.2.43-2.95.8c-.65.32-1.17.6-2.05.6v1.95c1.35 0 2.2-.43 2.95-.8.65-.35 1.15-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.57.8 2.95.8s2.2-.43 2.95-.8c.65-.35 1.15-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.58.8 2.95.8v-1.95c-.9 0-1.4-.25-2.05-.6-.75-.38-1.6-.8-2.95-.8zm2.95-8.08c-.75-.38-1.58-.8-2.95-.8s-2.2.42-2.95.8c-.65.32-1.18.6-2.05.6-.9 0-1.4-.25-2.05-.6-.75-.37-1.57-.8-2.95-.8s-2.2.42-2.95.8c-.65.33-1.17.6-2.05.6v1.93c1.35 0 2.2-.43 2.95-.8.65-.33 1.17-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.57.8 2.95.8s2.2-.43 2.95-.8c.65-.32 1.18-.6 2.05-.6.9 0 1.4.25 2.05.6.75.38 1.58.8 2.95.8V5.04c-.9 0-1.4-.25-2.05-.58zM17 8.09c-1.35 0-2.2.43-2.95.8-.65.35-1.15.6-2.05.6s-1.4-.25-2.05-.6c-.75-.38-1.57-.8-2.95-.8s-2.2.43-2.95.8c-.65.35-1.15.6-2.05.6v1.95c1.35 0 2.2-.43 2.95-.8.65-.32 1.18-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.57.8 2.95.8s2.2-.43 2.95-.8c.65-.32 1.18-.6 2.05-.6.9 0 1.4.25 2.05.6.75.38 1.58.8 2.95.8V9.49c-.9 0-1.4-.25-2.05-.6-.75-.38-1.6-.8-2.95-.8z"/></svg></span>Ritmo Natural</label>
                            <span class="range-value" id="noiseWValue">0.60</span>
                        </div>
                        <div class="mobile-slider">
                            <input type="range" id="noiseW" min="0.0" max="1.0" step="0.05" value="0.6">
                        </div>
                    </div>

                    <!-- Sentence silence -->
                    <div class="setting-group">
                        <div class="setting-label-row">
                            <label class="setting-label"><span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></span>Pausa entre frases</label>
                            <span class="range-value" id="sentenceSilenceValue">0.0s</span>
                        </div>
                        <div class="mobile-slider">
                            <input type="range" id="sentenceSilence" min="0.0" max="2.0" step="0.1" value="0.0">
                        </div>
                    </div>

                    <div class="setting-divider"></div>

                    <!-- Format -->
                    <div class="setting-group">
                        <label class="setting-label"><span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 9h-2v5.5a2.5 2.5 0 1 1-1.5-2.29V11h3.5v2zM13 9V3.5L18.5 9H13z"/></svg></span>Formato de Saida</label>
                        <div class="format-toggle" id="formatToggle">
                            <button class="format-btn" data-format="mp3">MP3</button>
                            <button class="format-btn active" data-format="wav">WAV</button>
                        </div>
                    </div>

                    <div class="setting-divider"></div>

                    <!-- History Limit -->
                    <div class="setting-group">
                        <div class="setting-label-row">
                            <label class="setting-label"><span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8.01 8.01 0 0 1-8 8zm.5-13H11v6l4.75 2.85.75-1.23-4-2.37V7z"/></svg></span>Manter no Historico</label>
                            <span class="range-value" id="historyLimitValue">10</span>
                        </div>
                        <div class="mobile-slider">
                            <input type="range" id="historyLimit" min="5" max="200" step="5" value="10">
                        </div>
                        <p class="setting-hint">Audios mais antigos serao apagados</p>
                    </div>

                    <div class="setting-divider"></div>

                    <!-- Presets -->
                    <div class="setting-group">
                        <label class="setting-label"><span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M19 18l2 1V3c0-1.1-.9-2-2-2H8.99C7.89 1 7 1.9 7 3h10c1.1 0 2 .9 2 2v13zM15 5H5c-1.1 0-2 .9-2 2v16l7-3 7 3V7c0-1.1-.9-2-2-2z"/></svg></span>Presets de Voz</label>
                        <div class="preset-input-group">
                            <input type="text" id="presetNameInput" class="preset-input" placeholder="Nome do preset...">
                            <button class="chip-btn" id="savePresetBtn">
                                <span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg></span>Salvar
                            </button>
                        </div>
                        <div id="presetsList" style="display: flex; flex-direction: column; gap: 6px; max-height: 120px; overflow-y: auto;">
                            <!-- Dinamico -->
                        </div>
                    </div>

                    <div class="setting-actions" style="margin-top: 16px;">
                        <button class="chip-btn chip-btn--outline" id="resetSettingsBtn">
                            <span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M12 5V2L8 6l4 4V7c3.31 0 6 2.69 6 6 0 2.97-2.17 5.43-5 5.91v2.02c3.95-.49 7-3.85 7-7.93 0-4.42-3.58-8-8-8zm-6 8c0-1.65.67-3.15 1.76-4.24L6.34 7.34A7.904 7.904 0 0 0 4 13c0 4.08 3.05 7.44 7 7.93v-2.02c-2.83-.48-5-2.94-5-5.91z"/></svg></span>Resetar
                        </button>
                    </div>
                </div>
            </details>
        </div>

        <!-- ─── RIGHT COLUMN (HISTORY) ─── -->
        <div class="col-history">
            <!-- History -->
            <details class="card card--outlined history-card" style="padding-top:15px;padding-bottom:15px">
                <summary class="card__header">
                    <span class="material-symbols-rounded card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/></svg></span>
                    <h2 class="card__title">Historico</h2>
                    <button class="icon-button icon-button--sm" id="clearHistoryBtn" title="Limpar tudo">
                        <span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M15 16h4v2h-4v-2zm0-8h7v2h-7V8zm0 4h6v2h-6v-2zM3 18c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2V8H3v10zM14 5h-3l-1-1H6L5 5H2v2h12V5z"/></svg></span>
                    </button>
                    <span class="material-symbols-rounded accordion-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6-1.41-1.41z"/></svg></span>
                </summary>
                <div class="card__content">
                    <div class="history-list" id="historyList">
                        <div class="history-empty" id="historyEmpty">
                            <span class="material-symbols-rounded history-empty__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M19 11h-1.7c0 .74-.16 1.43-.43 2.05l1.23 1.23c.56-.98.9-2.09.9-3.28zm-4.02.17c0-.06.02-.11.02-.17V5c0-1.66-1.34-3-3-3S9 3.34 9 5v.18l5.98 5.99zM4.27 3 3 4.27l6.01 6.01V11c0 1.66 1.33 3 2.99 3 .22 0 .44-.03.65-.08l1.66 1.66c-.71.33-1.5.52-2.31.52-2.76 0-5.3-2.1-5.3-5.1H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c.91-.13 1.77-.45 2.54-.9L19.73 21 21 19.73 4.27 3z"/></svg></span>
                            <p>Nenhum audio gerado ainda</p>
                        </div>
                    </div>
                </div>
            </details>
        </div>

        <!-- ─── SIDE SHOWCASE COLUMN (FULL WIDTH UNDER SIDE/HISTORY) ─── -->
        <div class="col-side-full">
            <div class="card card--outlined showcase-card">
                <div class="showcase-content">
                    <div class="showcase-header">
                        <span class="material-symbols-rounded card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M12 4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm0 7c2.67 0 5 1.34 5 3.5V17H7v-2.5C7 12.34 9.33 11 12 11zm-6.5-5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 5.5c1.1 0 2.06.28 2.82.75A4.6 4.6 0 0 0 5.5 16v1H2v-2c0-2 1.84-3.5 3.5-3.5zm13-5.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 5.5c1.66 0 3.5 1.5 3.5 3.5v2h-3.5v-1a4.6 4.6 0 0 0-2.82-3.75c.76-.47 1.72-.75 2.82-.75z"/></svg></span>
                        <h2 class="card__title">Acessibilidade e Tecnologia</h2>
                    </div>
                    <img src="static/project_illustration.png" alt="Ilustração do Projeto" class="showcase-image">
                    <p class="showcase-text">
                        O <strong>VozTTS</strong> foi idealizado para democratizar o acesso à síntese de voz de alta fidelidade. O projeto foca em <strong>acessibilidade e facilidade de uso</strong>, permitindo que pessoas com deficiência visual, dislexia ou dificuldades de leitura consumam conteúdos escritos de forma agradável e natural.
                    </p>
                    <p class="showcase-text">
                        Síntese neural executada de forma efêmera em servidor próprio (<strong>tts.edvan.org</strong>), sem envio a APIs externas de IA e com descarte imediato dos arquivos temporários após a geração do áudio. Seu histórico fica salvo somente no navegador do seu dispositivo. Recomendamos não enviar textos ou PDFs com dados pessoais sensíveis ou sigilosos de terceiros. Consulte a <a href="https://edvan.org/privacidade/" target="_blank" rel="noopener noreferrer" class="privacy-link">Política de Privacidade do edvan.org</a>.
                    </p>
                </div>

                <div class="setting-divider"></div>

                <div class="donation-section">
                    <div class="donation-header">
                        <span class="material-symbols-rounded donation-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4v-2z"/></svg></span>
                        <h3 class="donation-title">Ajude a pagar um café</h3>
                    </div>
                    <p class="donation-text">
                        Este é um projeto de código aberto e gratuito. Para nos ajudar a manter a infraestrutura de hospedagem e o desenvolvimento ativo, você pode contribuir voluntariamente enviando qualquer valor por PIX.
                    </p>
                    <div class="donation-body">
                        <div class="donation-qrcode-wrapper">
                            <img src="static/donation_qrcode.png" alt="QR Code PIX" class="donation-qrcode">
                        </div>
                        <div class="donation-copy-wrapper">
                            <label class="donation-label">Chave PIX / Código Copia e Cola:</label>
                            <div class="donation-input-group">
                                <input type="text" id="pixCodeInput" class="preset-input" readonly value="00020101021126580014br.gov.bcb.pix01364248c66e-0d22-40d5-ad18-fd282dae22e75204000053039865802BR5922EDVAN F DOS S PINHEIRO6009SAO PAULO62070503***63044485">
                                <button class="chip-btn" id="copyPixBtn" title="Copiar código">
                                    <span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg></span>Copiar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="setting-divider"></div>

                <div class="download-section">
                    <div class="download-header">
                        <span class="material-symbols-rounded download-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 8V6h2v4h3l-4 4-4-4h3zm6 7H7v-2h10v2z"/></svg></span>
                        <h3 class="download-title">Versão Offline</h3>
                    </div>
                    <p class="download-text">
                        Baixe a versão compactada em <strong>.RAR</strong> e execute o VozTTS off-line diretamente no seu navegador, sem depender de conexão com a internet.
                    </p>
                    <div class="download-body">
                        <a href="static/tts-web.rar" class="download-btn" download>
                            <span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z"/></svg></span>
                            <span class="download-btn-label">Baixar</span>
                        </a>
                        <span class="download-size">142,8 MB</span>
                    </div>
                </div>
            </div>
        </div>
    </main>

    <!-- Loading -->
    <div class="loading-overlay hidden" id="loadingOverlay">
        <div class="spinner"></div>
        <p class="loading-text">Gerando audio...</p>
        <p class="loading-subtext" id="loadingSubtext">Calculando tempo estimado...</p>
        <div class="progress-container">
            <div class="progress-bar" id="loadingProgressBar"></div>
        </div>

        <!-- Carrossel de Dicas e Piadas -->
        <div class="loading-carousel" id="loadingCarousel">
            <div class="carousel-card">
                <!-- Botões de navegação lateral -->
                <button class="carousel-arrow carousel-arrow--prev" id="carouselPrevBtn" type="button" title="Dica anterior">
                    <span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12l4.58-4.59z"/></svg></span>
                </button>
                <button class="carousel-arrow carousel-arrow--next" id="carouselNextBtn" type="button" title="Próxima dica">
                    <span class="material-symbols-rounded" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6-6-6z"/></svg></span>
                </button>

                <div class="carousel-track" id="carouselTrack">
                    <!-- Slide 1 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-3.5 7a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm7 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM12 18c-2.67 0-4.96-1.64-5.9-4h11.8c-.94 2.36-3.23 4-5.9 4z"/></svg></span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Piada de Tiozão</p>
                            <p class="carousel-slide__text">Por que o livro de matemática se suicidou? Porque tinha muitos problemas!</p>
                        </div>
                    </div>
                    <!-- Slide 2 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"/></svg></span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Dica de Uso</p>
                            <p class="carousel-slide__text">Ajuste a 'Pausa entre frases' para deixar a leitura de textos longos ou listas mais natural.</p>
                        </div>
                    </div>
                    <!-- Slide 3 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg></span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Sabia que...</p>
                            <p class="carousel-slide__text">A síntese de voz é feita 100% de forma nativa e ultra-rápida. Os áudios gerados não são guardados em nosso servidor.</p>
                        </div>
                    </div>
                    <!-- Slide 4 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-3.5 7.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm7 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM12 17.5c-2.33 0-4.32-1.45-5.12-3.5h1.67c.69 1.19 1.97 2 3.45 2s2.75-.81 3.45-2h1.67c-.8 2.05-2.79 3.5-5.12 3.5z"/></svg></span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Piada de Tiozão</p>
                            <p class="carousel-slide__text">O que o JavaScript disse para o CSS? 'Você é tão estiloso, mas eu controlo as suas ações!'</p>
                        </div>
                    </div>
                    <!-- Slide 5 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg></span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Dica de Uso</p>
                            <p class="carousel-slide__text">Quer fidelidade máxima de voz? Escolha o formato WAV para downloads de alta qualidade.</p>
                        </div>
                    </div>
                    <!-- Slide 6 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg></span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Privacidade</p>
                            <p class="carousel-slide__text">Toda a persistência de configurações, temas e histórico é salva unicamente na memória local do seu navegador.</p>
                        </div>
                    </div>
                    <!-- Slide 7 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M13 8.57c-.79 0-1.43.64-1.43 1.43s.64 1.43 1.43 1.43 1.43-.64 1.43-1.43-.64-1.43-1.43-1.43zM13 3C9.25 3 6.2 5.94 6.02 9.64L4.1 12.2c-.25.33-.01.8.4.8H6v3c0 1.1.9 2 2 2h1v3h7v-4.68c2.36-1.12 4-3.53 4-6.32 0-3.87-3.13-7-7-7zm3 7c0 .13-.01.26-.02.39l.83.66c.08.06.1.16.05.25l-.8 1.39c-.05.09-.16.12-.24.09l-.99-.4c-.21.16-.43.29-.67.39L14 13.83c-.01.1-.1.17-.2.17h-1.6c-.1 0-.18-.07-.2-.17l-.15-1.06c-.25-.1-.47-.23-.68-.39l-.99.4c-.09.03-.2 0-.25-.09l-.8-1.39c-.05-.08-.03-.19.05-.25l.84-.66c-.01-.13-.02-.26-.02-.39s.02-.27.04-.39l-.85-.66a.195.195 0 0 1-.05-.25l.8-1.39c.05-.09.16-.12.25-.09l.99.4c.21-.16.43-.29.68-.39L12 6.17c.02-.1.1-.17.2-.17h1.6c.1 0 .19.07.2.17l.15 1.06c.24.1.46.23.67.39l.99-.4c.09-.03.2 0 .24.09l.8 1.39c.05.09.03.2-.05.25l-.83.66c.02.12.03.25.03.39z"/></svg></span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Piada de Tiozão</p>
                            <p class="carousel-slide__text">Por que os programadores gostam do modo escuro? Porque a luz atrai bugs!</p>
                        </div>
                    </div>
                    <!-- Slide 8 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg></span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Dica de Uso</p>
                            <p class="carousel-slide__text">Você pode colar textos longos de até 100.000 caracteres. A importação de PDF otimiza e extrai apenas o texto útil.</p>
                        </div>
                    </div>
                    <!-- Slide 9 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M20 3H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 3h2v2h-2V6zm0 3h2v2h-2V9zM8 6h2v2H8V6zm0 3h2v2H8V9zm-1 2H5V9h2v2zm0-3H5V6h2v2zm9 7H8v-2h8v2zm0-4h-2V9h2v2zm0-3h-2V6h2v2zm3 3h-2V9h2v2zm0-3h-2V6h2v2zm-7 15 4-4H8l4 4z"/></svg></span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Dica de Uso</p>
                            <p class="carousel-slide__text">Ao interagir com o site no celular, o teclado fecha automaticamente ao mudar configurações para liberar sua tela.</p>
                        </div>
                    </div>
                    <!-- Slide 10 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M19 18l2 1V3c0-1.1-.9-2-2-2H8.99C7.89 1 7 1.9 7 3h10c1.1 0 2 .9 2 2v13zM15 5H5c-1.1 0-2 .9-2 2v16l7-3 7 3V7c0-1.1-.9-2-2-2z"/></svg></span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Dica de Uso</p>
                            <p class="carousel-slide__text">Os Presets de Voz facilitam o uso recorrente, guardando suas preferências de voz, velocidade e ritmo instantaneamente.</p>
                        </div>
                    </div>
                    <!-- Slide 11 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z"/></svg></span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Dica de Uso</p>
                            <p class="carousel-slide__text">Se o download do áudio não iniciar sozinho, você pode baixar clicando no ícone do painel de controle do áudio.</p>
                        </div>
                    </div>
                    <!-- Slide 12 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/></svg></span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Dica de Uso</p>
                            <p class="carousel-slide__text">O histórico de textos armazena suas últimas leituras. Você pode limpar ou excluir itens a qualquer momento.</p>
                        </div>
                    </div>
                    <!-- Slide 13 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M21.95 10.99c-1.79-.03-3.7-1.95-2.68-4.22-2.97 1-5.78-1.59-5.19-4.56C7.11.74 2 6.41 2 12c0 5.52 4.48 10 10 10 5.89 0 10.54-5.08 9.95-11.01zM8.5 15c-.83 0-1.5-.67-1.5-1.5S7.67 12 8.5 12s1.5.67 1.5 1.5S9.33 15 8.5 15zm2-5C9.67 10 9 9.33 9 8.5S9.67 7 10.5 7s1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5 6c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/></svg></span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Uso de Cookies</p>
                            <p class="carousel-slide__text">Utilizamos armazenamento local exclusivamente para salvar seus presets, histórico e preferências de tema. Ao usar o site, você autoriza este uso.</p>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Indicadores (Dots) do Carrossel -->
            <div class="carousel-dots" id="carouselDots">
                <span class="carousel-dot active"></span>
                <span class="carousel-dot"></span>
                <span class="carousel-dot"></span>
                <span class="carousel-dot"></span>
                <span class="carousel-dot"></span>
                <span class="carousel-dot"></span>
                <span class="carousel-dot"></span>
                <span class="carousel-dot"></span>
                <span class="carousel-dot"></span>
                <span class="carousel-dot"></span>
                <span class="carousel-dot"></span>
                <span class="carousel-dot"></span>
                <span class="carousel-dot"></span>
            </div>
            <p class="loading-carousel__hint">Aguarde alguns instantes. Sua voz esta sendo sintetizada...</p>
        </div>
    </div>

    <!-- Snackbar -->
    <div class="snackbar" id="snackbar">
        <span class="material-symbols-rounded snackbar__icon" id="snackbarIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" focusable="false" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg></span>
        <span class="snackbar__text" id="snackbarText"></span>
    </div>

    <audio id="audioElement" preload="auto"></audio>
    <script src="static/js/app.js"></script>
</body>
</html>
