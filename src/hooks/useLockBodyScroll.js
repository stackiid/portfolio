import { useEffect } from "react";

// Use the active overlay as the keyboard boundary. A closed overlay is inert.
export default function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleTab(event) {
      if (event.key !== "Tab") return;
      const panel = document.querySelector('[aria-modal="true"]:not([inert])');
      if (!panel) return;
      const controls = [
        ...panel.querySelectorAll(
          'a[href], button:not(:disabled), iframe, [tabindex="0"]',
        ),
      ].filter((element) => element.getClientRects().length > 0);
      const first = controls[0];
      const last = controls.at(-1);
      if (!first) return;
      if (
        !panel.contains(document.activeElement) ||
        document.activeElement === (event.shiftKey ? first : last)
      ) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
    document.addEventListener("keydown", handleTab);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleTab);
    };
  }, [locked]);
}
