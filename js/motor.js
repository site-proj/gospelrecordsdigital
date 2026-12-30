/* Motor: palco horizontal, elemento contínuo, transições, menu, apresentador, impressão. Sem bibliotecas. */
(function () {
  'use strict';
  var T = window.TELAS, C = window.CAPS, D = window.DOC, $ = window.UT.$, $$ = window.UT.$$, B = document.body;
  var qs = new URLSearchParams(location.search), LAB = qs.has('lab');
  var calmo = matchMedia('(prefers-reduced-motion: reduce)').matches; window.MOVE = !calmo;
  var i = -1, vez = 0, tempos = [], dkl = null, giro = 0, vivas = [];
  var EZ = 'cubic-bezier(.42,0,.06,1)', palco = $('#palco'), disco = $('#disco');
  var fluxo = matchMedia('(orientation: portrait), (max-height: 520px)');

  /* ---------- disco ---------- */
  function rem() { return parseFloat(getComputedStyle(document.documentElement).fontSize); }
  function poeDisco(l, p, ja) {
    dkl = [l, p]; var r = rem(), W = innerWidth, H = innerHeight, x, y, d;
    if (fluxo.matches) { var q = p || [W > H ? 93 : 87, W > H ? 9 : 5.5, l[2] && !T[Math.max(i, 0)].h.includes('disc-svg') ? (W > H ? 9 : 34) : 0, l[3]]; x = W * q[0] / 100; y = H * q[1] / 100; d = W * q[2] / 100; l = q; } else { x = W / 2 + (l[0] - 50) * r; y = (H - 46) / 2 + (l[1] - 28.125) * r; d = l[2] * r; }
    disco.style.transition = ja || calmo ? 'none' : ''; disco.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + Math.max(d / 1000, .0001).toFixed(4) + ')'; disco.dataset.pele = l[3];
    rastro(x, y, d * (l[3] === 'esp' || l[3] === 'corte' ? .36 : /cheio|onda/.test(l[3]) ? 1 : 0), ja || calmo);
  }
  /* motion blur do elemento: quatro ecos com atraso crescente formam o rastro */
  var ecos = [1, 2, 3, 4].map(function (k) { var e = document.createElement('i'); e.className = 'eco'; palco.insertBefore(e, disco); return e; }), ult = null;
  function rastro(x, y, d, seco) {
    var de = ult; ult = [x, y, d]; if (seco || !de || !d || Math.hypot(x - de[0], y - de[1]) < 60) return;
    ecos.forEach(function (e, k) { e.dataset.pele = disco.dataset.pele; e.animate([{ transform: 'translate(' + de[0] + 'px,' + de[1] + 'px) scale(' + Math.max(de[2], 1) / 1000 + ')', opacity: .34 - k * .07 }, { opacity: .3 - k * .06, offset: .7 }, { transform: 'translate(' + x + 'px,' + y + 'px) scale(' + d / 1000 + ')', opacity: 0 }], { duration: 900, delay: 28 * (k + 1), easing: EZ, fill: 'backwards' }); });
  }
  function centro() { var l = dkl && dkl[0] || [50, 28, 0]; if (fluxo.matches) return [innerWidth * .87, innerHeight * .055]; var r = rem(); return [innerWidth / 2 + (l[0] - 50) * r, (innerHeight - 46) / 2 + (l[1] - 28.125) * r]; }

  /* ---------- montagem ---------- */
  function monta(n, parada) {
    var t = T[n], f = document.createElement('div'), e = document.createElement('section');
    f.className = 'fundo bg-' + t.bg; if (t.foto) f.innerHTML = /mp4$/.test(t.foto) ? '<video disablepictureinpicture muted loop playsinline ' + (parada ? 'preload="metadata"' : 'autoplay') + ' src="' + t.foto + '"></video><i></i>' : '<img src="' + t.foto + '" alt=""><i></i>';
    e.className = 'tela bg-' + t.bg + (/disc-svg(?! mini)/.test(t.h) ? ' sd' : '') + (t.baixo ? ' baixo' : '') + (parada ? '' : ' viva'); e.dataset.n = n; if (t.sim) e.dataset.sim = t.sim; e.setAttribute('aria-label', t.t); e.innerHTML = '<div class="cena">' + t.h + (t.filme || t.final ? '' : '<img class="a selo" src="assets/marca/gospel-records-digital-' + (t.bg === 'kids' ? 'amarelo' : /branco|samba/.test(t.bg) ? 'positivo' : 'negativo') + '.svg" alt="Gospel Records Digital">') + '</div>'; return { f: f, e: e, t: t };
  }
  var api = { disco: function (l, p) { poeDisco(l, p); }, depois: function (f, ms) { var v = vez; tempos.push(setTimeout(function () { if (v === vez) f(); }, ms)); }, gira: function (g) { giro = g; disco.style.setProperty('--g', g + 'deg'); } };
  function conta(el) {
    $$('.n', el).forEach(function (n) { var b = $('i', n), v = +n.dataset.n, c = +n.dataset.c, t0, ms = 1400, f = function (x) { return x.toLocaleString('pt-BR', { minimumFractionDigits: c, maximumFractionDigits: c }); }; n.style.setProperty('--w', b.offsetWidth + 'px'); b.textContent = f(0);
      requestAnimationFrame(function q(t) { if (!b.isConnected) return; t0 = t0 || t + 250; var p = Math.max(0, Math.min(1, (t - t0) / ms)); b.textContent = f(p === 1 ? v : v * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(q); }); });
  }
  /* um vídeo só por tela: o quadro vertical copia os quadros do horizontal */
  function espelha(el) {
    var a = $('.longo video', el), b = $('.curto video', el); if (!a || !b || !a.requestVideoFrameCallback) return; var c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 405; c.height = 720;
    a.requestVideoFrameCallback(function q() { if (!a.isConnected) return; var w = a.videoWidth, h = a.videoHeight, l = h * 9 / 16; x.drawImage(a, (w - l) * .56, 0, l, h, 0, 0, 405, 720); if (b.isConnected) b.replaceWith(c); a.requestVideoFrameCallback(q); }); b.removeAttribute('data-src');
  }
  function videos(el) { $$('video[data-src]', el).forEach(function (v) { v.src = v.dataset.src; v.removeAttribute('data-src'); if (!calmo) { var p = v.play(); if (p) p.catch(function () { /* sem autorização: fica no primeiro quadro */ }); } }); }

  /* ---------- navegação ---------- */
  function veste(e) { $$('.T3,.T2,.T1,.T1m,.S,.P', e).forEach(function (x) { if (x.closest('ul,button,.ctrl,.sim-r,.fases,.det,.pw') || x.matches('.trap,.seg') || x.querySelector('.ln,svg,button')) return; window.UT.palavras(x, x.matches('.P') ? 520 : 260); });
    $$('.ln>span', e).forEach(function (x) { if (/\s/.test(x.textContent.trim()) && !x.closest('.elast,.ginga,.escada')) window.UT.palavras(x, 260 + 130 * (+x.style.getPropertyValue('--i') || 0)); }); }
  function ir(n, sem) {
    n = Math.max(0, Math.min(T.length - 1, n)); if (n === i) return; var volta = n < i, ant = vivas.pop(); vivas.splice(0).forEach(tira); vez++; tempos.splice(0).forEach(clearTimeout); var c0 = i >= 0 && dkl && dkl[0][2] ? centro() : null;
    var m = monta(n), t = m.t; if (!calmo) veste(m.e); i = n; palco.append(m.f, m.e); vivas.push(m); if (ant) vivas.unshift(ant);
    B.dataset.bg = t.bg; B.classList.toggle('na-abertura', !!t.filme); api.gira(0); poeDisco(t.disco, t.discoP, sem);
    if (t.filme) abre(m.e); else fecha(); if (t.f) t.f(m.e, api); if (!calmo) espelha(m.e); videos(m.e); if (!calmo) conta(m.e); passa(ant, m, sem || calmo || !ant ? '' : volta ? 'volta' : t.tr, c0); chrome(); notas(); prepara(n + 1); rola(); setTimeout(rola, 60);
    if (!LAB) try { history.replaceState(null, '', '#' + (n + 1)); } catch (e) { /* arquivo local */ }
  }
  function tira(m) { [m.f, m.e].forEach(function (x) { $$('video', x).forEach(function (v) { v.pause(); }); x.remove(); }); var k = vivas.indexOf(m); if (k >= 0) vivas.splice(k, 1); }
  /* one take: o elemento da tela anterior se abre e vira a próxima; no mesmo fundo, só ele viaja */
  function passa(a, b, modo, c0) {
    if (!a) return; if (!modo) { tira(a); return; } a.e.inert = true; a.e.setAttribute('aria-hidden', 'true'); a.e.classList.add('sai');
    var W = innerWidth, H = innerHeight, volta = modo === 'volta', igual = !a.t.filme && !a.t.foto && !b.t.foto && a.t.bg === b.t.bg, s = volta ? 1 : -1;
    $$('.cena>*:not(.selo)', a.e).forEach(function (x, k) { x.animate([{ translate: '0 0', opacity: 1 }, { translate: 5 * s + 'rem 0', opacity: 0 }], { duration: 300, delay: Math.min(k, 5) * 28, easing: 'cubic-bezier(.5,0,.9,.4)', fill: 'both' }); });
    function fim() { if (frente) frente.remove(); tira(a); limpa(b); } var frente = null;
    if (igual || volta) b.e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, delay: 230, easing: 'ease-out', fill: 'backwards' });
    if (igual) { a.f.style.visibility = 'hidden'; setTimeout(fim, 460); return; }
    var c = (volta ? null : c0) || centro(), R = Math.hypot(Math.max(c[0], W - c[0]), Math.max(c[1], H - c[1])), p = ' at ' + c[0] + 'px ' + c[1] + 'px)', o = { duration: 900, easing: EZ, fill: 'both' };
    var k = modo === 'fatia' ? [{ clipPath: 'inset(' + Math.max(0, c[1] - 6) + 'px ' + Math.max(0, W - c[0] - 6) + 'px ' + Math.max(0, H - c[1] - 6) + 'px ' + Math.max(0, c[0] - 6) + 'px round 60px)' }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }] : [{ clipPath: 'circle(0px' + p }, { clipPath: 'circle(' + R + 'px' + p }];
    if (volta) { palco.insertBefore(b.f, a.f); a.f.animate([k[1], k[0]], o).onfinish = fim; return; }
    frente = document.createElement('div'); frente.className = 'fundo frente'; frente.style.background = a.t.bg === 'branco' || b.t.bg === 'lar' ? 'var(--am)' : 'var(--ac)'; palco.insertBefore(frente, b.f); frente.animate(k, o);
    o = { duration: 900, delay: 90, easing: EZ, fill: 'both' }; b.f.animate(k, o); b.e.animate(k, o).onfinish = fim;
  }
  function limpa(b) { [b.f, b.e, $('.cena', b.e)].forEach(function (x) { if (x) x.getAnimations().forEach(function (y) { y.cancel(); }); }); }
  /* abre as imagens da próxima tela antes, com a atual parada */
  var guardadas = {}; function prepara(n) { var t = T[n]; if (!t) return; setTimeout(function () { ((t.h + (t.foto || '')).match(/assets\/[\w.\/-]+\.(webp|svg)/g) || []).forEach(function (u) { if (guardadas[u]) return; var g = guardadas[u] = new Image(); g.src = window.ARQ ? window.ARQ(u) : u; if (g.decode) g.decode().catch(function () { /* segue sem preparo */ }); }); }, 1100); }

  /* ---------- abertura ---------- */
  var filme = $('#filme'), vid = $('#filme video');
  /* celular e tablet em pé usam o filme vertical; o navegador só baixa um dos dois */
  function escolhe() { var u = innerHeight > innerWidth ? vid.dataset.v : vid.dataset.h; if (vid.dataset.atual === u) return; vid.dataset.atual = u; vid.src = window.ARQ ? window.ARQ(u) : u; }
  addEventListener('resize', function () { if (!filme.hidden && !filme.classList.contains('toca')) escolhe(); });
  function abre(el) { escolhe(); filme.hidden = false; vid.currentTime = 0; filme.classList.remove('toca'); B.classList.remove('tocando'); }
  function fecha() { if (!filme.hidden) { vid.pause(); filme.hidden = true; B.classList.remove('tocando'); } }
  function toca() { filme.classList.add('toca'); B.classList.add('tocando'); cheia(1); var p = vid.play(); if (p) p.catch(function () { ir(1); }); }
  $('#f-inicio').onclick = toca; $('#f-play').onclick = function () { vid.paused ? vid.play() : vid.pause(); };
  $('#f-pula').onclick = $('#f-pula0').onclick = function () { ir(1); }; vid.onplay = vid.onpause = function () { $('#f-play').textContent = vid.paused ? 'Reproduzir' : 'Pausar'; }; vid.onended = function () { B.classList.remove('tocando'); }; vid.ontimeupdate = function () { filme.classList.toggle('azul', vid.currentTime > 11.45); $('#f-bar').style.transform = 'scaleX(' + (vid.duration ? vid.currentTime / vid.duration : 0) + ')'; };

  /* ---------- controles ---------- */
  function chrome() {
    var t = T[i]; $('#pos').textContent = (i + 1) + '/' + T.length; $('#cap').textContent = t.cap ? C[t.cap - 1] : 'Abertura';
    $$('#trilho i').forEach(function (s, k) { var l = T.map(function (x, j) { return j; }).filter(function (j) { return T[j].cap === k + 1; }); s.style.setProperty('--p', i < l[0] ? 0 : i > l[l.length - 1] ? 1 : (i - l[0] + 1) / l.length); });
    $$('#lista a').forEach(function (a) { a.setAttribute('aria-current', +a.dataset.n === i); }); $('#ant').disabled = !i; $('#prox').disabled = i === T.length - 1; $('#avisa').textContent = 'Tela ' + (i + 1) + ' de ' + T.length + ': ' + t.t;
  }
  function cheia(so) { var d = document.documentElement; if (document.fullscreenElement) { if (!so) document.exitFullscreen(); } else if (d.requestFullscreen && !LAB) d.requestFullscreen().catch(function () { /* recusado: segue em janela */ }); }
  $('#trilho').innerHTML = C.map(function () { return '<i></i>'; }).join('');
  $('#lista').innerHTML = C.map(function (c, k) { return '<div><h3>' + c + '</h3>' + T.map(function (t, j) { return t.cap === k + 1 ? '<a href="#' + (j + 1) + '" data-n="' + j + '">' + t.t + '</a>' : ''; }).join('') + '</div>'; }).join('');
  var abertos = []; function painel(id, v) { var p = $(id), on = v == null ? p.hidden : v; if (on) { ['#menu', '#original', '#ajuda'].forEach(function (x) { if (x !== id) $(x).hidden = true; }); abertos = [document.activeElement]; } p.hidden = !on; if (on) { var b = $('button', p); if (b) b.focus(); } else if (abertos[0] && abertos[0].focus) abertos[0].focus(); }
  function textoDe(n) { return T[n].doc.map(function (l) { return '<p>' + D[l] + '</p>'; }).join(''); }
  function notas() { $('#orig-t').innerHTML = textoDe(i); if (ap && !ap.closed) pintaAp(); }
  $('#lista').onclick = function (e) { var a = e.target.closest('a'); if (!a) return; e.preventDefault(); painel('#menu', false); ir(+a.dataset.n); };
  $('#b-menu').onclick = function () { painel('#menu'); }; $('#b-orig').onclick = function () { painel('#original'); }; $('#b-ap').onclick = apresentador; $('#b-cheia').onclick = function () { cheia(); }; $('#b-ajuda').onclick = function () { painel('#ajuda'); };
  $('#m-abertura').onclick = function () { painel('#menu', false); ir(0); }; $('#m-pdf').onclick = function () { painel('#menu', false); print(); };
  $$('[data-fecha]').forEach(function (b) { b.onclick = function () { painel('#' + b.closest('.painel').id, false); }; });
  $('#ant').onclick = function () { ir(i - 1); }; $('#prox').onclick = function () { ir(i + 1); };

  /* ---------- apresentador: outra janela com notas, relógio e próxima tela ---------- */
  var ap = null, ini = 0, rel;
  function apresentador() {
    if (ap && !ap.closed) { ap.focus(); return; } ap = open('', 'gr-apresentador', 'width=980,height=720'); if (!ap) { painel('#original', true); $('#avisa').textContent = 'O navegador bloqueou a janela do apresentador. As notas estão no painel Texto original.'; return; }
    ap.document.open(); ap.document.write('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Apresentador</title><style>*{box-sizing:border-box;margin:0}body{background:#000;color:#fff;font:400 20px/1.5 system-ui,Arial,sans-serif;display:grid;grid-template-rows:auto 1fr auto;height:100vh}header,footer{display:flex;gap:28px;align-items:center;padding:16px 26px;border-bottom:1px solid #333}footer{border:0;border-top:1px solid #333}main{padding:26px;overflow:auto}h1{font-size:34px;line-height:1.1;margin-bottom:18px}p{margin-bottom:14px;max-width:70ch}#r{font-size:30px;font-variant-numeric:tabular-nums;margin-left:auto}button{font:inherit;padding:10px 22px;background:none;border:1px solid #777;color:#fff;cursor:pointer}#x{color:#ff8a4a}</style><header><b id="c"></b><span id="p"></span><span id="r">00:00</span><button id="z">Zerar</button></header><main><h1 id="t"></h1><div id="n"></div></main><footer><button id="a">Voltar</button><button id="s">Avançar</button><span>Próxima: <b id="x"></b></span></footer></html>'); ap.document.close();
    var g = function (q) { return ap.document.getElementById(q); }; g('a').onclick = function () { ir(i - 1); }; g('s').onclick = function () { ir(i + 1); }; g('z').onclick = function () { ini = Date.now(); }; ap.document.addEventListener('keydown', tecla); ini = Date.now(); clearInterval(rel);
    rel = setInterval(function () { if (!ap || ap.closed) { clearInterval(rel); return; } var s = Math.floor((Date.now() - ini) / 1000); g('r').textContent = ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + s % 60).slice(-2); }, 500); pintaAp();
  }
  function pintaAp() { var g = function (q) { return ap.document.getElementById(q); }; g('c').textContent = T[i].cap ? C[T[i].cap - 1] : 'Abertura'; g('p').textContent = (i + 1) + ' de ' + T.length; g('t').textContent = T[i].t; g('n').innerHTML = textoDe(i); g('x').textContent = T[i + 1] ? T[i + 1].t : 'fim'; }

  /* ---------- teclado, toque, ociosidade ---------- */
  function tecla(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return; var k = e.key, al = e.target, inp = al && al.tagName === 'INPUT', aberto = !$('#menu').hidden || !$('#original').hidden || !$('#ajuda').hidden;
    if (k === 'Escape') { ['#menu', '#original', '#ajuda'].forEach(function (x) { if (!$(x).hidden) painel(x, false); }); return; }
    var L = k.toLowerCase(); if (inp && /^(arrow|home|end|page)/i.test(k)) return;
    if (L === 'f') cheia(); else if (L === 'm' || L === 'i') painel('#menu'); else if (L === 't') painel('#original'); else if (L === 'p') apresentador(); else if (L === 'a') ir(0); else if (k === '?' || L === 'h') painel('#ajuda');
    else if (aberto) return; else if (k === 'ArrowRight' || k === 'PageDown') { e.preventDefault(); if (T[i].filme && !B.classList.contains('tocando') && !vid.currentTime) toca(); else ir(i + 1); } else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); ir(i - 1); } else if (k === 'Home') ir(1); else if (k === 'End') ir(T.length - 1);
    else if (k === ' ' && !/BUTTON|A/.test(al.tagName || '')) { e.preventDefault(); if (T[i].filme) { filme.classList.contains('toca') ? $('#f-play').click() : toca(); } else ir(i + 1); }
  }
  addEventListener('keydown', tecla);
  var x0, y0; palco.addEventListener('touchstart', function (e) { if (e.target.closest('input')) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  palco.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) ir(i + (dx < 0 ? 1 : -1)); }, { passive: true });
  var oc; function acorda() { B.classList.remove('ocioso'); clearTimeout(oc); oc = setTimeout(function () { if (!fluxo.matches && !B.contains(document.activeElement.closest && document.activeElement.closest('#barra'))) B.classList.add('ocioso'); }, 2600); }
  ['pointermove', 'pointerdown', 'keydown', 'focusin'].forEach(function (ev) { addEventListener(ev, acorda, { passive: true }); }); acorda();
  var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (dkl) poeDisco(dkl[0], dkl[1], true); }, 60); });
  document.addEventListener('visibilitychange', function () { B.classList.toggle('parado', document.hidden); if (document.hidden && !vid.paused) vid.pause(); });

  /* celular: avisa quando a tela continua para baixo */
  function medeBarra() { document.documentElement.style.setProperty('--bh', $('#barra').offsetHeight + 'px'); } addEventListener('resize', medeBarra); setTimeout(medeBarra, 0);
  function rola() { if (!fluxo.matches) { B.classList.remove('rola'); return; } var e = $('.tela:not(.sai)'); B.classList.toggle('rola', !!e && fluxo.matches && e.scrollHeight - e.clientHeight - e.scrollTop > 24); }
  document.addEventListener('scroll', rola, true); addEventListener('resize', rola); setInterval(rola, 800);

  /* ---------- impressão: todas as telas, no estado final ---------- */
  function imprime() {
    if ($('#papel')) return; var P = document.createElement('div'), mv = window.MOVE; P.id = 'papel'; window.MOVE = false;
    T.forEach(function (t, n) { if (t.filme) { var c = document.createElement('div'); c.className = 'pag capa'; c.innerHTML = '<div class="nome"><img src="assets/marca/gospel-records-digital-negativo.svg" alt="Gospel Records Digital"></div><p>Projeto 2027</p>'; P.append(c); return; } var g = document.createElement('div'), m = monta(n, true), d = document.createElement('div'), l = t.disco; g.className = 'pag'; d.className = 'disco-p' + (t.bg === 'branco' ? ' claro' : t.bg === 'kids' ? ' kids' : ''); d.innerHTML = disco.innerHTML; var pd = function (q) { d.dataset.pele = q[3]; d.style.cssText = 'left:' + (q[0] - q[2] / 2) + 'rem;top:' + (q[1] - q[2] / 2) + 'rem;--z:' + q[2] + ';'; }; pd(l); g.append(m.f, d, m.e); P.append(g); document.body.append(P); if (t.f) t.f(m.e, { disco: pd, depois: function () {}, gira: function () {} }); $$('video[data-src]', m.e).forEach(function (v) { v.outerHTML = '<img src="assets/remember/quadro.webp" alt="">'; }); $$('video', m.f).forEach(function (v) { v.outerHTML = '<img src="assets/remember/quadro.webp" alt="">'; }); }); window.MOVE = mv;
  }
  addEventListener('beforeprint', imprime); addEventListener('afterprint', function () { var p = $('#papel'); if (p) p.remove(); });

  if (LAB) B.classList.add('lab'); var h = parseInt(location.hash.slice(1), 10); ir(LAB ? +qs.get('lab') - 1 : h > 0 && h <= T.length ? h - 1 : 0, true);
  window.GR = { ir: ir, tela: function () { return i; }, total: T.length, imprime: imprime, toca: toca, rever: function () { var n = i; i = -1; vivas.splice(0).forEach(tira); poeDisco([50, 28, 0, T[n].disco[3]], null, true); requestAnimationFrame(function () { requestAnimationFrame(function () { ir(n); }); }); } };
})();
