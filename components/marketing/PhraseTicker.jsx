const PHRASES = [
  "Riya Wednesday tak finish karegi",
  "login page almost done",
  "Friday launch confirm nahi hai",
  "testing kal se start",
  "payment module Razorpay pe",
];

export default function PhraseTicker() {
  const track = [...PHRASES, ...PHRASES];

  return (
    <div className="ticker py-5 border-y border-marketing-ink-line bg-marketing-ink-soft/60" aria-label="Example lines from real meetings">
      <div className="ticker-track">
        {track.map((phrase, i) => (
          <span
            key={`${phrase}-${i}`}
            className="ticker-item"
            aria-hidden={i >= PHRASES.length}
          >
            {phrase}
            <span className="ticker-dot" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
