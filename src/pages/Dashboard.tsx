// Placeholder dashboard page; we'll wire charts/filters later
import { Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <div className="login-page">
      <div className="login-wrap">
        <h1 className="login-heading">Dashboard</h1>
        <div className="login-glow" />
        <div className="login-card">
          <p className="login-caption">We’ll build charts and filters here next.</p>
          <div className="actions" style={{justifyContent:'center'}}>
            <Link to="/add" className="manual-btn">← Back to Add Run</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
