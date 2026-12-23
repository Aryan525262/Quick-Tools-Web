import ToolsDirectory from "@/components/ToolsDirectory";
import AdBanner from "@/components/AdBanner";
import { AD_SLOTS } from "@/lib/ads";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <AdBanner
        dataAdSlot={AD_SLOTS.homeTop}
        dataAdFormat="horizontal"
        placement="Homepage top banner"
        minHeight="min-h-[90px] sm:min-h-[100px]"
      />
      <ToolsDirectory />
      <AdBanner
        dataAdSlot={AD_SLOTS.homeMultiplex}
        dataAdFormat="autorelaxed"
        placement="More tools and recommendations"
        minHeight="min-h-[250px]"
      />
    </div>
  );
}
