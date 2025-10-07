// Simple filter bar: type and date range. No real state wiring yet — placeholders.
export default function FilterBar() {
  return (
    <div className="dash-filter">
      <div className="f-col">
        <label>Type</label>
        <select defaultValue="All">
          <option>All</option>
          <option>Easy</option>
          <option>Workout</option>
          <option>Long</option>
          <option>Race</option>
          <option>Other</option>
        </select>
      </div>
      <div className="f-col">
        <label>From</label>
        <input type="date" />
      </div>
      <div className="f-col">
        <label>To</label>
        <input type="date" />
      </div>
      <div className="f-col end">
        <button className="secondary-btn">Clear</button>
      </div>
    </div>
  )
}

