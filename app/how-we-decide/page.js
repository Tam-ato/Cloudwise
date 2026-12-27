import Link from "next/link";
import { RULES } from "@/lib/recommend";

export default function HowWeDecide() {
  return (
    <main>
      <h1>How we decide</h1>
      <p>For each model, the first matching rule wins.</p>
      <ol>{RULES.map((r) => <li key={r}>{r}</li>)}</ol>
      <Link href="/">Back</Link>
    </main>
  );
}
