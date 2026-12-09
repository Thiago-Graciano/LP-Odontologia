import { Signature } from '../components/Signature'
import { dentist, images } from '../content'
import { marinaAlves } from '../signatures'
import s from './Dentist.module.css'

/** A assinatura da dentista se escreve sozinha, traço a traço, quando a seção entra na tela. */
export function Dentist() {
  return (
    <section className={s.section} aria-labelledby="dentista-title">
      <div className={s.content}>
        <p className={s.kicker}>Quem cuida de você</p>
        <h2 id="dentista-title" className={`display ${s.name}`}>{dentist.name}</h2>
        <p className="lead">{dentist.bio}</p>
        <ul className={s.list}>{dentist.credentials.map((c) => <li key={c}>{c}</li>)}</ul>
        <Signature data={marinaAlves} label={`Assinatura de ${dentist.name}`} className={s.signature} autoWrite />
      </div>
      <figure className={s.portrait}>
        <img src={images.dentista} alt={dentist.imageAlt} loading="lazy" />
        <figcaption className="glass">{dentist.cro}</figcaption>
      </figure>
    </section>
  )
}
