export default function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? 'logo-light' : ''}`} href="#top" aria-label="Stillform home">
      <span className="logo-mark" aria-hidden="true"><i /><i /><i /></span>
      <span>stillform</span>
    </a>
  )
}
