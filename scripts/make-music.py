#!/usr/bin/env python3
"""Generates an original, royalty-free 60s cinematic score -> public/music.wav
Pure Python (no dependencies). Am - F - C - G progression at 80 BPM:
warm pads, sub bass, arpeggio, soft kick that builds, swells and a final hit."""
import math, random, struct, wave, os

SR = 44100
DUR = 62.0
N = int(SR * DUR)
BPM = 80
BEAT = 60 / BPM
BAR = BEAT * 4
random.seed(7)

def midi(n): return 440.0 * 2 ** ((n - 69) / 12)

# chord roots/triads (midi) : Am F C G
CHORDS = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
L = [0.0] * N
R = [0.0] * N

def env(t, a, d, total):
    if t < a: return t / a
    if t > total - d: return max(0.0, (total - t) / d)
    return 1.0

def add(buf, start, samples, gain):
    s = int(start * SR)
    for i, v in enumerate(samples):
        j = s + i
        if 0 <= j < N: buf[j] += v * gain

def intensity(t):
    # dynamic arc of the piece
    if t < 8: return 0.35 + 0.08 * t / 8
    if t < 20: return 0.45
    if t < 40: return 0.6 + 0.2 * (t - 20) / 20
    if t < 52: return 0.9
    return max(0.0, 0.9 * (1 - (t - 52) / 10))

bars = int(DUR / BAR) + 1
for b in range(bars):
    t0 = b * BAR
    if t0 >= 60: break
    ch = CHORDS[b % 4]
    k = intensity(t0)
    # Pad: detuned saws approximated by a few harmonics
    n = int(BAR * SR * 1.05)
    for vi, note in enumerate(ch + [ch[0] + 12]):
        f = midi(note)
        pan = 0.3 + 0.4 * (vi / 3)
        smp = []
        for i in range(n):
            t = i / SR
            e = env(t, 1.2, 1.0, BAR * 1.05)
            v = 0.0
            for det in (-0.12, 0.0, 0.12):
                ff = f * (1 + det / 100)
                v += math.sin(2*math.pi*ff*t) + 0.35*math.sin(4*math.pi*ff*t) + 0.12*math.sin(6*math.pi*ff*t)
            smp.append(v * e / 3)
        add(L, t0, smp, 0.045 * k * (1 - pan))
        add(R, t0, smp, 0.045 * k * pan)
    # Sub bass
    f = midi(ch[0] - 24)
    smp = [math.sin(2*math.pi*f*(i/SR)) * env(i/SR, 0.05, 0.4, BAR) for i in range(int(BAR*SR))]
    add(L, t0, smp, 0.16 * k); add(R, t0, smp, 0.16 * k)
    # Arpeggio from bar 3 (8th notes)
    if b >= 2 and t0 < 56:
        seq = [ch[0]+12, ch[1]+12, ch[2]+12, ch[1]+12, ch[0]+24, ch[2]+12, ch[1]+12, ch[2]+12]
        step = BEAT / 2
        for si, note in enumerate(seq):
            f = midi(note)
            ln = int(step * 1.8 * SR)
            smp = [math.sin(2*math.pi*f*(i/SR)) * math.exp(-4*(i/SR)) * (1 - math.exp(-200*(i/SR))) for i in range(ln)]
            pan = 0.25 if si % 2 else 0.75
            add(L, t0 + si*step, smp, 0.07 * k * (1-pan))
            add(R, t0 + si*step, smp, 0.07 * k * pan)
    # Kick from 16s, every beat; snare-ish noise on 2 & 4 from 28s
    for q in range(4):
        tb = t0 + q * BEAT
        if 16 <= tb < 56:
            ln = int(0.35 * SR)
            smp = []
            ph = 0.0
            for i in range(ln):
                t = i / SR
                ph += 2*math.pi*(45 + 110*math.exp(-30*t)) / SR
                smp.append(math.sin(ph) * math.exp(-9*t))
            add(L, tb, smp, 0.33*k); add(R, tb, smp, 0.33*k)
        if 28 <= tb < 56 and q in (1, 3):
            ln = int(0.25 * SR)
            smp = [(random.random()*2-1) * math.exp(-18*(i/SR)) for i in range(ln)]
            add(L, tb, smp, 0.08*k); add(R, tb, smp, 0.08*k)

# Riser swells before section changes + final impact
for hit in (20.0, 40.0, 52.0):
    ln = int(3.0 * SR)
    smp = [(random.random()*2-1) * (i/ln)**2 * 0.5 + math.sin(2*math.pi*(200+800*(i/ln))*(i/SR))*(i/ln)**3*0.3 for i in range(ln)]
    add(L, hit-3, smp, 0.12); add(R, hit-3, smp, 0.12)
    ln = int(2.5 * SR)
    smp = []
    ph = 0.0
    for i in range(ln):
        t = i / SR
        ph += 2*math.pi*(38 + 60*math.exp(-8*t)) / SR
        smp.append(math.sin(ph)*math.exp(-1.8*t) + (random.random()*2-1)*math.exp(-6*t)*0.3)
    add(L, hit, smp, 0.35); add(R, hit, smp, 0.35)

# Simple stereo delay "reverb" + soft limiter + global fades
def verb(buf):
    out = buf[:]
    for d, g in ((0.113, 0.28), (0.229, 0.2), (0.371, 0.14), (0.53, 0.09)):
        ds = int(d*SR)
        for i in range(ds, N): out[i] += buf[i-ds] * g
    return out
L, R = verb(L), verb(R[::1])
peak = max(max(abs(x) for x in L), max(abs(x) for x in R))
os.makedirs("public", exist_ok=True)
with wave.open("public/music.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    frames = bytearray()
    for i in range(int(60.5*SR)):
        t = i / SR
        fade = min(1.0, t / 1.5, max(0.0, (60.5 - t) / 2.5))
        for v in (L[i], R[i]):
            x = math.tanh(1.6 * v / peak) / math.tanh(1.6) * 0.85 * fade
            frames += struct.pack('<h', int(x * 32767))
    w.writeframes(bytes(frames))
print("wrote public/music.wav")
