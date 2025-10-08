// Bottom, pill-shaped glass navigation used across protected pages.
// Highlights the current route, dims others, and shows a small dot under
// the active item. Icons are inline SVGs (no emojis) to match the theme.
import { NavLink } from 'react-router-dom'
import { useNav } from '../nav/NavContext'

function IconAdd({ active }: { active?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active? '#ffffff':'#e5e7eb'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12h14"/>
    </svg>
  )
}
function IconNotebook({ active }: { active?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active? '#ffffff':'#e5e7eb'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/>
      <path d="M8 3v18"/>
      <path d="M10 8h6"/>
    </svg>
  )
}
function IconCalc({ active }: { active?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active? '#ffffff':'#e5e7eb'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="3" width="14" height="18" rx="2"/>
      <path d="M8 7h8M8 11h8M8 15h2M12 15h2M16 15h0"/>
    </svg>
  )
}

export default function NavPill() {
  const { index } = useNav()
  return (
    <nav className="nav-pill" aria-label="Primary">
      <NavLink to="/add" className={({isActive})=>`nav-item ${isActive?'active':''}`} aria-current={index===0?'page':undefined}>
        <IconAdd active={index===0} />
        {index===0 && <span className="nav-dot" />}
      </NavLink>
      <span className="nav-div" />
      <NavLink to="/logs" className={({isActive})=>`nav-item ${isActive?'active':''}`} aria-current={index===1?'page':undefined}>
        <IconNotebook active={index===1} />
        {index===1 && <span className="nav-dot" />}
      </NavLink>
      <span className="nav-div" />
      <NavLink to="/calc" className={({isActive})=>`nav-item ${isActive?'active':''}`} aria-current={index===2?'page':undefined}>
        <IconCalc active={index===2} />
        {index===2 && <span className="nav-dot" />}
      </NavLink>
    </nav>
  )
}
