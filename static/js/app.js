/**
 * VozTTS v3 — PDF, Word-Highlight, Presets, SQLite
 */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// ═══ State ═══
const state = {
    generating: false,
    audioUrl: null,
    playing: false,
    models: {},
    history: [],
    presets: [],
    format: 'mp3',
    wordTimestamps: [],
    currentWordIndex: -1,
    fullText: '',
};

// ═══ Elements ═══
const el = {
    text: $('#textInput'), counter: $('#charCounter'),
    clearBtn: $('#clearTextBtn'), uploadPdfBtn: $('#uploadPdfBtn'), pdfInput: $('#pdfFileInput'),
    model: $('#modelSelect'), modelDesc: $('#modelDescription'),
    speed: $('#speedRange'), speedVal: $('#speedValue'),
    noise: $('#noiseScale'), noiseVal: $('#noiseScaleValue'),
    noiseW: $('#noiseW'), noiseWVal: $('#noiseWValue'),
    silence: $('#sentenceSilence'), silenceVal: $('#sentenceSilenceValue'),
    historyLimit: $('#historyLimit'), historyLimitVal: $('#historyLimitValue'),
    formatToggle: $('#formatToggle'),
    resetBtn: $('#resetSettingsBtn'),
    synthBtn: $('#synthesizeBtn'),
    readerCard: $('#readerCard'), readerText: $('#readerText'), resultMeta: $('#resultMeta'),
    audio: $('#audioElement'),
    playBtn: $('#playBtn'), playIcon: $('#playIcon'),
    curTime: $('#currentTime'), totTime: $('#totalTime'),
    progBar: $('#progressBar'), progFill: $('#progressFill'), progThumb: $('#progressThumb'),
    downloadBtn: $('#downloadBtn'),
    waveCanvas: $('#waveformCanvas'), waveProgress: $('#waveformProgress'), waveCtr: $('#waveformContainer'),
    histList: $('#historyList'), histEmpty: $('#historyEmpty'), clearHistBtn: $('#clearHistoryBtn'),
    themeBtn: $('#themeToggle'), themeIcon: $('#themeIcon'), colorBtns: $$('.color-btn'),
    presetName: $('#presetNameInput'), savePresetBtn: $('#savePresetBtn'), presetsList: $('#presetsList'),
    statusChip: $('#statusChip'),
    loading: $('#loadingOverlay'), loadSub: $('#loadingSubtext'), loadingProgressBar: $('#loadingProgressBar'),
    loadingCardIcon: $('#loadingCardIcon'), loadingCardTitle: $('#loadingCardTitle'), loadingCardText: $('#loadingCardText'),
    carouselTrack: $('#carouselTrack'),
    carouselPrevBtn: $('#carouselPrevBtn'), carouselNextBtn: $('#carouselNextBtn'),
    snack: $('#snackbar'), snackText: $('#snackbarText'), snackIcon: $('#snackbarIcon'),
};

const DEFAULTS = { speed:1.2, noise:0.5, noiseW:0.6, silence:0.0, format:'mp3', historyLimit: 10 };

// ═══ Init ═══
document.addEventListener('DOMContentLoaded', () => {
    initTheme(); initColors(); initText(); initSliders(); initFormat();
    initSettings(); initSynth(); initPlayer();
    initPdf(); initHistory(); initPresets(); initDonation();
    loadModels(); loadHistory();
    checkStatus();
    initSliderFills();
    preventRangeChangeOnScroll();
    initCarousel();
});


// ═══ THEME ═══
function initTheme() {
    setTheme(localStorage.getItem('voztts-theme') || 'dark');
    el.themeBtn.onclick = () => {
        el.text.blur();
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        setTheme(next); localStorage.setItem('voztts-theme', next);
    };
}
function setTheme(t) {
    document.documentElement.dataset.theme = t;
    el.themeIcon.textContent = t === 'dark' ? 'light_mode' : 'dark_mode';
    if (waveData.length) drawWaveform();
    requestAnimationFrame(initSliderFills);
}

// ═══ COLORS ═══
function initColors() {
    const saved = localStorage.getItem('voztts-color') || 'blue';
    setColorTheme(saved);
    el.colorBtns.forEach(btn => {
        btn.onclick = () => {
            el.text.blur();
            setColorTheme(btn.dataset.color);
            localStorage.setItem('voztts-color', btn.dataset.color);
        };
    });
}
function setColorTheme(c) {
    document.documentElement.dataset.color = c;
    el.colorBtns.forEach(b => b.classList.toggle('active', b.dataset.color === c));
    if (waveData.length) drawWaveform();
}

