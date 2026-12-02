import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface ExpandableCardTextProps {
  /** Render plain JSX/nodes when not using raw sanitized HTML. */
  children?: ReactNode;
  /** Optional sanitized HTML string (mirrors dangerouslySetInnerHTML). */
  html?: string;
  /** Paragraph typography/color classes preserved from the host card. */
  className?: string;
  /** Default clamped line count (3 or 4). Defaults to 3. */
  lines?: 3 | 4;
  /** Surface tone for "See More" toggle contrast. */
  tone?: "dark" | "light";
}

/**
 * Shared 3-4 line clamp + smart "See More" / "See Less" toggle for cards.
 * Only renders the interactive toggle when the paragraph actually overflows
 * its line clamp (or while currently expanded).
 */
export const ExpandableCardText = ({
  children,
  html,
  className = "",
  lines = 3,
  tone = "dark",
}: ExpandableCardTextProps) => {
  const [expanded, setExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const pRef = useRef<HTMLParagraphElement | null>(null);

  useLayoutEffect(() => {
    const el = pRef.current;
    if (!el) return;

    const measure = () => {
      if (!el) return;
      // Measure overflow accurately while clamped (or estimate cleanly via CSS clamp check)
      if (!expanded) {
        setIsOverflowing(el.scrollHeight > el.clientHeight + 1);
      }
    };

    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [expanded, children, html, lines]);

  const clampClass = expanded ? "is-expanded" : `arefin-card-clamp-${lines}`;
  const showToggle = isOverflowing || expanded;
  const toneClass = tone === "light" ? "is-light-surface" : "is-dark-surface";

  return (
    <div className="arefin-card-expand-wrap">
      {html !== undefined ? (
        <p
          ref={pRef}
          className={`${className} arefin-card-clamp ${clampClass}`.trim()}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <p
          ref={pRef}
          className={`${className} arefin-card-clamp ${clampClass}`.trim()}
        >
          {children}
        </p>
      )}
      {showToggle && (
        <button
          type="button"
          className={`arefin-card-toggle ${toneClass}`}
          aria-expanded={expanded}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setExpanded((v) => !v);
          }}
        >
          <span>{expanded ? "See Less" : "See More"}</span>
          <ChevronDown
            className={`arefin-card-toggle-icon ${expanded ? "is-open" : ""}`}
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
};

export default ExpandableCardText;
