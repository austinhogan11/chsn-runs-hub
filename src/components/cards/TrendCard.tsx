// Placeholder "Mileage trend" card. Provides simple period toggles and a mock line chart.
import { useState } from 'react'

const PERIODS: Array<'12w'|'6m'|'1y'|'all'> = ['12w','6m','1y','all']

export default function TrendCard() {
  const [period, setPeriod] = useState<'12w'|'6m'|'1y'|'all'>('12w')
  const [open, setOpen] = useState(false)
  return (
    <div className="dash-card">
      <div className="card-head">
        <h3>Mileage trend</h3>
        <div className="period-select">
          <button className="chip on" onClick={()=>setOpen(v=>!v)}>{period==='12w'?'12 wks':period==='6m'?'6 mo':period==='1y'?'1 yr':'All'}</button>
          {open && (
            <div className="menu">
              {PERIODS.filter(p=>p!==period).map(p=> (
                <button key={p} onClick={()=>{setPeriod(p); setOpen(false)}}>
                  {p==='12w'?'12 wks':p==='6m'?'6 mo':p==='1y'?'1 yr':'All'}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="chart-area line" aria-hidden>
        <svg width="100%" height="120" viewBox="0 0 300 120">
          <polyline points="0,110 40,110 80,110 120,110 160,110 200,60 240,110 280,110" stroke="#06d6a0" strokeWidth="2" fill="none"/>
        </svg>
      </div>
      <div className="card-caption">Weekly totals</div>
    </div>
  )
}
