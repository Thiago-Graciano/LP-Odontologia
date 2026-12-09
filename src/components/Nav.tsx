import { brand, nav } from '../content'
import s from './Nav.module.css'

export function Nav() {
  return (
    <header className={`glass ${s.nav}`}>
      <a href="#top" className={`display ${s.logo}`}>{brand.name}</a>
      <nav aria-label="Seções">
        <ul className={s.links}>
          {nav.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </nav>
      <a className={`btn ${s.cta}`} data-variant="primary" href="#agendar">Agendar</a>
    </header>
  )
}
