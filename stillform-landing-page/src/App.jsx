import { ArrowDown, ArrowRight, ArrowUpRight, Check, Circle, MoveUpRight, Sparkles, Waves } from 'lucide-react'
import Header from './components/Header.jsx'
import Logo from './components/Logo.jsx'
import ProductSculpture from './components/ProductSculpture.jsx'
import SectionLabel from './components/SectionLabel.jsx'

const benefits = [
  { icon: <Waves />, title: 'A softer signal', text: 'A gentle shift in light marks the beginning of a focus session. No buzz. No banner. Just a cue to settle in.' },
  { icon: <Circle />, title: 'Room to breathe', text: 'The Halo follows your rhythm with a slow, considered glow that gives your attention somewhere to land.' },
  { icon: <Sparkles />, title: 'Made to stay', text: 'Anodized aluminum, hand-finished ceramic, and a light source designed to feel good for years.' },
]

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> OBJECTS FOR A MORE HUMAN DAY</p>
        <h1 id="hero-title">Make room<br />for <em>yourself.</em></h1>
        <p className="hero-description">Meet Halo. A little more light, a little less noise. A calmer way to find your focus, made for the desk you call yours.</p>
        <div className="hero-actions"><a className="button button-dark" href="#order">Meet Halo <ArrowUpRight size={16} /></a><a className="text-link" href="#approach">Discover the approach <ArrowDown size={15} /></a></div>
        <div className="hero-proof"><div className="avatar-stack"><span>J</span><span>A</span><span>M</span></div><p><strong>1,200+</strong> on the early list</p></div>
      </div>
      <div className="hero-visual">
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <span className="visual-note note-top">A quieter kind<br />of bright.</span>
        <ProductSculpture />
        <span className="visual-note note-bottom">01 — HALO<br />DESK LIGHT</span>
        <span className="visual-coordinate">40° 43' 55.3" N<br />73° 59' 11.6" W</span>
      </div>
      <div className="hero-bottom"><span>DESIGNED FOR THE IN-BETWEEN</span><span>NEW YORK · COPENHAGEN · EVERYWHERE</span><a href="#approach" aria-label="Scroll to the approach"><ArrowDown size={17} /></a></div>
    </section>
  )
}

function Approach() {
  return (
    <section className="approach section-pad" id="approach">
      <SectionLabel number="01 / THE APPROACH">A SMALL RESET</SectionLabel>
      <div className="approach-grid"><h2>Not another thing<br />asking for <em>you.</em></h2><div className="approach-copy"><p>We made Halo for the moments between the tabs, the pings, and the plans. It’s a desk light with one simple job: help you come back to what matters.</p><a className="underlined-link" href="#details">A different kind of focus <ArrowRight size={16} /></a></div></div>
      <div className="approach-art"><div className="art-grid" /><div className="art-sun" /><span className="art-tag">A NOTE TO SELF<br />TAKE IT ONE THING AT A TIME</span><span className="art-index">STILLFORM STUDIO / 001</span><div className="art-quote">“Be where<br />your hands are.”<span>— A KIND REMINDER</span></div></div>
    </section>
  )
}

function Features() {
  return (
    <section className="features section-pad" id="details">
      <SectionLabel number="02 / THE DETAILS">THOUGHTFUL BY DESIGN</SectionLabel>
      <div className="features-heading"><h2>Less, but <em>better.</em></h2><p>A steady companion for the work you want to do, and the life waiting on the other side of it.</p></div>
      <div className="feature-list">{benefits.map((item, index) => <article className="feature-item" key={item.title}><span className="feature-number">0{index + 1}</span><span className="feature-icon">{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p><ArrowUpRight className="feature-arrow" size={17} /></article>)}</div>
    </section>
  )
}

function ProductSection() {
  return (
    <section className="product-band">
      <div className="product-band-content"><SectionLabel number="03 / THE OBJECT" light>MEET YOUR NEW FAVORITE</SectionLabel><h2>Built for your<br /><em>better hours.</em></h2><p>Soft light, honest materials, and a slower rhythm. Halo is a reminder that the way you work can feel different.</p><a href="#order" className="button button-lime">Explore Halo <ArrowUpRight size={16} /></a><div className="product-spec"><span>01</span><span>HALO DESK LIGHT</span><span>EARLY ACCESS / 2026</span></div></div>
      <div className="product-band-visual"><div className="product-disc disc-back" /><div className="product-disc disc-front" /><ProductSculpture compact /><span className="product-side-note">FORM 01 — STILLFORM OBJECTS</span></div>
    </section>
  )
}

function Notes() {
  return (
    <section className="notes section-pad" id="notes"><SectionLabel number="04 / A LITTLE CONTEXT">GOOD THINGS TAKE TIME</SectionLabel><div className="notes-grid"><div><h2>Designed to<br />change <em>nothing.</em></h2><span className="notes-big-number">01</span></div><div className="notes-copy"><p>Except how the end of your day feels.</p><p>Stillform is an independent design studio exploring how everyday objects can bring us back to ourselves. We believe the best technology is the kind that knows when to be quiet.</p><a className="underlined-link" href="#order">A little more about us <ArrowRight size={16} /></a></div></div><div className="notes-footer"><span>THOUGHTFULLY MADE, NEVER IN A HURRY.</span><span>NYC / EST. 2024</span></div></section>
  )
}

function Signup() {
  return (
    <section className="signup" id="order"><div className="signup-mark"><span /><span /><span /></div><p className="eyebrow">A NOTE WHEN WE’RE READY</p><h2>Be first to<br />find your <em>quiet.</em></h2><p className="signup-copy">Join the early list for first access, thoughtful updates, and a little something for your desk.</p><form className="signup-form" onSubmit={(event) => { event.preventDefault(); event.currentTarget.querySelector('button').textContent = 'You’re on the list ✓' }}><label className="sr-only" htmlFor="email">Your email address</label><input id="email" type="email" placeholder="Your email address" required /><button type="submit" aria-label="Join the early access list"><ArrowRight size={19} /></button></form><p className="signup-fine">ONLY THE OCCASIONAL GOOD THING. NO NOISE.</p></section>
  )
}

function Footer() {
  return <footer className="footer"><Logo light /><span>© 2026 STILLFORM STUDIO</span><div><a href="#top">INSTAGRAM <MoveUpRight size={12} /></a><a href="mailto:hello@stillform.studio">SAY HELLO <MoveUpRight size={12} /></a></div></footer>
}

export default function App() {
  return <><Header /><main><Hero /><Approach /><Features /><ProductSection /><Notes /><Signup /></main><Footer /></>
}
