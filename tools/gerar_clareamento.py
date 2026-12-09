"""
Gera as duas imagens do simulador de clareamento a partir de src/assets/images/sorriso.webp:

- sorriso-antes.webp: a foto com os dentes amarelados (tom A3), que é o "Hoje".
- sorriso-dentes-claros.webp: só os dentes clareados (BL1), com o resto transparente.
  No site, essa camada fica por cima da foto e a opacidade dela é o tom escolhido na escala.

Assim o clareamento muda só os dentes: pele, lábios e fundo nunca mudam.

Uso (na raiz do projeto):  python3 tools/gerar_clareamento.py
Precisa de: pip install pillow numpy scipy
Se trocar a foto, ajuste BOCA (x0, y0, x1, y1 em pixels): a caixa onde procurar os dentes.
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

PASTA = Path(__file__).resolve().parent.parent / 'src/assets/images'
BOCA = (640, 500, 1075, 660)


def mascara_dentes(rgb: np.ndarray) -> np.ndarray:
    """Dente = claro e quase sem cor (lábio e pele são rosados), só dentro da caixa da boca."""
    v = rgb.max(axis=2)
    saturacao = (v - rgb.min(axis=2)) / np.maximum(v, 1e-3)
    dente = (v > 0.6) & (saturacao < 0.16)
    caixa = np.zeros_like(dente)
    x0, y0, x1, y1 = BOCA
    caixa[y0:y1, x0:x1] = True
    dente &= caixa
    dente = ndimage.binary_opening(dente, iterations=1)
    rotulos, n = ndimage.label(dente)
    # Dente é alto; o brilho do batom no lábio é baixinho e achatado. Fica só o que tem mais de 22 px de altura.
    altos = [i + 1 for i, fatia in enumerate(ndimage.find_objects(rotulos)) if fatia[0].stop - fatia[0].start > 22]
    dente = np.isin(rotulos, altos)
    dente = ndimage.binary_closing(dente, iterations=2)
    return ndimage.gaussian_filter(dente.astype(float), 1.2)


def main():
    foto = Image.open(PASTA / 'sorriso.webp').convert('RGB')
    rgb = np.asarray(foto, dtype=float) / 255
    alfa = mascara_dentes(rgb)[..., None]
    assert 2000 < (alfa > 0.5).sum() < 60000, 'máscara dos dentes com tamanho suspeito'

    # "Hoje" (A3): puxa os dentes para o amarelo sem mexer no sombreado.
    amarelo = rgb * np.array([1.0, 0.95, 0.82]) * 0.97
    antes = rgb * (1 - alfa) + amarelo * alfa
    Image.fromarray((antes * 255).round().astype(np.uint8)).save(PASTA / 'sorriso-antes.webp', quality=86, method=6)

    # BL1: branco neutro e um pouco mais claro, mantendo a textura (vem da luminância).
    lum = (rgb @ np.array([0.299, 0.587, 0.114]))[..., None]
    claro = np.clip(lum * 1.05 + 0.05, 0, 1) * np.array([0.99, 1.0, 1.02])
    camada = np.dstack([np.clip(claro, 0, 1), alfa[..., 0]])
    Image.fromarray((camada * 255).round().astype(np.uint8), 'RGBA').save(PASTA / 'sorriso-dentes-claros.webp', quality=90, method=6)
    print('ok:', int((alfa > 0.5).sum()), 'pixels de dente')


if __name__ == '__main__':
    main()
