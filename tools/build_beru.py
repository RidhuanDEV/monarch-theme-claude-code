"""Compact Beru for the Claude Code scene, from the same reference SVG and part regions as the Antigravity build."""
import sys, re, json, importlib.util
spec = importlib.util.spec_from_file_location('b', sys.argv[1])
b = importlib.util.module_from_spec(spec); spec.loader.exec_module(b)
eps = float(sys.argv[2])
scale = float(sys.argv[3])  # source units -> scene units
src = b.SRC.read_text(encoding='utf8')
sil_d = re.search(r'<clipPath id="silhouette"><path d="([^"]+)"', src).group(1)
layers = []
for attrs in re.findall(r'<path([^>]*)/>', src.split('<g id="beru-artwork"', 1)[1]):
    fill = re.search(r'fill="(#[0-9a-fA-F]{6})"', attrs).group(1).lower()
    rings = [r for r in (b.simplify_ring(r, eps) for r in b.parse_rings(re.search(r'\sd="([^"]+)"', attrs).group(1))) if r]
    if rings:
        layers.append((fill, rings))

def S(v):
    return round(v * scale, 1) if scale != 1 else round(v)

def rd(ring):
    pts = [(S(x), S(y)) for x, y in ring]
    out = [f'M{pts[0][0]} {pts[0][1]}l']
    for (x0, y0), (x1, y1) in zip(pts[:-1], pts[1:]):
        out.append(f'{round(x1 - x0, 1)} {round(y1 - y0, 1)} ')
    return (''.join(out).rstrip() + 'z').replace(' -', '-')

def art(select):
    o = []
    for fill, rings in layers:
        keep = [r for r in rings if select(r)]
        if keep:
            o.append(f'<path fill="{fill}" d="{"".join(rd(r) for r in keep)}"/>')
    return ''.join(o)

def poly(p):
    return 'M' + ' '.join(f'{S(x)} {S(y)}' for x, y in p) + 'z'

sil = [r for r in (b.simplify_ring(r, eps) for r in b.parse_rings(sil_d)) if r]
def hole(n, p):
    return [(x, max(y, b.LEG_TOP + b.HIP_COVER)) for x, y in p] if n.startswith('leg') else p
legs = {n: b.REGIONS[n] for n in ('legNear', 'legFar')}
def in_leg(r):
    return any(all(b.inside(p, hole(n, q)) for p in r) for n, q in legs.items())
W, H = S(b.VB_W), S(b.VB_H)
defs = [f'<clipPath id="bsil"><path d="{"".join(rd(r) for r in sil)}"/></clipPath>']
for n, q in legs.items():
    defs.append(f'<clipPath id="b{n}"><path d="{poly(q)}"/></clipPath>')
defs.append(f'<mask id="bbody" maskUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="#fff"/><path fill="#000" d="{"".join(poly(hole(n, q)) for n, q in legs.items())}"/></mask>')
groups = []
for n, q in (('legFar', legs['legFar']), ('legNear', legs['legNear'])):
    box = b.bbox(q)
    ax, ay = b.ANCHORS[n]
    groups.append(f'<g class="{n}" style="transform-origin:{S(ax)}px {S(ay)}px"><g clip-path="url(#b{n})">{art(lambda r, box=box: b.overlaps(b.bbox(r), box, 8))}</g></g>')
groups.append(f'<g mask="url(#bbody)">{art(lambda r: not in_leg(r))}</g>')
body = f'<g clip-path="url(#bsil)" fill-rule="evenodd">{"".join(groups)}</g>'
res = {'w': W, 'h': H, 'defs': ''.join(defs), 'body': body, 'sil': ''.join(rd(r) for r in sil),
       'feet': [S(v) for v in b.ANCHORS['feet']], 'eye': [S(v) for v in b.ANCHORS['eye']]}
json.dump(res, open(sys.argv[4], 'w', encoding='utf8'))
print('chars', len(res['defs']) + len(res['body']) + len(res['sil']))
