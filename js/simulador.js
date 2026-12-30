/* Simuladores. Começam nos valores originais do documento; faixa = intervalo citado no documento. Nada aqui altera as projeções oficiais. */
(function () {
  'use strict';
  var BASE = {
    1: [['s', 'Streams/ano', 80, 0, 200, 5, ' mi', [80, 120], 21], ['r', 'R$ por 1.000 streams', 8, 1, 15, .5, '', [8, 10.5], 24], ['v', 'Views/ano no YouTube', 150, 0, 400, 10, ' mi', [150, 300], 22], ['p', 'RPM do YouTube (R$)', 3, 0, 15, .5, '', [3, 12], 26], ['d', 'Distribuidora', 15, 0, 40, 1, '%', [15, 30], 24]],
    2: [['b', 'Streaming/YouTube das verticais', 300, 0, 1200, 50, ' mil', [300, 800], 41], ['x', 'Multiplicador do ecossistema', 2, 1, 6, .5, 'x', [2, 5], 41]]
  };
  var est = {};
  function zera(k) { est[k] = {}; BASE[k].forEach(function (c) { est[k][c[0]] = c[2]; }); } zera(1); zera(2);
  function conta(k, e) {
    if (k === 1) { var a = e.s * 1e3 * e.r, b = e.v * 1e3 * e.p; return { v1: a, v2: b, t: a + b, liq: (a + b) * (1 - e.d / 100) }; }
    var c = e.b * 1e3, t = c * e.x; return { v1: c, v2: t - c, t: t };
  }
  function brl(v) { return v >= 1e6 ? 'R$ ' + (v / 1e6).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' mi' : 'R$ ' + (v / 1e3).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mil'; }
  function liga(el) {
    var k = window.SIM.qual(el), $ = window.UT.$, $$ = window.UT.$$, e = est[k], ant = null, q = 0;
    $('.ctrl', el).innerHTML = BASE[k].map(function (c, i) { return '<label><span>' + c[1] + '<output></output></span><div class="tr"><em style="left:' + (c[7][0] - c[3]) / (c[4] - c[3]) * 100 + '%;width:' + (c[7][1] - c[7][0]) / (c[4] - c[3]) * 100 + '%"></em><i class="puxa" style="--i:' + i + '"></i><input type="range" data-k="' + c[0] + '" min="' + c[3] + '" max="' + c[4] + '" step="' + c[5] + '" aria-label="' + c[1] + '"></div></label>'; }).join('') + '<p class="S">Faixa colorida: intervalo do documento</p>';
    function por(r) { $('[data-s=t]', el).textContent = brl(r.t); $('[data-s=m]', el).textContent = brl(r.t / 12) + ' por mês'; $('[data-s=v1]', el).textContent = brl(r.v1); $('[data-s=v2]', el).textContent = brl(r.v2); var d = $('[data-s=d]', el); if (d) d.textContent = 'Depois da distribuidora: ' + brl(r.liq); }
    function pinta() {
      BASE[k].forEach(function (c, i) { var l = $$('.ctrl label', el)[i]; $('input', l).value = e[c[0]]; $('.tr', l).style.setProperty('--v', (e[c[0]] - c[3]) / (c[4] - c[3])); $('output', l).textContent = e[c[0]].toLocaleString('pt-BR') + c[6]; $('input', l).setAttribute('aria-valuetext', e[c[0]].toLocaleString('pt-BR') + c[6]); });
      var r = conta(k, e), m = r.t || 1; $('[data-s=b1]', el).style.width = r.v1 / m * 100 + '%'; $('[data-s=b2]', el).style.width = r.v2 / m * 100 + '%';
      cancelAnimationFrame(q); if (!ant || !window.MOVE) { por(r); ant = r; return; }
      var a = ant, t0 = performance.now(); ant = r; (function f(t) { var p = Math.min(1, Math.max(0, (t - t0) / 380)), z = 1 - Math.pow(1 - p, 3), o = {}; for (var n in r) o[n] = a[n] + (r[n] - a[n]) * z; por(p === 1 ? r : o); if (p < 1 && el.isConnected) q = requestAnimationFrame(f); })(t0);
    }
    $('.ctrl', el).oninput = function (ev) { el.classList.add('usou'); e[ev.target.dataset.k] = +ev.target.value; pinta(); };
    $('[data-rest]', el).onclick = function () { zera(k); e = est[k]; pinta(); }; pinta();
  }
  window.SIM = { liga: liga, conta: conta, base: BASE, qual: function (el) { return +el.dataset.sim; } };
})();
