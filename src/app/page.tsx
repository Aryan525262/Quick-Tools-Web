import ToolsDirectory from "@/components/ToolsDirectory";
import AdBanner from "@/components/AdBanner";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <ToolsDirectory />
      <AdBanner dataAdSlot="1122334455" dataAdFormat="horizontal" minHeight="min-h-[100px]" />
    </div>
  );
}