// ═══ TEXT ═══
function initText() {
    el.clearBtn.onclick = () => { el.text.value = ''; updateCounter(); el.text.focus(); };
    el.text.addEventListener('keydown', e => { if ((e.ctrlKey||e.metaKey) && e.key==='Enter') { e.preventDefault(); synthesize(); } });
    el.text.addEventListener('input', updateCounter);
    updateCounter();
}


function initSliders() {
    const bind = (input, display, suffix, dec) => {
        const update = () => {
            const v = parseFloat(input.value);
            display.textContent = suffix ? v.toFixed(dec) + suffix : v.toFixed(dec);
            fillSlider(input);
            updateDynamicBadges();
        };
        input.addEventListener('input', () => {
            el.text.blur();
            update();
            saveLocalSettings();
        });
        update();
    };
    bind(el.speed, el.speedVal, 'x', 1);
    bind(el.noise, el.noiseVal, '', 2);
    bind(el.noiseW, el.noiseWVal, '', 2);
    bind(el.silence, el.silenceVal, 's', 1);
    el.historyLimit.addEventListener('input', e => {
        el.text.blur();
        el.historyLimitVal.textContent = e.target.value;
        fillSlider(e.target);
        saveLocalSettings();
    });
}

function fillSlider(input) {
    const min = parseFloat(input.min), max = parseFloat(input.max), val = parseFloat(input.value);
    const pct = ((val - min) / (max - min)) * 100;
    const fill = 'var(--c-primary)';
    const track = document.documentElement.dataset.theme === 'dark' ? '#3A3740' : '#E0DBE7';
    input.style.background = `linear-gradient(to right, ${fill} 0%, ${fill} ${pct}%, ${track} ${pct}%, ${track} 100%)`;
}

function initSliderFills() {
    $$('.mobile-slider input[type="range"]').forEach(fillSlider);
}


// ═══ FORMAT ═══
function initFormat() {
    el.formatToggle.querySelectorAll('.format-btn').forEach(b => {
        b.onclick = () => {
            el.text.blur();
            state.format = b.dataset.format;
            el.formatToggle.querySelectorAll('.format-btn').forEach(x => x.classList.toggle('active', x.dataset.format === state.format));
            saveLocalSettings();
        };
    });
}


// ═══ PDF ═══
function initPdf() {
    el.uploadPdfBtn.onclick = () => el.pdfInput.click();
    el.pdfInput.onchange = async () => {
        const file = el.pdfInput.files[0];
        if (!file) return;
        const form = new FormData();
        form.append('file', file);
        try {
            el.loading.classList.remove('hidden');
            el.loadSub.textContent = `Lendo ${file.name}...`;
            const r = await fetch('api.php?route=upload-pdf', { method: 'POST', body: form });
            const d = await r.json();
            if (!r.ok) throw new Error(d.detail || 'Erro');
            el.text.value = d.text;
            updateCounter();
            showSnack(`PDF importado: ${d.pages} pagina(s), ${d.total_chars} caracteres`, 'success', 'picture_as_pdf');
        } catch (e) {
            showSnack(e.message, 'error', 'error');
        } finally {
            el.loading.classList.add('hidden');
            el.pdfInput.value = '';
        }
    };
}


// ═══ SETTINGS (local-side) ═══
function initSettings() {
    el.resetBtn.onclick = resetSettings;
}

function getSettings() {
    return {
        speed: parseFloat(el.speed.value),
        noise_scale: parseFloat(el.noise.value),
        noise_w: parseFloat(el.noiseW.value),
        sentence_silence: parseFloat(el.silence.value),
        history_limit: parseInt(el.historyLimit.value, 10),
        output_format: state.format
    };
}

function saveLocalSettings() {
    const settings = {
        model: el.model.value,
        speed: parseFloat(el.speed.value),
        noise_scale: parseFloat(el.noise.value),
        noise_w: parseFloat(el.noiseW.value),
        sentence_silence: parseFloat(el.silence.value),
        history_limit: parseInt(el.historyLimit.value, 10),
        format: state.format
    };
    localStorage.setItem('voztts-local-settings', JSON.stringify(settings));
    updateDynamicBadges();
}

