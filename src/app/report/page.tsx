import { Card, CardTitle } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { ReportForm } from "@/components/ReportForm";
import { getEateries, getRecentReports, getUsers } from "@/lib/data";
import { BUSYNESS_LABEL, requestTimeNow, timeAgo } from "@/lib/format";
import { getSession } from "@/lib/session";

export default async function ReportPage({
  searchParams,
}: PageProps<"/report">) {
  const { eatery } = await searchParams;
  const now = await requestTimeNow();
  const [eateries, recent, users, session] = await Promise.all([
    getEateries(),
    getRecentReports(6),
    getUsers(),
    getSession(),
  ]);

  return (
    <>
      <PageHeader
        title="Report a wait"
        subtitle="Thirty seconds of your time keeps the whole campus out of a twenty-minute line."
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_18rem]">
        <ReportForm
          eateries={eateries}
          signedIn={session !== null}
          initialEateryId={typeof eatery === "string" ? eatery : undefined}
        />

        <Card>
          <CardTitle>Latest reports</CardTitle>
          <ul className="space-y-3">
            {recent.map((report) => {
              const place = eateries.find((e) => e.id === report.eateryId);
              const author = users.find((u) => u.id === report.userId);
              return (
                <li key={report.id} className="text-sm">
                  <p className="font-medium">{place?.name ?? report.eateryId}</p>
                  <p className="text-xs text-muted">
                    {BUSYNESS_LABEL[report.busyness]} · {report.waitMinutes} min ·{" "}
                    {report.userName ?? author?.name ?? "Someone"} · {timeAgo(report.reportedAt, now)}
                  </p>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </>
  );
}
