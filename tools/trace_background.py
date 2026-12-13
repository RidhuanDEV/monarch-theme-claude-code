"""Posterize the Antigravity default background into a stacked vector scene (no raster)."""
import sys, json
import numpy as np
import cv2

src, out, width, k, eps, min_area = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), float(sys.argv[5]), float(sys.argv[6])
img = cv2.imdecode(np.fromfile(src, dtype=np.uint8), cv2.IMREAD_COLOR)
h0, w0 = img.shape[:2]
height = round(width * h0 / w0)
img = cv2.resize(img, (width, height), interpolation=cv2.INTER_AREA)
img = cv2.bilateralFilter(img, 7, 40, 7)

data = img.reshape(-1, 3).astype(np.float32)
crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 40, 0.5)
_, labels, centers = cv2.kmeans(data, k, None, crit, 3, cv2.KMEANS_PP_CENTERS)
lum = centers @ np.array([0.114, 0.587, 0.299], dtype=np.float32)
order = np.argsort(lum)
rank = np.empty(k, dtype=np.int32)
rank[order] = np.arange(k)
r = rank[labels.ravel()].reshape(height, width)

def hexc(bgr):
    b, g, rr = [int(round(v)) for v in bgr]
    return f'#{rr:02x}{g:02x}{b:02x}'

def path_d(contours, hier):
    parts = []
    for c in contours:
        if abs(cv2.contourArea(c)) < min_area:
            continue
        a = cv2.approxPolyDP(c, eps, True).reshape(-1, 2)
        if len(a) < 3:
            continue
        s = [f'M{a[0][0]} {a[0][1]}']
        rel = []
        for (x0, y0), (x1, y1) in zip(a[:-1], a[1:]):
            rel.append(f'{x1 - x0} {y1 - y0}')
        s.append('l' + ' '.join(rel) + 'z')
        parts.append(''.join(s).replace(' -', '-'))
    return ''.join(parts)

kernel = np.ones((2, 2), np.uint8)
layers = [f'<rect width="{width}" height="{height}" fill="{hexc(centers[order[0]])}"/>']
for i in range(1, k):
    mask = (r >= i).astype(np.uint8) * 255
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel)
    contours, hier = cv2.findContours(mask, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    d = path_d(contours, hier)
    if d:
        layers.append(f'<path fill="{hexc(centers[order[i]])}" d="{d}"/>')
body = ''.join(layers)
with open(out, 'w', encoding='utf8') as f:
    json.dump({'w': width, 'h': height, 'body': body}, f)
print(width, height, len(body))