function loadLocalSettings() {
    try {
        const raw = localStorage.getItem('voztts-local-settings');
        if (!raw) return;
        const s = JSON.parse(raw);
        if (s.model) el.model.value = s.model;
        if (s.speed !== undefined) { el.speed.value = s.speed; el.speedVal.textContent = parseFloat(s.speed).toFixed(1) + 'x'; }
        if (s.noise_scale !== undefined) { el.noise.value = s.noise_scale; el.noiseVal.textContent = parseFloat(s.noise_scale).toFixed(2); }
        if (s.noise_w !== undefined) { el.noiseW.value = s.noise_w; el.noiseWVal.textContent = parseFloat(s.noise_w).toFixed(2); }
        if (s.sentence_silence !== undefined) { el.silence.value = s.sentence_silence; el.silenceVal.textContent = parseFloat(s.sentence_silence).toFixed(1) + 's'; }
        if (s.history_limit !== undefined) { el.historyLimit.value = s.history_limit; el.historyLimitVal.textContent = s.history_limit; }
        if (s.format) {
            state.format = s.format;
            el.formatToggle.querySelectorAll('.format-btn').forEach(b => b.classList.toggle('active', b.dataset.format === state.format));
        }
        initSliderFills();
    } catch {}
}

function resetSettings() {
    localStorage.removeItem('voztts-local-settings');
    el.speed.value = DEFAULTS.speed; el.speedVal.textContent = '1.2x';
    el.noise.value = DEFAULTS.noise; el.noiseVal.textContent = '0.50';
    el.noiseW.value = DEFAULTS.noiseW; el.noiseWVal.textContent = '0.60';
    el.silence.value = DEFAULTS.silence; el.silenceVal.textContent = '0.0s';
    el.historyLimit.value = DEFAULTS.historyLimit; el.historyLimitVal.textContent = DEFAULTS.historyLimit;
    state.format = 'mp3';
    el.formatToggle.querySelectorAll('.format-btn').forEach(b => b.classList.toggle('active', b.dataset.format === 'mp3'));
    initSliderFills();
    updateDynamicBadges();
    showSnack('Configurações redefinidas localmente!', 'info', 'restart_alt');
}


// ═══ SYNTHESIS ═══
function initSynth() { el.synthBtn.onclick = synthesize; }

async function synthesize() {
    const text = el.text.value.trim();
    if (!text) return showSnack('Digite um texto para sintetizar.', 'error');
    
    // Simulate real progress bar
    const charsPerSecond = 200; // estimated synthesis speed
    const estimatedSeconds = Math.max(1.5, text.length / charsPerSecond);
    
    el.loadSub.textContent = `Tempo estimado: ~${estimatedSeconds.toFixed(1)}s`;
    el.loading.classList.remove('hidden');
    startLoadingSlides();
    
    const progressBar = document.getElementById('loadingProgressBar');
    progressBar.style.width = '0%';
    
    try {
        const r = await fetch('api.php?route=synthesize', {
            method: 'POST', headers: {'Content-Type':'application/json'},
            body: JSON.stringify({
                text, model: el.model.value,
                ...getSettings()
            }),
        });
        
        const reader = r.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let finalData = null;
        
        while (true) {
            const {done, value} = await reader.read();
            if (done) break;
            
            buffer += decoder.decode(value, {stream: true});
            let boundary = buffer.indexOf('\n');
            
            while (boundary !== -1) {
                let line = buffer.slice(0, boundary).trim();
                buffer = buffer.slice(boundary + 1);
                
                if (line) {
                    try {
                        const d = JSON.parse(line);
                        if (d.progress !== undefined) {
                            progressBar.style.width = `${d.progress}%`;
                            if (d.status) el.loadSub.textContent = d.status;
                        }
                        if (d.success || d.error) {
                            finalData = d;
                        }
                    } catch(e) {
                        console.error("Erro no parser JSON:", e);
                    }
                }
                boundary = buffer.indexOf('\n');
            }
        }
        
        progressBar.style.width = '100%';
        
        setTimeout(() => {
            el.loading.classList.add('hidden');
            stopLoadingSlides();
            if (finalData && finalData.success) {
                const d = finalData;
                
                // Converter Base64 do áudio para um Blob URL temporário na memória
                const audioBlob = base64ToBlob(d.audio_base64, d.format === 'wav' ? 'audio/wav' : 'audio/mpeg');
                const audioUrl = URL.createObjectURL(audioBlob);
                el.audio.src = audioUrl;
                state.audioUrl = audioUrl;
                
                state.fullText = text;
                state.wordTimestamps = d.word_timestamps || estimateTimestamps(text, d.duration);
                
                // Salvar no histórico do localStorage (cache local do dispositivo)
                const newHistoryItem = {
                    id: d.id || Math.random().toString(36).substring(2, 10),
                    text_preview: text.substring(0, 120),
                    full_text: text,
                    model: el.model.value,
                    speed: parseFloat(el.speed.value),
                    noise_scale: parseFloat(el.noise.value),
                    noise_w: parseFloat(el.noiseW.value),
                    sentence_silence: parseFloat(el.silence.value),
                    output_format: state.format || 'mp3',
                    duration: d.duration,
                    file_size: d.file_size,
                    created_at: Math.floor(Date.now() / 1000)
                };
                
                state.history = [newHistoryItem, ...state.history];
                const limit = parseInt(el.historyLimit.value) || 50;
                if (state.history.length > limit) {
                    state.history = state.history.slice(0, limit);
                }
                localStorage.setItem('voztts-history', JSON.stringify(state.history));
                
                showSnack('Audio gerado com sucesso!', 'success');
                renderHistory();
                
                updateDynamicBadges(d);
                    
                buildReaderWords(text);
                state.currentWordIndex = -1;
                el.readerCard.classList.remove('hidden');
                loadWaveform(audioUrl); el.audio.play(); state.playing = true; el.playIcon.textContent = 'pause';
            } else {
                showSnack(finalData ? finalData.error : 'Erro ao gerar audio', 'error');
            }
        }, 300);
    } catch (err) {
        el.loading.classList.add('hidden');
        stopLoadingSlides();
        showSnack('Erro de conexao com o servidor.', 'error');
    }
}


