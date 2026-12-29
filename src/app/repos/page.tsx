import type { Metadata } from "next";
import { getAllRepositories } from "@/lib/github";
import { CurtainReveal } from "@/components/dom/CurtainReveal";
import { ReposExplorer } from "@/components/dom/ReposExplorer";
import { ReposPageShell } from "@/components/dom/ReposPageShell";

export const metadata: Metadata = {
  title: "All Repositories — Shreyas Sengupta",
  description:
    "Complete index of public and private GitHub repositories by Shreyas Sengupta.",
};

export const dynamic = "force-dynamic";

export default async function ReposPage() {
  const { repos, includesPrivate, error } = await getAllRepositories();

  return (
    <ReposPageShell>
      <CurtainReveal
        totalCount={repos.length}
        includesPrivate={includesPrivate}
      />
      <ReposExplorer
        repos={repos}
        includesPrivate={includesPrivate}
        error={error}
      />
    </ReposPageShell>
  );
}
