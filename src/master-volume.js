(() => {
'use strict';

const key = 'nnn.volume.v1';
let level = 3;
try {
  const saved = window.localStorage.getItem(key);
  if (saved !== null && /^[0-4]$/.test(saved)) level = Math.max(1, Number(saved));
} catch {}

window.NathGame.masterVolume = {
  get level() { return level; },
  setLevel(next) {
    if (!Number.isInteger(next) || next < 1 || next > 4) return level;
    level = next;
    try { window.localStorage.setItem(key, String(level)); } catch {}
    return level;
  },
  scale(value) { return Math.min(1, Math.max(0, value * level / 3)); }
};
})();
