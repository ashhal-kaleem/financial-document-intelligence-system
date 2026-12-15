import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-sm font-medium fam-sub">FDIS</p>
      <h1 className="text-2xl font-medium fam-ink">Page not found</h1>
      <p className="max-w-md text-sm leading-6 fam-sub">
        This page does not exist. Your documents and questions are in your
        workspace.
      </p>
      <Link
        href="/workspace"
        className="rounded-full bg-[#0C3B2E] px-5 py-2.5 text-sm font-medium text-white"
      >
        Go to workspace
      </Link>
    </main>
  );
}
