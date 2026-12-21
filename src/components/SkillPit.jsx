"use client";

import { useImperativeHandle, useRef } from "react";
import Matter from "matter-js";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { useExperience } from "@/components/Experience";
import Window from "@/components/Window";

const { Bodies, Body, Composite, Constraint, Engine, Query } = Matter;
const WALL = 200;

/**
 * Skills as text blocks that drop into a pit, to be dragged and thrown. Picking
 * one up reports it through `onPick`; `ref.current.jump(group)` makes a group
 * leap. They stay real buttons, and wrap in rows when less motion is preferred.
 */
export default function SkillPit({ ref, stacks, picked, onPick }) {
  const root = useRef(null);
  const pit = useRef(null);
  const jump = useRef(null);
  const { ready } = useExperience();
  useImperativeHandle(ref, () => ({ jump: (group) => jump.current?.(group) }), []);

  useGSAP(
    () => {
      if (!ready) return;
      gsap.matchMedia().add(MOTION, () => {
        const box = pit.current;
        const items = [...box.querySelectorAll("[data-body]")];
        let world = null;

        const build = () => {
          const width = box.clientWidth;
          const height = box.clientHeight;
          const engine = Engine.create();
          engine.gravity.y = 1.1;

          const bodies = items.map((el, i) => {
            const w = el.offsetWidth;
            const h = el.offsetHeight;
            const span = Math.max(1, width - w);
            const body = Bodies.rectangle(
              w / 2 + ((i * 0.618) % 1) * span,
              -h - i * 95,
              w,
              h,
              {
                restitution: 0.3,
                friction: 0.25,
                frictionAir: 0.012,
                angle: (((i * 0.37) % 1) - 0.5) * 0.7,
              }
            );
            return { el, body, w, h };
          });

          const wall = { isStatic: true, friction: 0.4 };
          Composite.add(engine.world, [
            ...bodies.map((b) => b.body),
            Bodies.rectangle(width / 2, height + WALL / 2, width + WALL * 4, WALL, wall),
            Bodies.rectangle(-WALL / 2, height / 2 - 2000, WALL, height + 5000, wall),
            Bodies.rectangle(width + WALL / 2, height / 2 - 2000, WALL, height + 5000, wall),
          ]);
          return { engine, bodies, width, height, grip: null };
        };

        const paint = () => {
          world.bodies.forEach(({ el, body, w, h }) => {
            el.style.transform = `translate(${body.position.x - w / 2}px, ${
              body.position.y - h / 2
            }px) rotate(${body.angle}rad)`;
          });
        };

        const tick = (time, delta) => {
          Engine.update(world.engine, Math.min(delta, 1000 / 60));
          paint();
        };

        const start = () => {
          box.classList.add("is-live"); // first: it sets the pit's height
          world = build();
          paint();
        };

        start();

        // Runs only while the pit is on screen, so blocks drop as you arrive.
        const watcher = new IntersectionObserver(
          ([entry]) =>
            entry.isIntersecting ? gsap.ticker.add(tick) : gsap.ticker.remove(tick),
          { threshold: 0.15 }
        );
        watcher.observe(box);

        /* drag and throw */
        const pointIn = (event) => {
          const r = box.getBoundingClientRect();
          return { x: event.clientX - r.left, y: event.clientY - r.top };
        };
        const onDown = (event) => {
          if (event.button !== 0) return;
          const point = pointIn(event);
          const [body] = Query.point(world.bodies.map((b) => b.body), point);
          if (!body) return;
          onPick(world.bodies.find((one) => one.body === body).el.dataset.name);
          world.grip = Constraint.create({
            pointA: point,
            bodyB: body,
            pointB: { x: point.x - body.position.x, y: point.y - body.position.y },
            length: 0,
            stiffness: 0.12,
            damping: 0.08,
          });
          Composite.add(world.engine.world, world.grip);
          box.setPointerCapture(event.pointerId);
          box.classList.add("is-dragging");
        };
        const onMove = (event) => {
          const point = pointIn(event);
          if (world.grip) {
            world.grip.pointA = {
              x: gsap.utils.clamp(0, world.width, point.x),
              y: Math.min(point.y, world.height),
            };
          } else if (event.pointerType === "mouse") {
            // brushing past nudges the bars
            world.bodies.forEach(({ body }) => {
              const dx = body.position.x - point.x;
              const dy = body.position.y - point.y;
              const near = 90 - Math.hypot(dx, dy);
              if (near > 0) {
                Body.setVelocity(body, {
                  x: body.velocity.x + (dx / 90) * 1.4,
                  y: body.velocity.y - near * 0.02,
                });
              }
            });
          }
        };
        const onUp = () => {
          if (world.grip) Composite.remove(world.engine.world, world.grip);
          world.grip = null;
          box.classList.remove("is-dragging");
        };

        jump.current = (group) => {
          world.bodies.forEach(({ el, body }, i) => {
            if (el.dataset.group !== group) return;
            Body.setVelocity(body, { x: ((i % 3) - 1) * 5, y: -17 - (i % 4) * 2 });
            Body.setAngularVelocity(body, ((i % 5) - 2) * 0.06);
          });
        };

        let timer;
        let lastWidth = box.clientWidth;
        const onResize = () => {
          clearTimeout(timer);
          timer = setTimeout(() => {
            if (box.clientWidth === lastWidth) return; // phone address bar
            lastWidth = box.clientWidth;
            Engine.clear(world.engine);
            start();
          }, 200);
        };

        box.addEventListener("pointerdown", onDown);
        box.addEventListener("pointermove", onMove);
        box.addEventListener("pointerup", onUp);
        box.addEventListener("pointercancel", onUp);
        window.addEventListener("resize", onResize);

        return () => {
          clearTimeout(timer);
          watcher.disconnect();
          gsap.ticker.remove(tick);
          Engine.clear(world.engine);
          box.classList.remove("is-live", "is-dragging");
          items.forEach((el) => el.style.removeProperty("transform"));
          box.removeEventListener("pointerdown", onDown);
          box.removeEventListener("pointermove", onMove);
          box.removeEventListener("pointerup", onUp);
          box.removeEventListener("pointercancel", onUp);
          window.removeEventListener("resize", onResize);
          jump.current = null;
        };
      });
    },
    { scope: root, dependencies: [ready, onPick] }
  );

  return (
    <div ref={root}>
      <Window title="my tools" className="[&>.window-title]:z-10">
        <ul ref={pit} className="pit" data-gestures aria-label="Skills">
          {stacks.flatMap(({ title, tone, skills }) =>
            skills.map(([name]) => (
              <li
                key={name}
                data-body
                data-group={title}
                data-name={name}
                className={`pill ${tone} ${picked === name ? "is-picked" : ""}`}
              >
                <button type="button" aria-pressed={picked === name} onClick={() => onPick(name)}>
                  {name}
                </button>
              </li>
            ))
          )}
        </ul>
      </Window>
    </div>
  );
}
