"use client";

export default function Tooltip({ content, children }) {
  if (!content) return children;
  return (
    <span className="group relative inline-flex items-center">
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2.5 py-1 text-xs text-white shadow-md group-hover:block"
      >
        {content}
      </span>
    </span>
  );
}
