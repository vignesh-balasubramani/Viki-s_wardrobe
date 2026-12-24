// Landing page: a loading line draws the frame, then the mannequin zooms in, turns and settles into a flat view.
const LOOK = ['burgundy-shirt', 'light-blue-jeans'];
const FROM = { angle: -50, fov: 42, height: .5, pitch: 9 }, TO = { angle: 20, fov: .5, height: .9, pitch: 4 }, MOVE = 2400;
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

  let man;
  const pose = t => {
    const k = ease(t);
    man.setAngle(mix(FROM.angle, TO.angle, k));
    // Narrowing the lens on a log scale keeps the flattening even to the eye.
    man.setCamera({ fov: Math.exp(mix(Math.log(FROM.fov), Math.log(TO.fov), k)), height: mix(FROM.height, TO.height, k), pitch: mix(FROM.pitch, TO.pitch, k) });
  };
  try {
    const { createMannequin } = await import('../mannequin/mannequin.js');
    man = await createMannequin(stage, { base: 'mannequin/', angle: FROM.angle });
    man.onProgress(p => target = Math.max(target, Math.min(96, p * 96)));
    await man.wear(LOOK, { tuck: false });
    pose(still ? 1 : 0);
  } catch (e) { console.error(e); man = null; }
  target = 100; await filled; await new Promise(r => setTimeout(r, 200));

  hero.classList.remove('loading');
  if (!man) return hero.classList.add('said');
  stage.classList.add('in');
  if (still) return hero.classList.add('said');
  const start = performance.now();
  const step = now => {
    const t = Math.min(1, (now - start) / MOVE); pose(t);
    if (t > .55) hero.classList.add('said');
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
