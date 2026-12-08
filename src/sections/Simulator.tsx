import { useState, type CSSProperties } from 'react'
import { images, simulator } from '../content'
import s from './Simulator.module.css'

/**
 * Comparador antes e depois. O controle é um <input type="range"> de verdade por cima da foto:
 * funciona com mouse, toque e teclado sem código extra. A escala de tons muda a intensidade.
 */
export function Simulator() {
  const [split, setSplit] = useState(50)
  const [shade, setShade] = useState(3)
  const strength = simulator.shades[shade].strength / 100

  return (
    <section id="simulador" className={s.section} aria-labelledby="simulador-title">
      <div className={s.compare} style={{ '--split': `${split}%`, '--s': strength } as CSSProperties}>
        <img src={images.sorriso} alt="Sorriso antes do clareamento" loading="lazy" />
        <img className={s.after} src={images.sorriso} alt="Simulação do sorriso depois do clareamento" loading="lazy" />
        <span className={s.divider} aria-hidden="true"><span className={s.knob}>‹ ›</span></span>
        <span className={`glass ${s.label}`}>Hoje</span>
        <span className={`glass ${s.label} ${s.labelRight}`}>Depois, em simulação</span>
        <input
          className={s.range}
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Arraste para comparar antes e depois"
        />
      </div>

      <div className={s.side}>
        <h2 id="simulador-title" className={`display ${s.title}`}>{simulator.title}</h2>
        <p className="lead">{simulator.text}</p>
        <fieldset className={s.scale}>
          <legend className="sr-only">Tom desejado</legend>
          {simulator.shades.map((sh, i) => (
            <label key={sh.code} className={s.shade}>
              <input type="radio" name="shade" checked={shade === i} onChange={() => setShade(i)} />
              <span className={s.swatch} style={{ background: sh.color }} />
              {sh.code}
            </label>
          ))}
        </fieldset>
        <p className={s.note}>{simulator.note}</p>
        <a className="btn" data-variant="primary" href="#agendar">Quero clarear meu sorriso</a>
      </div>
    </section>
  )
}
