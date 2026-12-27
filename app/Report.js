import Elasticity from "./Elasticity";
import Extras from "./Extras";
import { estimate } from "@/lib/calc";
import { recommend } from "@/lib/recommend";

export default function Report({ scenario }) {
  const costs = estimate(scenario.input);
  const advice = recommend(scenario.input, costs);
  const rows = [["onDemand", "IaaS on-demand"], ["reserved", "IaaS reserved"],
    ["paas", "PaaS"], ["saas", "SaaS"], ["onPrem", "On-premise"]];
  return (
    <section>
      <h2>{scenario.name}</h2>
      <p><b>{advice.service} on a {advice.deployment} cloud</b></p>
      <ul>{advice.reasons.map((r) => <li key={r}>{r}</li>)}</ul>
      <table>
        <thead><tr><th>Option</th><th>Compute</th><th>Storage</th><th>Transfer</th><th>Total</th></tr></thead>
        <tbody>
          {rows.map(([key, label]) => (
            <tr key={key}>
              <td>{label}</td>
              {["compute", "storage", "transfer", "total"].map((c) => (
                <td key={c}>₹{Math.round(costs[key][c]).toLocaleString("en-IN")}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Extras costs={costs} />
      <Elasticity name="IaaS on-demand" data={costs.onDemand} price={costs.onDemand.price} />
      <Elasticity name="PaaS" data={costs.paas} price={6} />
    </section>
  );
}

