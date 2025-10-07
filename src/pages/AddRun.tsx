// Add Run screen (previous UI): drag & drop + manual entry
import { useState, useRef } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../auth/AuthProvider'
import { Link } from 'react-router-dom'

export default function AddRun() {
  const { user } = useAuth()
  const signOut = async () => { await supabase.auth.signOut(); window.location.href = '/' }

  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const onDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault(); e.stopPropagation(); setDragOver(false)
    const file = e.dataTransfer.files?.[0]
    if (file && file.name.toLowerCase().endsWith('.gpx')) console.log('GPX dropped:', file)
    else if (file) alert('Please drop a .gpx file')
  }
  const onBrowse = () => fileInputRef.current?.click()
  const onFileChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target.files?.[0]
    if (file) console.log('GPX selected:', file)
  }

  const [showForm, setShowForm] = useState(false)
  const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const payload = Object.fromEntries(data.entries())
    console.log('Manual run payload:', payload)
  }

  return (
    <div className="login-page">
      <button className="icon-btn" title="Sign out" onClick={signOut} aria-label="Sign out">⎋</button>
      <div className="login-wrap">
        <h1 className="login-heading">CHSN Runs Hub</h1>
        <div className="login-glow" />
        <div className="login-card">
          <div className="actions" style={{justifyContent:'space-between', marginBottom:8, width:'100%'}}>
            <span></span>
            <Link to="/dashboard" className="secondary-btn">Go to Dashboard →</Link>
          </div>
          <div
            className={`dropzone center ${dragOver ? 'dragover' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={onDrop}
            onClick={onBrowse}
            role="button"
            aria-label="Upload GPX"
            tabIndex={0}
          >
            <input ref={fileInputRef} type="file" accept=".gpx" className="hidden" onChange={onFileChange} />
            <div className="dz-text single">Drag &amp; Drop (.gpx files)</div>
          </div>
          <p className="login-caption">Supported: .gpx (Garmin). We’ll parse distance, duration, and elevation.</p>
          <div className="actions" style={{ justifyContent: 'flex-start', marginTop: 10, width: '100%' }}>
            <button type="button" className="manual-btn full" onClick={() => setShowForm(v => !v)}>
              <span className="plus">＋</span> Manual Run Entry
            </button>
          </div>
          {showForm && (<>
            <hr className="divider" />
            <form className="run-form" onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="run_date">Date</label>
                <input id="run_date" name="run_date" type="date" required />
              </div>
              <div className="field">
                <label htmlFor="start_time">Start time</label>
                <input id="start_time" name="start_time" type="time" />
              </div>
              <div className="field">
                <label htmlFor="distance_mi">Distance (mi)</label>
                <input id="distance_mi" name="distance_mi" type="number" step="0.01" min="0" placeholder="5.00" required />
              </div>
              <div className="field">
                <label htmlFor="duration">Duration (hh:mm:ss)</label>
                <input id="duration" name="duration" type="text" placeholder="00:45:00" required />
              </div>
              <div className="field">
                <label htmlFor="elevation_ft">Elevation (ft)</label>
                <input id="elevation_ft" name="elevation_ft" type="number" step="1" min="0" placeholder="250" />
              </div>
              <div className="field">
                <label htmlFor="type">Type</label>
                <select id="type" name="type" defaultValue="Easy">
                  <option>Easy</option>
                  <option>Workout</option>
                  <option>Long</option>
                  <option>Race</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="field col-span-2">
                <label htmlFor="notes">Notes</label>
                <textarea id="notes" name="notes" rows={3} placeholder="Optional"></textarea>
              </div>
              <div className="actions-two col-span-2">
                <button className="manual-btn" type="submit">Save run</button>
                <button className="secondary-btn" type="button" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </>)}
        </div>
      </div>
    </div>
  )
}

