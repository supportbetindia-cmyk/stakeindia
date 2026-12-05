import { useEventListener } from "./use-event-listener";


export function useScrollProgress(onProgress: (progress: number) => void) {
  const report = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    onProgress(max > 0 ? window.scrollY / max : 0);
  };
  useEventListener("scroll", report, { passive: true });
  useEventListener("resize", report);
}
