import { getRuns } from "@/lib/runs";

import type { NextRequest } from "next/server";


export async function GET(request: NextRequest) {

  const result = request.nextUrl.searchParams.get("result");
  const allowedResults = ["win", "loss", "abandoned"];

  if (result !== null && !allowedResults.includes(result)) {
    return Response.json(
      { error: "result must be win, loss, or abandoned." },
      { status: 400 },
    );
  }

  try {
    const runs = await getRuns();

    const filteredRuns = result === null
      ? runs
      : runs.filter((run) => {
        return run.result === result;
      });

    return Response.json(filteredRuns);
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Run history could not be loaded." },
      { status: 500 },
    );
  }
}