// ═══ WORD HIGHLIGHT ═══
function buildReaderWords(text) {
    const words = text.split(/(\s+)/);
    el.readerText.innerHTML = '';
    let wordIdx = 0;
    words.forEach(w => {
        if (/^\s+$/.test(w)) {
            el.readerText.appendChild(document.createTextNode(w));
        } else {
            const span = document.createElement('span');
            span.className = 'word';
            span.textContent = w;
            span.dataset.index = wordIdx++;
            el.readerText.appendChild(span);
        }
    });
}

function updateWordHighlight(currentTime) {
    if (!state.wordTimestamps.length) return;
    const wordEls = el.readerText.querySelectorAll('.word');
    let activeIdx = -1;
    for (let i = 0; i < state.wordTimestamps.length; i++) {
        const wt = state.wordTimestamps[i];
        if (currentTime >= wt.start && currentTime < wt.end) {
            activeIdx = i; break;
        }
        if (currentTime >= wt.end) activeIdx = i;
    }
    if (activeIdx !== state.currentWordIndex) {
        state.currentWordIndex = activeIdx;
        wordEls.forEach((el, i) => {
            el.classList.remove('active', 'spoken');
            if (i === activeIdx) {
                el.classList.add('active');
                el.scrollIntoView({ behavior:'smooth', block:'nearest', inline:'nearest' });
            }
            else if (i < activeIdx) el.classList.add('spoken');
        });
    }
}


// ═══ PLAYER ═══
function initPlayer() {
    el.playBtn.onclick = togglePlay;
    el.audio.addEventListener('timeupdate', () => {
        updateProgress();
        updateWordHighlight(el.audio.currentTime);
    });
    el.audio.addEventListener('loadedmetadata', () => { el.totTime.textContent = fmtTime(el.audio.duration); });
    el.audio.addEventListener('ended', () => {
        state.playing = false; el.playIcon.textContent = 'play_arrow';
        el.waveProgress.style.width = '0%'; state.currentWordIndex = -1;
        el.readerText.querySelectorAll('.word').forEach(w => { w.classList.remove('active'); w.classList.add('spoken'); });
    });
    el.progBar.onclick = e => { if (!el.audio.duration) return; const r = el.progBar.getBoundingClientRect(); el.audio.currentTime = ((e.clientX-r.left)/r.width)*el.audio.duration; };
    el.waveCtr.onclick = e => {
        if (!el.audio.duration) return;
        const r = el.waveCtr.getBoundingClientRect();
        el.audio.currentTime = ((e.clientX-r.left)/r.width)*el.audio.duration;
        if (!state.playing) togglePlay();
    };
    el.downloadBtn.onclick = () => {
        if (state.audioUrl) { const a = document.createElement('a'); a.href = state.audioUrl; a.download = `sintese_${Date.now()}.${state.format || 'wav'}`; a.click(); showSnack('Download iniciado!','info','download'); }
    };
}
function togglePlay() {
    if (!el.audio.src) return;
    el.audio.playbackRate = parseFloat(el.speed.value);
    if (state.playing) { el.audio.pause(); state.playing = false; el.playIcon.textContent = 'play_arrow'; }
    else { el.audio.play(); state.playing = true; el.playIcon.textContent = 'pause'; }
}
function updateProgress() {
    if (!el.audio.duration) return;
    const p = (el.audio.currentTime/el.audio.duration)*100;
    el.progFill.style.width = `${p}%`; el.progThumb.style.left = `${p}%`;
    el.waveProgress.style.width = `${p}%`;
    el.curTime.textContent = fmtTime(el.audio.currentTime);
}


