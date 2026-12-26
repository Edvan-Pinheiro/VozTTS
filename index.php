<!DOCTYPE html>
<html lang="pt-BR" data-theme="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="VozTTS — Sistema de sintese de voz online com IA para Portugues do Brasil.">
    <title>VozTTS — Sintese de Voz com IA</title>
    <link rel="stylesheet" href="static/fonts/fonts.css">
    <link rel="stylesheet" href="static/fonts/icons.css">
    <link rel="stylesheet" href="static/css/style.css?v=<?= filemtime('static/css/style.css') ?>">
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
            <div class="logo-mark"><span class="material-symbols-rounded logo-icon">graphic_eq</span></div>
            <div class="top-app-bar__title">
                <h1>VozTTS</h1>
                <span class="top-app-bar__subtitle">Sintese de voz online com IA</span>
            </div>
        </div>
        <div class="top-app-bar__actions">
            <div class="status-chip" id="statusChip">
                <span class="status-chip__dot"></span>
                <span class="status-chip__label">Carregando...</span>
            </div>
            <button class="icon-button" id="themeToggle" aria-label="Alternar tema" title="Alternar tema">
                <span class="material-symbols-rounded" id="themeIcon">dark_mode</span>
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
                    <span class="material-symbols-rounded card__icon">notes</span>
                    <h2 class="card__title">Texto para sintetizar</h2>
                </div>
                <div class="text-field-container">
                    <textarea id="textInput" class="text-field" placeholder="Digite ou cole seu texto em portugues aqui... (Ctrl+Enter para gerar)"></textarea>
                </div>
                <div class="synth-toolbar">
                    <div class="toolbar-secondary-actions">
                        <button class="chip-btn" id="uploadPdfBtn" title="Importar texto de PDF">
                            <span class="material-symbols-rounded">picture_as_pdf</span>Importar PDF
                        </button>
                        <input type="file" id="pdfFileInput" accept=".pdf" hidden>
                        <button class="chip-btn" id="clearTextBtn" title="Limpar texto">
                            <span class="material-symbols-rounded">backspace</span>Limpar
                        </button>
                    </div>
                    <div class="toolbar-spacer"></div>
                    <button class="fab-extended" id="synthesizeBtn">
                        <div class="fab-extended__icon"><span class="material-symbols-rounded">graphic_eq</span></div>
                        <span class="fab-extended__label">Gerar Voz</span>
                    </button>
                </div>
            </div>

            <!-- Word-by-word reader -->
            <div class="card card--elevated reader-card hidden" id="readerCard">
                <div class="card__header">
                    <span class="material-symbols-rounded card__icon">auto_stories</span>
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
                        <span class="material-symbols-rounded" id="playIcon">play_arrow</span>
                    </button>
                    <span class="player-time" id="currentTime">0:00</span>
                    <div class="player-progress-bar" id="progressBar">
                        <div class="player-progress-bar__track"></div>
                        <div class="player-progress-bar__fill" id="progressFill"></div>
                        <div class="player-progress-bar__thumb" id="progressThumb"></div>
                    </div>
                    <span class="player-time" id="totalTime">0:00</span>
                    <button class="icon-button" id="downloadBtn" title="Baixar audio">
                        <span class="material-symbols-rounded">download</span>
                    </button>
                </div>
            </div>
        </div>

        <!-- ─── RIGHT COLUMN ─── -->
        <div class="col-side">
            <!-- Settings -->
            <details class="card card--outlined settings-card">
                <summary class="card__header">
                    <span class="material-symbols-rounded card__icon">tune</span>
                    <h2 class="card__title">Configuracoes</h2>
                    <span class="material-symbols-rounded accordion-arrow">expand_more</span>
                </summary>

                <div class="card__content">
                    <!-- Color Theme -->
                    <div class="setting-group">
                        <label class="setting-label"><span class="material-symbols-rounded">palette</span>Cor do Tema</label>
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
                        <label class="setting-label"><span class="material-symbols-rounded">record_voice_over</span>Modelo de Voz</label>
                        <select id="modelSelect" class="setting-select"></select>
                        <p class="setting-hint" id="modelDescription"></p>
                    </div>
                    <div class="setting-divider"></div>

                    <!-- Speed -->
                    <div class="setting-group">
                        <div class="setting-label-row">
                            <label class="setting-label"><span class="material-symbols-rounded">speed</span>Velocidade</label>
                            <span class="range-value" id="speedValue">1.2x</span>
                        </div>
                        <div class="mobile-slider">
                            <input type="range" id="speedRange" min="0.5" max="2.0" step="0.1" value="1.2">
                        </div>
                    </div>

                    <!-- Expressiveness -->
                    <div class="setting-group">
                        <div class="setting-label-row">
                            <label class="setting-label"><span class="material-symbols-rounded">palette</span>Expressividade</label>
                            <span class="range-value" id="noiseScaleValue">0.50</span>
                        </div>
                        <div class="mobile-slider">
                            <input type="range" id="noiseScale" min="0.0" max="1.0" step="0.05" value="0.5">
                        </div>
                    </div>

                    <!-- Rhythm -->
                    <div class="setting-group">
                        <div class="setting-label-row">
                            <label class="setting-label"><span class="material-symbols-rounded">waves</span>Ritmo Natural</label>
                            <span class="range-value" id="noiseWValue">0.60</span>
                        </div>
                        <div class="mobile-slider">
                            <input type="range" id="noiseW" min="0.0" max="1.0" step="0.05" value="0.6">
                        </div>
                    </div>

                    <!-- Sentence silence -->
                    <div class="setting-group">
                        <div class="setting-label-row">
                            <label class="setting-label"><span class="material-symbols-rounded">more_horiz</span>Pausa entre frases</label>
                            <span class="range-value" id="sentenceSilenceValue">0.0s</span>
                        </div>
                        <div class="mobile-slider">
                            <input type="range" id="sentenceSilence" min="0.0" max="2.0" step="0.1" value="0.0">
                        </div>
                    </div>

                    <div class="setting-divider"></div>

                    <!-- Format -->
                    <div class="setting-group">
                        <label class="setting-label"><span class="material-symbols-rounded">audio_file</span>Formato de Saida</label>
                        <div class="format-toggle" id="formatToggle">
                            <button class="format-btn active" data-format="mp3">MP3</button>
                            <button class="format-btn" data-format="wav">WAV</button>
                        </div>
                    </div>

                    <div class="setting-divider"></div>

                    <!-- History Limit -->
                    <div class="setting-group">
                        <div class="setting-label-row">
                            <label class="setting-label"><span class="material-symbols-rounded">history_toggle_off</span>Manter no Historico</label>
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
                        <label class="setting-label"><span class="material-symbols-rounded">bookmarks</span>Presets de Voz</label>
                        <div class="preset-input-group">
                            <input type="text" id="presetNameInput" class="preset-input" placeholder="Nome do preset...">
                            <button class="chip-btn" id="savePresetBtn">
                                <span class="material-symbols-rounded">bookmark</span>Salvar
                            </button>
                        </div>
                        <div id="presetsList" style="display: flex; flex-direction: column; gap: 6px; max-height: 120px; overflow-y: auto;">
                            <!-- Dinamico -->
                        </div>
                    </div>

                    <div class="setting-actions" style="margin-top: 16px;">
                        <button class="chip-btn chip-btn--outline" id="resetSettingsBtn">
                            <span class="material-symbols-rounded">restart_alt</span>Resetar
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
                    <span class="material-symbols-rounded card__icon">history</span>
                    <h2 class="card__title">Historico</h2>
                    <button class="icon-button icon-button--sm" id="clearHistoryBtn" title="Limpar tudo">
                        <span class="material-symbols-rounded">delete_sweep</span>
                    </button>
                    <span class="material-symbols-rounded accordion-arrow">expand_more</span>
                </summary>
                <div class="card__content">
                    <div class="history-list" id="historyList">
                        <div class="history-empty" id="historyEmpty">
                            <span class="material-symbols-rounded history-empty__icon">mic_off</span>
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
                        <span class="material-symbols-rounded card__icon">diversity_3</span>
                        <h2 class="card__title">Acessibilidade e Tecnologia</h2>
                    </div>
                    <img src="static/project_illustration.png" alt="Ilustração do Projeto" class="showcase-image">
                    <p class="showcase-text">
                        O <strong>VozTTS</strong> foi idealizado para democratizar o acesso à síntese de voz de alta fidelidade. O projeto foca em <strong>acessibilidade e facilidade de uso</strong>, permitindo que pessoas com deficiência visual, dislexia ou dificuldades de leitura consumam conteúdos escritos de forma agradável e natural.
                    </p>
                    <p class="showcase-text">
                        Processado 100% no seu navegador, garantimos privacidade total: nenhum texto lido ou áudio gerado é armazenado em servidores externos. É tecnologia a serviço do ser humano, sem restrições.
                    </p>
                </div>

                <div class="setting-divider"></div>

                <div class="donation-section">
                    <div class="donation-header">
                        <span class="material-symbols-rounded donation-icon">local_cafe</span>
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
                                    <span class="material-symbols-rounded">content_copy</span>Copiar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="setting-divider"></div>

                <div class="download-section">
                    <div class="download-header">
                        <span class="material-symbols-rounded download-icon">download_for_offline</span>
                        <h3 class="download-title">Versão Offline</h3>
                    </div>
                    <p class="download-text">
                        Baixe a versão compactada em <strong>.RAR</strong> e execute o VozTTS off-line diretamente no seu navegador, sem depender de conexão com a internet.
                    </p>
                    <div class="download-body">
                        <a href="static/tts-web.rar" class="download-btn" download>
                            <span class="material-symbols-rounded">download</span>
                            <span class="download-btn-label">Baixar</span>
                        </a>
                        <span class="download-size">135 MB</span>
                    </div>
                </div>
            </div>
        </div>
    </main>

    <!-- Loading -->
    <div class="loading-overlay hidden" id="loadingOverlay">
        <div class="spinner"></div>
        <p class="loading-text">Gerando audio com IA...</p>
        <p class="loading-subtext" id="loadingSubtext">Calculando tempo estimado...</p>
        <div class="progress-container">
            <div class="progress-bar" id="loadingProgressBar"></div>
        </div>

        <!-- Carrossel de Dicas & Piadas -->
        <div class="loading-carousel" id="loadingCarousel">
            <div class="carousel-card">
                <!-- Botões de navegação lateral -->
                <button class="carousel-arrow carousel-arrow--prev" id="carouselPrevBtn" type="button" title="Dica anterior">
                    <span class="material-symbols-rounded">chevron_left</span>
                </button>
                <button class="carousel-arrow carousel-arrow--next" id="carouselNextBtn" type="button" title="Próxima dica">
                    <span class="material-symbols-rounded">chevron_right</span>
                </button>

                <div class="carousel-track" id="carouselTrack">
                    <!-- Slide 1 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon">sentiment_very_satisfied</span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Piada de Tiozão</p>
                            <p class="carousel-slide__text">Por que o livro de matemática se suicidou? Porque tinha muitos problemas!</p>
                        </div>
                    </div>
                    <!-- Slide 2 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon">lightbulb</span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Dica de Uso</p>
                            <p class="carousel-slide__text">Ajuste a 'Pausa entre frases' para deixar a leitura de textos longos ou listas mais natural.</p>
                        </div>
                    </div>
                    <!-- Slide 3 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon">info</span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Sabia que...</p>
                            <p class="carousel-slide__text">A síntese de voz é feita 100% de forma nativa e ultra-rápida. Os áudios gerados não são guardados em nosso servidor.</p>
                        </div>
                    </div>
                    <!-- Slide 4 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon">sentiment_satisfied</span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Piada de Tiozão</p>
                            <p class="carousel-slide__text">O que o JavaScript disse para o CSS? 'Você é tão estiloso, mas eu controlo as suas ações!'</p>
                        </div>
                    </div>
                    <!-- Slide 5 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon">volume_up</span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Dica de Uso</p>
                            <p class="carousel-slide__text">Quer fidelidade máxima de voz? Escolha o formato WAV para downloads de alta qualidade.</p>
                        </div>
                    </div>
                    <!-- Slide 6 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon">security</span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Privacidade</p>
                            <p class="carousel-slide__text">Toda a persistência de configurações, temas e histórico é salva unicamente na memória local do seu navegador.</p>
                        </div>
                    </div>
                    <!-- Slide 7 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon">psychology</span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Piada de Tiozão</p>
                            <p class="carousel-slide__text">Por que os programadores gostam do modo escuro? Porque a luz atrai bugs!</p>
                        </div>
                    </div>
                    <!-- Slide 8 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon">description</span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Dica de Uso</p>
                            <p class="carousel-slide__text">Você pode colar textos longos de até 100.000 caracteres. A importação de PDF otimiza e extrai apenas o texto útil.</p>
                        </div>
                    </div>
                    <!-- Slide 9 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon">keyboard_hide</span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Dica de Uso</p>
                            <p class="carousel-slide__text">Ao interagir com o site no celular, o teclado fecha automaticamente ao mudar configurações para liberar sua tela.</p>
                        </div>
                    </div>
                    <!-- Slide 10 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon">bookmarks</span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Dica de Uso</p>
                            <p class="carousel-slide__text">Os Presets de Voz facilitam o uso recorrente, guardando suas preferências de voz, velocidade e ritmo instantaneamente.</p>
                        </div>
                    </div>
                    <!-- Slide 11 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon">download</span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Dica de Uso</p>
                            <p class="carousel-slide__text">Se o download do áudio não iniciar sozinho, você pode baixar clicando no ícone do painel de controle do áudio.</p>
                        </div>
                    </div>
                    <!-- Slide 12 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon">history</span>
                        <div class="carousel-slide__content">
                            <p class="carousel-slide__title">Dica de Uso</p>
                            <p class="carousel-slide__text">O histórico de textos armazena suas últimas leituras. Você pode limpar ou excluir itens a qualquer momento.</p>
                        </div>
                    </div>
                    <!-- Slide 13 -->
                    <div class="carousel-slide">
                        <span class="material-symbols-rounded carousel-slide__bg-icon">cookie</span>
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
            <p class="loading-carousel__hint">Aguarde alguns instantes. Sua voz está sendo sintetizada com IA...</p>
        </div>
    </div>

    <!-- Snackbar -->
    <div class="snackbar" id="snackbar">
        <span class="material-symbols-rounded snackbar__icon" id="snackbarIcon">check_circle</span>
        <span class="snackbar__text" id="snackbarText"></span>
    </div>

    <audio id="audioElement" preload="auto"></audio>
    <script src="static/js/app.js?v=<?= filemtime('static/js/app.js') ?>"></script>
</body>
</html>
