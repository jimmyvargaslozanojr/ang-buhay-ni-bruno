"""Make the series' brand audio: outro.wav (3.2 s sign-off), 48 kHz stereo.
A lazy, coffee-break motif (walking bass + two plucks + the "da-da" from the intro). There is no intro.wav:
the fixed intro is acted in each episode with the cup taps and the "da-da" sting from the mixer.
Generated, so safe to publish; swap for a produced jingle later and keep the file name and length.

Usage: python projects/ang-buhay-ni-bruno/brand/kit/make_brand_audio.py
"""
import sys
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / 'studio' / 'tools'))
from mix_audio import SR, place, pluck, pad, kick, hat, bass, sfx, hz, write_wav  # noqa: E402

OUT = Path(__file__).resolve().parent / 'audio'


def outro(D=3.2):
    x = np.zeros(int(D * SR)); beat = 60 / 96
    walk = [41, 45, 48, 50, 53, 50, 48, 45]  # F walking bass
    for i, m in enumerate(walk):
        t = i * beat * 0.5
        if t < D - 0.6: place(x, bass(hz(m), beat * 0.45), t, 0.32)
        if i % 2 == 0 and t < D - 0.6: place(x, kick(0.25), t, 0.25)
        place(x, np.pad(hat(0.04, 0.2), (0, 0)), t + beat * 0.25, 0.6)
    for t, m in [(0.0, 77), (0.31, 81), (0.62, 84), (1.25, 81), (1.56, 79)]:
        place(x, pluck(hz(m), 0.5, 1.2), t, 0.16)
    place(x, pad([hz(n) for n in [53, 57, 60, 64]], 1.6), 1.6, 0.18)
    place(x, sfx('dada'), 2.0, 0.9)
    place(x, sfx('tap'), 2.65, 1.0)
    x *= np.minimum(1, np.linspace(D / 0.25, 0, len(x)))  # fade the tail
    return x


def stereo(x, width=0.008):
    r = np.roll(x, int(width * SR)); return np.stack([x * 0.9 + r * 0.1, x * 0.1 + r * 0.9], axis=1)


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    o = outro(); o *= 0.89 / (np.abs(o).max() + 1e-9)
    write_wav(OUT / 'outro.wav', stereo(o))
    print('wrote', OUT / 'outro.wav', round(len(o) / SR, 2), 's')