// ═══ WAVEFORM ═══
let waveData = [];
async function loadWaveform(url) {
    try {
        const buf = await (await fetch(url)).arrayBuffer();
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const abuf = await ctx.decodeAudioData(buf);
        const raw = abuf.getChannelData(0);
        const N = 180, bs = Math.floor(raw.length/N);
        waveData = [];
        for (let i=0; i<N; i++) { let s=0; for (let j=0;j<bs;j++) s+=Math.abs(raw[i*bs+j]); waveData.push(s/bs); }
        const mx = Math.max(...waveData);
        if (mx>0) waveData = waveData.map(v=>v/mx);
        drawWaveform(); ctx.close();
    } catch {}
}
function drawWaveform() {
    if (!waveData.length) return;
    const c = el.waveCanvas;
    const ctx = c.getContext('2d');
    const w = c.offsetWidth, h = c.offsetHeight;
    c.width = w * devicePixelRatio;
    c.height = h * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);
    ctx.clearRect(0,0,w,h);
    
    const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--c-primary').trim();
    
    ctx.fillStyle = primaryColor || '#6750A4';
    ctx.globalAlpha = 0.4;
    const barW = (w / waveData.length) * 0.8;
    const gap = (w / waveData.length) * 0.2;
    waveData.forEach((val, i) => {
        const barH = Math.max(2, val * h);
        ctx.fillRect(i*(barW+gap), (h-barH)/2, barW, barH);
    });
}
window.addEventListener('resize', () => { if (waveData.length) drawWaveform(); initSliderFills(); });


// ═══ HISTORY ═══
function initHistory() {
    el.clearHistBtn.onclick = e => {
        e.stopPropagation();
        e.preventDefault();
        clearHist();
    };
}
async function loadHistory() {
    try {
        const historyStr = localStorage.getItem('voztts-history');
        state.history = historyStr ? JSON.parse(historyStr) : [];
        renderHistory();
    } catch {
        state.history = [];
        renderHistory();
    }
}
function renderHistory() {
    if (!state.history.length) { el.histList.innerHTML=''; el.histEmpty.classList.remove('hidden'); el.histList.appendChild(el.histEmpty); return; }
    el.histEmpty.classList.add('hidden');
    const f = document.createDocumentFragment();
    state.history.forEach((item,i) => {
        const d = document.createElement('div'); d.className='history-item'; d.style.animationDelay=`${i*40}ms`;
        const fmt = (item.output_format||item.format||'mp3').toUpperCase();
        d.innerHTML = `
            <button class="history-item__play" title="Carregar Texto no Editor"><span class="material-symbols-rounded">edit_note</span></button>
            <div class="history-item__info">
                <div class="history-item__text">${esc(item.text_preview||item.text||'')}</div>
                <div class="history-item__meta"><span>${item.duration}s</span><span>${fmtSize(item.file_size)}</span><span>${fmt}</span><span>${timeAgo(item.created_at)}</span></div>
            </div>
            <div class="history-item__actions">
                <button class="icon-button icon-button--sm" data-del="${item.id}" title="Remover"><span class="material-symbols-rounded">delete</span></button>
            </div>`;
        d.querySelector('.history-item__play').onclick = () => {
            el.text.value = item.full_text || item.text_preview || '';
            updateCounter();
            showSnack('Texto carregado do historico!', 'info', 'notes');
        };
        d.querySelector('[data-del]').onclick = e => {
            const delId = e.currentTarget.dataset.del;
            state.history = state.history.filter(it => it.id !== delId);
            localStorage.setItem('voztts-history', JSON.stringify(state.history));
            showSnack('Removido', 'info', 'delete');
            renderHistory();
        };
        f.appendChild(d);
    });
    el.histList.innerHTML=''; el.histList.appendChild(f);
}
function clearHist() {
    if (!state.history.length) return;
    state.history = [];
    localStorage.setItem('voztts-history', JSON.stringify(state.history));
    showSnack('Historico limpo', 'info', 'delete_sweep');
    renderHistory();
}


