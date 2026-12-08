import type { Metadata } from "next";
import { getRuns } from "@/lib/runs";
import { RunHistory } from "@/components/run-history";

export const metadata: Metadata = {
    title: "Run History | Spire Run Tracker",
    description: "Browse your Slay the Spire 2 runs by character, Ascension level, and result.",
};

export default async function RunsPage() {
    const runs = await getRuns();

    await new Promise((resolve) => {
        setTimeout(resolve, 1000);
    });
    return (
        <main>
            <h1>Run history</h1>
            <RunHistory initialRuns={runs} />
        </main>
    );
}