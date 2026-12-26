const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const pic = (id, side, className) => el('img', { src: `img/clothes/${id}-${side}.webp`, alt: '', className, loading: 'lazy', decoding: 'async' });
const TYPES = { All: null, 'T-shirts': ['tee'], Polos: ['polo'], Shirts: ['shirt'], 'Knits and sweats': ['knit', 'roll', 'zipneck', 'hoodie'], 'Jackets and layers': ['overshirt', 'vest', 'jacket', 'blazer', 'coat'], Pants: ['trousers', 'jeans'], Shoes: ['sneakers', 'shoes', 'boots'], Belts: ['belt'] };
const ORDER = Object.values(TYPES).flat().filter(Boolean);
let garments;

export async function clothes() {
  if (garments) return;
  garments = await (await fetch('mannequin/garments.json')).json();
  garments.sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind) || a.name.localeCompare(b.name)); show('All');
}
function show(type) {
  const of = t => garments.filter(g => !TYPES[t] || TYPES[t].includes(g.kind));
  $('filters').replaceChildren(...Object.keys(TYPES).map(t => {
    const b = el('button', { type: 'button', onclick: () => { show(t); $('filters').querySelector('[aria-pressed=true]').focus(); } }, t, el('span', { textContent: of(t).length }));
    b.setAttribute('aria-pressed', t === type); return b;
  }));
  $('grid').replaceChildren(...of(type).map(g => {
    const b = el('button', { type: 'button', className: 'item' }, el('span', {}, pic(g.id, 'front', 'f'), pic(g.id, 'back', 'b')), el('span', { textContent: g.name }));
    b.setAttribute('aria-label', g.name + ', show the back'); b.setAttribute('aria-pressed', false);
    b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); return b;
  }));
}
