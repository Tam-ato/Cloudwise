import { estimate } from "@/lib/calc";
import { recommend } from "@/lib/recommend";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const valid =
    Array.isArray(body?.traffic) && body.traffic.length === 24 &&
    [...body.traffic, body.users, body.storageGB, body.dataOutGB]
      .every((n) => Number.isFinite(n) && n >= 0);

  if (!valid) {
    return Response.json(
      { error: "Send 24 traffic values, users, storageGB and dataOutGB (0 or more)" },
      { status: 400 });
  }
  const costs = estimate(body);
  return Response.json({ ...costs, recommendation: recommend(body, costs) });
}

