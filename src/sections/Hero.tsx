import { useRef } from 'react'
import { hero, images } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import s from './Hero.module.css'

/**
 * Hero fixado (pin): a foto do sorriso começa como uma cápsula dentro do título e cresce
 * até a tela inteira. A animação é um clip-path (inset) numa camada de tela cheia, que é
 * mais leve que animar largura e altura.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null)
  const slot = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(MEDIA.motion, () => {
      // Recorte que deixa a foto do tamanho e no lugar da cápsula. Usa offsetLeft/Top (que ignoram
      // transform) porque o GSAP pode recalcular isso com a linha do título já deslocada.
      const capsule = () => {
        const hero = root.current!
        let left = 0
        let top = 0
        for (let el: HTMLElement | null = slot.current; el && el !== hero; el = el.offsetParent as HTMLElement | null) {
          left += el.offsetLeft
          top += el.offsetTop
        }
        const { offsetWidth: w, offsetHeight: h } = slot.current!
        return `inset(${top}px ${hero.offsetWidth - left - w}px ${hero.offsetHeight - top - h}px ${left}px round ${h / 2}px)`
      }

      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '+=200%',
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      })
        .to('[data-intro]', { autoAlpha: 0, y: 60, ease: 'enter', duration: 0.14 }, 0)
        .to('[data-left]', { autoAlpha: 0, x: -300, ease: 'zoom', duration: 0.22, stagger: 0.02 }, 0.02)
        .to('[data-right]', { autoAlpha: 0, x: 300, ease: 'zoom', duration: 0.22 }, 0.02)
        .to('[data-tooth]', { autoAlpha: 0, y: -320, rotation: -40, ease: 'zoom', duration: 0.38 }, 0)
        .to('[data-line="0"]', { autoAlpha: 0, y: -180, ease: 'zoom', duration: 0.3 }, 0.06)
        .to('[data-line="1"]', { autoAlpha: 0, x: 260, ease: 'zoom', duration: 0.3 }, 0.08)
        .to('[data-line="2"]', { autoAlpha: 0, y: 180, ease: 'zoom', duration: 0.3 }, 0.06)
        .to('[data-glow]', { autoAlpha: 0, duration: 0.3 }, 0.1)
        .fromTo('[data-photo]', { clipPath: capsule }, { clipPath: 'inset(0px 0px 0px 0px round 0px)', ease: 'zoom', duration: 0.48 }, 0.12)
        .from('[data-shade]', { autoAlpha: 0, duration: 0.15 }, 0.55)
        .from('[data-outro] > *', { autoAlpha: 0, y: 50, ease: 'enter', duration: 0.17, stagger: 0.04 }, 0.6)
        .from('[data-glass] > *', { autoAlpha: 0, x: 80, ease: 'enter', duration: 0.17, stagger: 0.04 }, 0.68)
    })
  }, { scope: root })

  return (
    <section ref={root} id="top" className={s.hero} aria-labelledby="hero-title">
      <div className={s.intro}>
        <span data-glow className={`${s.glow} ${s.glowAqua}`} />
        <span data-glow className={`${s.glow} ${s.glowCoral}`} />

        <h1 id="hero-title" className={`display ${s.title}`}>
          <span data-line="0" className={s.line}>{hero.lines[0]}</span>
          <span data-line="1" className={s.line}>
            <span ref={slot} className={s.slot} style={{ backgroundImage: `url(${images.sorriso})` }} />
            {' '}{hero.lines[1]}
          </span>
          <span data-line="2" className={s.line}>{hero.lines[2]}</span>
        </h1>

        <div data-intro className={s.copy}>
          <p className="lead">{hero.lead}</p>
          <div className={s.ctas}>
            <a className="btn" data-variant="primary" href="#agendar">Agendar avaliação</a>
            <a className="btn" data-variant="outline" href="#tratamentos">Ver tratamentos</a>
          </div>
        </div>

        <img data-tooth className={s.tooth} src={images.dente} alt="" />
        <div data-left className={`glass ${s.card} ${s.cardScan}`}>
          <p className={s.cardTitle}><span className={s.badge3d}>3D</span>Avaliação 3D gratuita</p>
          <p className={s.cardText}>Escaneamento em 5 minutos, sem massinha.</p>
        </div>
        <div data-left className={s.proof}>
          <span className={s.avatars} aria-hidden="true">{hero.proof.initials.map((i) => <span key={i}>{i}</span>)}</span>
          <span><strong>{hero.proof.count}</strong><br />{hero.proof.since}</span>
        </div>
        <a data-right href="#agendar" className={`glass ${s.card} ${s.cardSlot}`}>
          <span className={s.cardText}>Próximo horário livre</span>
          <span className={`display ${s.slotTime}`}>{hero.nextSlot}</span>
          <span className={s.reserve}>Reservar este horário</span>
        </a>
      </div>

      <div className={s.outro}>
        <img data-photo className={s.photo} src={images.sorriso} alt={hero.photoAlt} fetchPriority="high" />
        <div data-shade className={s.shade} />
        <div data-outro className={s.outroContent}>
          <p className={`display ${s.outroTitle}`}>{hero.outroTitle}</p>
          <p className="lead">{hero.outroText}</p>
          <a className="btn" data-variant="primary" href="#agendar">Agendar avaliação</a>
        </div>
        <ul data-glass className={s.glassList}>
          {hero.glassCards.map((c) => (
            <li key={c.title} className="glass">
              <strong>{c.title}</strong>
              <span>{c.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
