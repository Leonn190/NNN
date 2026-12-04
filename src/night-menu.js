(() => {
'use strict';

const scaleVolume = value => window.NathGame.masterVolume?.scale(value) ?? value;

function createNightMenu(config, { prepareShift, startShift, onEnter,
  canPlayCampaign = () => true, onSelectCampaign = () => {},
  onDeleteCampaign = () => {}, remainingGuards = () => 12,
  onPlayCinematic = () => {} }) {
  const $ = selector => document.querySelector(selector);
  const entry = $('#entry-screen');
  const entryButton = $('#enter-game');
  const title = $('#title-screen');
  const game = $('#game');
  const intro = $('#night-intro');
  const introTitle = $('#night-intro-title');
  const music = $('#menu-music');
  const titleContent = $('.title-content');
  const start = $('#start-game');
  const continuation = [
    { button: $('#continue-game'), label: $('#continue-game-label') },
    { button: $('#continue-game-2'), label: $('#continue-game-label-2') }
  ];
  const starsDisplay = $('#campaign-stars');
  const customButton = $('#open-custom');
  const extrasButton = $('#open-extras');
  const customScreen = $('#custom-night');
  const extrasScreen = $('#extras-menu');
  const commandsScreen = $('#commands-menu');
  const commandsButton = $('#open-commands');
  const closeCommands = $('#close-commands');
  const tutorialButton = $('#open-tutorial');
  const tutorialScreen = $('#tutorial-menu');
  const closeTutorial = $('#close-tutorial');
  const volumeButton = $('#menu-volume');
  const masterVolume = window.NathGame.masterVolume;
  const preview = $('#extras-preview');
  const previewImage = $('#extras-jumpscare-image');
  const previewSound = $('#extras-jumpscare-sound');
  const maxButton = $('#custom-max');
  const debugButton = $('#custom-debug');
  const powerScarceButton = $('#custom-power-scarce');
  const sanityScarceButton = $('#custom-sanity-scarce');
  const scoreDisplay = $('#custom-score');
  const recordDisplay = $('#custom-record');
  const fields = $('#custom-levels');
  const settings = config.controls.menuMusic;
  const { campaign, campaignMaxLevel, levels: [min, max], defaultLevel, ...defaults } = config.night;
  const store = window.NathGame.createCampaignStore();
  const inputs = new Map();
  let selectedId = null;
  let pendingShift;
  let musicFrame;
  let glitchTimer;
  let lastGlitchArt;
  let previewToken = 0;
  let previewTimer;
  let previewRequest;
  let previewObjectUrl;
  let debug = false;
  let powerScarce = false, sanityScarce = false;
  let presetStep = 0;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');

  const levelDisplays = new Map();
  const characters = { ...config.characters, palhaca: config.threats.clown,
    smores: config.threats.smores, shadow: config.shadow };
  for (const [id, image] of Object.entries(config.controls.customPortraits)) {
    const { name } = characters[id];
    const card = document.createElement('div');
    const portrait = document.createElement('img');
    const nameElement = document.createElement('span');
    const input = document.createElement('input');
    const arrows = document.createElement('div');
    const levelDisplay = document.createElement('output');
    card.className = 'custom-character';
    card.setAttribute('role', 'group');
    card.setAttribute('aria-label', name);
    portrait.src = './public/' + image;
    portrait.alt = name;
    portrait.draggable = false;
    nameElement.className = 'custom-character-name';
    nameElement.textContent = name;
    input.type = 'hidden';
    input.name = id;
    input.value = String(defaultLevel);
    arrows.className = 'custom-level-controls';
    levelDisplay.setAttribute('aria-live', 'polite');
    levelDisplay.setAttribute('aria-label', 'Nível: ' + name);
    for (const [delta, symbol, action] of [[1, '▲', 'Aumentar'], [-1, '▼', 'Diminuir']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = symbol;
      button.setAttribute('aria-label', action + ' nível: ' + name);
      button.addEventListener('click', () => {
        input.value = String(min + (Number(input.value) - min + delta + max - min + 1) % (max - min + 1));
        presetStep = 0;
        updateMaxButton();
      });
      arrows.append(button);
      if (delta === 1) arrows.append(levelDisplay);
    }
    card.append(portrait, nameElement, input, arrows);
    fields.append(card);
    inputs.set(id, input);
    levelDisplays.set(id, levelDisplay);
  }

  const totalPossiblePoints = max * inputs.size + 2;
  const selectedPoints = () => [...inputs.values()].reduce((total, input) => total + Number(input.value), 0)
    + Number(powerScarce) + Number(sanityScarce);
  function updateMaxButton() {
    inputs.forEach((input, id) => {
      levelDisplays.get(id).value = Number(input.value) === max ? 'MAX' : input.value;
    });
    powerScarceButton.setAttribute('aria-pressed', String(powerScarce));
    sanityScarceButton.setAttribute('aria-pressed', String(sanityScarce));
    const allMax = [...inputs.values()].every(input => Number(input.value) === max) && powerScarce && sanityScarce;
    maxButton.setAttribute('aria-pressed', String(allMax));
    maxButton.textContent = ['TODAS NÍVEL 5', 'MAX NIGHT', 'ZERAR TODAS'][presetStep];
    scoreDisplay.textContent = `PONTOS: ${debug ? 0 : selectedPoints()}/${totalPossiblePoints}`
      + (debug ? ' · DEBUG NÃO PONTUA' : '');
    recordDisplay.textContent = `RECORDE: ${store.customRecord()}/${totalPossiblePoints}`;
  }
  updateMaxButton();

  function renderStars() {
    const bits = store.stars();
    customButton.hidden = extrasButton.hidden = !(bits & 1);
    starsDisplay.hidden = bits === 0;
    starsDisplay.querySelectorAll('[data-star]').forEach(star => {
      star.hidden = !(bits & Number(star.dataset.star));
    });
    starsDisplay.setAttribute('aria-label', [bits & 1 ? 'Nove noites concluídas' : '',
      bits & 2 ? 'Campanha vencida com guardas restantes' : '',
      bits & 4 ? 'Custom Night MAX vencida' : ''].filter(Boolean).join('; '));
  }

  function stopPreview({ resumeMusic = true } = {}) {
    previewToken++;
    clearTimeout(previewTimer);
    previewRequest?.abort();
    previewRequest = undefined;
    previewSound.pause();
    previewSound.removeAttribute('src');
    previewSound.load();
    previewImage.removeAttribute('src');
    previewImage.onload = null;
    previewImage.onerror = null;
    if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
    previewObjectUrl = undefined;
    delete title.dataset.defeat;
    delete title.dataset.scare;
    preview.hidden = true;
    if (resumeMusic && !title.hidden && !title.inert && music.paused) music.play().catch(() => {});
  }

  function showScare(file) {
    stopPreview({ resumeMusic: false });
    const token = previewToken;
    const timing = config.controls.jumpscare;
    const isShadow = file === 'shadow.gif';
    const isBottomClown = file === 'palhaca-baixo.gif';
    const sound = isShadow ? 'shadow.ogg'
      : file.startsWith('palhaca-') ? 'palhaca.ogg' : 'scream.wav';
    const source = './public/images/jumpscares/' + file;
    preview.hidden = false;
    preview.dataset.scene = isBottomClown ? 'closet' : 'office';
    title.dataset.scare = isShadow ? 'shadow' : isBottomClown ? 'clown-bottom' : 'default';
    title.dataset.defeat = 'blackout';
    preview.focus({ preventScroll: true });
    music.pause();
    previewSound.src = './public/audio/jumpscares/' + sound;
    previewSound.volume = scaleVolume(timing.volume);
    previewSound.currentTime = 0;
    previewSound.play().catch(() => {});

    const request = previewRequest = new AbortController();
    let loaded = false;
    let failed = false;
    previewImage.onload = () => { if (token === previewToken) loaded = true; };
    previewImage.onerror = () => { if (token === previewToken) failed = true; };
    fetch(source, { signal: request.signal }).then(response => {
      if (!response.ok) throw new Error('Imagem indisponível');
      return response.blob();
    }).then(blob => {
      if (token !== previewToken) return;
      previewObjectUrl = URL.createObjectURL(blob);
      previewImage.src = previewObjectUrl;
    }).catch(() => {
      if (token !== previewToken) return;
      previewImage.src = source + '?extras=' + token;
    }).finally(() => {
      if (previewRequest === request) previewRequest = undefined;
    });

    const deadline = performance.now() + timing.blackoutMs + timing.imageLoadWaitMs;
    function flash() {
      if (token !== previewToken) return;
      title.dataset.defeat = 'flash';
      previewImage.removeAttribute('src');
      previewTimer = setTimeout(() => {
        if (token !== previewToken) return;
        stopPreview();
        $('#extras-list button').focus({ preventScroll: true });
      }, Math.max(timing.flashMs, 650));
    }
    function reveal() {
      if (token !== previewToken) return;
      if (!loaded && !failed && performance.now() < deadline) {
        previewTimer = setTimeout(reveal, 30);
        return;
      }
      if (!loaded) return flash();
      title.dataset.defeat = 'scare';
      const cycle = isShadow ? config.shadow.jumpscareMs
        : isBottomClown ? timing.clownBottomCycleMs : timing.cycleMs;
      previewTimer = setTimeout(flash, cycle + timing.finalHoldMs + 180);
    }
    previewTimer = setTimeout(reveal, timing.blackoutMs);
  }

  function showSubmenu(mode, focus) {
    stopPreview();
    if (mode) title.dataset.submenu = mode;
    else delete title.dataset.submenu;
    customScreen.hidden = mode !== 'custom';
    extrasScreen.hidden = mode !== 'extras';
    commandsScreen.hidden = mode !== 'commands';
    if (tutorialScreen) tutorialScreen.hidden = mode !== 'tutorial';
    titleContent.querySelector('.title-actions').inert = Boolean(mode);
    updateGlitches();
    focus?.focus();
  }

  function updateGlitches() {
    clearTimeout(glitchTimer);
    delete title.dataset.glitch;
    delete title.dataset.doubleGlitch;
    title.toggleAttribute('data-page-hidden', Boolean(document.hidden));
    if (title.hidden || title.inert || document.hidden || reducedMotion?.matches) return;
    const random = window.crypto.getRandomValues(new Uint16Array(4));
    glitchTimer = setTimeout(() => {
      lastGlitchArt = lastGlitchArt === undefined ? random[0] % 3 : (lastGlitchArt + 1 + random[0] % 2) % 3;
      const double = random[1] < 16384;
      const duration = (double ? 410 : 230) + random[2] / 65535 * 165;
      title.style.setProperty('--glitch-duration', duration + 'ms');
      title.toggleAttribute('data-double-glitch', double);
      title.dataset.glitch = String(lastGlitchArt);
      glitchTimer = setTimeout(updateGlitches, duration);
    }, 4800 + random[3] / 65535 * 10500);
  }

  function fadeMusic() {
    musicFrame = undefined;
    if (title.hidden || title.inert || music.paused) return;
    const progress = Math.min(1, Math.max(0, (music.currentTime - settings.startSeconds) / settings.fadeSeconds));
    music.volume = scaleVolume(settings.initialVolume + (settings.volume - settings.initialVolume) * progress);
    if (progress < 1) musicFrame = requestAnimationFrame(fadeMusic);
  }
  function startMusicFade() {
    if (musicFrame === undefined && music.volume !== scaleVolume(settings.volume)) fadeMusic();
  }
  function cancelMusicFade() {
    if (musicFrame !== undefined) cancelAnimationFrame(musicFrame);
    musicFrame = undefined;
  }

  function show() {
    const slots = store.all();
    continuation.forEach(({ button, label }, index) => {
      const slot = slots[index];
      button.hidden = !slot;
      if (!slot) return;
      label.textContent = 'Campanha ' + (index + 1) + ' · Noite ' + (slot.completed + 1);
    });
    renderStars();
    title.hidden = false;
    title.inert = false;
    showSubmenu(null, slots.length ? continuation[0].button : start);
    music.currentTime = settings.startSeconds;
    music.volume = scaleVolume(settings.initialVolume);
    cancelMusicFade();
    music.play().catch(() => {});
  }

  function play(shift, { newspaper = false } = {}) {
    if (pendingShift) return;
    pendingShift = shift;
    introTitle.textContent = shift.label;
    title.inert = true;
    game.inert = true;
    stopPreview();
    updateGlitches();
    cancelMusicFade();
    music.pause();
    intro.dataset.phase = newspaper ? 'newspaper' : 'cover';
    intro.hidden = false;
  }

  function playCampaign(number, options = {}, id = selectedId) {
    const slot = store.get(id);
    if (!slot || !Number.isInteger(number) || number < 1 || number > slot.completed + 1) return;
    if (selectedId !== id) {
      onSelectCampaign(id);
      selectedId = id;
    }
    if (!canPlayCampaign()) return;
    const night = campaign[number - 1];
    if (!night) return;
    const { levels, ...rules } = night;
    play({ campaignId: id, number, label: 'NOITE ' + number,
      levels, rules: { ...defaults, ...rules, maxLevel: campaignMaxLevel } }, options);
  }

  function restartCampaign() {
    if (pendingShift) return;
    if (store.all().length === 2) {
      const victim = store.eviction();
      const index = store.all().findIndex(slot => slot.id === victim.id) + 1;
      if (!window.confirm('Limite de duas campanhas. Criar outra vai apagar a Campanha '
          + index + ' (Noite ' + (victim.completed + 1) + ') e suas notas. Continuar?')) return;
    }
    const { slot, removed } = store.create();
    if (removed) onDeleteCampaign(removed.id);
    selectedId = null;
    playCampaign(1, { newspaper: true }, slot.id);
  }

  function recordWin(number, shift) {
    const id = shift?.campaignId ?? selectedId;
    const result = store.advance(id, number);
    if (!result) return null;
    if (result.closed) {
      store.awardCampaign(remainingGuards());
      onDeleteCampaign(id);
      if (selectedId === id) selectedId = null;
      renderStars();
    }
    return result;
  }

  function playCustom(levels, { powerScarce = false, sanityScarce = false, debug = false } = {}) {
    if (!(store.stars() & 1)) return;
    const customMax = Object.values(levels).every(level => level === max) && powerScarce && sanityScarce;
    const points = Object.values(levels).reduce((sum, level) => sum + level, 0) + Number(powerScarce) + Number(sanityScarce);
    play({ label: customMax ? 'NOITE 10 (MAX NIGHT)' : 'CUSTOM NIGHT', levels,
      rules: { ...defaults, powerScarce, sanityScarce }, debug, customMax,
      customPoints: debug ? 0 : points });
  }

  function playMaxNight() {
    playCustom(Object.fromEntries([...inputs.keys()].map(id => [id, max])),
      { powerScarce: true, sanityScarce: true });
  }

  function recordCustomWin(shift) {
    if (!shift || shift.debug) return;
    store.recordCustomPoints(shift.customPoints ?? 0);
    if (shift.customMax) store.awardMaxNight();
    renderStars();
    updateMaxButton();
  }

  introTitle.addEventListener('animationend', event => {
    if (event.animationName !== 'night-card' || intro.dataset.phase !== 'card') return;
    title.hidden = true;
    title.inert = false;
    prepareShift(pendingShift);
    intro.dataset.phase = 'reveal';
  });
  intro.addEventListener('animationend', event => {
    if (event.target !== intro) return;
    const phase = intro.dataset.phase;
    if ((phase === 'newspaper' && event.animationName === 'night-intro')
        || (phase === 'cover' && event.animationName === 'night-cover')) intro.dataset.phase = 'card';
    else if (phase === 'reveal' && event.animationName === 'night-reveal') {
      intro.hidden = true;
      delete intro.dataset.phase;
      pendingShift = undefined;
      startShift();
    }
  });

  function renderVolumeSetting() {
    if (!volumeButton || !masterVolume) return;
    volumeButton.setAttribute('aria-label', 'Volume: ' + masterVolume.level + ' de 4');
    volumeButton.querySelectorAll('i').forEach((bar, index) => {
      bar.classList.toggle('is-lit', index < masterVolume.level);
    });
  }

  renderVolumeSetting();
  volumeButton?.addEventListener('click', () => {
    if (!masterVolume) return;
    masterVolume.setLevel(masterVolume.level % 4 + 1);
    renderVolumeSetting();
    cancelMusicFade();
    fadeMusic();
  });
  tutorialButton?.addEventListener('click', () => showSubmenu('tutorial', closeTutorial));
  closeTutorial?.addEventListener('click', () => showSubmenu(null, tutorialButton));

  function enter() {
    entry.hidden = true;
    show();
    onEnter();
  }
  start.addEventListener('click', restartCampaign);
  continuation.forEach(({ button }, index) => button.addEventListener('click', () => {
    const slot = store.all()[index];
    if (slot) playCampaign(slot.completed + 1, {}, slot.id);
  }));
  customButton.addEventListener('click', () => {
    if (!(store.stars() & 1)) return;
    updateMaxButton();
    showSubmenu('custom', fields.querySelector('button'));
  });
  extrasButton.addEventListener('click', () => {
    if (store.stars() & 1) showSubmenu('extras', $('#extras-list button'));
  });
  $('#close-custom').addEventListener('click', () => showSubmenu(null, customButton));
  $('#close-extras').addEventListener('click', () => showSubmenu(null, extrasButton));
  commandsButton.addEventListener('click', () => {
    if ((store.stars() & 1) && !extrasScreen.hidden) showSubmenu('commands', closeCommands);
  });
  closeCommands.addEventListener('click', () => showSubmenu('extras', commandsButton));
  maxButton.addEventListener('click', () => {
    const target = [5, max, 0][presetStep];
    inputs.forEach(select => { select.value = String(target); });
    powerScarce = sanityScarce = target === max;
    presetStep = (presetStep + 1) % 3;
    updateMaxButton();
  });
  powerScarceButton.addEventListener('click', () => {
    powerScarce = !powerScarce; presetStep = 0; updateMaxButton();
  });
  sanityScarceButton.addEventListener('click', () => {
    sanityScarce = !sanityScarce; presetStep = 0; updateMaxButton();
  });
  debugButton.addEventListener('click', () => {
    debug = !debug;
    debugButton.setAttribute('aria-pressed', String(debug));
    debugButton.textContent = debug ? 'Debug ativado' : 'Debug desativado';
    updateMaxButton();
  });
  $('#custom-form').addEventListener('submit', event => {
    event.preventDefault();
    const levels = Object.fromEntries([...inputs].map(([id, select]) => [id, Number(select.value)]));
    playCustom(levels, { powerScarce, sanityScarce, debug });
  });

  $('#extras-list').addEventListener('click', event => {
    const cinematic = event.target.closest('button[data-cinematic]');
    if (cinematic && ['credits', 'death'].includes(cinematic.dataset.cinematic)) {
      stopPreview({ resumeMusic: false });
      music.pause();
      onPlayCinematic(cinematic.dataset.cinematic, () => {
        if (!title.hidden && !title.inert) music.play().catch(() => {});
        cinematic.focus({ preventScroll: true });
      });
      return;
    }
    const button = event.target.closest('button[data-scare]');
    if (!button) return;
    const file = button.dataset.scare;
    const allowed = ['original.gif', 'gotica.gif', 'yandere.gif', 'maid.gif',
      'platinada.gif', 'palhaca-direita.gif', 'palhaca-baixo.gif', 'shadow.gif'];
    if (!allowed.includes(file)) return;
    showScare(file);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || title.hidden || title.inert) return;
    if (!preview.hidden) { stopPreview(); $('#extras-list button').focus(); }
    else if (!customScreen.hidden) showSubmenu(null, customButton);
    else if (!commandsScreen.hidden) showSubmenu('extras', commandsButton);
    else if (!extrasScreen.hidden) showSubmenu(null, extrasButton);
    else if (tutorialScreen && !tutorialScreen.hidden) showSubmenu(null, tutorialButton);
  });
  // Hidden menu shortcuts: L + N + 1–9 or C. Never run inside a shift or a submenu.
  const heldKeys = new Set();
  document.addEventListener('keydown', event => {
    if (title.hidden || title.inert || !entry.hidden || title.dataset.submenu || pendingShift
        || event.ctrlKey || event.altKey || event.metaKey || event.target?.isContentEditable
        || event.target?.closest?.('input,textarea,select')) return;
    const key = event.key.toLowerCase();
    heldKeys.add(key);
    if (event.repeat || !heldKeys.has('l') || !heldKeys.has('n')) return;
    const target = [...heldKeys].find(value => /^[1-9c]$/.test(value));
    if (!target) return;
    event.preventDefault();
    heldKeys.clear();
    if (target === 'c') {
      if (window.confirm('Desbloquear Custom Night e Extras, registrando a primeira estrela?')) {
        store.awardFirstStar();
        renderStars();
      }
      return;
    }
    const number = Number(target);
    const primary = store.all()[0];
    if (!window.confirm('Alterar a Campanha 1 para a Noite ' + number + '? '
        + (primary ? 'O progresso dessa campanha será alterado.' : 'Uma campanha será criada.')
        + ' As notas existentes serão preservadas.')) return;
    const slot = primary ?? store.create().slot;
    store.setNight(slot.id, number);
    show();
  });
  document.addEventListener('keyup', event => heldKeys.delete(event.key.toLowerCase()));
  window.addEventListener('blur', () => heldKeys.clear());
  entryButton.disabled = false;
  music.addEventListener('playing', startMusicFade);
  music.addEventListener('waiting', cancelMusicFade);
  music.addEventListener('pause', cancelMusicFade);
  document.addEventListener('visibilitychange', updateGlitches);
  reducedMotion?.addEventListener('change', updateGlitches);
  entryButton.addEventListener('click', enter, { once: true });

  return { show, play, playCampaign, playMaxNight, recordWin, recordCustomWin, restartCampaign,
    hasCampaign: id => Boolean(store.get(id)) };
}

window.NathGame.createNightMenu = createNightMenu;
})();