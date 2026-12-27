export const PARAMS = {
  targetUtilisation: 0.7,
  minInstances: 1,
  scaleUpDelayHours: 1,
  hoursPerMonth: 720,
  daysPerMonth: 30,
};

export const RATES = {
  vm: {
    small:  { price: 4,  capacity: 100 },
    medium: { price: 8,  capacity: 200 },
    large:  { price: 16, capacity: 400 },
  },
  reservedDiscount: 0.4,
  paas: { price: 6, capacity: 150 },
  saasPerUser: 150,
  onPrem: { hardware: 240000, months: 36, upkeep: 3000, capacity: 400 },
  storagePerGB: 2,
  transferPerGB: 5,
};
