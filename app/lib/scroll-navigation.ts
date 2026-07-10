import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Remove ScrollTriggers whose target nodes were unmounted during client navigation. */
export function killOrphanedScrollTriggers(): void {
  if (typeof document === "undefined") return;

  ScrollTrigger.getAll().forEach((trigger) => {
    const el = trigger.trigger;
    if (el instanceof Element && !document.body.contains(el)) {
      trigger.kill();
    }
  });
}

export function refreshScrollTriggersAfterNavigation(): void {
  killOrphanedScrollTriggers();
  ScrollTrigger.clearScrollMemory();
  ScrollTrigger.refresh();
}
