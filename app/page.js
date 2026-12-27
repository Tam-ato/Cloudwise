"use client";
import { useState } from "react";
import Link from "next/link";
import Elasticity from "./Elasticity";
import Elasticity from "./Elasticity";

const TEMPLATES = {
  "College ERP": "5,5,5,5,5,10,20,60,150,300,320,280,200,260,300,240,160,90,60,40,30,20,10,5",
  "Food delivery": "20,10,5,5,5,10,30,60,90,100,150,300,420,350,180,120,130,200,350,450,400,250,100,50",
};

export default function Home() {
  const [form, setForm] = useState({ users: 100, storageGB: 10, dataOutGB: 20,
    traffic: TEMPLATES["College ERP"], needsOS: false, onCampus: false, shared: false });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const set = (key, value) => setForm({ ...form, [key]: value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    setResult(null);
    const traffic = form.traffic.split(",").filter((v) => v.trim()).map(Number);
    const res = await fetch("/api/estimate", {
      method: "POST",
      body: JSON.stringify({ ...form, traffic, users: Number(form.users),
        storageGB: Number(form.storageGB), dataOutGB: Number(form.dataOutGB) }),
    });
    const data = await res.json();
    if (res.ok) setResult(data);
    else setError(data.error);
  }

  const number = (key, label) => (
    <label>{label}
      <input type="number" min="0" required value={form[key]}
        onChange={(e) => set(key, e.target.value)} />
    </label>
  );
  const check = (key, label) => (
    <label className="check">
      <input type="checkbox" checked={form[key]}
        onChange={(e) => set(key, e.target.checked)} /> {label}
    </label>
  );
  const rows = [["onDemand", "IaaS on-demand"], ["reserved", "IaaS reserved"],
    ["paas", "PaaS"], ["saas", "SaaS"], ["onPrem", "On-premise"]];

  return (
    <main>
      <h1>CloudWise</h1>
      <p><Link href="/how-we-decide">How we decide</Link></p>
      <form onSubmit={submit}>
        {number("users", "Users")}
        {number("storageGB", "Storage (GB)")}
        {number("dataOutGB", "Data out per month (GB)")}
        <label>Traffic template
          <select onChange={(e) => set("traffic", TEMPLATES[e.target.value])}>
            {Object.keys(TEMPLATES).map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>Requests per second, 24 values (hour 0 to 23)
          <textarea rows="3" value={form.traffic}
            onChange={(e) => set("traffic", e.target.value)} />
        </label>
        {check("needsOS", "I need OS-level control")}
        {check("onCampus", "Data must stay on campus")}
        {check("shared", "Shared with other colleges")}
        <button>Estimate</button>
      </form>
      {error && <p className="error">{error}</p>}
      {result && (
        <section>
          <h2>Use {result.recommendation.service} on a {result.recommendation.deployment} cloud</h2>
          <ul>{result.recommendation.reasons.map((r) => <li key={r}>{r}</li>)}</ul>
          <table>
            <thead><tr><th>Option</th><th>Compute</th><th>Storage</th><th>Transfer</th><th>Total / month</th></tr></thead>
            <tbody>
              {rows.map(([key, name]) => (
                <tr key={key}>
                  <td>{name}</td>
                  {["compute", "storage", "transfer", "total"].map((c) => (
                    <td key={c}>₹{result[key][c].toLocaleString("en-IN", { maximumFractionDigits: 2 })}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <Elasticity name="IaaS on-demand" data={result.onDemand} price={result.onDemand.price} />
          <Elasticity name="PaaS" data={result.paas} price={6} />
          <Elasticity name="IaaS on-demand" data={result.onDemand} price={result.onDemand.price} />
          <Elasticity name="PaaS" data={result.paas} price={6} />
        </section>
      )}
    </main>
  );
}


