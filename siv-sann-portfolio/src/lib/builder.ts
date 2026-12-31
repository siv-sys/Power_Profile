/**
 * Runs the arrow cursor and the "build" transition in one animation loop.
 *
 * Idle, four small arrows trail the main one. When a <Build> element scrolls into view, a free
 * arrow flies to it and traces its outline while the content fills in, then returns to the mouse.
 * If all four are busy, the outline draws itself, so content never waits for the cursor.
 */

/** Change these to taste. */
const TRAVEL = 180; // ms for an arrow to fly to an element
const TRACE_MIN = 420; // ms to trace a small element
const TRACE_MAX = 850; // ms to trace a large one
const STAGGER = 80; // ms between elements that appear together
const SIZE = { rest: 1, hover: 1.2, press: 0.85 }; // of the main arrow
const HELPER_SIZE = { trail: 0.9, build: 0.8 };
const INTRO_MS = 1050; // when the opening animation starts to clear

type Point = { x: number; y: number };
/** `el` is null for a worker that draws itself, like version 2's labelled cursors. */
type Layer = Point & { el: SVGElement | null; vx: number; vy: number; opacity: number; job: Job | null };
type Job = { root: HTMLElement; body: HTMLElement; line: SVGGeometryElement; start: number; travel: number; trace: number; from: Point | null };

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

let layers: Layer[] = [];
let arrow: SVGElement | null = null;
let jobs: Job[] = [];
let observer: IntersectionObserver | null = null;
const timers = new Map<Element, ReturnType<typeof setTimeout>>();

const mouse = { x: 0, y: 0, inside: false, typing: false, size: SIZE.rest };
let size = SIZE.rest;
let sizeSpeed = 0;
let pull = 0;
let frame = 0;
let last = 0;
let lastScroll = 0;

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function wake() {
  if (frame) return;
  last = performance.now();
  lastScroll = window.scrollY;
  frame = requestAnimationFrame(tick);
}

function finish(job: Job) {
  job.root.dataset.build = "done";
  job.body.style.clipPath = "";
  job.body.style.opacity = "";
  for (const l of layers) if (l.job === job) l.job = null;
}

/** Draws one frame of a job and returns where the tracing arrow should be. */
function drawJob(job: Job, now: number): Point {
  const t = now - job.start;
  const p = ease(clamp((t - job.travel) / job.trace, 0, 1));
  const box = job.line.ownerSVGElement!.getBoundingClientRect();
  const at = job.line.getPointAtLength(job.line.getTotalLength() * p);
  const head = { x: box.left + at.x, y: box.top + at.y };

  job.line.style.strokeDashoffset = String(1 - p);
  const fill = clamp((p - 0.15) / 0.85, 0, 1);
  job.body.style.opacity = String(clamp(fill * 2.5, 0, 1));
  job.body.style.clipPath = `inset(-60px -60px ${(1 - fill) * 100 - fill * 60}% -60px)`;

  if (t < job.travel && job.from) {
    const k = ease(t / job.travel);
    return { x: job.from.x + (head.x - job.from.x) * k, y: job.from.y + (head.y - job.from.y) * k };
  }
  return head;
}

