"use client";
import { useEffect, useRef, useState } from "react";
import { RepairScene } from "./repair-scene";
import {
  storyFrame,
  storyPosition,
  type StationKind,
} from "@/lib/story-motion";

export type StageStation = { kind: StationKind; label: string };

/**
 * The sticky scene beside the story's chapters. It reads the chapters'
 * positions on scroll and writes the crew's pose as CSS custom properties,
 * so a frame costs one style write and no React render. React renders only
 * when the chapter changes.
 */
export function RepairStoryStage({
  stations,
}: {
  stations: readonly StageStation[];
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    const story = stage?.closest<HTMLElement>("[data-story]");
    const list = story?.querySelector<HTMLElement>("[data-story-chapters]");
    if (!stage || !story || !list) return;
    const chapters = Array.from(
      list.querySelectorAll<HTMLElement>("[data-story-chapter]"),
    );
    const kinds = stations.map((s) => s.kind);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let shown: number | undefined;
    let shownActive = -1;
    let shownStatus = "";

    // The reading line sits midway down the part of the screen the text
    // scrolls through: beside the stage, or below it when they are stacked.
    const measure = () => {
      const stageBox = stage.getBoundingClientRect();
      const listBox = list.getBoundingClientRect();
      const stacked =
        stageBox.left < listBox.right && stageBox.right > listBox.left;
      const top = Math.max(stacked ? stageBox.bottom : stageBox.top, 0);
      const line = top + (window.innerHeight - top) / 2;
      return storyPosition(
        chapters.map((c) => {
          const box = c.getBoundingClientRect();
          return { top: box.top, height: box.height };
        }),
        line,
      );
    };

    const render = (position: number) => {
      const next = storyFrame(position, kinds, motion.matches);
      for (const [name, value] of Object.entries(next.vars)) {
        stage.style.setProperty(name, value);
      }
      if (next.status !== shownStatus) {
        shownStatus = next.status;
        stage.dataset.status = next.status;
      }
      if (next.active !== shownActive) {
        shownActive = next.active;
        chapters.forEach((c, i) =>
          c.toggleAttribute("data-active", i === next.active),
        );
        story.dataset.ready = "true";
        setActive(next.active);
      }
    };

    // Ease towards the scroll position so wheel steps play as motion.
    const tick = () => {
      frame = 0;
      const storyBox = story.getBoundingClientRect();
      if (storyBox.bottom < 0 || storyBox.top > window.innerHeight) {
        // Out of view: do nothing, and snap into place on the way back.
        shown = undefined;
        return;
      }
      const target = measure();
      shown =
        shown === undefined || motion.matches
          ? target
          : shown + (target - shown) * 0.18;
      if (Math.abs(target - shown) < 0.0005) shown = target;
      render(shown);
      if (shown !== target) frame = requestAnimationFrame(tick);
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
      delete story.dataset.ready;
    };
  }, [stations]);

  const station = stations[active];
  const count = String(stations.length - 1).padStart(2, "0");
  return (
    <div
      className="story-stage"
      ref={stageRef}
      data-status="ready"
      aria-hidden="true"
    >
      <div className="story-stage-card">
        <RepairScene kinds={stations.map((s) => s.kind)} active={active} />
        <div className="story-hud">
          <span className="story-chip">
            {active > 0 && (
              <strong>
                {String(active).padStart(2, "0")}
                <span> / {count}</span>
              </strong>
            )}
            {station.label}
          </span>
          <span className="story-chip story-status">
            <i />
            <span data-label="ready">Ready when you are</span>
            <span data-label="arriving">On our way</span>
            <span data-label="repairing">Taking a closer look</span>
            <span data-label="fixed">Back to happy</span>
          </span>
        </div>
      </div>
      <div className="story-progress">
        {stations.map((s, i) => (
          <span
            key={s.kind}
            className={
              i < active ? "is-done" : i === active ? "is-current" : undefined
            }
          >
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}
