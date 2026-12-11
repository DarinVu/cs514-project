"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOutAction } from "@/app/actions";

const LINKS = [
  { href: "/", label: "Discover" },
  { href: "/map", label: "Map" },
  { href: "/report", label: "Report" },
  { href: "/analytics", label: "Analytics" },
  { href: "/friends", label: "Friends" },
  { href: "/about", label: "About" },
] as const;

/** `user` comes from the session cookie, read by the root layout. */
export function NavBar({ user }: { user: { name: string } | null }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-surface/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-5xl items-center gap-2 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="mr-auto flex items-center gap-2 whitespace-nowrap font-semibold"
        >
          <span
            aria-hidden
            className="grid size-8 place-items-center rounded-lg bg-accent text-accent-contrast"
          >
            🌮
          </span>
          <span className="hidden sm:inline">SDSU Food</span>
        </Link>

        <ul className="flex items-center gap-1">
          {LINKS.map(({ href, label }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-2.5 py-1.5 text-sm transition-colors sm:px-3 ${
                    active
                      ? "bg-accent-soft text-accent"
                      : "text-muted hover:bg-surface-muted hover:text-foreground"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
          {user ? (
            <li className="ml-1 flex items-center gap-2">
              <span className="hidden text-sm text-muted md:inline">
                {user.name}
              </span>
              <form action={signOutAction}>
                <button
                  type="submit"
                  className="whitespace-nowrap rounded-lg border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:text-foreground"
                >
                  Sign out
                </button>
              </form>
            </li>
          ) : (
            <li>
              <Link
                href="/login"
                className="ml-1 whitespace-nowrap rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-accent-contrast transition-opacity hover:opacity-90"
              >
                Sign in
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
