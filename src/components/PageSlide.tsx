// Crossfade-only page transition (glitch-free)
// Respects prefers-reduced-motion by using the same short fade.
export default function PageSlide({ children }: { children: React.ReactNode }) {
  return <div className="page-enter slide-enter-none">{children}</div>
}