// ═══ PRESETS ═══
function initPresets() {
    el.savePresetBtn.onclick = () => {
        el.text.blur();
        const name = el.presetName.value.trim();
        if (!name) return showSnack('Digite um nome para o preset.', 'error');
        
        const presets = getLocalPresets();
        presets[name] = {
            model: el.model.value,
            speed: parseFloat(el.speed.value),
            noise_scale: parseFloat(el.noise.value),
            noise_w: parseFloat(el.noiseW.value),
            sentence_silence: parseFloat(el.silence.value),
            format: state.format
        };
        
        localStorage.setItem('voztts-presets', JSON.stringify(presets));
        el.presetName.value = '';
        showSnack(`Preset "${name}" salvo!`, 'success', 'bookmark');
        renderPresets();
    };
    renderPresets();
}

function getLocalPresets() {
    try {
        const raw = localStorage.getItem('voztts-presets');
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

function renderPresets() {
    const presets = getLocalPresets();
    el.presetsList.innerHTML = '';
    const keys = Object.keys(presets);
    
    if (keys.length === 0) {
        el.presetsList.innerHTML = '<p style="color: var(--c-on-surface-variant); font-size: 13px; text-align: center; margin: 8px 0; opacity: 0.7;">Nenhum preset salvo</p>';
        return;
    }
    
    keys.forEach(name => {
        const item = presets[name];
        const row = document.createElement('div');
        row.style.cssText = 'display: flex; align-items: center; justify-content: space-between; padding: 6px 8px; background: rgba(0,0,0,0.04); border-radius: 8px; font-size: 13px; gap: 8px; margin-bottom: 4px;';
        
        const label = document.createElement('span');
        label.textContent = name;
        label.style.cssText = 'font-weight: 500; color: var(--c-on-surface); cursor: pointer; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;';
        label.onclick = () => {
            el.text.blur();
            applyPreset(item);
            showSnack(`Preset "${name}" carregado!`, 'info', 'bookmark');
        };
        
        const actions = document.createElement('div');
        actions.style.cssText = 'display: flex; gap: 4px;';
        
        const delBtn = document.createElement('button');
        delBtn.className = 'icon-button icon-button--sm';
        delBtn.innerHTML = '<span class="material-symbols-rounded" style="font-size: 16px;">delete</span>';
        delBtn.title = 'Remover Preset';
        delBtn.style.padding = '2px';
        delBtn.onclick = () => {
            el.text.blur();
            const presets = getLocalPresets();
            delete presets[name];
            localStorage.setItem('voztts-presets', JSON.stringify(presets));
            showSnack(`Preset "${name}" removido`, 'info', 'delete');
            renderPresets();
        };
        
        row.appendChild(label);
        actions.appendChild(delBtn);
        row.appendChild(actions);
        el.presetsList.appendChild(row);
    });
}

function applyPreset(item) {
    if (item.model) el.model.value = item.model;
    if (item.speed !== undefined) { el.speed.value = item.speed; el.speedVal.textContent = parseFloat(item.speed).toFixed(1) + 'x'; }
    if (item.noise_scale !== undefined) { el.noise.value = item.noise_scale; el.noiseVal.textContent = parseFloat(item.noise_scale).toFixed(2); }
    if (item.noise_w !== undefined) { el.noiseW.value = item.noise_w; el.noiseWVal.textContent = parseFloat(item.noise_w).toFixed(2); }
    if (item.sentence_silence !== undefined) { el.silence.value = item.sentence_silence; el.silenceVal.textContent = parseFloat(item.sentence_silence).toFixed(1) + 's'; }
    if (item.format) {
        state.format = item.format;
        el.formatToggle.querySelectorAll('.format-btn').forEach(b => b.classList.toggle('active', b.dataset.format === state.format));
    }
    initSliderFills();
    saveLocalSettings();
}


// ═══ MODELS ═══
async function loadModels() {
    try {
        const d = await (await fetch('api.php?route=models')).json();
        state.models = d.models || {};
        el.model.innerHTML = '';
        for (const [id,m] of Object.entries(state.models)) {
            const o = document.createElement('option'); o.value=id; o.textContent=`${m.name} — ${m.gender}`;
            el.model.appendChild(o);
        }
        
        // Carrega configurações locais do localStorage
        loadLocalSettings();
        
        updateModelDesc();
        el.model.onchange = () => { el.text.blur(); updateModelDesc(); saveLocalSettings(); };
        updateDynamicBadges();
    } catch {}
}
function updateModelDesc() {
    const m = state.models[el.model.value];
    if (m) el.modelDesc.textContent = `${m.description||''} (${m.gender}, ${m.quality})`;
}


// ═══ STATUS ═══
async function checkStatus() {
    try { const r = await fetch('api.php?route=models'); if (r.ok) setStatus('ready','Pronto'); } catch { setStatus('error','Erro'); }
}
function setStatus(t,l) {
    const dot = el.statusChip.querySelector('.status-chip__dot');
    el.statusChip.querySelector('.status-chip__label').textContent = l;
    el.statusChip.classList.remove('loading');
    if (t==='ready') dot.style.background='#4CAF50';
    else if (t==='loading') { dot.style.background='var(--c-primary)'; el.statusChip.classList.add('loading'); }
    else dot.style.background='var(--c-error)';
}


// ═══ SNACKBAR ═══
let sbTo = null;
function showSnack(msg,type='info',icon='info') {
    clearTimeout(sbTo);
    el.snack.classList.remove('visible','success','error','info');
    void el.snack.offsetHeight;
    el.snackText.textContent = msg; el.snackIcon.textContent = icon;
    el.snack.classList.add('visible',type);
    sbTo = setTimeout(() => el.snack.classList.remove('visible'), 3500);
}


// ═══ UTILS ═══
function estimateTimestamps(text, duration) {
    const words = text.split(/(\s+)/).filter(w => w.trim().length > 0);
    const totalChars = words.reduce((sum, w) => sum + w.length, 0);
    const ts = [];
    let cur = 0;
    for (const w of words) {
        const dur = (w.length / Math.max(1, totalChars)) * duration * 0.92;
        ts.push({ word: w, start: cur, end: cur + dur });
        cur += dur;
    }
    return ts;
}

function fmtTime(s) { if(!s||isNaN(s)) return '0:00'; return `${Math.floor(s/60)}:${Math.floor(s%60).toString().padStart(2,'0')}`; }
function fmtSize(b) { if(!b) return '0 B'; if(b<1024) return `${b} B`; if(b<1048576) return `${(b/1024).toFixed(1)} KB`; return `${(b/1048576).toFixed(1)} MB`; }
function timeAgo(ts) { const d=Math.floor(Date.now()/1000)-ts; if(d<60) return 'Agora'; if(d<3600) return `${Math.floor(d/60)}min`; if(d<86400) return `${Math.floor(d/3600)}h`; return `${Math.floor(d/86400)}d`; }
function esc(t) { const d=document.createElement('div'); d.textContent=t; return d.innerHTML; }

function base64ToBlob(base64, mime) {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], {type: mime});
}

