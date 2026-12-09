import type { CSSProperties } from 'react'

type Props = { src: string; crop: readonly number[]; ratio: number; className?: string }

/**
 * Mostra só um pedaço de uma imagem maior. `crop` é [x, y, largura, altura] em % da imagem
 * e `ratio` é largura/altura da imagem original. Vários recortes reaproveitam o mesmo arquivo.
 */
export function Crop({ src, crop: [x, y, w, h], ratio, className }: Props) {
  const style: CSSProperties = {
    aspectRatio: `${(w * ratio) / h}`,
    backgroundImage: `url(${src})`,
    backgroundSize: `${10000 / w}% ${10000 / h}%`,
    backgroundPosition: `${(x / (100 - w)) * 100}% ${(y / (100 - h)) * 100}%`,
  }
  return <span className={className} style={style} aria-hidden="true" />
}
