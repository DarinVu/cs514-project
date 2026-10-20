import type { Metadata } from "next";
import { Card, CardTitle } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "About Us · SDSU Food" };

const DOWNLOADS = [
  {
    href: "/docs/technical-overview.pdf",
    title: "Technical Overview",
    description: "Design, implementation, and database concepts behind the app.",
  },
  {
    href: "/docs/overview-and-user-instructions.pdf",
    title: "Overview & User Instructions",
    description: "Product overview and a guide to using SDSU Food.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        subtitle="Who we are, what we're building, and the documentation behind it."
      />

      <div className="grid gap-4">
        <Card>
          <CardTitle>About us</CardTitle>
          {/* TODO: add about us. */}
          <div className="min-h-32 rounded-lg border border-dashed border-border" />
        </Card>

        <Card>
          <CardTitle>Downloads</CardTitle>
          <ul className="grid gap-3 sm:grid-cols-2">
            {DOWNLOADS.map(({ href, title, description }) => (
              <li key={href}>
                <a
                  href={href}
                  download
                  className="block rounded-lg border border-border p-4 transition-colors hover:bg-surface-muted"
                >
                  <span className="font-medium text-accent">{title} (PDF)</span>
                  <span className="mt-1 block text-sm text-muted">
                    {description}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardTitle>Summary of Work Without AI</CardTitle>
          {/* TODO: keep this updated as the project progresses. */}
          <div className="min-h-32 rounded-lg border border-dashed border-border" />
        </Card>
      </div>
    </>
  );
}
