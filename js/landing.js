// Landing page: a loading line draws the frame, then the mannequin zooms in, turns and settles into a flat view.
const LOOK = ['burgundy-shirt', 'light-blue-jeans', 'nike-air-force-1'];
const PATIENCE = 8000, FROM = { angle: -50, fov: 42, height: .5, pitch: 9 }, TO = { angle: 20, fov: .5, height: .9, pitch: 4 }, MOVE = 2400;
const $ = id => document.getElementById(id);
const ease = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2, mix = (a, b, t) => a + (b - a) * t;

export async function landing() {
  const hero = $('home'), bar = $('bar'), stage = $('stage'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // The line follows the real download, but never jumps: it moves towards the target a little each frame.
  let target = 4, shown = 0, full; const filled = new Promise(r => full = r);
  const draw = () => {
    shown = still ? target : Math.min(target, shown + Math.max(.35, (target - shown) * .07));
    bar.style.strokeDashoffset = 100 - shown;
    shown >= 100 ? full() : requestAnimationFrame(draw);
  };
  draw();

  // A still picture stands in when the browser can't show 3D, or while a slow connection is still fetching it.
  let man, early = false;
  const standIn = async () => {
    const img = Object.assign(new Image(), { src: 'img/mannequin-still.webp', alt: '' });
    await img.decode().catch(() => {}); return img;
  };
  const reveal = () => { hero.classList.remove('loading'); stage.classList.add('in'); hero.classList.add('said'); };
  const slow = setTimeout(async () => {
    early = true; const img = await standIn();
    if (!man && !stage.querySelector('img')) stage.append(img);
    target = 100; await filled; reveal();
  }, PATIENCE);
  const pose = t => {
    const k = ease(t);
    man.setAngle(mix(FROM.angle, TO.angle, k));
    // Narrowing the lens on a log scale keeps the flattening even to the eye.
    man.setCamera({ fov: Math.exp(mix(Math.log(FROM.fov), Math.log(TO.fov), k)), height: mix(FROM.height, TO.height, k), pitch: mix(FROM.pitch, TO.pitch, k) });
  };
  try {
    const { createMannequin } = await import('../mannequin/mannequin.js');
    const figure = await createMannequin(stage, { base: 'mannequin/', angle: FROM.angle });
    figure.onProgress(p => target = Math.max(target, Math.min(96, p * 96)));
    // Until it is dressed, the canvas stays hidden so that it can't show next to the still picture.
    const canvas = stage.querySelector('canvas'); canvas.hidden = true;
    await figure.wear(LOOK, { tuck: false });
    man = figure; pose(still || early ? 1 : 0); canvas.hidden = false;
    stage.querySelector('img')?.remove();
  } catch (e) {
    console.error(e); man = null;
    if (!stage.querySelector('img')) stage.replaceChildren(await standIn());
  }
  clearTimeout(slow);
  target = 100; await filled; await new Promise(r => setTimeout(r, 200));

  if (!man || still || early) return reveal();
  hero.classList.remove('loading'); stage.classList.add('in');
  const start = performance.now();
  const step = now => {
    const t = Math.min(1, (now - start) / MOVE); pose(t);
    if (t > .55) hero.classList.add('said');
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
