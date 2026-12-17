'use strict';

const http = require('node:http');

const page = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Goldenocrafts — Presentation Studio</title>
<style>
:root{font:14px Inter,system-ui,sans-serif;color:#242720;background:#f1f0eb;--line:#e2e1d9;--paper:#faf9f5;--ink:#292d23;--green:#323d2c;--gold:#e6bf65}
*{box-sizing:border-box}
body{margin:0}
button,input,select{font:inherit}
button,select{cursor:pointer}
button{border:1px solid var(--line);background:white;color:inherit;border-radius:8px;padding:8px 12px}
button:hover{background:#f1f0e8}
button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #987324;outline-offset:2px}
button:disabled{opacity:.4;cursor:default}
.primary{background:var(--green);border-color:var(--green);color:white}
.primary:hover{background:#46543c}
.top{min-height:70px;padding:12px 24px;display:flex;align-items:center;gap:16px;background:var(--paper);border-bottom:1px solid var(--line);flex-wrap:wrap}
.brand{display:flex;align-items:center;gap:9px;font-weight:800;font-size:17px;letter-spacing:-.04em}
.mark{display:grid;place-items:center;background:var(--gold);width:32px;height:32px;border-radius:10px;font-size:20px}
.top select{max-width:180px;border:1px solid var(--line);border-radius:8px;background:white;padding:8px}
#title{border:0;border-bottom:1px solid var(--line);background:transparent;padding:7px;min-width:100px;width:180px}
#status{font-size:12px;color:#585f51;margin-right:auto}
.workspace{display:grid;grid-template-columns:190px minmax(0,1fr) 226px;min-height:calc(100dvh - 70px)}
aside{background:var(--paper);padding:18px 14px}
.film{border-right:1px solid var(--line)}
.inspector{border-left:1px solid var(--line)}
.panelhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
h2{font-size:14px;margin:0}
.thumb{display:block;width:100%;margin:0 0 10px;padding:5px;text-align:left}
.thumb[aria-current=true]{border:2px solid #9a752e;background:#f7eed7;padding:4px}
.mini{display:grid;place-items:center;aspect-ratio:16/9;border-radius:4px;overflow:hidden;padding:8px;font:700 13px Georgia,serif;text-align:center;overflow-wrap:anywhere}
.number{display:block;font-size:11px;padding:4px;color:#54584c}
.stage{display:flex;flex-direction:column;min-width:0}
.toolbar,.bottom{display:flex;align-items:center;gap:8px;padding:12px 16px;flex-wrap:wrap;background:var(--paper)}
.toolbar{border-bottom:1px solid var(--line)}
.bottom{justify-content:space-between;border-top:1px solid var(--line);color:#535748;font-size:12px}
.canvasarea{display:grid;place-items:center;flex:1;padding:clamp(12px,4vw,56px);min-height:320px;background:radial-gradient(#d8d6cb 1px,transparent 1px);background-size:18px 18px}
.slide{position:relative;overflow:hidden;width:100%;max-width:1100px;aspect-ratio:16/9;container-type:inline-size;box-shadow:0 16px 42px #22251b25;isolation:isolate}
.art{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.art:before,.art:after{content:"";position:absolute;border:1px solid currentColor;opacity:.24;border-radius:50%;width:50%;aspect-ratio:1;right:-12%;top:8%}
.art:after{width:38%;right:-6%;top:19%}
.element{position:absolute;line-height:1.08;overflow-wrap:anywhere;white-space:pre-wrap;cursor:text;outline:none;touch-action:none}
.element.selected{box-shadow:0 0 0 2px #cf9940}
.element:focus{box-shadow:0 0 0 2px #cf9940}
label{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:12px 0;color:#444a3d}
label input[type=number]{width:67px;border:1px solid var(--line);border-radius:6px;padding:5px}
label input[type=color]{width:40px;height:28px;border:1px solid var(--line);background:white;border-radius:6px}
.section{border-top:1px solid var(--line);padding-top:15px;margin-top:15px}
.presets{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.swatch{width:29px;height:29px;padding:0;border:1px solid #8c8e83}
.hint{font-size:12px;line-height:1.5;color:#54594d}
dialog{border:0;background:#171a14;color:white;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:20px}
dialog[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:14px}
dialog::backdrop{background:#171a14}
.present-stage{display:grid;place-items:center;min-height:0}
.present-stage .slide{width:min(100%, calc((100dvh - 150px) * 16 / 9));box-shadow:none}
.present-controls{display:flex;justify-content:center;align-items:center;gap:12px}
#exit{justify-self:end}
@media(max-width:850px){.workspace{grid-template-columns:125px minmax(0,1fr)}.inspector{grid-column:1/-1;border:0;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;gap:20px}.inspector .section{border:0;margin:0;padding:0}.top{padding:10px 14px;gap:8px}}
@media(max-width:500px){.workspace{grid-template-columns:1fr}.film{border:0;border-bottom:1px solid var(--line)}#thumbs{display:flex;gap:8px;overflow:auto}.thumb{min-width:92px;width:92px;margin:0}.canvasarea{min-height:220px}.toolbar,.bottom{padding:8px}.top #status{order:1;width:100%}}
</style>
</head>
<body>
<header class="top">
<div class="brand"><span class="mark" aria-hidden="true">✦</span>Goldenocrafts</div>
<select id="decks" aria-label="Switch presentation"></select>
<button id="newDeck">New presentation</button>
<input id="title" aria-label="Presentation name" maxlength="80">
<span id="status" role="status"></span>
<button id="present" class="primary">▶ Present</button>
</header>
<main class="workspace">
<aside class="film" aria-label="Slides">
<div class="panelhead"><h2>Slides</h2><button id="addSlide" title="Add blank slide" aria-label="Add blank slide">＋</button></div>
<div id="thumbs"></div>
</aside>
<section class="stage" aria-label="Presentation editor">
<div class="toolbar">
<button id="addText">＋ Text</button><button id="duplicate">Duplicate slide</button><button id="up" aria-label="Move slide earlier">↑</button><button id="down" aria-label="Move slide later">↓</button><button id="deleteSlide">Delete slide</button>
</div>
<div class="canvasarea" id="canvas"></div>
<div class="bottom"><span id="count"></span><span>16:9 widescreen</span></div>
</section>
<aside class="inspector" aria-label="Design controls">
<div><h2>Slide design</h2>
<label>Background <input id="background" type="color"></label>
<div class="presets" id="presets" aria-label="Color themes"></div>
<label>Show rings <input id="rings" type="checkbox"></label></div>
<div class="section"><h2>Text style</h2>
<p class="hint" id="hint">Select text to format it. Hold Alt or Option and drag to move it, or use the position fields.</p>
<div id="textControls" hidden>
<label>Color <input id="color" type="color"></label>
<label>Size <input id="size" type="number" min="12" max="150"></label>
<label>Left (%) <input id="x" type="number" min="0" max="90"></label>
<label>Top (%) <input id="y" type="number" min="0" max="95"></label>
<label>Bold <input id="bold" type="checkbox"></label>
<button id="deleteText">Delete text</button>
</div></div>
</aside>
</main>
<dialog id="player" aria-label="Slideshow">
<button id="exit">Exit presentation</button><div id="screen" class="present-stage"></div>
<div class="present-controls"><button id="previous">← Previous</button><span id="playCount"></span><button id="next">Next →</button></div>
</dialog>
<script>
'use strict';
const $ = id => document.getElementById(id);
const key = 'goldenocrafts.studio.v1';
const themes = [
  {name:'Forest', bg:'#283728', fg:'#f1dfad'},
  {name:'Oat', bg:'#eee6d2', fg:'#333c2c'},
  {name:'Terracotta', bg:'#783f35', fg:'#ffecd5'},
  {name:'Midnight', bg:'#242b46', fg:'#f1e8d8'}
];

function makeText(text, x, y, size, color, bold = false, serif = false) {
  return {text, x, y, size, color, bold, serif};
}
function blank(theme = themes[1]) {
  return {bg:theme.bg, fg:theme.fg, rings:false, elements:[]};
}
function sampleSlide(theme, eyebrow, heading, body) {
  return {...blank(theme), rings:true, elements:[
    makeText(eyebrow, 8, 13, 17, theme.fg, true),
    makeText(heading, 8, 29, 81, theme.fg, true, true),
    makeText(body, 8, 76, 23, theme.fg)
  ]};
}
function initial() {
  return {active:0, decks:[{title:'A better way to present', slides:[
    sampleSlide(themes[0], 'GOLDENOCRAFTS STUDIO', 'Make your\nideas stand out.', 'A starter deck you can make your own.'),
    sampleSlide(themes[1], 'THE STORY', 'Give every slide\na purpose.', 'Lead with one idea and give it room to breathe.'),
    sampleSlide(themes[2], 'THE NEXT STEP', 'What should\nhappen next?', 'Close with a clear action your audience can take.')
  ]}]};
}
function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.decks?.[saved.active]?.slides?.length) return saved;
  } catch {}
  return initial();
}
let state = restore();
let slideIndex = 0;
let selected = -1;
let playing = 0;
const deck = () => state.decks[state.active];
const slide = () => deck().slides[slideIndex];
const item = () => slide().elements[selected];
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
    $('status').textContent = 'Saved on this device';
  } catch {
    $('status').textContent = 'Could not save on this device';
  }
}
function labelOf(s) {
  const title = [...s.elements].sort((a,b) => b.size-a.size).find(e => e.text.trim());
  return title?.text.replace(/\s+/g,' ').slice(0,70) || 'Blank slide';
}
function renderSlides() {
  const thumbs = deck().slides.map((s, index) => {
    const button = document.createElement('button');
    button.className = 'thumb';
    button.setAttribute('aria-current', String(index === slideIndex));
    button.setAttribute('aria-label', 'Slide ' + (index + 1) + ', ' + labelOf(s));
    const mini = document.createElement('span');
    mini.className = 'mini';
    mini.style.background = s.bg;
    mini.style.color = s.fg;
    mini.textContent = labelOf(s);
    const number = document.createElement('span');
    number.className = 'number';
    number.textContent = index + 1;
    button.append(mini,number);
    button.onclick = () => { slideIndex = index; selected = -1; render(); };
    return button;
  });
  $('thumbs').replaceChildren(...thumbs);
}
function applyStyle(node, e) {
  node.style.left = e.x + '%';
  node.style.top = e.y + '%';
  node.style.width = Math.min(83, 99 - e.x) + '%';
  node.style.fontSize = e.size / 10 + 'cqw';
  node.style.color = e.color;
  node.style.fontWeight = e.bold ? '700' : '400';
  node.style.fontFamily = e.serif ? 'Georgia,serif' : 'inherit';
}
function makeSlide(s, editable) {
  const paper = document.createElement('div');
  paper.className = 'slide';
  paper.style.background = s.bg;
  paper.style.color = s.fg;
  if (s.rings) {
    const art = document.createElement('div');
    art.className = 'art';
    paper.append(art);
  }
  s.elements.forEach((e,index) => {
    const node = document.createElement('div');
    node.className = 'element';
    node.textContent = e.text;
    applyStyle(node,e);
    if (editable) {
      node.contentEditable = 'plaintext-only';
      node.setAttribute('role','textbox');
      node.setAttribute('aria-label','Slide text ' + (index + 1));
      node.setAttribute('aria-multiline','true');
      node.classList.toggle('selected', index === selected);
      node.onfocus = () => {
        selected = index;
        for (const n of paper.querySelectorAll('.element')) n.classList.toggle('selected', n === node);
        renderInspector();
      };
      node.oninput = () => {
        e.text = node.innerText;
        save();
        renderSlides();
      };
      node.onpointerdown = event => {
        if (!event.altKey || event.button !== 0) return;
        event.preventDefault();
        node.focus();
        node.setPointerCapture(event.pointerId);
        const rect = paper.getBoundingClientRect();
        const start = {x:event.clientX, y:event.clientY, left:e.x, top:e.y};
        node.onpointermove = move => {
          e.x = clamp(start.left + (move.clientX - start.x) / rect.width * 100, 0, 90);
          e.y = clamp(start.top + (move.clientY - start.y) / rect.height * 100, 0, 95);
          applyStyle(node,e);
          renderInspector();
        };
        node.onlostpointercapture = () => { node.onpointermove = null; save(); };
      };
    }
    paper.append(node);
  });
  return paper;
}
function clamp(n, min, max) { return Math.round(Math.min(max, Math.max(min, n))); }
function renderInspector() {
  $('background').value = slide().bg;
  $('rings').checked = slide().rings;
  $('textControls').hidden = !item();
  if (!item()) return;
  for (const id of ['color','size','x','y']) $(id).value = item()[id];
  $('bold').checked = item().bold;
}
function renderDecks() {
  $('decks').replaceChildren(...state.decks.map((d,i) => new Option(d.title || 'Untitled presentation',i)));
  $('decks').value = state.active;
}
function render() {
  renderDecks();
  $('title').value = deck().title;
  renderSlides();
  $('canvas').replaceChildren(makeSlide(slide(),true));
  renderInspector();
  const total = deck().slides.length;
  $('count').textContent = 'Slide ' + (slideIndex+1) + ' of ' + total;
  $('deleteSlide').disabled = total === 1;
  $('up').disabled = slideIndex === 0;
  $('down').disabled = slideIndex === total - 1;
}
function commit() { save(); render(); }
$('title').oninput = event => { deck().title = event.target.value; save(); renderDecks(); };
$('decks').onchange = event => { state.active = Number(event.target.value); slideIndex = 0; selected = -1; commit(); };
$('newDeck').onclick = () => {
  state.decks.push({title:'Untitled presentation', slides:[blank()]});
  state.active = state.decks.length - 1;
  slideIndex = 0;
  selected = -1;
  commit();
  $('title').select();
};
function insertSlide(s) {
  deck().slides.splice(++slideIndex,0,s);
  selected = -1;
  commit();
}
$('addSlide').onclick = () => insertSlide(blank({bg:slide().bg,fg:slide().fg}));
$('duplicate').onclick = () => insertSlide(structuredClone(slide()));
$('deleteSlide').onclick = () => {
  if (deck().slides.length === 1) return;
  deck().slides.splice(slideIndex,1);
  slideIndex = Math.min(slideIndex,deck().slides.length - 1);
  selected = -1;
  commit();
};
function moveSlide(delta) {
  const target = slideIndex + delta;
  if (target < 0 || target >= deck().slides.length) return;
  const [current] = deck().slides.splice(slideIndex,1);
  deck().slides.splice(target,0,current);
  slideIndex = target;
  commit();
}
$('up').onclick = () => moveSlide(-1);
$('down').onclick = () => moveSlide(1);
$('addText').onclick = () => {
  const s = slide();
  const y = [45,55,65,20,30,80].find(pos => !s.elements.some(e => Math.abs(e.y-pos)<5)) ?? 50;
  selected = s.elements.push(makeText('New text',8,y,40,s.fg,true)) - 1;
  commit();
  const node = $('canvas').querySelector('.selected');
  node.focus();
  const range = document.createRange();
  range.selectNodeContents(node);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
};
$('deleteText').onclick = () => { if (item()) { slide().elements.splice(selected,1); selected = -1; commit(); } };
$('background').onchange = event => { slide().bg = event.target.value; commit(); };
$('rings').onchange = event => { slide().rings = event.target.checked; commit(); };
for (const theme of themes) {
  const button = document.createElement('button');
  button.className = 'swatch';
  button.title = theme.name;
  button.setAttribute('aria-label', theme.name + ' theme');
  button.style.background = theme.bg;
  button.onclick = () => {
    Object.assign(slide(), {bg:theme.bg, fg:theme.fg});
    for (const e of slide().elements) e.color = theme.fg;
    commit();
  };
  $('presets').append(button);
}
for (const id of ['color','size','x','y','bold']) {
  $(id).onchange = event => {
    if (!item()) return;
    const input = event.target;
    if (input.type === 'number' && !Number.isFinite(input.valueAsNumber)) { renderInspector(); return; }
    item()[id] = input.type === 'number' ? clamp(input.valueAsNumber, Number(input.min), Number(input.max))
      : input.type === 'checkbox' ? input.checked : input.value;
    commit();
  };
}
function renderPlayer() {
  $('screen').replaceChildren(makeSlide(deck().slides[playing],false));
  $('playCount').textContent = (playing + 1) + ' / ' + deck().slides.length;
  $('previous').disabled = playing === 0;
  $('next').disabled = playing === deck().slides.length - 1;
}
function changePlayer(delta) {
  playing = clamp(playing + delta, 0, deck().slides.length - 1);
  renderPlayer();
}
$('present').onclick = () => { playing = slideIndex; renderPlayer(); $('player').showModal(); };
$('exit').onclick = () => $('player').close();
$('previous').onclick = () => changePlayer(-1);
$('next').onclick = () => changePlayer(1);
$('player').addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    changePlayer(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
render();
save();
</script>
</body>
</html>`;

const server = http.createServer((request, response) => {
  const pathname = request.url.split('?')[0];
  if (pathname !== '/' && pathname !== '/health') {
    response.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
    return response.end('Not found');
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, {Allow: 'GET, HEAD'});
    return response.end();
  }
  const isHealth = pathname === '/health';
  response.writeHead(200, {
    'Content-Type': isHealth ? 'text/plain; charset=utf-8' : 'text/html; charset=utf-8',
    'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'",
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-cache'
  });
  response.end(request.method === 'HEAD' ? undefined : isHealth ? 'ok' : page);
});

const port = Number(process.env.PORT || 3000);
server.listen(port, '0.0.0.0', () => {
  console.log('Goldenocrafts is listening on port ' + server.address().port);
});
