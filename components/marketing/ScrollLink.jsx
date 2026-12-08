"use client";

export default function ScrollLink({ targetId, className = "", onNavigate, children }) {
  const handleClick = () => {
    if (onNavigate) onNavigate();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  return (
    <button
      type="button"
      data-scroll-target={targetId}
      onClick={handleClick}
      className={className}
    >
      {children}
    </button>
  );
}
