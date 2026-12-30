/* Telas da apresentação. doc = linhas do documento original usadas na tela (js/documento.js).
   disco = [x, y, diâmetro, pele] num palco de 100 x 56,25; é o mesmo elemento do começo ao fim. */
(function () {
  'use strict';
  var $ = function (q, e) { return (e || document).querySelector(q); }, $$ = function (q, e) { return [].slice.call((e || document).querySelectorAll(q)); };
  /* linhas reveladas por máscara */
  function L() { return [].slice.call(arguments).map(function (t, i) { return '<span class="ln"><span style="--i:' + i + '">' + t + '</span></span>'; }).join(''); }
  function A(pos, cls, html, tag) { tag = tag || 'div'; return '<' + tag + ' class="a ' + cls + '" style="' + pos + '">' + html + '</' + tag + '>'; }
  /* a palavra mais importante da tela leva a cor de destaque */
  function K(x) { return '<em class="k">' + x + '</em>'; }
  /* uma palavra depois da outra: separa o texto e dá a cada palavra o seu atraso */
  function palavras(el, ini) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), ns = [], x, k = 0; while ((x = w.nextNode())) if (x.nodeValue.trim() && !x.parentNode.closest('.n,.w,svg,button')) ns.push(x);
    var tot = ns.reduce(function (s, n) { return s + n.nodeValue.trim().split(/\s+/).length; }, 0), passo = Math.min(75, 850 / Math.max(1, tot)); if (!tot) return; el.classList.add('pw'); el.classList.toggle('longo-t', tot > 14);
    ns.forEach(function (n) { var f = document.createDocumentFragment(); n.nodeValue.split(/(\s+)/).forEach(function (s) { if (!s) return; if (/^\s+$/.test(s)) { f.append(s); return; } var e = document.createElement('span'); e.className = 'w'; e.textContent = s; e.style.setProperty('--w', Math.round(ini + k++ * passo) + 'ms'); f.append(e); }); n.replaceWith(f); });
  }
  /* aviso de que a tela é interativa */
  function DICA(x) { return '<i></i>' + (matchMedia('(hover: none)').matches ? 'Toque ' : 'Clique ') + x + ' para mudar as informações'; }
  var ARRASTE = '<i></i>Arraste as bolinhas para mudar os valores';
  function box(l, t, w) { return 'left:' + l + 'rem;top:' + t + 'rem;' + (w ? 'width:' + w + 'rem;' : ''); }
  function N(v, c, pre, suf) { return '<span class="n" data-n="' + v + '" data-c="' + (c || 0) + '">' + (pre || '') + '<i>' + v.toLocaleString('pt-BR', { minimumFractionDigits: c || 0, maximumFractionDigits: c || 0 }) + '</i>' + (suf || '') + '</span>'; }
  /* arco em torno de um centro; v de 0 a 100 */
  function arco(r, v, cor, w, ini) { return '<circle class="arc" cx="50" cy="50" r="' + r + '" pathLength="100" fill="none" stroke="' + cor + '" stroke-width="' + w + '" stroke-dasharray="' + v + ' 100" style="--v:' + v + '" transform="rotate(' + (-90 + (ini || 0) * 3.6) + ' 50 50)"/>'; }
  function svg(cx, cy, d, inner, cls) { return '<svg class="a disc-svg ' + (cls || '') + '" style="left:' + (cx - d / 2) + 'rem;top:' + (cy - d / 2) + 'rem;width:' + d + 'rem;height:' + d + 'rem" viewBox="0 0 100 100" aria-hidden="true">' + inner + '</svg>'; }
  /* escolha: botões que trocam um painel */
  function escolha(el, bt, fn, ini) { var b = $$(bt, el); function v(k) { b.forEach(function (x, j) { x.setAttribute('aria-pressed', j === k); }); fn(k); } b.forEach(function (x, k) { x.onclick = function () { el.classList.add('usou'); v(k); }; }); v(ini || 0); return v; }
  function troca(el, html) { if (!el) return; el.innerHTML = html; if (window.MOVE) window.UT.palavras(el, 0); }
  var D = window.DOC, C = ['Legado', 'Mercado', 'Benchmark', 'Renascer Praise em números', 'YouTube e relevância digital', 'Digital-first', 'Projeto Renascer Praise 26', 'Desenvolvimento de artistas', 'Novas verticais', 'Ecossistema de receitas', 'Projeções financeiras', 'Futuro'];
  var T = [];
  function tela(o) { T.push(o); }

  /* ======================= ABERTURA ======================= */
  tela({ cap: 0, t: 'Abertura', filme: 1, bg: 'preto', disco: [50, 28, 0, 'esp'], doc: [1], h: '' });

  /* ======================= 01 LEGADO ======================= */
  tela({ cap: 1, t: 'O legado é real', bg: 'preto', tr: 'circulo', disco: [85, 26, 46, 'esp'], doc: [1, 52],
    h: A(box(5, 9), 'T0 peso', L('O legado', 'é ' + K('real.')), 'h2') + A(box(5.4, 40, 34), 'P', 'A Gospel Records já tem a marca, a história e a base.') });
  tela({ cap: 1, t: 'O caminho', bg: 'branco', tr: 'lado', disco: [96, 4, 34, 'esp'], doc: [2, 3],
    h: A(box(5, 5, 66), 'T3', 'Para competir de igual para igual com as grandes, o caminho passa por', 'h2') +
      A(box(5, 14.4), 'T1m escada', L(K('digital-first'), 'diversificação de estilos', 'profissionalização de', 'distribuição/<wbr>marketing', 'monetização multi-fonte')) +
      A(box(5, 48.4, 70), 'P', 'não apenas “lançar álbum ao vivo tradicional”') });
  tela({ cap: 1, t: 'Patrimônio musical', bg: 'preto', tr: 'circulo', disco: [50, 28, 0, 'nada'], doc: [8],
    h: A(box(5, 5, 33), 'bib', Array.apply(null, Array(25)).map(function (_, i) { return '<i style="--i:' + i + '"></i>'; }).join('')) + A(box(5, 41), 'T0m', K(N(25, 0, '', '+')), 'h2') + A(box(24, 46), 'T2', 'álbuns') +
      A(box(60, 9, 35), 'lista-g', '<li>Disco de Ouro recente</li><li>Indicação ao Grammy Latino</li><li>Patrimônio cultural de SP</li><li>Presença forte em Marcha para Jesus e Arena</li>', 'ul') });

  /* ======================= 02 MERCADO ======================= */
  tela({ cap: 2, t: 'Crescimento no Spotify', bg: 'lar', tr: 'circulo', disco: [91, 32, 26, 'arcos'], doc: [9],
    h: A('left:3rem;top:4rem', 'T00 peso', K(N(44, 0, '~', '%')), 'h2') + A(box(5, 44, 60), 'T3', 'ao ano no Spotify: é quanto cresce o mercado gospel brasileiro') });
  tela({ cap: 2, t: 'Participação no mercado', bg: 'preto', tr: 'lado', disco: [70, 28, 44, 'linha'], doc: [9],
    h: svg(70, 28, 44, '<circle cx="50" cy="50" r="49.6" fill="none" stroke="#5a5a5a" stroke-width=".4"/><g class="fatia20"><path d="M50 50V2A48 48 0 0 1 95.65 35.17Z" fill="var(--d)"/></g>') + A(box(5, 13), 'T0', K(N(20, 0, '~', '%')), 'h2') + A(box(5.4, 33, 30), 'T3', 'do mercado fonográfico nacional é gospel') });
  tela({ cap: 2, t: 'Lifestyle gospel', bg: 'branco', tr: 'fatia', disco: [98, 8, 34, 'cheio'], doc: [9],
    h: A(box(5, 6, 60), 'T3', 'O lifestyle gospel movimenta', 'h2') + A('left:4.4rem;top:13rem', 'T0 trk', 'R$ ' + K(N(21.5, 1))) + A('left:4.4rem;top:29rem', 'T0', L('bilhões/<wbr>ano')) });
  tela({ cap: 2, t: 'Trap gospel', bg: 'preto', tr: 'lado', disco: [50, 28, 0, 'cheio'], doc: [9],
    h: A(box(5, 5, 40), 'T0 corte', K(N(223, 0, '+', '%')), 'h2') + A(box(5.4, 24, 30), 'T3', 'Trap gospel explode em um período recente') +
      A(box(58, 5, 37), 'col2', '<div style="--h:30.96%"><b></b><span>antes</span></div><div class="on" style="--h:100%"><b></b><span>+223%</span></div>') });
  tela({ cap: 2, t: 'Streaming domina', bg: 'branco', tr: 'circulo', disco: [31, 28, 46, 'linha'], doc: [9],
    h: svg(31, 28, 46, arco(44, 100, '#d9d9d9', 11) + arco(44, 88, 'var(--d)', 11)) + A('left:16rem;top:20.6rem;width:30rem;text-align:center', 'T1', K(N(88, 0, '~', '%')), 'h2') + A(box(61, 19, 34), 'T2', L('das receitas', 'na América', 'Latina são', 'streaming')) });

  /* ======================= 03 BENCHMARK ======================= */
  tela({ cap: 3, t: 'Nacionais e internacionais', bg: 'preto', tr: 'lado', disco: [50, 28.1, 17, 'cheio'], doc: [3],
    h: '<img class="a so-l" style="left:44.2rem;top:25.6rem;width:11.6rem;z-index:2" src="assets/marca/gospel-records-digital-negativo.svg" alt="Gospel Records Digital">' +
      A('left:4rem;top:4.6rem;width:36rem', 'S', 'Nacionais') + A('left:4rem;top:9rem;width:36rem', 'T2 marcas', '<li>MK Music</li><li>Central Gospel</li><li>Todah</li><li>Graça Music</li><li>Universal Christian</li>', 'ul') +
      A('left:60rem;top:4.6rem;width:36rem;text-align:right', 'S dir', 'Internacionais') + A('left:56rem;top:9rem;width:40rem;text-align:right', 'T2 marcas dir', '<li>Elevation Worship</li><li>Bethel</li><li>Hillsong/<wbr>Capitol Christian</li><li>Provident</li>', 'ul') });
  tela({ cap: 3, t: 'Como elas ganham, o que temos', bg: 'meio', tr: 'fatia', disco: [50, 56.2, 34, 'esp'], doc: [18],
    h: A(box(4, 5, 42), 'T3', 'Grandes labels ganham por', 'h2') + A(box(4, 13, 42), 'T2 marcas', '<li>volume de catálogo</li><li>playlists oficiais</li><li>marketing agressivo</li><li>artistas com cross-over</li>', 'ul') +
      A(box(54, 5, 42), 'T3 escuro', 'A Gospel Records tem a vantagem da base Renascer') + A(box(54, 13, 42), 'T1 escuro', L(K('Arena'), 'igreja', 'Marcha')) + A(box(72, 46, 24), 'P escuro', 'Isso é “owned media”.') });

  /* ======================= 04 NÚMEROS ======================= */
  tela({ cap: 4, t: 'Ouvintes mensais', bg: 'preto', tr: 'circulo', disco: [88, 12, 50, 'esp'], doc: [4, 5],
    h: A(box(5, 4, 66), 'S', 'Situação atual do Renascer Praise (base 2025-2026): Spotify', 'h2') + A('left:4rem;top:9.4rem', 'T00 peso', K(N(2.2, 1, '~'))) + A(box(5, 43), 'T2', 'milhões de ouvintes mensais') + A('left:-6rem;top:52rem;width:88rem;height:4.25rem', 'onda-b', '') ,
    f: function (el) { $('.onda-b', el).innerHTML = Array.apply(null, Array(120)).map(function (_, i) { return '<i style="--h:' + (12 + 88 * Math.abs(Math.sin(i * .61) * Math.cos(i * .23))).toFixed(0) + '%;--i:' + i + '"></i>'; }).join(''); } });
  tela({ cap: 4, t: 'Seguidores e streams', bg: 'branco', tr: 'lado', disco: [92, 52, 0, 'cheio'], doc: [5],
    h: A(box(5, 4, 88), 'regua', '<li><b>' + N(650, 0, '~', ' mil') + '</b><span>followers no Spotify</span></li><li><b>' + K(N(350, 0, '', ' milhões+')) + '</b><span>total de streams no catálogo</span></li><li><b>200-250 mil</b><span>streams diários</span></li>', 'ul') });
  tela({ cap: 4, t: 'Escape e 1000 Graus', bg: 'lar', tr: 'circulo', disco: [67, 28, 50, 'nada'], doc: [5],
    h: svg(67, 28, 50, arco(43, 100, 'rgba(0,0,0,.28)', 7) + arco(43, 26, '#fff', 7) + arco(33, 100, 'rgba(0,0,0,.28)', 7) + arco(33, 13.7, 'var(--ac2)', 7)) +
      A('left:57rem;top:23.4rem;width:20rem;text-align:center;z-index:2', 'P claro', 'de 350 milhões de streams no catálogo') +
      A(box(5, 6), 'T2', '“Escape”', 'h2') + A(box(4.6, 12), 'T0m', K(N(91, 0, '~', ' mi'))) + A(box(5, 30), 'T2', '“1000 Graus”') + A(box(4.6, 36), 'T0m', N(48, 0, '~', ' mi')) });
  tela({ cap: 4, t: 'Instagram', bg: 'branco', tr: 'fatia', disco: [84, 30, 38, 'arcos'], doc: [7],
    h: A(box(5, 8), 'T0 trk', L(K('530-540'), 'mil'), 'h2') + A(box(5.4, 44, 60), 'T3', 'seguidores em @renascerpraiseoficial') });

  /* ======================= 05 YOUTUBE ======================= */
  tela({ cap: 5, t: 'O canal', bg: 'preto', tr: 'circulo', disco: [74, 40, 0, 'cheio'], doc: [6],
    h: A(box(40, 4, 56), 'yt', '<div class="yt-v"><video disablepictureinpicture controlslist="nodownload noplaybackrate noremoteplayback" muted loop playsinline preload="none" poster="assets/remember/quadro.webp" data-src="assets/remember/video-remember.mp4" aria-label="Imagens do Renascer Praise no palco"></video><i></i></div><div class="yt-l"><b class="yt-av">RP</b><div><strong>Renascer Praise</strong><span>~1,15-1,2 milhão de inscritos</span></div></div>') +
      A(box(4, 5, 34), 'T0m', L(K('1,15-1,2'), 'milhão'), 'h2') + A(box(4.3, 24, 32), 'T3', 'de inscritos no YouTube') + A(box(4.3, 33, 32), 'P', 'Alcançou 1 milhão em 2025.') + A(box(4.3, 40, 32), 'P', 'Vídeos longos com médias altas em hits: “Escape” ultrapassou 80 milhões de views.') });
  var FL = [['Conteúdo', 'Bastidores, ensaios abertos (já fazem e geram views), stories de Bispa Sonia, challenges de coreografia/dança, “louvor do dia”.'], ['Distribuição', 'Shorts/TikTok/Reels, Art Tracks e otimização para YouTube Music/Spotify.'], ['Descoberta', 'Algoritmo favorece gospel emocional. Orçamento de ads: Meta + Google + Spotify Marquee.'], ['Audiência', '~1,15-1,2 milhão de inscritos no YouTube e vídeos longos com médias altas em hits.'], ['Relacionamento', 'WhatsApp/Telegram de fãs, lives de oração + louvor, escola de louvor online paga.'], ['Monetização', 'Monetização mista: ads + Content ID + Premium.']];
  tela({ cap: 5, t: 'Do conteúdo à monetização', bg: 'branco', tr: 'lado', disco: [10, 20, 9, 'cheio'], doc: [43, 44, 11, 46, 6, 47, 22],
    h: A(box(5, 3.6, 50), 'dica', DICA('em cada etapa')) + '<svg class="a fluxo-l" style="left:0;top:0;width:100rem;height:40rem" viewBox="0 0 100 40" aria-hidden="true"><path class="tra" pathLength="100" d="M10 20C18 20 18 9 26 9S34 20 42 20s8 11 16 11 8-11 16-11 8-9 16-9" fill="none" stroke="#111" stroke-width=".35"/></svg>' +
      '<div class="fluxo">' + FL.map(function (x, i) { var P = [[10, 20], [26, 9], [42, 20], [58, 31], [74, 20], [90, 11]][i]; return '<button type="button" style="left:' + P[0] + 'rem;top:' + P[1] + 'rem;--i:' + i + '"><i></i><span>' + x[0] + '</span></button>'; }).join('') + '</div>' + A(box(5, 42, 76), 'T3 det', ''),
    f: function (el, p) { var P = [[10, 20], [26, 9], [42, 20], [58, 31], [74, 20], [90, 11]]; escolha(el, '.fluxo button', function (k) { p.disco([P[k][0], P[k][1], 9, 'cheio']); troca($('.det', el), FL[k][1]); }); } });
  tela({ cap: 5, t: 'Formatos do canal', bg: 'preto', tr: 'fatia', disco: [8, 60, 40, 'linha'], doc: [11, 22, 43, 44],
    h: A(box(4, 4, 60), 'T2', 'Vídeos longos + Shorts + lives', 'h2') + A('left:4rem;top:15rem;width:47rem;height:26.4rem', 'qd longo', '<video disablepictureinpicture controlslist="nodownload noplaybackrate noremoteplayback" muted loop playsinline preload="none" poster="assets/remember/quadro.webp" data-src="assets/remember/video-remember.mp4"></video>') + A('left:55rem;top:9rem;width:18.2rem;height:32.4rem', 'qd curto', '<video disablepictureinpicture controlslist="nodownload noplaybackrate noremoteplayback" muted loop playsinline preload="none" poster="assets/remember/quadro.webp" data-src="assets/remember/video-remember.mp4"></video>') + A('left:77rem;top:15rem;width:19rem;height:26.4rem', 'qd ao', '<img src="assets/remember/live-louvor.webp" alt="Bispa Sonia cantando no palco">') +
      A(box(4, 43, 46), 'P', '<b>Vídeos longos</b><br>Médias altas em hits') + A(box(55, 43, 20), 'P', '<b>Shorts</b><br>15-30s de hooks fortes') + A(box(77, 43, 20), 'P', '<b>Lives</b><br>Oração + louvor') });
  tela({ cap: 5, t: 'YouTube em 2027', bg: 'lar', tr: 'circulo', disco: [86, 30, 36, 'arcos'], doc: [22, 26],
    h: A(box(4.6, 5), 'T0', L(K('150-300'), 'milhões'), 'h2') + A(box(5, 38, 56), 'T3', 'de views/ano no canal (vídeos longos + Shorts + lives)') + A(box(5, 47.5, 60), 'P', 'Monetização mista: ads + Content ID + Premium') });

  /* ======================= 06 DIGITAL-FIRST ======================= */
  tela({ cap: 6, t: 'Digital e algoritmo primeiro', bg: 'preto', tr: 'lado', disco: [14, 34, 18, 'esp'], doc: [10, 11],
    h: A(box(5, 4.4, 80), 'T1m', K('Digital') + ' e algoritmo primeiro', 'h2') + '<svg class="a rota" style="left:14rem;top:18rem;width:82rem;height:32rem" viewBox="0 0 82 32" aria-hidden="true">' + [2, 8, 14, 20, 26, 31].map(function (y, i) { return '<path class="tra" style="--i:' + i + '" pathLength="100" d="M9 16C28 16 26 ' + y + ' 44 ' + y + '" fill="none" stroke="' + (i ? '#777' : 'var(--d)') + '" stroke-width=".22"/>'; }).join('') + '</svg>' +
      A(box(60, 17.4, 36), 'destinos', '<li>Singles</li><li>Playlists</li><li>Shorts/TikTok/Reels</li><li>Content ID</li><li>Art Tracks</li><li>YouTube Music/Spotify</li>', 'ul') + A(box(5, 48, 30), 'P', 'não só álbum completo') });
  var MV = [[11, 'Digital e algoritmo primeiro'], [12, 'Diversificação de catálogo e público'], [13, 'Produção e marketing profissional'], [14, 'Distribuição e splits'], [15, 'Ecossistema completo'], [16, 'Internacionalização seletiva'], [17, 'Dados e agilidade']];
  tela({ cap: 6, t: 'O que fazer para competir', bg: 'branco', tr: 'lado', disco: [93, 38, 20, 'esp'], doc: [10, 11, 12, 13, 14, 15, 16, 17],
    h: A(box(4, 4.4, 34), 'T3', 'O que a Gospel Records precisa fazer para ' + K('competir'), 'h2') + A(box(4, 12.6, 34), 'dica', DICA('em cada item')) + A(box(4, 17, 34), 'indice', MV.map(function (m) { return '<button type="button">' + m[1] + '</button>'; }).join('')) + A(box(44, 5, 51), 'T3 leve det', ''),
    f: function (el, p) { escolha(el, '.indice button', function (k) { troca($('.det', el), D[MV[k][0]].split(/:(.*)/)[1].trim()); p.gira(k * 51); }); } });
  var DM = [[43, 'Conteúdo diário/<wbr>semanal'], [44, 'TikTok/<wbr>Reels/<wbr>Shorts prioritários'], [45, 'Playlists e curadoria'], [46, 'Ads e data'], [47, 'Comunidade'], [48, 'Cross-promotion'], [49, 'Licensing']];
  tela({ cap: 6, t: 'Como gerar demanda', bg: 'preto', tr: 'fatia', disco: [50, 28, 0, 'cheio'], doc: [42, 43, 44, 45, 46, 47, 48, 49],
    h: A(box(4, 4, 92), 'T2', 'Como gerar ' + K('demanda') + ' com o digital', 'h2') + A(box(4, 9, 60), 'dica', DICA('em cada botão')) + A(box(4, 13, 92), 'mesa', DM.map(function (m, i) { return '<button type="button" style="--f:' + [70, 88, 52, 62, 46, 78, 38][i] + '%;--i:' + i + '"><i><u></u></i><span>' + m[1] + '</span></button>'; }).join('')) + A(box(4, 44.6, 78), 'T3 leve det', ''),
    f: function (el) { escolha(el, '.mesa button', function (k) { troca($('.det', el), D[DM[k][0]].split(/:(.*)/)[1].trim()); }); } });
  tela({ cap: 6, t: 'Distribuição e splits', bg: 'branco', tr: 'lado', disco: [50, 28, 0, 'cheio'], doc: [14, 24],
    h: A(box(4, 4.4, 80), 'T2', 'Distribuição e ' + K('splits'), 'h2') + '<svg class="a sank" style="left:-15rem;top:13rem;width:130rem;height:30rem" viewBox="-15 0 130 30" preserveAspectRatio="none" aria-hidden="true"><path class="flui" d="M-15 2H115V18H46V22H-15Z" fill="var(--d)"/><path class="flui f2" d="M46 18C58 18 58 25 70 25H115V29H68C54 29 56 22 46 22Z" fill="#111"/></svg>' +
      A(box(5, 22.4, 26), 'T3 claro', 'Royalties brutos') + A(box(66, 21, 30), 'T3 claro', 'Splits justos para artistas') + A(box(70, 33.4, 27), 'T3', 'Distribuidora ~15-30%') +
      A(box(4, 45, 90), 'P', 'Manter/fortalecer ONErpm ou equivalente. Publicar/composer rights: ECAD + internacionais.') });

  /* ======================= 07 RP26 ======================= */
  tela({ cap: 7, t: 'Remember', bg: 'rem', tr: 'circulo', disco: [50, 28, 0, 'cheio'], doc: [29], foto: 'assets/remember/abertura-remember.webp',
    h: A(box(5, 5, 44), 'S creme', 'Planejamento estratégico', 'h2') + '<img class="a" style="left:5rem;top:15rem;width:46rem" src="assets/remember/marca-remember.webp" alt="XXVI Renascer Praise Remember">' + A(box(5, 34, 46), 'T3 creme', 'Já em andamento: single “Ele Fará” <span class="nb">pré-save</span>, álbum “Remember” gravado dez/2026') });
  var FS = [['Fase 1', 'Q1 2027', 30, '3-4 singles fortes', ['07-ele-fara']], ['Fase 2', 'Q2', 31, 'Álbum completo + DVD/documentário', ['01-celebramos', '05-zero-chance', '09-me-leva', '14-adorador']], ['Fase 3', 'Resto do ano', 32, 'Singles de impacto + versões especiais', ['08-plano-perfeito', 'bispa-sonia', '12-a-ti-a-honra']]];
  tela({ cap: 7, t: 'Linha do tempo 2027', bg: 'preto', tr: 'lado', disco: [26, 28, 38, 'esp'], doc: [30, 31, 32],
    h: svg(26, 28, 49, [[0, 24], [25, 24], [50, 49]].map(function (q) { return '<circle cx="50" cy="50" r="47" pathLength="100" fill="none" stroke="#4a4a4a" stroke-width="2.4" stroke-dasharray="' + q[1] + ' 100" transform="rotate(' + (-90 + q[0] * 3.6) + ' 50 50)"/>'; }).join('') + '<g class="pt"><circle cx="50" cy="3" r="2.6" fill="#fff" stroke="none"/></g>', 'anelt') +
      A(box(56, 3.4, 40), 'dica', DICA('em cada fase')) + A(box(56, 7.4, 40), 'fases', FS.map(function (f) { return '<button type="button"><b>' + f[0] + '</b><span>' + f[1] + '</span></button>'; }).join('')) + A(box(56, 16, 40), 'T2 fdet', '', 'h2') + A(box(56, 26, 40), 'P det', '') + A(box(56, 41, 40), 'capinhas', ''),
    f: function (el, p) { escolha(el, '.fases button', function (k) { var f = FS[k]; $$('.anelt > circle', el).forEach(function (c, j) { c.style.stroke = j === k ? 'var(--d)' : ''; c.style.strokeWidth = j === k ? 4.4 : ''; }); $('.pt', el).style.transform = 'rotate(' + [0, 90, 180][k] + 'deg)'; p.gira([0, 90, 180][k]); troca($('.fdet', el), f[3]); troca($('.det', el), D[f[2]].split(/:(.*)/)[1].trim()); $('.capinhas', el).innerHTML = f[4].map(function (c, i) { return '<img style="--i:' + i + '" src="assets/remember/capas/' + c + '.webp" alt="">'; }).join(''); }); } });

  /* ======================= 08 ARTISTAS ======================= */
  var CT = ['gravação', 'digital', 'merch', 'shows %', 'publishing'];
  tela({ cap: 8, t: 'Contratos 360° leves', bg: 'branco', tr: 'circulo', disco: [69, 28, 40, 'nada'], doc: [34, 35, 36],
    h: svg(69, 28, 48, CT.map(function (_, i) { return arco(44, 18.6, i === 0 ? 'var(--d)' : '#111', 9, i * 20); }).join('')) + CT.map(function (c, i) { var a = (i * 72 + 33 - 90) * Math.PI / 180; return A('left:' + (69 + Math.cos(a) * 14.4 - 6).toFixed(2) + 'rem;top:' + (28 + Math.sin(a) * 14.4 - 1).toFixed(2) + 'rem;width:12rem;text-align:center', 'P forte seg', c); }).join('') +
      A(box(5, 6), 'T0', L(K('360°')), 'h2') + A(box(5.3, 25, 30), 'T2', L('Contratos', 'leves')) + A(box(5.3, 43, 32), 'P', 'Modelo de gravadora moderna') });
  tela({ cap: 8, t: 'Artistas do elenco', bg: 'preto', tr: 'lado', disco: [22, 29, 30, 'esp'], doc: [37, 31],
    h: '<svg class="a" style="left:0;top:0;width:100rem;height:56.25rem" viewBox="0 0 100 56.25" aria-hidden="true">' + [13, 24, 35, 46].map(function (y, i) { return '<path class="tra" style="--i:' + i + '" pathLength="100" d="M37 29C47 29 46 ' + y + ' 56 ' + y + '" fill="none" stroke="var(--d)" stroke-width=".3"/>'; }).join('') + '</svg>' +
      A(box(5, 4, 50), 'T3', 'Artistas do elenco RP', 'h2') + A(box(58, 9.2, 38), 'saidas', '<li>singles</li><li>álbuns solo</li><li>features</li><li>colabs</li>', 'ul') + A(box(5, 47.6, 48), 'P', 'Sob o selo Gospel Records, usando a base de fãs do grupo como alavanca.') + A(box(74, 44.6, 23), 'P', 'Julliany Souza e Midian Lima já participaram') });

  /* ======================= 09 VERTICAIS ======================= */
  tela({ cap: 9, t: 'Projeto Infantil', bg: 'kids', tr: 'circulo', disco: [74, 30, 30, 'k'], doc: [38],
    h: '<svg class="a bolas" style="left:52rem;top:0;width:48rem;height:56.25rem" viewBox="0 0 48 56.25" aria-hidden="true"><circle style="--i:1" cx="41" cy="10" r="7" fill="#214b93"/><rect style="--i:2" x="11" y="42" width="13" height="13" rx="6.5" fill="#fff"/><circle style="--i:4" cx="7" cy="12" r="4" fill="#214b93"/></svg>' +
      A(box(5.3, 3, 40), 'S', 'Projeto Infantil (Praise Kids / similar)') + A(box(5, 7), 'T0 elast', L('Praise', 'Kids'), 'h2') + A(box(5.3, 36.4, 44), 'P', 'Conteúdo para famílias, escolas dominicais, YouTube <span class="nb">Kids-friendly</span>. Alto engajamento + merch (camisetas, livros, apps).') +
      A(box(5.3, 46.4, 20), 'dado', '<b>5-15 mi</b><span>de streams/views/ano</span>') + A(box(25, 46.4, 32), 'dado', '<b>R$ 50-200 mil</b><span>royalties + produtos</span>') });
  tela({ cap: 9, t: 'Projeto Jovens / Trap Gospel', bg: 'trap', tr: 'fatia', disco: [88, 27, 25, 'corte'], doc: [39],
    h: A('left:3.4rem;top:2.4rem', 'T00 trap', '<span data-t="Trap">Trap</span>', 'h2') + A('left:5rem;top:30rem', 'T1 acid', 'Gospel') + A('left:33rem;top:33.6rem', 'S', 'Projeto Jovens / Trap Gospel') + A(box(5.3, 39, 62), 'P', 'O subgênero que mais cresce. Beatmakers atuais + letras de fé urbana. Viralidade alta no TikTok.') +
      A(box(5.3, 46.4, 26), 'dado', '<b>10-40 mi</b><span>de streams se acertar o hit</span>') + A(box(34, 46.4, 38), 'dado', '<b>R$ 100-500 mil+</b><span>royalties + shows de rua/festivais jovens</span>') });
  tela({ cap: 9, t: 'Projeto Samba Gospel', bg: 'samba', tr: 'circulo', disco: [70, 27.4, 47, 'pandeiro'], doc: [40],
    h: A('left:0;top:9rem;width:1.5rem;height:22rem', 'barrinha', '') + '<img class="a nuv" style="left:84rem;top:3rem;width:15rem" src="assets/samba/nuvens.webp" alt=""><img class="a nuv n2" style="left:41rem;top:46.4rem;width:12.6rem" src="assets/samba/nuvens.webp" alt=""><img class="a pomba" style="left:43rem;top:2.6rem;width:9.6rem" src="assets/samba/pomba.webp" alt="">' +
      '<img class="a sdp" style="left:54.6rem;top:15.4rem;width:31rem" src="assets/samba/logo-samba-da-paz.svg" alt="Samba da Paz">' +
      A(box(5, 8.4), 'T1 ginga', L('Projeto', 'Samba', 'Gospel'), 'h2') + A(box(5.2, 33.4, 34), 'T3', 'Nicho forte no Brasil (samba + fé)') + A(box(5.2, 41.2, 34), 'P', 'Colaborações com sambistas cristãos. Bom para playlists regionais e eventos. Potencial médio-alto de longevity.') });
  tela({ cap: 9, t: 'As verticais juntas', bg: 'branco', tr: 'lado', disco: [16, 16, 10, 'k'], doc: [41, 12],
    h: svg(32, 16, 10, '<rect width="100" height="100" fill="#111"/><g fill="#e9e043"><rect x="16" y="38" width="10" height="24"/><rect x="33" y="20" width="10" height="60"/><rect x="50" y="32" width="10" height="36"/><rect x="67" y="12" width="10" height="76"/></g>', 'mini') + svg(48, 16, 10, '<circle cx="50" cy="50" r="43" fill="#f8f2e6" stroke="#111" stroke-width="13"/><g fill="none" stroke-width="13"><circle cx="50" cy="50" r="43" stroke="#fcc503" pathLength="8" stroke-dasharray=".6 1.4"/><circle cx="50" cy="50" r="43" stroke="#fa500b" pathLength="8" stroke-dasharray=".6 1.4" stroke-dashoffset="-1"/></g>', 'mini') +
      A(box(60, 6, 36), 'P', 'Infantil, jovens/trap, samba gospel, talvez eletrônico/worship moderno, mantendo o DNA de louvor congregacional/ao vivo.') + A(box(4.6, 24), 'T1', 'R$ <em class="k nb">300-800</em> mil/ano', 'h2') + A(box(5, 36, 60), 'T3', 'Receita potencial combinada em streaming/YouTube, 2027-2028 (moderado)') + A(box(5, 45, 76), 'P', '+ receita de shows/merch/patrocínios que pode multiplicar por 2-5x') });

  /* ======================= 10 ECOSSISTEMA ======================= */
  var EC = [['Streaming', 21], ['YouTube', 22], ['Content ID', 26], ['Publishing e direitos autorais', 14], ['Shows e turnês', 15], ['Merch', 38], ['Cursos e escola virtual', 15], ['Aplicativos', 38], ['Patrocínios', 15], ['Licenciamento', 49], ['Novos artistas', 37], ['Internacionalização', 16]];
  tela({ cap: 10, t: 'Mapa de receitas', bg: 'preto', tr: 'circulo', disco: [33, 28.1, 14, 'cheio'], doc: [15, 21, 22, 26, 14, 28, 38, 47, 49, 37, 16],
    h: '<svg class="a mapa-l" style="left:0;top:0;width:100rem;height:56.25rem" viewBox="0 0 100 56.25" aria-hidden="true"><circle cx="33" cy="28.1" r="17.5" fill="none" stroke="#333" stroke-width=".15"/>' + EC.map(function (_, i) { var a = (i * 30 - 90) * Math.PI / 180; return '<path class="tra" style="--i:' + i + '" pathLength="100" d="M' + (33 + 7 * Math.cos(a)).toFixed(2) + ' ' + (28.1 + 7 * Math.sin(a)).toFixed(2) + 'L' + (33 + 17.5 * Math.cos(a)).toFixed(2) + ' ' + (28.1 + 17.5 * Math.sin(a)).toFixed(2) + '" stroke="#6b6b6b" stroke-width=".18"/>'; }).join('') + '</svg>' +
      '<img class="a so-l" style="left:28rem;top:26rem;width:10rem;z-index:2" src="assets/marca/gospel-records-digital-negativo.svg" alt="Gospel Records">' + '<div class="mapa">' + EC.map(function (x, i) { var a = (i * 30 - 90) * Math.PI / 180; return '<button type="button" style="left:' + (33 + 17.5 * Math.cos(a)).toFixed(2) + 'rem;top:' + (28.1 + 17.5 * Math.sin(a)).toFixed(2) + 'rem;--i:' + i + '" class="' + (Math.cos(a) < -.1 ? 'e' : Math.cos(a) > .1 ? 'd' : i ? 'b' : 'c') + '"><i></i><span>' + x[0] + '</span></button>'; }).join('') + '</div>' + A(box(70, 4.6, 27), 'dica', DICA('em cada ponto')) + A(box(70, 11, 26), 'T2 enome', '') + A(box(70, 17, 26), 'P det', ''),
    f: function (el) { escolha(el, '.mapa button', function (k) { $('.enome', el).textContent = EC[k][0]; troca($('.det', el), D[EC[k][1]]); $$('.mapa-l .tra', el).forEach(function (x, j) { x.style.stroke = j === k ? 'var(--d)' : ''; x.style.strokeWidth = j === k ? '.5' : ''; }); }); } });
  tela({ cap: 10, t: 'O valor é o ecossistema', bg: 'preto', tr: 'fatia', disco: [50, 28, 0, 'esp'], doc: [28], foto: 'assets/remember/video-remember.mp4',
    h: A(box(5, 24), 'T1m', L('O valor real é', 'o ' + K('ecossistema.')), 'h2') + A(box(5.2, 39, 60), 'T3', 'Shows lotados + base fiel') + A(box(5.2, 44.5, 52), 'P', 'As estimativas de royalties não incluem shows, merch, licenciamento, patrocínios ou receita da igreja/Arena.') });

  /* ======================= 11 FINANCEIRO ======================= */
  function faixa(n, a, b, mx, tx, cls) { return '<li class="' + (cls || '') + '"><span>' + n + '</span><div><i style="left:' + a / mx * 100 + '%;width:' + (b - a) / mx * 100 + '%"></i></div><b>' + tx + '</b></li>'; }
  tela({ cap: 11, t: 'Premissas', bg: 'branco', tr: 'lado', disco: [99, 0, 26, 'esp'], doc: [19, 20, 21, 22, 23, 24, 25, 26],
    h: A(box(4, 4.4, 80), 'T2', 'Premissas conservadoras/<wbr>moderadas', 'h2') + A(box(4, 10, 80), 'P', 'Crescimento 20-40% sobre 2026, considerando hits como “Escape” e lançamentos RP26') +
      A(box(4, 14.4, 92), 'faixas', faixa('Streams/ano do catálogo', 80, 120, 300, '80-120 milhões') + faixa('Views/ano no YouTube', 150, 300, 300, '150-300 milhões') + faixa('Spotify Brasil, por 1.000 streams', 8, 10.5, 12, '~R$ 8-10,5', 'lar') + faixa('YouTube, RPM em vídeos longos', 3, 12, 12, 'R$ 3-12', 'lar'), 'ul') +
      A(box(4, 39.4, 88), 'P duas', 'Mix: Spotify ~60-70% + Apple/Deezer/YouTube Music/Amazon. Apple Music Brasil: ~2-2,7x Spotify. Spotify Brasil: ~US$ 1,40-1,81 / 1.000 streams, convertido a ~R$ 5,50-5,80/USD, bruto antes de distribuidora ~15-30% e splits. Música fica na faixa média-baixa a média do RPM; Content ID/Art Tracks pode ser mais eficiente. Shorts bem mais baixos.') });
  var CE = [['Moderado', 'streaming + YouTube, catálogo principal', .8, 1.8, 'R$ 800 mil a R$ 1,8 milhão', ''], ['Realista', 'Renascer Praise principal + verticais', 1.2, 3, 'R$ 1,2-3 milhões', ''], ['Otimista', 'com 1-2 hits virais (tipo Escape 2.0)', 2, 4, 'R$ 2-4 milhões+', '+']];
  tela({ cap: 11, t: 'Cenários de royalties', bg: 'preto', tr: 'lado', disco: [50, 28, 0, 'cheio'], doc: [27, 50, 51],
    h: A(box(4, 4.4, 60), 'T2', 'Royalties em ' + K('2027'), 'h2') + A(box(72, 5, 24), 'alterna', '<button type="button">Por ano</button><button type="button">Por mês</button>') +
      A(box(4, 15, 92), 'cenas', CE.map(function (c) { return '<li><div><b>' + c[0] + '</b><span>' + c[1] + '</span></div><div class="pista"><i style="left:' + c[2] / 4.2 * 100 + '%;width:' + (c[3] - c[2]) / 4.2 * 100 + '%"></i></div><strong></strong></li>'; }).join(''), 'ul') + A(box(4, 47, 76), 'P', 'Royalties brutos de gravação/publicação, antes de custos de produção, marketing, splits de artistas e distribuidora.'),
    f: function (el) { var f = function (v) { return v >= 1 ? v.toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + (v < 2 ? ' milhão' : ' milhões') : (v * 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mil'; };
      escolha(el, '.alterna button', function (k) { $$('.cenas strong', el).forEach(function (s, i) { var c = CE[i]; s.textContent = k ? 'R$ ' + f(c[2] / 12) + ' a R$ ' + f(c[3] / 12) + c[5] : c[4]; }); }); } });
  tela({ cap: 11, t: 'Simulador de royalties', bg: 'branco', tr: 'circulo', disco: [97, 6, 22, 'cheio'], doc: [21, 22, 24, 26, 27], sim: 1,
    h: A(box(4, 4.2, 60), 'T2', 'Simulador', 'h2') + A(box(4, 9.4, 40), 'dica', ARRASTE) + A(box(4, 13, 40), 'ctrl', '') + A(box(52, 13, 44), 'sim-r', '<p class="S">Resultado da simulação, por ano</p><strong class="T1m" data-s="t"></strong><p class="P" data-s="m"></p><div class="comp"><i data-s="b1"></i><i data-s="b2"></i></div><p class="P leg"><span><u></u>Streaming <b data-s="v1"></b></span><span><u class="o"></u>YouTube <b data-s="v2"></b></span></p><p class="P" data-s="d"></p><div class="ofi"><p class="S">Projeção oficial do documento (moderado)</p><p class="T3">R$ 800 mil a R$ 1,8 milhão/ano</p></div>') + A(box(4, 49, 40), 'alterna', '<button type="button" data-rest>Restaurar valores originais</button>'),
    f: function (el) { window.SIM.liga(el); } });
  tela({ cap: 11, t: 'Simulador das verticais', bg: 'preto', tr: 'lado', disco: [94, 5, 15, 'k'], doc: [41], sim: 2,
    h: A(box(4, 4.2, 70), 'T2', 'Verticais + ecossistema', 'h2') + A(box(4, 9.4, 40), 'dica', ARRASTE) + A(box(4, 13, 40), 'ctrl', '') + A(box(52, 13, 44), 'sim-r', '<p class="S">Resultado da simulação, por ano</p><strong class="T1m" data-s="t"></strong><p class="P" data-s="m"></p><div class="comp"><i data-s="b1"></i><i data-s="b2"></i></div><p class="P leg"><span><u></u>Streaming/YouTube <b data-s="v1"></b></span><span><u class="o"></u>Shows/merch/patrocínios <b data-s="v2"></b></span></p><div class="ofi"><p class="S">Projeção oficial do documento</p><p class="T3">R$ 300-800 mil/ano, que pode multiplicar por 2-5x</p></div>') + A(box(4, 49, 40), 'alterna', '<button type="button" data-rest>Restaurar valores originais</button>'),
    f: function (el) { window.SIM.liga(el); } });
  tela({ cap: 11, t: 'Potencial do ecossistema', bg: 'lar', tr: 'lado', disco: [70, 28, 50, 'nada'], doc: [50, 51],
    h: svg(70, 28, 50, '<circle class="pt2" cx="50" cy="50" r="50" fill="#0b0b0b"/><circle class="cresce pt1" cx="50" cy="' + (100 - 22.36) + '" r="22.36" fill="#fff"/>') + A(box(4.6, 4, 38), 'dica', DICA('em cada valor').replace('mudar as informações', 'ver no gráfico')) + A(box(4.6, 9.4, 38), 'pot', '<button type="button"><span class="T3">Cenário realista: royalties de plataformas/YouTube (bruto)</span><span class="T1m">R$ 1,2-3 mi</span></button>', 'h2') + A(box(4.6, 28, 38), 'pot', '<button type="button"><span class="T3">Com shows, merch, cursos e patrocínios</span><span class="T1m">' + K('R$ 5-15 mi+') + '</span></button>') + A(box(4.6, 48, 42), 'P', 'dependendo da execução e de hits') +
      A('left:60rem;top:37rem;width:20rem;text-align:center;z-index:2;color:#0f0f0e', 'P forte so-l', 'R$ 3 mi') + A('left:58rem;top:13rem;width:24rem;text-align:center;z-index:2', 'T2 claro so-l', 'R$ 15 mi+'),
    f: function (el) { escolha(el, '.pot button', function (k) { el.querySelector('.cena').dataset.pot = k + 1; }); } });

  /* ======================= 12 FUTURO ======================= */
  tela({ cap: 12, t: 'Metas 2027', bg: 'preto', tr: 'circulo', disco: [88, 60, 50, 'linha'], doc: [33, 17],
    h: A(box(4, 4, 90), 'metas', '<li><b>' + N(3, 0, '', '+') + '</b><span>milhões de ouvintes mensais Spotify</span></li><li><b>' + N(1.5, 1, '', '+') + '</b><span>milhão no YouTube</span></li><li><b>1-2</b><span>faixas &gt;20-50 milhões de streams/<wbr>views</span></li>', 'ul') + A(box(4, 46, 80), 'T3', '8-12 singles/ano + <span class="nb">1-2</span> projetos principais. Testar viralidade rápido.') });
  tela({ cap: 12, t: 'O diferencial agora', bg: 'lar', tr: 'fatia', disco: [88, 28, 34, 'arcos'], doc: [52],
    h: A(box(4.6, 4.4, 60), 'T3', 'O diferencial agora é', 'h2') + A(box(4.4, 11), 'T1m escada', L(K('velocidade digital'), 'diversificação inteligente', 'execução profissional', 'de marketing de dados')) + A(box(4.6, 44, 66), 'T3', '1-2 hits virais por ano + catálogo consistente, e o resto acompanha.') });
  tela({ cap: 12, t: 'O futuro é digital', bg: 'preto', tr: 'circulo', disco: [84, 34, 14, 'cheio'], doc: [1, 52], final: 1,
    h: A(box(5, 5), 'T1 peso', L('O legado é real.', 'O futuro é ' + K('digital.')), 'h2') + '<div class="a nome" style="left:5rem;top:25rem"><img src="assets/marca/gospel-records-digital-negativo.svg" alt="Gospel Records Digital"></div>',
    f: function (el, p) { var fim = function () { p.disco([84, 32, 45, 'esp']); }; if (window.MOVE) p.depois(fim, 1300); else fim(); } });

  window.TELAS = T; window.CAPS = C; window.UT = { palavras: palavras,  $: $, $$: $$ };
})();
