export default function Elasticity({ name, data, price }) {
  const { instances, peak, breachHours } = data;
  const used = instances.reduce((a, b) => a + b, 0);
  const idle = peak * 24 - used;
  return (
    <div>
      <h3>{name}: scaling vs fixed at peak ({peak} instances)</h3>
      <div className="chart">
        {instances.map((n, hour) => (
          <div key={hour} className="slot" title={`Hour ${hour}: ${n} instances`}>
            <div className={breachHours.includes(hour) ? "bar breach" : "bar"}
              style={{ height: `${(n / peak) * 100}%` }}>{n}</div>
            <small>{hour}</small>
          </div>
        ))}
      </div>
      <p>Full height = fixed provisioning. Blue = autoscaling. Red = SLA breach.</p>
      <p>Waste with fixed: {((idle / (peak * 24)) * 100).toFixed(1)}% |
        Saved by scaling: ₹{(idle * price * 30).toLocaleString("en-IN")} a month |
        Breach hours: {breachHours.join(", ") || "none"}</p>
    </div>
  );
}
