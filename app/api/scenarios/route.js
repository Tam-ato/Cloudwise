import { scenarios } from "@/lib/db";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const name = String(body?.name ?? "").trim().slice(0, 60);
  const input = body?.input;
  const valid = name && Array.isArray(input?.traffic) && input.traffic.length === 24 &&
    [...input.traffic, input.users, input.storageGB, input.dataOutGB]
      .every((n) => Number.isFinite(n) && n >= 0);
  if (!valid) {
    return Response.json({ error: "Enter a name and a valid workload" }, { status: 400 });
  }
  const { insertedId } = await (await scenarios()).insertOne({ name, input, createdAt: new Date() });
  return Response.json({ id: insertedId.toString() }, { status: 201 });
}
