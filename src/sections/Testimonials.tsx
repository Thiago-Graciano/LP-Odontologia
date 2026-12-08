import { SectionHead } from '../components/SectionHead'
import { testimonials } from '../content'
import s from './Testimonials.module.css'

const initials = (name: string) => name.split(/[\s.]+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('')

export function Testimonials() {
  return (
    <section className={s.section} aria-labelledby="depoimentos-title">
      <SectionHead id="depoimentos-title" title={testimonials.title} />
      <ul className={s.grid}>
        {testimonials.items.map((t) => (
          <li key={t.name}>
            <figure className={s.card}>
              <blockquote className="display">“{t.quote}”</blockquote>
              <figcaption className={s.who}>
                <span className={s.avatar} aria-hidden="true">{initials(t.name)}</span>
                <span><strong>{t.name}</strong><br />{t.treatment}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
