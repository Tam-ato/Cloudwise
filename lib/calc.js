import { PARAMS, RATES } from "./config";

// How many instances each hour needs
function needed(traffic, capacity) {
  return traffic.map((rps) =>
    Math.max(PARAMS.minInstances,
      Math.ceil(rps / (capacity * PARAMS.targetUtilisation))));
}

// Hours where the instances already running can't cope
function breaches(traffic, need, capacity) {
  return traffic.flatMap((rps, h) => {
    const previous = need[(h + 23) % 24];
    const serving = Math.min(need[h], previous); // new ones aren't ready
    return rps > serving * capacity ? [h] : [];
  });
}

function scaling(traffic, { price, capacity }) {
  const need = needed(traffic, capacity);
  const hours = need.reduce((a, b) => a + b, 0);
  return {
    compute: hours * PARAMS.daysPerMonth * price,
    instances: need,
    peak: Math.max(...need),
    breachHours: breaches(traffic, need, capacity),
  };
}

export function estimate({ traffic, users, storageGB, dataOutGB }) {
  const extras = {
    storage: storageGB * RATES.storagePerGB,
    transfer: dataOutGB * RATES.transferPerGB,
  };
    const round = (n) => Math.round(n * 100) / 100;
  const withTotal = (o) => ({ ...o, compute: round(o.compute),
    total: round(o.compute + o.storage + o.transfer) });

  const sizes = Object.entries(RATES.vm).map(([size, vm]) => ({
    size, ...vm, ...scaling(traffic, vm),
  }));
  const reservedCost = (s) =>
    s.peak * s.price * (1 - RATES.reservedDiscount) * PARAMS.hoursPerMonth;

  const onDemand = [...sizes].sort((a, b) => a.compute - b.compute)[0];
  const reserved = [...sizes].sort((a, b) => reservedCost(a) - reservedCost(b))[0];

  const servers = Math.max(...needed(traffic, RATES.onPrem.capacity));
  const { hardware, months, upkeep } = RATES.onPrem;

  return {
    onDemand: withTotal({ ...onDemand, ...extras }),
    reserved: withTotal({ size: reserved.size, count: reserved.peak,
      compute: reservedCost(reserved), ...extras }),
    paas: withTotal({ ...scaling(traffic, RATES.paas), ...extras }),
    saas: withTotal({ compute: users * RATES.saasPerUser, storage: 0, transfer: 0 }),
    onPrem: withTotal({ count: servers,
      compute: servers * (hardware / months + upkeep), storage: 0, transfer: 0 }),
  };
}