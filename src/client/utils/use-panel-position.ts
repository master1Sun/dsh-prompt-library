import { useLayoutEffect, useState, type RefObject } from "react";
import { positionPanel, type PanelViewport } from "./panel-position.js";

/** Keep a body-portal panel attached to its trigger through layout and keyboard changes. */
export function usePanelPosition(
  open: boolean,
  trigger: RefObject<HTMLElement>,
  width: number,
  height: number,
): PanelViewport | null {
  const [position, setPosition] = useState<PanelViewport | null>(null);
  useLayoutEffect(() => {
    const anchor = trigger.current;
    if (!open || !anchor) {
      setPosition(null);
      return;
    }
    let frame = 0;
    const viewport = window.visualViewport;
    const update = () => {
      frame = 0;
      const next = positionPanel(anchor.getBoundingClientRect(), {
        left: viewport?.offsetLeft ?? 0,
        top: viewport?.offsetTop ?? 0,
        width: viewport?.width ?? document.documentElement.clientWidth,
        height: viewport?.height ?? window.innerHeight,
      }, width, height);
      setPosition((previous) => previous
        && previous.left === next.left && previous.top === next.top
        && previous.width === next.width && previous.height === next.height ? previous : next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // A sidebar resizing a composer ancestor moves the trigger without a window resize.
    const observer = new ResizeObserver(schedule);
    for (let element: HTMLElement | null = anchor; element; element = element.parentElement) {
      observer.observe(element);
    }
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, true);
    viewport?.addEventListener("resize", schedule);
    viewport?.addEventListener("scroll", schedule);
    update();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, true);
      viewport?.removeEventListener("resize", schedule);
      viewport?.removeEventListener("scroll", schedule);
    };
  }, [open, trigger, width, height]);
  return position;
}
