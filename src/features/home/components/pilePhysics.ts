import { clamp } from "@/shared/lib/dom";

/**
 * Drops the question bubbles into the box with real physics.
 * Returns a function that stops everything. `onThrow` fires when a bubble is dragged, not tapped.
 */
export function startPile(
  { Engine, Bodies, Body, Composite, Constraint }: typeof import("matter-js"),
  pile: HTMLElement,
  onThrow: (thrown: boolean) => void,
) {
  const asks = [...pile.querySelectorAll<HTMLElement>(".ask")];
  const stop = new AbortController();
  const { signal } = stop;
  pile.classList.add("phys");

  const engine = Engine.create({ enableSleeping: false });
  engine.gravity.y = 1.25;
  let bodies: Matter.Body[] = [];
  let W = 0, H = 0, visible = true;
  let grab: { c: Matter.Constraint; p: { x: number; y: number } } | null = null;

  const build = () => {
    W = pile.clientWidth;
    H = pile.clientHeight;
    Composite.clear(engine.world, false);
    grab = null;
    const o = { isStatic: true, friction: 0.6 };
    const walls = [
      Bodies.rectangle(W / 2, H + 100, W * 3, 200, o),
      Bodies.rectangle(-100, H / 2 - 1500, 200, H + 4000, o),
      Bodies.rectangle(W + 100, H / 2 - 1500, 200, H + 4000, o),
    ];
    bodies = asks.map((el, i) => {
      const w = el.offsetWidth, h = el.offsetHeight;
      const x = clamp(W * ((i * 0.37 + 0.2) % 1), w / 2 + 10, W - w / 2 - 10);
      return Bodies.rectangle(x, -120 - i * 130, w, h, {
        chamfer: { radius: h / 2 - 1 },
        restitution: 0.42,
        friction: 0.25,
        frictionAir: 0.012,
        angle: (i % 2 ? 1 : -1) * (0.15 + i * 0.04),
      });
    });
    Composite.add(engine.world, [...walls, ...bodies]);
  };

  const paint = () =>
    bodies.forEach((b, i) => {
      const el = asks[i];
      el.style.transform = `translate(${b.position.x - el.offsetWidth / 2}px,${b.position.y - el.offsetHeight / 2}px) rotate(${b.angle}rad)`;
    });

  const STEP = 1000 / 60;
  let last = 0, acc = 0, running = true, frame = 0;
  const loop = (t: number) => {
    if (!visible) { running = false; return; }
    acc = Math.min(acc + (t - (last || t)), 60);
    last = t;
    while (acc >= STEP) {
      bodies.forEach((b) => Body.setAngularVelocity(b, b.angularVelocity * 0.94 - Math.sin(b.angle) * 0.014));
      Engine.update(engine, STEP);
      acc -= STEP;
    }
    /* keep anything flung out of bounds in play */
    bodies.forEach((b) => {
      if (b.position.y > H + 80 || b.position.x < -80 || b.position.x > W + 80) {
        Body.setPosition(b, { x: W / 2, y: -100 });
        Body.setVelocity(b, { x: 0, y: 0 });
      }
    });
    paint();
    frame = requestAnimationFrame(loop);
  };

  const point = (e: PointerEvent) => {
    const r = pile.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const release = () => {
    if (grab) Composite.remove(engine.world, grab.c);
    grab = null;
  };

  asks.forEach((el, i) => {
    el.addEventListener("pointerdown", (e) => {
      onThrow(false);
      release();
      const p = point(e), b = bodies[i];
      const c = Constraint.create({
        pointA: p,
        bodyB: b,
        pointB: { x: p.x - b.position.x, y: p.y - b.position.y },
        length: 0.01,
        stiffness: 0.12,
        damping: 0.08,
      });
      grab = { c, p };
      Composite.add(engine.world, c);
      el.setPointerCapture(e.pointerId);
    }, { signal });
    el.addEventListener("pointermove", (e) => {
      if (!grab) return;
      const p = point(e);
      grab.c.pointA = { x: clamp(p.x, 10, W - 10), y: clamp(p.y, 10, H - 10) };
      if (Math.hypot(p.x - grab.p.x, p.y - grab.p.y) > 8) onThrow(true);
    }, { signal });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"] as const) el.addEventListener(type, release, { signal });
    el.addEventListener("keydown", () => onThrow(false), { signal });
  });

  build();
  frame = requestAnimationFrame(loop);

  const seen = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !running) {
      running = true;
      last = 0;
      frame = requestAnimationFrame(loop);
    }
  });
  seen.observe(pile);

  let wait: ReturnType<typeof setTimeout> | undefined;
  addEventListener("resize", () => {
    clearTimeout(wait);
    wait = setTimeout(() => {
      if (Math.abs(pile.clientWidth - W) > 40 && !document.querySelector("dialog[open]")) build();
    }, 250);
  }, { signal });

  return () => {
    stop.abort();
    clearTimeout(wait);
    cancelAnimationFrame(frame);
    seen.disconnect();
    Composite.clear(engine.world, false);
    Engine.clear(engine);
    pile.classList.remove("phys");
    asks.forEach((el) => { el.style.transform = ""; });
  };
}
