import { landing } from './landing.js';
import { clothes } from './clothes.js';

const $ = id => document.getElementById(id); let started = false;
function route() {
  const page = location.hash === '#clothes' ? 'clothes' : 'home';
  for (const id of ['home', 'clothes']) $(id).hidden = id !== page;
  if (page === 'clothes') clothes(); else if (!started) { started = true; landing(); }
  scrollTo(0, 0);
}
addEventListener('hashchange', route); route();
