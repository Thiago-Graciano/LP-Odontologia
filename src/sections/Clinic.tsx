import { clinic, images } from '../content'
import s from './Clinic.module.css'

export function Clinic() {
  return (
    <section id="clinica" className={s.section} aria-labelledby="clinica-title">
      <img className={s.photo} src={images.clinica} alt={clinic.imageAlt} loading="lazy" />
      <div className={s.content}>
        <h2 id="clinica-title" className={`display ${s.title}`}>{clinic.title}</h2>
        <p className="lead">{clinic.text}</p>
        <ul className={s.perks}>{clinic.perks.map((p) => <li key={p}>{p}</li>)}</ul>
        <a className="btn" data-variant="primary" href="#agendar">Agendar uma visita</a>
      </div>
    </section>
  )
}