function tick(now: number) {
  const dt = clamp(now - last, 1, 32) / 1000;
  last = now;

  const speed = (window.scrollY - lastScroll) / dt;
  lastScroll = window.scrollY;
  pull += (clamp(speed / 1800, -1, 1) * 18 - pull) * Math.min(1, dt * 14);

  sizeSpeed += ((mouse.size - size) * 420 - sizeSpeed * 24) * dt;
  size += sizeSpeed * dt;

  const heads = new Map<Job, Point>();
  for (const job of jobs) heads.set(job, drawJob(job, now));

  const shown = mouse.inside && !mouse.typing;
  let moving = Math.abs(pull) > 0.05 || Math.abs(mouse.size - size) > 0.002 || Math.abs(sizeSpeed) > 0.02;

  layers.forEach((l, i) => {
    const head = l.job && heads.get(l.job);
    if (!l.el) {
      if (head) Object.assign(l, head);
      return;
    }
    if (head) {
      l.x = head.x;
      l.y = head.y;
      l.vx = l.vy = 0;
    } else {
      const tx = mouse.x;
      const ty = mouse.y - pull * (i + 1) * 1.1;
      // Each helper follows a little later than the last, which draws the trail.
      const stiffness = 1500 - i * 370;
      const damping = 72 - i * 11;
      for (let step = 0; step < 2; step++) {
        l.vx += ((tx - l.x) * stiffness - l.vx * damping) * (dt / 2);
        l.vy += ((ty - l.y) * stiffness - l.vy * damping) * (dt / 2);
        l.x += l.vx * (dt / 2);
        l.y += l.vy * (dt / 2);
      }
      if (Math.abs(tx - l.x) + Math.abs(ty - l.y) + Math.abs(l.vx) + Math.abs(l.vy) > 0.2 && shown) moving = true;
    }
    const goal = head ? 1 : shown ? 0.6 : 0;
    l.opacity += (goal - l.opacity) * Math.min(1, dt * 16);
    if (Math.abs(goal - l.opacity) > 0.01) moving = true;
    l.el.style.opacity = l.opacity.toFixed(3);
    l.el.style.transform = `translate3d(${l.x.toFixed(2)}px, ${l.y.toFixed(2)}px, 0) scale(${head ? HELPER_SIZE.build : HELPER_SIZE.trail})`;
  });

  if (arrow) {
    arrow.style.opacity = shown ? "1" : "0";
    arrow.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) scale(${size.toFixed(3)})`;
  }

  jobs = jobs.filter((job) => {
    if (now - job.start < job.travel + job.trace && job.root.isConnected) return true;
    finish(job);
    return false;
  });

  frame = moving || jobs.length ? requestAnimationFrame(tick) : 0;
}

function build(root: HTMLElement) {
  const body = root.querySelector<HTMLElement>(":scope > .build-body");
  const line = root.querySelector<SVGGeometryElement>(":scope > .build-outline > .build-line");
  if (!body || !line || root.dataset.build !== "wait") return;

  const box = root.getBoundingClientRect();
  const worker = layers.find((l) => !l.job);
  // Without a mouse on the page, the arrow simply appears at the element's corner.
  const fly = !!worker && worker.opacity > 0.3;
  const job: Job = {
    root,
    body,
    line,
    start: performance.now(),
    travel: fly ? TRAVEL : 0,
    trace: clamp((box.width + box.height) * 0.75, TRACE_MIN, TRACE_MAX),
    from: fly ? { x: worker.x, y: worker.y } : null,
  };
  if (worker) worker.job = job;
  root.dataset.build = "run";
  jobs.push(job);
  wake();
}

/** Milliseconds until the opening animation starts to clear. */
function introLeft() {
  const intro = document.querySelector(".intro")?.getAnimations()[0];
  if (!intro) return 0;
  return Math.max(0, INTRO_MS - Number(intro.currentTime ?? 0));
}

/** Builds the element the first time it scrolls into view. Returns a cleanup function. */
export function observeBuild(root: HTMLElement) {
  if (still()) {
    root.dataset.build = "done";
    return () => {};
  }

  observer ??= new IntersectionObserver(
    (entries) => {
      const wait = introLeft();
      entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .forEach((e, i) => {
          observer?.unobserve(e.target);
          timers.set(e.target, setTimeout(() => build(e.target as HTMLElement), wait + Math.min(i, 7) * STAGGER));
        });
    },
    { threshold: 0.15 },
  );
  observer.observe(root);

  return () => {
    observer?.unobserve(root);
    clearTimeout(timers.get(root));
    timers.delete(root);
  };
}

export type Worker = Point & { opacity: number; readonly job: unknown };

/**
 * Lets cursors that someone else draws do the building. While a worker has a `job`, draw it at its
 * x and y. Otherwise write its position there, and set `opacity` to 0 if it can't be seen.
 */
export function mountWorkers(count: number): { workers: Worker[]; unmount: () => void } {
  const mine: Layer[] = Array.from({ length: count }, () => ({ el: null, x: 0, y: 0, vx: 0, vy: 0, opacity: 0, job: null }));
  layers = mine;
  return {
    workers: mine,
    unmount: () => {
      jobs.forEach(finish);
      jobs = [];
      if (layers === mine) layers = [];
    },
  };
}

/** Connects the drawn cursor to the loop and to the mouse. Returns a cleanup function. */
export function mountCursor(layerEls: SVGElement[], arrowEl: SVGElement) {
  if (still()) return () => {};
  const root = document.documentElement;
  layers = layerEls.map((el) => ({ el, x: 0, y: 0, vx: 0, vy: 0, opacity: 0, job: null }));
  arrow = arrowEl;
  let pressed = false;

  const inspect = (el: Element | null) => {
    mouse.typing = !!el?.closest("input, textarea");
    mouse.size = pressed ? SIZE.press : el?.closest("a, button, [data-cursor]") ? SIZE.hover : SIZE.rest;
    wake();
  };
  const hide = () => {
    mouse.inside = false;
    root.classList.remove("custom-cursor");
    wake();
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return hide();
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (!mouse.inside) {
      mouse.inside = true;
      root.classList.add("custom-cursor");
      for (const l of layers) if (!l.job) Object.assign(l, { x: e.clientX, y: e.clientY, vx: 0, vy: 0 });
    }
    inspect(e.target as Element);
  };
  const press = (e: PointerEvent) => {
    pressed = e.type === "pointerdown";
    if (mouse.inside) inspect(e.target as Element);
  };
  // The page moves under a still mouse, so look again at what is below it.
  const scroll = () => (mouse.inside ? inspect(document.elementFromPoint(mouse.x, mouse.y)) : wake());

  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", press);
  window.addEventListener("pointerup", press);
  window.addEventListener("scroll", scroll, { passive: true });
  root.addEventListener("pointerleave", hide);

  return () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerdown", press);
    window.removeEventListener("pointerup", press);
    window.removeEventListener("scroll", scroll);
    root.removeEventListener("pointerleave", hide);
    mouse.inside = false;
    root.classList.remove("custom-cursor");
    cancelAnimationFrame(frame);
    frame = 0;
    jobs.forEach(finish);
    jobs = [];
    layers = [];
    arrow = null;
  };
}