function updateCounter() {
    if (el.counter && el.text) {
        el.counter.textContent = el.text.value.length;
    }
}

function updateDynamicBadges(synthesisStats = null) {
    if (!el.resultMeta) return;

    const formatText = (state.format || 'mp3').toUpperCase();
    const modelName = el.model && el.model.value ? (state.models[el.model.value]?.name || el.model.value.replace('-medium', '').toUpperCase()) : 'FABER';
    const speedText = el.speed ? parseFloat(el.speed.value).toFixed(1) + 'x' : '1.0x';

    let statsHtml = '';
    if (synthesisStats) {
        state.lastStats = synthesisStats;
    }
    
    if (state.lastStats) {
        statsHtml = `
            <span class="badge" title="Tempo de processamento no servidor"><span class="material-symbols-rounded" style="font-size: 14px;">memory</span> ${state.lastStats.processing_time}s</span>
            <span class="badge" title="Duração do áudio"><span class="material-symbols-rounded" style="font-size: 14px;">schedule</span> ${state.lastStats.duration}s</span>
            <span class="badge" title="Tamanho do arquivo"><span class="material-symbols-rounded" style="font-size: 14px;">inventory_2</span> ${fmtSize(state.lastStats.file_size)}</span>
        `;
    }

    el.resultMeta.innerHTML = `
        <span class="badge" title="Modelo de voz"><span class="material-symbols-rounded" style="font-size: 14px;">record_voice_over</span> ${modelName}</span>
        <span class="badge" title="Velocidade"><span class="material-symbols-rounded" style="font-size: 14px;">speed</span> ${speedText}</span>
        <span class="badge" title="Formato de download"><span class="material-symbols-rounded" style="font-size: 14px;">audio_file</span> ${formatText}</span>
        ${statsHtml}
    `;
}

