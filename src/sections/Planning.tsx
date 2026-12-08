import { SectionHead } from '../components/SectionHead'
import { planning } from '../content'
import s from './Planning.module.css'

export function Planning() {
  return (
    <section className={s.section} aria-labelledby="planejamento-title">
      <SectionHead id="planejamento-title" title={planning.title} lead={planning.lead} tone="light" />
      <ol className={s.steps}>
        {planning.steps.map((step, i) => (
          <li key={step.title}>
            <span className={s.num} aria-hidden="true">{i + 1}</span>
            <h3 className="display">{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
