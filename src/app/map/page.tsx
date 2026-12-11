import { MapBrowser } from "@/components/MapBrowser";
import { PageHeader } from "@/components/PageHeader";
import { getDeals, getEateries } from "@/lib/data";
import { campusClockParts, requestTimeNow } from "@/lib/format";

export default async function MapPage() {
  const [eateries, deals] = await Promise.all([getEateries(), getDeals()]);
  const now = await requestTimeNow();
  const today = campusClockParts(now).day;

  return (
    <>
      <PageHeader
        title="SDSU Food Map"
        subtitle="Centered on the San Diego State campus — click any pin or filter by wait time, open hours, and dietary options."
      />

      <MapBrowser
        eateries={eateries}
        deals={deals}
        today={today}
        nowIso={now.toISOString()}
      />
    </>
  );
}
