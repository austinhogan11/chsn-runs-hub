// Placeholder "This week" card. Renders a heading, badges and a mock chart area.
export default function ThisWeekCard() {
  return (
    <div className="dash-card">
      <div className="card-head">
        <h3>This week</h3>
        <span className="badge">0.0 / 40 mi</span>
      </div>
      <div className="chart-area bars" aria-hidden>
        <div className="bar" style={{ height: '10%' }} />
        <div className="bar" style={{ height: '0%' }} />
        <div className="bar" style={{ height: '0%' }} />
        <div className="bar" style={{ height: '0%' }} />
        <div className="bar" style={{ height: '0%' }} />
        <div className="bar" style={{ height: '0%' }} />
        <div className="bar" style={{ height: '0%' }} />
      </div>
      <div className="day-labels">
        <span>M</span><span>T</span><span>W</span><span>Th</span><span>F</span><span>Sa</span><span>Su</span>
      </div>
      <div className="card-caption">Mon–Sun daily mileage</div>
    </div>
  )
}
