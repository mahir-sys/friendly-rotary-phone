export default function SectionLabel({ number, children, light = false }) {
  return <div className={`section-label ${light ? 'label-light' : ''}`}><span>{number}</span><span className="label-line" /><span>{children}</span></div>
}
