import s from './SectionHead.module.css'

type Props = { title: string; lead?: string; id?: string; tone?: 'light' }

export function SectionHead({ title, lead, id, tone }: Props) {
  return (
    <div className={s.head} data-tone={tone}>
      <h2 id={id} className={`display ${s.title}`}>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  )
}
