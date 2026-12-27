import Link from "next/link";
import { scenarios } from "@/lib/db";
import Report from "../Report";

export const dynamic = "force-dynamic";

export default async function Compare({ searchParams }) {
  const { a, b } = await searchParams;
  const list = await (await scenarios()).find().sort({ createdAt: -1 }).limit(50).toArray();
  const picked = [a, b].map((id) => list.find((s) => s._id.toString() === id));
  return (
    <main className="wide">
      <p><Link href="/">New estimate</Link></p>
      <h1>Compare scenarios</h1>
      <form>
        {["a", "b"].map((key, i) => (
          <label key={key}>Scenario {i + 1}
            <select name={key} defaultValue={[a, b][i]}>
              {list.map((s) => <option key={s._id.toString()} value={s._id.toString()}>{s.name}</option>)}
            </select>
          </label>
        ))}
        <button>Compare</button>
      </form>
      <div className="columns">
        {picked.map((s, i) => s && <Report key={i} scenario={s} />)}
      </div>
    </main>
  );
}
