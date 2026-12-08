const ROW_ONE = [
  { text: "Login page almost complete hai", tone: "pink" },
  { text: "Riya Wednesday tak finish karegi", tone: "purple" },
  { text: "Testing kal se start", tone: "green" },
  { text: "Friday launch confirm nahi hai", tone: "blue" },
  { text: "Payment module Razorpay pe", tone: "peach" },
];

const ROW_TWO = [
  { text: "Dashboard pe kaam chalu hai", tone: "green" },
  { text: "Aman testing start karega", tone: "blue" },
  { text: "Design review Thursday ko", tone: "pink" },
  { text: "Meeting ke baad task assign hoga", tone: "peach" },
  { text: "Sab decisions evidence ke saath", tone: "purple" },
];

const TONES = {
  pink: "bg-[#FDE3E7] text-[#8A3B4B]",
  purple: "bg-[#EDE6FB] text-[#5B3E8F]",
  green: "bg-[#E2F5E7] text-[#2F6B45]",
  blue: "bg-[#E1EFFA] text-[#2C5C82]",
  peach: "bg-[#FCEBD9] text-[#8A5326]",
};

function Row({ items, reverse = false }) {
  const track = [...items, ...items];
  return (
    <div className="marquee">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {track.map((item, index) => (
          <span
            key={`${item.text}-${index}`}
            aria-hidden={index >= items.length}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium ${TONES[item.tone]}`}
          >
            {item.text}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function PhraseTicker() {
  return (
    <section
      className="space-y-3 border-y border-white/70 bg-white/35 py-8 backdrop-blur-sm"
      aria-label="Example lines from real meetings"
    >
      <Row items={ROW_ONE} />
      <Row items={ROW_TWO} reverse />
    </section>
  );
}
