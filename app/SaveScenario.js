"use client";
import { useState } from "react";
import Link from "next/link";

export default function SaveScenario({ form }) {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [error, setError] = useState("");

  async function save() {
    setError("");
    const input = { ...form, traffic: form.traffic.split(",").filter((v) => v.trim()).map(Number),
      users: Number(form.users), storageGB: Number(form.storageGB), dataOutGB: Number(form.dataOutGB) };
    const res = await fetch("/api/scenarios", { method: "POST", body: JSON.stringify({ name, input }) });
    const data = await res.json().catch(() => ({ error: "Could not save" }));
    if (res.ok) setId(data.id);
    else setError(data.error);
  }

  return (
    <div>
      <label>Scenario name
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <button type="button" onClick={save}>Save</button>
      {id && <p>Saved. <Link href={`/scenario/${id}`}>Open shareable link</Link></p>}
      {error && <p className="error">{error}</p>}
    </div>
  );
}
