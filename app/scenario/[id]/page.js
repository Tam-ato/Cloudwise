import Link from "next/link";
import { notFound } from "next/navigation";
import { ObjectId } from "mongodb";
import { scenarios } from "@/lib/db";
import Report from "../../Report";

export default async function Scenario({ params }) {
  const { id } = await params;
  if (!ObjectId.isValid(id)) notFound();
  const scenario = await (await scenarios()).findOne({ _id: new ObjectId(id) });
  if (!scenario) notFound();
  return (
    <main>
      <p><Link href="/">New estimate</Link> | <Link href="/compare">Compare</Link></p>
      <Report scenario={scenario} />
    </main>
  );
}
