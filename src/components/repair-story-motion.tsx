"use client";
import { useEffect, useRef, type ReactNode } from "react";
import {
  SCENE_WIDTH,
  roomFrame,
  roomProgress,
  type StationKind,
} from "@/lib/story-motion";

type Room = {
  room: HTMLElement;
  /** Takes the pose; `art`, the drawing inside it, is what's measured. */
  scene: HTMLElement;
  art: Element;
  kind: StationKind;
  /** Which side of the scene faces the screen edge the crew walks from. */
  outer: "left" | "right";
  shown?: number;
  status: string;
  visible: boolean;
};

/**
 * Plays each panel's scene as it scrolls past. The panels themselves are
 * server-rendered; this only writes each scene's pose as CSS custom
 * properties, so a frame costs a few style writes and no React render.
 */
export function RepairStoryMotion({ children }: { children: ReactNode }) {
  const storyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;
    const rooms: Room[] = [];
    for (const room of story.querySelectorAll<HTMLElement>("[data-room]")) {
      const scene = room.querySelector<HTMLElement>("[data-room-scene]");
      const art = scene?.querySelector("svg");
      if (!scene || !art) continue;
      rooms.push({
        room,
        scene,
        art,
        kind: room.dataset.room as StationKind,
        outer: scene.dataset.outer === "right" ? "right" : "left",
        status: room.dataset.status ?? "",
        visible: false,
      });
    }
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Progress is measured in the part of the screen below the sticky header.
    const header = document.querySelector<HTMLElement>(".header");
    let frame = 0;

    const tick = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const width = document.documentElement.clientWidth;
      // Read every box before writing any style, so layout runs once.
      const inset = Math.max(header?.getBoundingClientRect().bottom ?? 0, 0);
      const boxes = rooms.map((r) => r.art.getBoundingClientRect());
      // On phones the empty sky above a drawing is trimmed by a negative
      // margin; leave it out so progress follows the drawing itself.
      const trims = rooms.map(
        (r) => Math.max(-parseFloat(getComputedStyle(r.art).marginTop), 0) || 0,
      );
      let settling = false;
      rooms.forEach((r, i) => {
        const box = boxes[i];
        const top = box.top + trims[i];
        const visible = box.bottom > -viewport * 0.25 && top < viewport * 1.25;
        if (visible !== r.visible) {
          r.visible = visible;
          r.room.toggleAttribute("data-visible", visible);
        }
        if (!visible || box.width === 0) {
          r.shown = undefined;
          return;
        }
        const target = roomProgress(
          top,
          box.height - trims[i],
          viewport,
          inset,
        );
        // Ease towards the scroll position so wheel steps play as motion.
        r.shown =
          r.shown === undefined || motion.matches
            ? target
            : r.shown + (target - r.shown) * 0.2;
        if (Math.abs(target - r.shown) < 0.0005) r.shown = target;
        else settling = true;
        const gap = r.outer === "left" ? box.left : width - box.right;
        const edge = Math.max(gap, 0) / (box.width / SCENE_WIDTH);
        const next = roomFrame(r.kind, r.shown, {
          edge,
          reducedMotion: motion.matches,
        });
        for (const [name, value] of Object.entries(next.vars)) {
          r.scene.style.setProperty(name, value);
        }
        if (next.status !== r.status) {
          r.status = next.status;
          r.room.dataset.status = next.status;
        }
      });
      if (settling) frame = requestAnimationFrame(tick);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section className="story" ref={storyRef}>
      {children}
    </section>
  );
}
