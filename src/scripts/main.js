import { Viewer3D } from './skinViewer.js';
import { fetchPlayer, detectModel, getCapeUrl, skinUrl } from './api.js';

const SKINS = [
  { name: 'Notch', user: 'Notch' },
  { name: 'jeb_', user: 'jeb_' },
  { name: 'Technoblade', user: 'Technoblade' },
  { name: 'Grian', user: 'Grian' },
  { name: 'Dream', user: 'Dream' },
  { name: 'Steve', user: 'Steve' },
  { name: 'Alex', user: 'Alex' },
  { name: 'Dinnerbone', user: 'Dinnerbone' },
];

const $ = (s) => document.querySelector(s);
const el = {
  input: $('#input'),
  btn: $('#lookup-card'),
  preview: $('#preview-canvas'),
  name: $('#name'),
  cape: $('#cape'),
  status: $('#status'),
  spinner: $('#spinner'),
  gallery: $('#gallery'),
  search: $('#search'),
  anim: $('#anim'),
  spin: $('#spin'),
};

let main = null;
let gallery = [];
let cache = {};

function setStatus(msg, loading = false) {
  el.status.textContent = msg;
  el.spinner.classList.toggle('hidden', !loading);
}

async function lookup(name) {
  const q = name.trim();
  if (!q) return;

  el.preview.closest('.preview-panel').classList.add('loading');
  setStatus('Searching...', true);

  try {
    const player = await fetchPlayer(q);
    const uuid = player.raw_id || player.id;
    const display = player.username;
    const model = detectModel(player);
    const cape = getCapeUrl(player);
    const url = skinUrl(uuid);

    el.name.textContent = display;
    el.cape.textContent = cape ? 'Cape' : '';
    setStatus(display, false);

    if (main) main.destroy();
    main = new Viewer3D(el.preview);
    main.create(url, model, cape);
    main.spin(el.spin.checked);
    main.setAnim(el.anim.value);
    requestAnimationFrame(() => main.resize());
  } catch {
    setStatus('Not found');
    el.name.textContent = '\u2014';
    el.cape.textContent = '';
    if (main) { main.destroy(); main = null; }
  } finally {
    el.preview.closest('.preview-panel').classList.remove('loading');
  }
}

async function renderGallery(list) {
  el.gallery.innerHTML = '';
  gallery.forEach((v) => v.destroy());
  gallery = [];

  const results = await Promise.allSettled(
    list.map(async (s) => {
      if (!cache[s.user]) {
        try {
          const p = await fetchPlayer(s.user);
          cache[s.user] = {
            uuid: p.raw_id || p.id,
            url: skinUrl(p.raw_id || p.id),
            model: detectModel(p),
            cape: getCapeUrl(p),
          };
        } catch { return null; }
      }
      return { ...s, ...cache[s.user] };
    })
  );

  for (const r of results) {
    if (r.status !== 'fulfilled' || !r.value) continue;
    const s = r.value;
    const card = document.createElement('div');
    card.className = 'card';
    const cvs = document.createElement('canvas');
    cvs.width = 140;
    cvs.height = 180;
    const label = document.createElement('span');
    label.className = 'card-label';
    label.textContent = s.name;
    card.append(cvs, label);
    el.gallery.appendChild(card);

    const v = new Viewer3D(cvs);
    v.create(s.url, s.model, s.cape);
    v.spin(false);
    gallery.push(v);

    card.addEventListener('mouseenter', () => v.spin(true));
    card.addEventListener('mouseleave', () => v.spin(false));
    card.addEventListener('click', () => {
      el.input.value = s.user;
      lookup(s.user);
      el.search.value = '';
      renderGallery(SKINS);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  el.btn.addEventListener('click', () => lookup(el.input.value));
  el.input.addEventListener('keydown', (e) => { if (e.key === 'Enter') lookup(el.input.value); });
  el.anim.addEventListener('change', () => { if (main) main.setAnim(el.anim.value); });
  el.spin.addEventListener('change', () => { if (main) main.spin(el.spin.checked); });
  el.search.addEventListener('input', () => {
    const q = el.search.value.toLowerCase();
    renderGallery(SKINS.filter((s) => s.name.toLowerCase().includes(q) || s.user.toLowerCase().includes(q)));
  });
  window.addEventListener('resize', () => {
    if (main) main.resize();
    gallery.forEach((v) => v.resize());
  });
  renderGallery(SKINS);
});
