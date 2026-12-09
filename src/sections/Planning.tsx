import { useRef, useState, type PointerEvent } from 'react'
import { SectionHead } from '../components/SectionHead'
import { planning } from '../content'
import { gsap, useGSAP } from '../lib/motion'
import s from './Planning.module.css'

const OFFSET = { x: 28, y: -250 } // o card aparece acima e à direita do cursor

/**
 * Etapas com prévia no hover (o mesmo padrão do cardápio da pizzaria): um único card segue
 * o cursor e mostra a foto da etapa. Em telas de toque não há hover, então a foto aparece
 * direto em cada etapa (CSS, @media (hover: none)).
 */
export function Planning() {
  const wrap = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const moveTo = useRef<(x: number, y: number) => void>(() => {})
  // `last` guarda o último item mostrado, para o card sumir com a foto ainda dentro (e não vazio).
  const [{ active, last }, setPreview] = useState<{ active: number | null; last: number }>({ active: null, last: 0 })
  const setActive = (i: number | null) => setPreview((p) => ({ active: i, last: i ?? p.last }))

  useGSAP(() => {
    const x = gsap.quickTo(card.current, 'x', { duration: 0.45, ease: 'power3' })
    const y = gsap.quickTo(card.current, 'y', { duration: 0.45, ease: 'power3' })
    moveTo.current = (px, py) => { x(px); y(py) }
  }, { scope: wrap })

  const follow = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const box = wrap.current!.getBoundingClientRect()
    moveTo.current(e.clientX - box.left + OFFSET.x, e.clientY - box.top + OFFSET.y)
  }

  const step = planning.steps[last]

  return (
    <section className={s.section} aria-labelledby="planejamento-title">
      <SectionHead id="planejamento-title" title={planning.title} lead={planning.lead} tone="light" />
      <p className={s.hint}>{planning.hint}</p>

      <div ref={wrap} className={s.wrap} onPointerMove={follow} onPointerLeave={() => setActive(null)}>
        <ol className={s.steps}>
          {planning.steps.map((st, i) => (
            <li key={st.title} data-active={active === i} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
              <img className={s.thumb} src={st.image} alt="" loading="lazy" />
              <span className={s.num} aria-hidden="true">{i + 1}</span>
              <h3 className="display">{st.title}</h3>
              <p>{st.text}</p>
            </li>
          ))}
        </ol>

        <div ref={card} className={s.preview} data-visible={active !== null} aria-hidden="true">
          <img key={step.title} src={step.image} alt="" />
          <span className={s.chip}>Etapa {last + 1} de {planning.steps.length}</span>
        </div>
      </div>
    </section>
  )
}
