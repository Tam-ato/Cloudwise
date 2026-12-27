"use client";
import { RATES } from "@/lib/config";

export default function Extras({ costs }) {
  const cloud = Math.min(...["onDemand", "reserved", "paas", "saas"].map((k) => costs[k].total));
  const upfront = costs.onPrem.count * RATES.onPrem.hardware;
  const upkeep = costs.onPrem.count * RATES.onPrem.upkeep;
  const month = cloud > upkeep ? Math.floor(upfront / (cloud - upkeep)) + 1 : null;
  const max = Math.max(cloud * 36, upfront + upkeep * 36);
  const y = (value) => 150 - (value / max) * 140;

  return (
    <div>
      <h3>Break-even: on-premise vs cheapest cloud (36 months)</h3>
      <svg viewBox="0 0 360 155" width="100%">
        <line x1="0" y1={y(0)} x2="360" y2={y(cloud * 36)} stroke="#2456a6" strokeWidth="2" />
        <line x1="0" y1={y(upfront)} x2="360" y2={y(upfront + upkeep * 36)} stroke="#d97706" strokeWidth="2" />
        {month && month <= 36 && <line x1={month * 10} y1="0" x2={month * 10} y2="150" stroke="#888" strokeDasharray="4" />}
      </svg>
      <p>Blue: cloud. Orange: on-premise.{" "}
        {month && month <= 36 ? `On-premise becomes cheaper in month ${month}.`
          : "On-premise does not become cheaper within 36 months."}</p>
      <button type="button" onClick={() => window.print()}>Export PDF</button>
    </div>
  );
}
