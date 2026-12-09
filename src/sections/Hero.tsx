import { useRef } from 'react'
import { hero, heroPhoto, images } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import s from './Hero.module.css'

const [FOCUS_X, FOCUS_Y] = heroPhoto.focus
const [POS_X, POS_Y] = heroPhoto.position
/** Quanto da largura da cápsula a boca ocupa no começo da animação. */
const MOUTH_FILL = 0.9

/** Onde a boca fica na tela (px) com a foto em object-fit: cover, e qual a largura dela. */
function mouthOnScreen(w: number, h: number) {
  const scale = Math.max(w / heroPhoto.width, h / heroPhoto.height)
  const rw = heroPhoto.width * scale
  const rh = heroPhoto.height * scale
  return { x: (w - rw) * POS_X + FOCUS_X * rw, y: (h - rh) * POS_Y + FOCUS_Y * rh, width: heroPhoto.mouth * rw }
}

/** Sem animação a cápsula é um background: aproxima a foto para a boca preencher a cápsula. */
const SLOT_ZOOM = MOUTH_FILL / heroPhoto.mouth // largura da foto ÷ largura da cápsula
const slotPos = (focus: number, zoom: number) => `${((focus * zoom - 0.5) / (zoom - 1)) * 100}%`
const SLOT_ZOOM_Y = SLOT_ZOOM * 2.14 * (heroPhoto.height / heroPhoto.width) // 2.14 = largura/altura da cápsula (CSS)
const slotStyle = {
  backgroundImage: `url(${heroPhoto.src})`,
  backgroundSize: `${SLOT_ZOOM * 100}% auto`,
  backgroundPosition: `${slotPos(FOCUS_X, SLOT_ZOOM)} ${slotPos(FOCUS_Y, SLOT_ZOOM_Y)}`,
}

/**
 * Hero fixado (pin): a cápsula dentro do título mostra um sorriso; com o scroll ela cresce até
 * a tela inteira e a foto vai do close na boca ao enquadramento completo. São duas camadas:
 * o recorte (clip-path inset) e, dentro dele, a foto que desaproxima (transform), as duas leves.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null)
  const slot = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(MEDIA.motion, () => {
      // Retângulo da cápsula dentro do hero. Usa offsetLeft/Top (que ignoram transform) porque o
      // GSAP pode recalcular isso com a linha do título já deslocada.
      const slotRect = () => {
        const hero = root.current!
        let left = 0
        let top = 0
        for (let el: HTMLElement | null = slot.current; el && el !== hero; el = el.offsetParent as HTMLElement | null) {
          left += el.offsetLeft
          top += el.offsetTop
        }
        return { left, top, w: slot.current!.offsetWidth, h: slot.current!.offsetHeight, heroW: hero.offsetWidth, heroH: hero.offsetHeight }
      }
      // Recorte que deixa a camada da foto do tamanho e no lugar da cápsula.
      const capsule = () => {
        const r = slotRect()
        return `inset(${r.top}px ${r.heroW - r.left - r.w}px ${r.heroH - r.top - r.h}px ${r.left}px round ${r.h / 2}px)`
      }
      const slotCenter = () => {
        const r = slotRect()
        return { x: r.left + r.w / 2, y: r.top + r.h / 2 }
      }
      const mouth = () => mouthOnScreen(root.current!.offsetWidth, root.current!.offsetHeight)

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
        // A foto começa ampliada com a boca no centro da cápsula e volta ao tamanho normal junto com o recorte.
        .fromTo('[data-photo-img]', {
          x: () => slotCenter().x - mouth().x,
          y: () => slotCenter().y - mouth().y,
          scale: () => (slot.current!.offsetWidth * MOUTH_FILL) / mouth().width,
          transformOrigin: () => `${mouth().x}px ${mouth().y}px`,
        }, { x: 0, y: 0, scale: 1, ease: 'zoom', duration: 0.48 }, 0.12)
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
            <span ref={slot} className={s.slot} style={slotStyle} />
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
        <div data-photo className={s.photoClip}>
          <img
            data-photo-img
            className={s.photo}
            src={heroPhoto.src}
            alt={hero.photoAlt}
            fetchPriority="high"
            style={{ objectPosition: `${POS_X * 100}% ${POS_Y * 100}%` }}
          />
        </div>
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
