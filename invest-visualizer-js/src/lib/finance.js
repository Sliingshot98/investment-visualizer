export function fvCompound({ principal, monthly, annualRate, years, compoundPerYear = 12 }) {
  const r = annualRate / 100;
  const n = years * compoundPerYear;
  const i = r / compoundPerYear; // periodic rate
  const fvP = principal * Math.pow(1 + i, n);
  const fvA = monthly * ((Math.pow(1 + i, n) - 1) / i);
  return fvP + fvA;
}

export function fvSimple({ principal, monthly, annualRate, years }) {
  const totalMonths = years * 12;
  const contributions = monthly * totalMonths;
  const interest = principal * (annualRate / 100) * years;
  return principal + contributions + interest;
}

export function buildSeriesCompound(cfg) {
  const { principal, monthly, annualRate, years, compoundPerYear = 12 } = cfg;
  const r = annualRate / 100;
  const i = r / compoundPerYear;
  const totalMonths = years * 12;
  let total = principal;
  const out = [{ month: 0, total, contributions: principal }];
  for (let m = 1; m <= totalMonths; m++) {
    total = total * (1 + i) + monthly; // compound then contribute
    out.push({ month: m, total, contributions: principal + monthly * m });
  }
  return out;
}

export function sanitizeNumber(v, fallback = 0) {
  const n = typeof v === 'number' ? v : Number(v.toString().replace(/[^0-9.\-]/g, ''));
  return Number.isFinite(n) ? n : fallback;
}
