/* ==========================================================================
   novo.edvan.org | App: VozTTS (Vitrine Neural Piper pt_BR-faber-medium)
   Reproduz amostras pre-geradas e direciona para o motor neural completo.
   ========================================================================== */

import { el, emitAppEvent, emitSfx, createAudioElement } from './app-utils.js?v=45';

const FALLBACK_SAMPLES = [
  {
    id: 'voz-tts-1',
    label: 'Narração Natural',
    text: 'VozTTS transforma roteiros em narração clara com entonação brasileira natural.',
    ogg: '/assets/media/audio/apps/voz-tts-1.ogg',
    mp3: '/assets/media/audio/apps/voz-tts-1.mp3',
  },
  {
    id: 'voz-tts-2',
    label: 'Estudo e Video',
    text: 'Ideal para aulas, tutoriais em vídeo e leitura rápida de documentos.',
    ogg: '/assets/media/audio/apps/voz-tts-2.ogg',
    mp3: '/assets/media/audio/apps/voz-tts-2.mp3',
  },
];

export function mount(root) {
  const ac = new AbortController();
  const { signal } = ac;

  let samples = FALLBACK_SAMPLES;
  let activeIdx = 0;
  let audio = null;

  const tabs = el('div', { class: 'btn-row mb-3' });
  const quote = el('p', { class: 'muted mb-3' }, '');
  const status = el('p', { class: 'muted mt-2', 'aria-live': 'polite' }, 'Pronto para ouvir a amostra de voz em português.');

  const stop = () => {
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  };

  const select = (idx) => {
    stop();
    activeIdx = idx;
    const item = samples[idx] || samples[0];
    quote.textContent = `"${item.text}"`;
    tabs.querySelectorAll('button').forEach((b, i) => {
      b.className = i === idx ? 'btn btn--primary btn--sm' : 'btn btn--secondary btn--sm';
      b.setAttribute('aria-pressed', String(i === idx));
    });
  };

  const play = () => {
    const item = samples[activeIdx] || samples[0];
    stop();
    audio = createAudioElement([item.ogg, item.mp3]);
    audio.addEventListener('playing', () => { status.textContent = `Reproduzindo: ${item.label}`; }, { signal });
    audio.addEventListener('ended', () => { status.textContent = 'Amostra concluída.'; }, { signal });
    emitSfx('click');
    emitAppEvent('voz-tts', 'play', item.id);
    audio.play().catch(() => {
      status.textContent = 'Áudio de demonstração aguardando geração em Wave 3B.';
    });
  };

  const buildTabs = () => {
    tabs.replaceChildren();
    samples.forEach((s, i) => {
      tabs.append(el('button', {
        type: 'button',
        class: i === 0 ? 'btn btn--primary btn--sm' : 'btn btn--secondary btn--sm',
        onclick: () => select(i),
      }, s.label));
    });
  };

  const actions = el('div', { class: 'btn-row' });
  actions.append(
    el('button', { type: 'button', class: 'btn btn--primary btn--sm', onclick: play }, 'Ouvir amostra'),
    el('button', { type: 'button', class: 'btn btn--secondary btn--sm', onclick: () => { stop(); status.textContent = 'Pausado.'; } }, 'Parar'),
    el('a', { class: 'btn btn--secondary btn--sm', href: 'https://tts.edvan.org/', target: '_blank', rel: 'noopener noreferrer' }, 'Abrir tts.edvan.org')
  );

  buildTabs();
  select(0);
  root.replaceChildren(tabs, quote, actions, status);

  fetch('/assets/media/audio/apps/apps-audio-manifest.json?v=45', { signal })
    .then((r) => (r.ok ? r.json() : null))
    .then((manifest) => {
      if (manifest && Array.isArray(manifest['voz-tts']) && manifest['voz-tts'].length) {
        samples = manifest['voz-tts'];
        buildTabs();
        select(0);
      }
    })
    .catch(() => {});

  return () => {
    ac.abort();
    stop();
    root.replaceChildren();
  };
}
