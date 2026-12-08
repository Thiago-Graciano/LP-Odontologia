import { useRef } from 'react'
import { dentist, images } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import s from './Dentist.module.css'

/** A assinatura se desenha quando a seção entra na tela (stroke-dashoffset com pathLength 1). */
export function Dentist() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(MEDIA.motion, () => {
      gsap.fromTo('[data-signature]', { strokeDashoffset: 1 }, {
        strokeDashoffset: 0,
        duration: 1.8,
        ease: 'power1.inOut',
        scrollTrigger: { trigger: '[data-signature]', start: 'top 85%' },
      })
    })
  }, { scope: root })

  return (
    <section ref={root} className={s.section} aria-labelledby="dentista-title">
      <div className={s.content}>
        <p className={s.kicker}>Quem cuida de você</p>
        <h2 id="dentista-title" className={`display ${s.name}`}>{dentist.name}</h2>
        <p className="lead">{dentist.bio}</p>
        <ul className={s.list}>{dentist.credentials.map((c) => <li key={c}>{c}</li>)}</ul>
        <svg className={s.signature} viewBox="0 0 242 100" role="img" aria-label={`Assinatura de ${dentist.name}`}>
          <path data-signature d={dentist.signature} pathLength={1} />
        </svg>
      </div>
      <figure className={s.portrait}>
        <img src={images.dentista} alt={dentist.imageAlt} loading="lazy" />
        <figcaption className="glass">{dentist.cro}</figcaption>
      </figure>
    </section>
  )
}
