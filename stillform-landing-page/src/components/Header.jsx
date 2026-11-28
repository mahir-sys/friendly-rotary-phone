import { ArrowUpRight, Menu } from 'lucide-react'
import Logo from './Logo.jsx'

export default function Header() {
  return (
    <header className="header" id="top">
      <Logo />
      <nav className="nav" aria-label="Main navigation">
        <a href="#approach">The approach</a><a href="#details">Details</a><a href="#notes">Notes</a>
      </nav>
      <a className="header-cta" href="#order">Get early access <ArrowUpRight size={15} /></a>
      <a className="mobile-menu" href="#order" aria-label="Skip to early access"><Menu size={21} /></a>
    </header>
  )
}
