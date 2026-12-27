export const RULES = [
  "Data must stay on campus and peak traffic is over 2.5x the average: Hybrid",
  "Data must stay on campus otherwise: Private",
  "Shared with other colleges (data may leave campus): Community",
  "Otherwise: Public",
  "OS-level control is needed: IaaS",
  "No OS control, data may leave campus, and SaaS costs no more than PaaS: SaaS",
  "Otherwise: PaaS",
];

export function recommend(input, costs) {
  const { traffic, onCampus, shared, needsOS } = input;
  const spiky = Math.max(...traffic) > 2.5 * (traffic.reduce((a, b) => a + b, 0) / 24);
  const d = onCampus ? (spiky ? 0 : 1) : shared ? 2 : 3;
  const s = needsOS ? 4 : !onCampus && costs.saas.total <= costs.paas.total ? 5 : 6;
  return {
    deployment: ["Hybrid", "Private", "Community", "Public"][d],
    service: ["IaaS", "SaaS", "PaaS"][s - 4],
    reasons: [RULES[d], RULES[s]],
  };
}


