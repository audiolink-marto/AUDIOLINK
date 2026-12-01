/* DESPIECE RH · despiece-graficas.js · v1.0
   v1.0 (archivo nuevo): gráficas de material, costos y margen. Solo dibujo: sin Firebase,
   sin librerías y sin fórmulas de costo (recibe las cifras ya calculadas). Reutilizable.

   USO: <script src="despiece-graficas.js"></script>
   Las tres funciones devuelven HTML (texto). Si no hay datos que mostrar devuelven ''.
     DespieceGraficas.material(resultado, op)
        resultado: el de DespieceMotor.calcular() (areas en mm²)
     DespieceGraficas.costos(filas, op)
        filas: [{ nombre, valor }]  · las de valor 0 no salen; ordena de mayor a menor
     DespieceGraficas.margen({ costo, ganancia, total }, op)
     op (opcional): { dinero(n) -> texto, area(mm2) -> texto, numero(n, decimales) -> texto,
                      claro: true  (fuerza colores de papel claro, para reportes) }

   COLORES: usan las variables --txt, --muted, --brd y --surf-light de la página, si existen.
   Tema claro: <html data-tema="light">. Cada tramo lleva rótulo y cifra: no depende solo del color. */
(function (raiz) {
  'use strict';

  const VERSION = '1.0';

  // combinaciones validadas para daltonismo y contraste (fondos #151517 y #ffffff)
  const OSCURO = '--dg-pz:#c98500;--dg-sob:#3987e5;--dg-per:#c4527f';
  const CLARO = '--dg-pz:#a87817;--dg-sob:#2a78d6;--dg-per:#c2417a';
  const CSS = `
.dg{${OSCURO};margin-top:14px;color:var(--txt,#eee);font-size:.84rem}
:root[data-tema="light"] .dg,.dg.dg-claro{${CLARO}}
.dg.dg-claro{--txt:#1c1a17;--muted:#5f5a51;--surf-light:#f3f0e8}
.dg-t{font-weight:700;margin-bottom:8px}
.dg-fila{margin-top:10px;break-inside:avoid}
.dg-cab{display:flex;justify-content:space-between;gap:10px;margin-bottom:4px}
.dg-cab span:first-child{min-width:0;word-break:break-word}
.dg-cab span:last-child{white-space:nowrap;font-family:var(--M,monospace)}
.dg-barra{display:flex;gap:2px;height:18px}
.dg-barra i{display:block;height:100%;min-width:2px;flex-basis:0}
.dg-barra i:first-child{border-radius:2px 0 0 2px}
.dg-barra i:last-child{border-radius:0 4px 4px 0}
.dg-barra i:only-child{border-radius:2px 4px 4px 2px}
.dg-riel{height:12px;background:var(--surf-light,rgba(128,128,128,.15));border-radius:0 4px 4px 0}
.dg-riel i{display:block;height:100%;min-width:2px;background:var(--dg-pz);border-radius:0 4px 4px 0}
.dg-ley{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:5px;font-size:.78rem;color:var(--muted,#999)}
.dg-ley span{display:inline-flex;align-items:center;gap:5px}
.dg-ley b{color:var(--txt,#eee);font-weight:500}
.dg-ley em{display:inline-block;width:10px;height:10px;border-radius:2px;flex:none}
.dg i,.dg em{-webkit-print-color-adjust:exact;print-color-adjust:exact}
`;
  function estilos() {
    if (typeof document === 'undefined' || document.getElementById('dg-css')) return;
    const s = document.createElement('style');
    s.id = 'dg-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = v => (isFinite(+v) && +v > 0) ? +v : 0;

  function opciones(op) {
    const numero = (n, d) => Number(n).toLocaleString('es-CO', { maximumFractionDigits: d });
    return Object.assign({
      numero,
      dinero: n => '$ ' + numero(n, 0),
      area: mm2 => numero(mm2 / 1e6, 2) + ' m²',
      claro: false
    }, op);
  }
  const pct = (v, total, op) => op.numero(total ? v / total * 100 : 0, 1) + ' %';
  const caja = (titulo, cuerpo, op) =>
    '<div class="dg' + (op.claro ? ' dg-claro' : '') + '"><div class="dg-t">' + titulo + '</div>' + cuerpo + '</div>';

  /* barra apilada con su leyenda. partes: [{ nombre, valor, color, texto }] */
  function apilada(rotulo, derecha, partes, total, op) {
    const hay = partes.filter(p => num(p.valor) > 0);
    const resumen = partes.map(p => p.nombre + ' ' + pct(num(p.valor), total, op) + ', ' + p.texto).join('; ');
    return '<div class="dg-fila"><div class="dg-cab"><span>' + esc(rotulo) + '</span><span>' + esc(derecha) + '</span></div>' +
      '<div class="dg-barra" role="img" aria-label="' + esc(rotulo + ': ' + resumen) + '">' +
      hay.map(p => '<i style="flex-grow:' + num(p.valor) / total + ';background:var(' + p.color + ')" title="' + esc(p.nombre + ': ' + p.texto + ' (' + pct(p.valor, total, op) + ')') + '"></i>').join('') +
      '</div><div class="dg-ley">' +
      partes.map(p => '<span><em style="background:var(' + p.color + ')"></em>' + esc(p.nombre) + ' <b>' + pct(num(p.valor), total, op) + ' · ' + esc(p.texto) + '</b></span>').join('') +
      '</div></div>';
  }

  function material(R, op) {
    estilos(); op = opciones(op);
    if (!R || !R.laminas || !R.laminas.length || !num(R.totales.area)) return '';
    const fila = (rotulo, h) => apilada(rotulo, op.area(h.area), [
      { nombre: 'Piezas', valor: h.areaPiezas, color: '--dg-pz' },
      { nombre: 'Sobrantes útiles', valor: h.areaSobrantes, color: '--dg-sob' },
      { nombre: 'Desperdicio', valor: h.areaPerdida, color: '--dg-per' }
    ].map(p => Object.assign(p, { texto: op.area(p.valor) })), h.area, op);
    const n = R.totales.numLaminas;
    return caja('Uso del material',
      fila('Total (' + n + (n === 1 ? ' lámina)' : ' láminas)'), R.totales) +
      R.laminas.map(h => fila('Lámina ' + h.numero, h)).join('') +
      '<div class="dg-ley">El desperdicio incluye sierra y refilado.</div>', op);
  }

  function costos(filas, op) {
    estilos(); op = opciones(op);
    const lista = (filas || []).filter(f => num(f.valor) > 0).sort((a, b) => b.valor - a.valor);
    if (!lista.length) return '';
    const total = lista.reduce((s, f) => s + f.valor, 0), mayor = lista[0].valor;
    return caja('Costos por rubro', lista.map(f =>
      '<div class="dg-fila"><div class="dg-cab"><span>' + esc(f.nombre) + '</span><span>' + esc(op.dinero(f.valor)) + ' · ' + pct(f.valor, total, op) + '</span></div>' +
      '<div class="dg-riel" aria-hidden="true"><i style="width:' + (f.valor / mayor * 100) + '%"></i></div></div>').join('') +
      '<div class="dg-ley">Porcentajes sobre el costo total.</div>', op);
  }

  function margen(d, op) {
    estilos(); op = opciones(op);
    if (!d || !num(d.total)) return '';
    return caja('Margen', apilada('Precio al cliente', op.dinero(d.total), [
      { nombre: 'Costo', valor: d.costo, color: '--dg-sob' },
      { nombre: 'Ganancia', valor: d.ganancia, color: '--dg-pz' }
    ].map(p => Object.assign(p, { texto: op.dinero(p.valor) })), d.total, op) +
      '<div class="dg-ley">Porcentajes sobre el precio al cliente.</div>', op);
  }

  const api = { VERSION, material, costos, margen };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.DespieceGraficas = api;
})(typeof self !== 'undefined' ? self : this);
