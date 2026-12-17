"""m33 still-photo finish (brand bible v1.0, p.17).

usage:  py tools/finish.py input.jpg public/photos/frontier-space.jpg [--cx 0.5] [--cy 0.5]

crops to 4:3 around --cx / --cy (0 = left or top edge, 1 = right or bottom edge), resizes to 1600 px wide,
lifts blacks +3.5%, whites -1.5%, saturation -4%, adds a red glow only where
luminance > 0.70 (strength 0.5), then grain 0.035, strongest in the midtones.
needs: pip install pillow numpy
"""
import argparse
import numpy as np
from PIL import Image, ImageFilter


def finish(src, dst, crop_cx=0.5, width=1600, seed=33, crop_cy=0.5):
    im = Image.open(src).convert("RGB")
    tw = min(im.width, round(im.height * 4 / 3))
    x0 = max(0, min(im.width - tw, round(im.width * crop_cx) - tw // 2))
    th = min(im.height, round(im.width * 3 / 4))
    y0 = max(0, min(im.height - th, round(im.height * crop_cy) - th // 2))
    im = im.crop((x0, y0, x0 + tw, y0 + th))
    h = round(im.height * width / im.width)
    im = im.resize((width, h), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32) / 255.0
    a = 0.035 + a * (0.985 - 0.035)
    lum = (0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2])[..., None]
    a = lum + (a - lum) * 0.96
    lum = 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
    m = np.clip((lum - 0.70) / 0.30, 0, 1)
    m = m * m * (3 - 2 * m)
    m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(width * 0.012))).astype(np.float32) / 255.0
    glow = m[..., None] * np.array([1.0, 0.32, 0.18], dtype=np.float32) * 0.5
    a = 1 - (1 - a) * (1 - glow)
    g = np.random.default_rng(seed).normal(0, 1, (h, width)).astype(np.float32)
    g = np.asarray(Image.fromarray(((g * 40) + 128).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))).astype(np.float32)
    g = (g - g.mean()) / g.std()
    lum = 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
    a = a + (g * 0.035 * 4 * lum * (1 - lum))[..., None]
    Image.fromarray((a.clip(0, 1) * 255 + 0.5).astype(np.uint8)).save(dst, "JPEG", quality=86, optimize=True, progressive=True)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("dst")
    ap.add_argument("--cx", type=float, default=0.5)
    ap.add_argument("--cy", type=float, default=0.5)
    args = ap.parse_args()
    finish(args.src, args.dst, args.cx, crop_cy=args.cy)
    print("wrote", args.dst)
