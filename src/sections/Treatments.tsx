import { Crop } from '../components/Crop'
import { SectionHead } from '../components/SectionHead'
import { images, simulator, treatments } from '../content'
import s from './Treatments.module.css'

const RENDERS_RATIO = 1536 / 864

/** Grade em bento com os renders 3D recortados da mesma imagem. */
export function Treatments() {
  return (
    <section id="tratamentos" className={s.section} aria-labelledby="tratamentos-title">
      <SectionHead id="tratamentos-title" title={treatments.title} lead={treatments.lead} />
      <ul className={s.grid}>
        {treatments.items.map((t) => (
          <li key={t.name} className={s.tile} data-size={t.size} data-dark={t.dark ?? false}>
            {t.crop.length > 0 && <Crop className={s.render} src={images.renders} crop={t.crop} ratio={RENDERS_RATIO} />}
            {t.tooth && <img className={s.tooth} src={images.dente} alt="" loading="lazy" />}
            {t.dark && (
              <span className={s.shades} aria-hidden="true">
                {simulator.shades.map((sh) => <span key={sh.code} style={{ background: sh.color }} />)}
              </span>
            )}
            <div className={s.text}>
              <span className={s.tag}>{t.tag}</span>
              <h3 className="display">{t.name}</h3>
              <p>{t.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
