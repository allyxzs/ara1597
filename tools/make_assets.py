#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif (PIL, offline, deterministic).

Rich render faithful to the real UI: same dark glass panel, accent colour,
hero motif and the exact numbers/items of the offline demo.
"""
import math, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W, H = 1200, 675
BG = (7, 11, 20); PANEL = (17, 24, 39); CARD = (255, 255, 255)
INK = (241, 245, 249); MUT = (148, 163, 184); LINE = (255, 255, 255)
def rgb(h): return tuple(int(h[i:i+2], 16) for i in (1, 3, 5))
def font(sz, bold=True):
    names = ("DejaVuSans-Bold.ttf", "DejaVuSans.ttf") if bold else ("DejaVuSans.ttf", "DejaVuSans-Bold.ttf")
    for base in ("/usr/share/fonts/truetype/dejavu/", "/usr/share/fonts/truetype/liberation/"):
        for name in names:
            p = base + name
            if os.path.exists(p): return ImageFont.truetype(p, sz)
    return ImageFont.load_default()
def canvas(accent):
    im = Image.new("RGB", (W, H), BG); d = ImageDraw.Draw(im, "RGBA"); ac = rgb(accent)
    d.ellipse([-260, -300, 620, 300], fill=ac + (52,))
    d.ellipse([W - 420, H - 260, W + 260, H + 320], fill=ac + (30,))
    d.rounded_rectangle([34, 28, W - 34, H - 28], 30, fill=PANEL + (235,), outline=(255, 255, 255, 48), width=2)
    return im, d, ac
def header(d, ac, n, motif, name, tagline):
    d.rounded_rectangle([64, 52, 64 + 30 + len(motif) * 11 + 92, 94], 21, fill=(255, 255, 255, 20), outline=(255, 255, 255, 60), width=1)
    d.text((84, 62), f"ARA {n} \u00b7 {motif}", fill=INK, font=font(19))
    x = W - 64
    for lab in ("ES", "PT", "EN"):
        x -= 58
        on = lab == "EN"
        d.rounded_rectangle([x, 52, x + 50, 94], 21, fill=ac if on else (255, 255, 255, 22))
        d.text((x + 11, 62), lab, fill=(17, 24, 39) if on else INK, font=font(18))
    d.text((64, 108), name, fill=INK, font=font(42))
    d.text((64, 160), tagline, fill=MUT, font=font(21, False))
def footer(d, ac, n):
    d.text((64, H - 62), f"EN / PT / ES   \u00b7   127.0.0.1:{n}0   \u00b7   local & private   \u00b7   offline demo", fill=ac, font=font(18))
def card(d, box, ac=None, fill=18):
    d.rounded_rectangle(box, 20, fill=(255, 255, 255, fill), outline=(255, 255, 255, 42), width=1)
    if ac: d.rounded_rectangle([box[0], box[1], box[0] + 7, box[3]], 3, fill=ac)
def metric(d, x, y, w, value, label, ac):
    card(d, [x, y, x + w, y + 92])
    d.text((x + 20, y + 12), str(value), fill=ac, font=font(36 if len(str(value)) <= 6 else 25))
    d.text((x + 20, y + 56), label, fill=MUT, font=font(16, False))
def bar(d, x, y, w, frac, ac, h=12):
    d.rounded_rectangle([x, y, x + w, y + h], h // 2, fill=(255, 255, 255, 28))
    if frac > 0: d.rounded_rectangle([x, y, x + max(h, int(w * min(1.0, frac))), y + h], h // 2, fill=ac)
def reveal(frac, n): return max(1, math.ceil(frac * n))
def save(frame):
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    frame(1.0).save(os.path.join(ROOT, "assets", "print.png"))
    frames = [frame((i + 1) / 12).resize((960, 540)) for i in range(12)]
    frames[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=160, loop=0)
    print("assets ok")

ACCENT = "#4ade80"
# Real demo output (ref 2026-12-18): 8 dates, next in 7 days, 2 within 30 days.
ITEMS = [("Dec 25", "Year-end civic pause", "civic", 7),
         ("Jan 1", "New year \u00b7 review deadlines", "planning", 14),
         ("Mar 15", "Consumer rights awareness", "consumer", 87),
         ("May 1", "Workers day observance", "work", 134),
         ("Sep 7", "Independence day observance", "civic", 263),
         ("Dec 10", "Human rights day", "rights", 357)]
def frame(frac):
    im, d, ac = canvas(ACCENT)
    header(d, ac, 1597, "civic calendar wheel", "Rights Calendar",
           "Civic dates and deadlines, never by surprise.")
    # conic calendar wheel like the UI .wheel, centre = days to next date
    cx, cy, r = 250, 398, 158
    segs = [ac, (30, 41, 59), tuple(int(c * 0.55) for c in ac), (15, 23, 42)]
    for i in range(12):
        a0 = -90 + i * 30
        d.pieslice([cx - r, cy - r, cx + r, cy + r], a0, a0 + 28,
                   fill=segs[i % 4] if i < reveal(frac, 12) else (30, 41, 59))
    d.ellipse([cx - 92, cy - 92, cx + 92, cy + 92], fill=(11, 17, 32), outline=(255, 255, 255, 60), width=2)
    d.text((cx - d.textlength("7", font=font(84)) / 2, cy - 66), "7", fill=ac, font=font(84))
    d.text((cx - d.textlength("days to Dec 25", font=font(17)) / 2, cy + 34), "days to Dec 25", fill=MUT, font=font(17))
    metric(d, 470, 206, 196, 8, "civic dates", ac)
    metric(d, 682, 206, 216, 2, "within 30 days", ac)
    metric(d, 914, 206, 222, "2026-12-18", "reference date", ac)
    # upcoming rows with distance bars (log-ish scale capped at 357)
    for i, (dt, title, cat, days) in enumerate(ITEMS):
        if i >= reveal(frac, len(ITEMS)): break
        y = 316 + i * 46
        card(d, [470, y, 1136, y + 40], ac=ac if days <= 30 else None)
        d.text((492, y + 9), dt, fill=ac, font=font(18))
        d.text((580, y + 9), title, fill=INK, font=font(18))
        bar(d, 492, y + 30, 470, (math.log1p(days) / math.log1p(357)) * frac, ac, 6)
        lab = f"{days}d"
        d.text((1112 - d.textlength(lab, font=font(18)), y + 9), lab, fill=ac, font=font(18))
    footer(d, ac, 1597)
    return im
if __name__ == "__main__": save(frame)
