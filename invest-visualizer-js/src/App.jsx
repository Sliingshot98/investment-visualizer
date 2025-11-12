import { useMemo, useState } from 'react'
import Controls from './components/Controls.jsx'
import GrowthChart from './components/GrowthChart.jsx'
import { buildSeriesCompound, fvCompound, fvSimple } from './lib/finance.js'

export default function App(){
  const [cfg, setCfg] = useState({ principal: 1000, monthly: 300, annualRate: 10, years: 20, mode: 'compound' })

  const series = useMemo(() => {
    if (cfg.mode === 'compound') return buildSeriesCompound(cfg)
    const totalMonths = cfg.years * 12
    const out = [{ month: 0, total: cfg.principal, contributions: cfg.principal }]
    for (let m=1;m<=totalMonths;m++){
      const contributions = cfg.principal + cfg.monthly * m
      const total = contributions
      out.push({ month:m, total, contributions })
    }
    return out
  }, [cfg])

  const labels = useMemo(() => series.map(p => (p.month % 12 === 0 ? `Yr ${p.month/12}` : '')), [series])
  const totals = series.map(p => Math.round(p.total))
  const contributions = series.map(p => Math.round(p.contributions))

  const final = cfg.mode==='compound' ? fvCompound(cfg) : fvSimple(cfg)
  const totalContrib = cfg.principal + cfg.monthly * (cfg.years * 12)

  return (
    <div className="container">
      <h1 style={{marginBottom:12}}>Investment Growth Visualizer</h1>
      <div className="grid">
        <Controls value={cfg} onChange={setCfg} />
        <div className="card">
          <h2 className="h">Projection</h2>
          <div className="summary">
            <div className="kpi"><div className="label">Final Value</div><div className="value">${final.toLocaleString(undefined, {maximumFractionDigits:0})}</div></div>
            <div className="kpi"><div className="label">Total Contributions</div><div className="value">${totalContrib.toLocaleString()}</div></div>
            <div className="kpi"><div className="label">Estimated Growth</div><div className="value">${Math.max(0, final-totalContrib).toLocaleString(undefined, {maximumFractionDigits:0})}</div></div>
          </div>
          <div style={{marginTop:10}}>
            <GrowthChart labels={labels} totals={totals} contributions={contributions} />
          </div>
        </div>
      </div>
    </div>
  )
}
