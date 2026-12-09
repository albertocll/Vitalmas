# Uso: python3 docs/capturas/qr.py "https://albertocll.github.io/Vitalmas/demo/" docs/img/qr-demo.png
# Necesita: pip install qrcode cairosvg
# QR al estilo de Hot Guy Loading con los colores de Vitalmas: puntos redondos,
# esquinas redondeadas y el logo en el centro.
import sys, qrcode, cairosvg
URL, OUT = sys.argv[1], sys.argv[2]
FONDO, TINTA = "#06B6D4", "#0B1220"
qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_H, border=0)
qr.add_data(URL); qr.make(fit=True)
m = qr.get_matrix(); n = len(m)
celda, margen = 24, 72
tam = n * celda + 2 * margen
hueco = int(n * 0.30) | 1                      # zona central reservada para el logo (impar)
c0 = (n - hueco) // 2
def en_buscador(r, c):
    return any(r0 <= r < r0 + 7 and k0 <= c < k0 + 7 for r0, k0 in [(0, 0), (0, n - 7), (n - 7, 0)])
partes = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {tam} {tam}">',
          f'<rect width="{tam}" height="{tam}" rx="{celda*2}" fill="{FONDO}"/>']
for r in range(n):
    for c in range(n):
        if not m[r][c] or en_buscador(r, c): continue
        if c0 - 1 <= r <= c0 + hueco and c0 - 1 <= c <= c0 + hueco: continue
        x = margen + c * celda + celda / 2; y = margen + r * celda + celda / 2
        partes.append(f'<circle cx="{x}" cy="{y}" r="{celda*0.42}" fill="{TINTA}"/>')
for r0, k0 in [(0, 0), (0, n - 7), (n - 7, 0)]:
    x = margen + k0 * celda; y = margen + r0 * celda
    partes.append(f'<rect x="{x+celda/2}" y="{y+celda/2}" width="{celda*6}" height="{celda*6}" rx="{celda*1.8}" fill="none" stroke="{TINTA}" stroke-width="{celda}"/>')
    partes.append(f'<rect x="{x+celda*2}" y="{y+celda*2}" width="{celda*3}" height="{celda*3}" rx="{celda*0.9}" fill="{TINTA}"/>')
lado = hueco * celda; lx = margen + c0 * celda; ly = lx
partes.append(f'<rect x="{lx}" y="{ly}" width="{lado}" height="{lado}" rx="{lado*0.22}" fill="{TINTA}"/>')
s = lado * 0.70 / 64; ox = lx + lado * 0.15; oy = ly + lado * 0.15
partes.append(f'<g transform="translate({ox} {oy}) scale({s})">'
              f'<rect x="5" y="22" width="54" height="20" rx="9" fill="{FONDO}"/>'
              f'<rect x="22" y="5" width="20" height="54" rx="9" fill="{FONDO}"/>'
              f'<polyline points="11,32 22,32 26.5,24.5 32.5,40 37,32 53,32" fill="none" stroke="{TINTA}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>')
partes.append('</svg>')
svg = "\n".join(partes)
open(OUT.replace(".png", ".svg"), "w").write(svg)
cairosvg.svg2png(bytestring=svg.encode(), write_to=OUT, output_width=900, output_height=900)
