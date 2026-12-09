import { useState, type FormEvent } from 'react'
import { booking, brand } from '../content'
import { whatsappLink } from '../lib/whatsapp'
import s from './Booking.module.css'

/** Escolha de dia e horário que vira uma mensagem pronta no WhatsApp da clínica. */
export function Booking() {
  const [day, setDay] = useState(2)
  const [slot, setSlot] = useState(1)
  const chosen = `${booking.days[day].label}, ${booking.days[day].date}, às ${booking.slots[slot]}`

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const phone = new FormData(e.currentTarget).get('phone')
    const text = `Olá! Quero agendar a avaliação gratuita para ${chosen}. Meu WhatsApp: ${phone}`
    window.open(whatsappLink(brand.whatsapp, text), '_blank', 'noopener')
  }

  return (
    <section id="agendar" className={s.section} aria-labelledby="agendar-title">
      <div className={s.intro}>
        <h2 id="agendar-title" className={`display ${s.title}`}>{booking.title}</h2>
        <p className={s.text}>{booking.text}</p>
        <address className={s.info}>{booking.info.map((l) => <span key={l}>{l}</span>)}</address>
      </div>

      <form className={s.card} onSubmit={onSubmit}>
        <h3 className="display">Escolha um horário para a avaliação</h3>
        <fieldset className={s.days}>
          <legend className="sr-only">Dia</legend>
          {booking.days.map((d, i) => (
            <label key={d.date} className={s.day}>
              <input type="radio" name="day" checked={day === i} onChange={() => setDay(i)} />
              <span>{d.label}</span>
              <strong className="display">{d.date}</strong>
            </label>
          ))}
        </fieldset>
        <fieldset className={s.slots}>
          <legend className="sr-only">Horário</legend>
          {booking.slots.map((t, i) => (
            <label key={t} className={s.slot}>
              <input type="radio" name="slot" checked={slot === i} onChange={() => setSlot(i)} />
              {t}
            </label>
          ))}
        </fieldset>
        <label className={s.field}>
          Seu WhatsApp
          <input name="phone" type="tel" required autoComplete="tel" placeholder="(00) 00000-0000" pattern="[\d\s()+-]{10,}" title="Informe o telefone com DDD" />
        </label>
        <button className="btn" data-variant="primary" type="submit">Confirmar avaliação gratuita</button>
        <p className={s.note} aria-live="polite">{chosen}. A confirmação chega na hora pelo WhatsApp.</p>
      </form>
    </section>
  )
}
