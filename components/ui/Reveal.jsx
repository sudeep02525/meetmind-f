// 6. utils
import { cn } from "@/utils/cn";

const DELAY_CLASSES = {
  100: "[animation-delay:100ms]",
  200: "[animation-delay:200ms]",
  300: "[animation-delay:300ms]",
};

/**
 * Reveals its children as they scroll into view.
 * Pure CSS (scroll-driven animations) — no hooks, so content is never hidden
 * if JS is slow or fails to hydrate.
 */
export default function Reveal({ children, delay = 0, className = "", as: Tag = "div" }) {
  return (
    <Tag className={cn("reveal", DELAY_CLASSES[delay] || "", className)}>
      {children}
    </Tag>
  );
}
