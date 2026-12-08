// 2. components
import SmoothScroll from "@/components/marketing/SmoothScroll";

export default function MarketingLayout({ children }) {
  return (
    <div className="marketing-shell min-h-screen overflow-x-hidden text-slateink">
      <SmoothScroll />
      {children}
    </div>
  );
}
