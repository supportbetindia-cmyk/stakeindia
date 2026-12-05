import { useEffect, useEffectEvent } from "react";

type Options = {
  target?: "window" | "document";
  enabled?: boolean; // listen only while true (e.g. while a menu is open)
  capture?: boolean;
  passive?: boolean;
};

// Adds a window/document event listener and removes it again on cleanup.
// The handler always sees the latest props/state, without re-attaching the listener on every render.
export function useEventListener<K extends keyof WindowEventMap>(
  type: K,
  handler: (event: WindowEventMap[K]) => void,
  { target = "window", enabled = true, capture = false, passive }: Options = {},
) {
  const onEvent = useEffectEvent(handler);

  useEffect(() => {
    if (!enabled) return;
    const el = target === "document" ? document : window;
    const listener = (event: Event) => onEvent(event as WindowEventMap[K]);
    el.addEventListener(type, listener, { capture, passive });
    return () => el.removeEventListener(type, listener, { capture });
  }, [type, target, enabled, capture, passive]);
}