function preventRangeChangeOnScroll() {
    const updateDisplayAndFill = (input, val) => {
        fillSlider(input);
        const displayMap = {
            'speedRange': { display: el.speedVal, suffix: 'x', dec: 1 },
            'noiseScale': { display: el.noiseVal, suffix: '', dec: 2 },
            'noiseW': { display: el.noiseWVal, suffix: '', dec: 2 },
            'sentenceSilence': { display: el.silenceVal, suffix: 's', dec: 1 },
            'historyLimit': { display: el.historyLimitVal, suffix: '', dec: 0 }
        };
        const config = displayMap[input.id];
        if (config && config.display) {
            config.display.textContent = config.suffix ? val.toFixed(config.dec) + config.suffix : val.toFixed(config.dec);
            if (input.id === 'historyLimit') config.display.textContent = Math.round(val);
        }
    };

    $$('input[type="range"]').forEach(input => {
        let startVal = parseFloat(input.value);
        let startX = 0, startY = 0;
        let isScrolling = false;
        let isTracking = false;
        let touchStarted = false;

        const min = parseFloat(input.min);
        const max = parseFloat(input.max);

        input.addEventListener('touchstart', e => {
            startVal = parseFloat(input.value);
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            isScrolling = false;
            isTracking = true;
            touchStarted = true;
            input.dataset.touchScrolling = 'true';
        }, { passive: true });

        input.addEventListener('touchmove', e => {
            if (!touchStarted) return;

            const clientX = e.touches[0].clientX;
            const clientY = e.touches[0].clientY;

            if (isTracking) {
                const dx = Math.abs(clientX - startX);
                const dy = Math.abs(clientY - startY);
                if (dy > dx && dy > 8) {
                    isScrolling = true;
                    isTracking = false;
                } else if (dx > dy && dx > 8) {
                    isScrolling = false;
                    isTracking = false;
                    input.dataset.touchScrolling = 'false';
                }
            }

            if (isScrolling) {
                input.value = startVal;
                updateDisplayAndFill(input, startVal);
            }
        }, { passive: true });

        input.addEventListener('touchend', e => {
            if (!touchStarted) return;

            if (isTracking) {
                // Toque simples (tap/click), atualizar valor para a posição tocada
                const rect = input.getBoundingClientRect();
                const clientX = e.changedTouches[0].clientX;
                const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
                const val = min + pct * (max - min);
                input.value = val;
                input.dataset.touchScrolling = 'false';
                input.dispatchEvent(new Event('input'));
                input.dispatchEvent(new Event('change'));
            } else if (!isScrolling) {
                // Drag horizontal finalizado
                input.dispatchEvent(new Event('change'));
            }

            touchStarted = false;
            isScrolling = false;
            isTracking = false;
            input.dataset.touchScrolling = 'false';
        });

        // Intercepta e ignora os eventos nativos durante rolagem vertical
        input.addEventListener('input', e => {
            if (touchStarted && input.dataset.touchScrolling === 'true') {
                input.value = startVal;
                e.preventDefault();
                e.stopPropagation();
            }
        }, { capture: true });
    });
}

// ─── CARROSSEL DE PIADAS/DICAS NA TELA DE CARREGAMENTO ───
let currentSlideIndex = 0;

function initCarousel() {
    if (el.carouselPrevBtn) {
        el.carouselPrevBtn.onclick = () => {
            const slides = document.querySelectorAll('#carouselTrack .carousel-slide');
            if (!slides.length) return;
            currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
            showSlideIndex(currentSlideIndex);
        };
    }
    if (el.carouselNextBtn) {
        el.carouselNextBtn.onclick = () => {
            const slides = document.querySelectorAll('#carouselTrack .carousel-slide');
            if (!slides.length) return;
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            showSlideIndex(currentSlideIndex);
        };
    }
    
    // Cliques nos dots indicadores
    const dots = document.querySelectorAll('#carouselDots .carousel-dot');
    dots.forEach((dot, idx) => {
        dot.onclick = () => {
            currentSlideIndex = idx;
            showSlideIndex(idx);
        };
    });
}

function startLoadingSlides() {
    currentSlideIndex = 0;
    showSlideIndex(currentSlideIndex);
}

function stopLoadingSlides() {
    // Carrossel puramente manual, sem intervalos ativos
}

function showSlideIndex(idx) {
    if (!el.carouselTrack) return;
    el.carouselTrack.style.transform = `translateX(-${idx * 100}%)`;
    
    const dots = document.querySelectorAll('#carouselDots .carousel-dot');
    dots.forEach((dot, dIdx) => {
        dot.classList.toggle('active', dIdx === idx);
    });
}

function initDonation() {
    const copyBtn = $('#copyPixBtn');
    const pixInput = $('#pixCodeInput');
    if (copyBtn && pixInput) {
        copyBtn.onclick = () => {
            pixInput.select();
            pixInput.setSelectionRange(0, 99999);
            navigator.clipboard.writeText(pixInput.value)
                .then(() => showSnack('Código PIX copiado com sucesso!', 'success', 'check_circle'))
                .catch(() => showSnack('Erro ao copiar código PIX.', 'error', 'error'));
        };
    }
}
