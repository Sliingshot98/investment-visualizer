import { sanitizeNumber } from '../lib/finance.js'

export default function Controls({ value, onChange }){
  const set = (k) => (e) => {
    const raw = e.target.value
    const next = { ...value, [k]: k === 'mode' ? raw : sanitizeNumber(raw) }
    onChange(next)
  }

  return (
    <div className="card">
      <h2 className="h">Inputs</h2>
      <div className="row"><label>Starting balance</label><input inputMode="decimal" value={value.principal} onChange={set('principal')} placeholder="e.g., 1000"/></div>
      <div className="row"><label>Monthly contribution</label><input inputMode="decimal" value={value.monthly} onChange={set('monthly')} placeholder="e.g., 300"/></div>
      <div className="row"><label>Annual rate (APR, %)</label><input inputMode="decimal" value={value.annualRate} onChange={set('annualRate')} placeholder="e.g., 10"/></div>
      <div className="row"><label>Years</label><input inputMode="decimal" value={value.years} onChange={set('years')} placeholder="e.g., 20"/></div>
      <div className="row"><label>Mode</label>
        <select value={value.mode} onChange={set('mode')}>
          <option value="compound">Compound (monthly)</option>
          <option value="simple">Simple</option>
        </select>
      </div>
      <div className="footer">Tip: Try 0% APR to visualize pure savings.</div>
    </div>
  )
}
