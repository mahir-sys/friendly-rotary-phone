export default function ProductSculpture({ compact = false }) {
  return (
    <div className={`sculpture ${compact ? 'sculpture-compact' : ''}`} role="img" aria-label="Stillform Halo ambient desk light, a sculptural warm-white lamp">
      <div className="halo-shadow" />
      <div className="halo-glow" />
      <div className="halo-ring"><div className="halo-inner" /></div>
      <div className="halo-neck" />
      <div className="halo-base"><span /></div>
      <div className="sculpture-caption"><span>HALO / 01</span><span>WARM WHITE · 2700K</span></div>
    </div>
  )
}
