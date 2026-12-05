import { useEventListener } from "./use-event-listener";

// While `enabled` (there are unsaved changes), warn before the page is left:
// closing the tab or reloading shows the browser's own "Leave site?" box, clicking a link asks first.
export function useLeaveWarning(enabled: boolean, message = "You have unsaved changes. Leave without saving?") {
  useEventListener("beforeunload", (e) => e.preventDefault(), { enabled });

  useEventListener(
    "click",
    (e) => {
      const link = (e.target as Element | null)?.closest("a[href]");
      if (link && link.getAttribute("target") !== "_blank" && !confirm(message)) {
        e.preventDefault(); // capture phase: runs before Next.js's own link handler, so the page doesn't change
        e.stopPropagation();
      }
    },
    { target: "document", capture: true, enabled },
  );
}
