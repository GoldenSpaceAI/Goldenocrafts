'use strict';

const studioStyle = document.createElement('style');
studioStyle.textContent = `
#studioHome{display:none;background:#f8f6ef;min-height:100dvh;color:#252a20}
body.home #studioHome{display:block}
body.home #editorHeader,body.home .workspace{display:none}
.homeNav{display:flex;align-items:center;justify-content:space-between;padding:20px clamp(20px,5vw,80px);border-bottom:1px solid #dedbd0}
.homeHero{padding:clamp(32px,6vw,90px) clamp(20px,7vw,110px);background:#263727;color:#f7e8c5;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:32px;overflow:hidden}
.homeHero h1{font:500 clamp(38px,5.6vw,86px)/.99 Georgia,serif;letter-spacing:-.055em;margin:16px 0 24px}
.homeHero p{font-size:17px;line-height:1.6;max-width:480px;color:#d9dfce}
.eyebrow{font-size:11px;font-weight:750;letter-spacing:.17em;text-transform:uppercase}
.heroButtons{display:flex;gap:10px;flex-wrap:wrap;margin-top:24px}
.heroButtons button:first-child{background:#ebc775;border-color:#ebc775;color:#263727}
.heroButtons button:last-child{background:transparent;color:inherit;border-color:#758570}
.heroArt{position:relative;aspect-ratio:1.3;display:grid;place-items:center}
.heroCard{position:absolute;width:75%;aspect-ratio:16/9;border-radius:12px;box-shadow:0 20px 40px #1115;overflow:hidden;padding:7%;font-family:Georgia,serif}
.heroCard:nth-child(1){background:#bd795f;transform:translate(9%,-24%) rotate(8deg)}
.heroCard:nth-child(2){background:#e8d9b7;color:#39412f;transform:translate(-5%,0) rotate(-6deg);font-size:clamp(18px,3vw,46px);line-height:1}
.heroCard:nth-child(2):after{content:'';position:absolute;width:45%;aspect-ratio:1;border:1px solid #677159;right:-10%;top:15%;border-radius:50%;box-shadow:0 0 0 14px #e8d9b7,0 0 0 15px #677159}
.homeContent{padding:32px clamp(20px,5vw,80px)}
.homeContent h2{font:500 30px Georgia,serif;margin:0}
.cardGrid,.templateGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:16px;margin-top:18px}
.deckCard,.templateCard{background:#fff;border:1px solid #dedbd0;border-radius:12px;padding:8px;text-align:left;overflow:hidden}
.deckCard .slide,.templateCard .slide{box-shadow:none;pointer-events:none;border-radius:7px}
.cardLabel{display:block;padding:10px 5px 4px;font-weight:650}
.galleryDialog,.toolDialog{width:min(900px,94vw);height:auto;max-height:90dvh;margin:auto;border-radius:16px;background:#faf9f5;color:#292d23;padding:22px;overflow:auto}
.galleryDialog[open],.toolDialog[open]{display:block}
.galleryDialog::backdrop,.toolDialog::backdrop{background:#20251c88}
.dialogHead{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
.dialogHead h2{font:500 27px Georgia,serif}
.toolRow{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0}
.toolRow input,.toolDialog textarea,.chatPanel textarea,.chatPanel input,.galleryDialog input,.galleryDialog select{border:1px solid #d6d5ca;background:white;border-radius:8px;padding:9px;min-width:0}
.toolRow input,.toolDialog textarea{flex:1}
#templatePages{display:flex;justify-content:center;align-items:center;gap:12px;margin-top:16px}
.chatPanel{position:fixed;right:12px;top:82px;bottom:12px;width:min(390px,calc(100vw - 24px));z-index:10;display:flex;flex-direction:column;background:#faf9f5;border:1px solid #d7d5c9;box-shadow:0 12px 50px #20251c33;border-radius:16px;padding:14px}
[hidden]{display:none!important}
.chatPanel select{max-width:100%;padding:8px;border:1px solid #d7d5c9;border-radius:8px;background:white}
#messages{flex:1;overflow:auto;min-height:70px}
.message{background:#eeece3;border-radius:12px;padding:10px;margin:8px 0;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45}
.message.user{background:#dce6d4;margin-left:20px}
.message small{display:block;font-weight:700;margin-bottom:4px}
.message button{font-size:11px;padding:3px 7px;margin-top:6px}
#chatForm{display:flex;gap:6px}
#chatInput{flex:1;resize:vertical;min-height:40px;max-height:120px}
.photoGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin-top:12px}
.photoGrid img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px}
.photoGrid button{padding:5px;text-align:left;overflow:hidden;font-size:12px}
.element{touch-action:auto}
.elementHandle,.elementResize{position:absolute;z-index:4;background:#b78933;color:white;border:1px solid white;border-radius:4px;font:12px system-ui;line-height:18px;width:20px;height:20px;text-align:center;cursor:move;touch-action:none;user-select:none;white-space:normal}
.elementHandle{left:0;top:-20px}
.elementResize{right:0;bottom:0;cursor:nwse-resize}
.element:not(.selected):not(:focus) .elementHandle,.element:not(.selected):not(:focus) .elementResize{display:none}
.slide:has(.element.selected){overflow:visible}
.slide .art{border-radius:inherit}
.slide .element{overflow:visible}
.slide .element:has(img){overflow:hidden}
#cropControls input[type=range]{width:90px}
#cropControls label{font-size:12px}
.designTag{font:700 10px system-ui;color:#656858;padding:0 5px 7px;display:block}

:root{--line:#e3e4e0;--paper:#fff;--green:#213f38;--gold:#f4c870;background:#f0f2ef}
.homeNav{background:#fff;position:sticky;top:0;z-index:5;padding-block:14px}
.homeLinks{display:flex;gap:8px}.homeLinks button:not(.primary){border-color:transparent}
.homeHero{background:#162f2b;border-radius:24px;margin:24px clamp(14px,4vw,64px) 0;padding:clamp(32px,5vw,76px);min-height:400px}
.homeHero h1{color:#fff5df;max-width:650px}
.homeHero p{color:#cedbd6}
.heroCard:nth-child(1){background:#809bab}
.heroCard:nth-child(2){background:#e9c78c;transform:translate(-8%,0) rotate(-9deg);font-size:clamp(24px,4vw,60px)}
.heroCard:nth-child(2):after{box-shadow:0 0 0 14px #e9c78c,0 0 0 15px #677159}
.homeContent{scroll-margin-top:80px}.sectionHeader{display:flex;justify-content:space-between;align-items:center;gap:12px}
.featured .cardGrid{grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr))}
.deckCard,.templateCard{transition:box-shadow .18s,transform .18s;padding:9px}
.deckCard:hover,.templateCard:hover{transform:translateY(-3px);box-shadow:0 9px 24px #18322718}
.cardLabel{padding:12px 6px 6px}
.top{position:sticky;top:0;z-index:6}
.toolbar{gap:6px}.toolbar button{font-size:13px}
.aiTools{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:9px 16px;background:#e7efe9;border-bottom:1px solid #c9dcd1}
.aiTools span{font-size:12px;font-weight:750;color:#294a3e;margin-right:4px}
.aiTools button{background:#fff;border-color:#bbcfc3;font-weight:650}
#openAssistant{background:#213f38;color:white;border-color:#213f38}
.templateSource{display:inline-block;padding:2px 6px 8px;color:#355c4e;font-size:11px}
.templateTile{min-width:0}.templateTile .templateCard{width:100%}
.slide[data-design="architecture"]::before{inset:0 0 0 57%;background:repeating-linear-gradient(135deg,#79859b55 0 1px,transparent 1px 12%);opacity:1;border-left:.8cqw solid #143f88}
.slide[data-design="neon"]::before{width:42%;aspect-ratio:1;right:4%;top:10%;border:1cqw solid #ff77bd;border-radius:28%;transform:rotate(-25deg);box-shadow:0 0 4cqw #ef6cb088;opacity:.78}
.slide[data-design="scrapbook"]::before{inset:7% 13%;background:#fff6df;transform:rotate(-4deg);opacity:1;box-shadow:1.5cqw 2cqw #b55c57}
.slide[data-design="scrapbook"]::after{width:23%;height:10%;left:40%;top:4%;background:#c79137;transform:rotate(8deg);opacity:.65}
.slide[data-design="physics"]::before{inset:8% 6% 8% 55%;background:radial-gradient(#182e23 12%,transparent 14%) 0 0 / 3cqw 3cqw,#b1fa51;border-radius:50%;opacity:1}

.canvasarea{background-color:#edf0ee;background-image:radial-gradient(#c9d2cb 1px,transparent 1px)}
.slide{border-radius:4px}
.slide[data-design]::before,.slide[data-design]::after{content:'';position:absolute;pointer-events:none;color:inherit;opacity:.22}
.slide[data-design="0"]::before{inset:7%;border:1px solid currentColor}
.slide[data-design="1"]::before{width:37%;height:100%;right:0;background:currentColor;opacity:.11}
.slide[data-design="1"]::after{width:30%;aspect-ratio:1;right:4%;top:12%;border:1px solid;border-radius:50%}
.slide[data-design="2"]::before{inset:8% 7%;border-block:1px solid currentColor}
.slide[data-design="3"]::before{width:50%;aspect-ratio:1;right:-13%;top:-24%;border:1px solid;border-radius:50%;box-shadow:0 0 0 9cqw currentColor;opacity:.12}
body.assistantOpen .workspace{margin-right:min(390px,32vw)}
body.assistantOpen .chatPanel{width:min(380px,31vw)}
.assistantShortcuts button{font-size:11px;padding:5px 8px}
@media(max-width:1050px){body.assistantOpen .workspace{margin-right:0}body.assistantOpen .chatPanel{width:min(390px,calc(100vw - 24px))}}
@media(max-width:550px){.homeHero{min-height:0}.homeLinks button{padding:6px}.homeLinks .primary{display:none}.sectionHeader h2{font-size:24px}}

.chatPanel{background:#f7f9f6;padding:16px;gap:9px;border-color:#cedbd3}
.chatPanel .dialogHead{margin:0;min-height:42px}
.chatPanel .dialogHead h2{font:700 19px/1.2 Inter,system-ui,sans-serif;letter-spacing:-.035em}
.chatHeaderTools{display:flex;gap:7px;align-items:center}
.chatHeaderTools select{flex:1;min-width:0}
.chatSettings{margin:0;font-size:12px}
.chatSettings summary{color:#385b4e;cursor:pointer;padding:6px 1px}
.chatSettings .toolRow{margin:6px 0}
.chatContext{margin:0;color:#3c6254;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.assistantShortcuts{margin:0;flex-wrap:nowrap;overflow:auto;padding-bottom:3px}
.assistantShortcuts button{white-space:nowrap;background:#eaf2ed;border-color:#d1e0d6}
#messages{overscroll-behavior:contain;min-height:0}
.message{padding:12px 14px;white-space:normal;background:white;border:1px solid #dde6e0;font:400 14px/1.6 Inter,system-ui,sans-serif}
.message.user{background:#e0eee6;border-color:#d3e4da}
.message small{font:700 11px/1.3 Inter,system-ui,sans-serif;color:#315c4d;margin-bottom:7px}
.replyText p{margin:0 0 9px;white-space:pre-wrap}
.replyText p:last-child{margin-bottom:0}
.replyText h3{font-size:15px;line-height:1.3;margin:9px 0 5px}
.replyText ul,.replyText ol{margin:4px 0 9px;padding-left:20px}
.replyText pre{white-space:pre-wrap;margin:6px 0}
.proposalList{display:grid;gap:6px;margin:10px 0}
.proposalList details{border:1px solid #dae5dd;border-radius:8px;background:#f5f8f5;padding:7px 9px}
.proposalList summary{font-weight:700;cursor:pointer}
.proposalList p{white-space:pre-wrap;margin:5px 0 0}
#chatForm{padding:6px;border:1px solid #d3e0d7;border-radius:12px;background:white}
#chatInput{font:400 15px/1.45 Inter,system-ui,sans-serif;border:0;resize:none;min-width:0;padding:7px}
#chatInput::placeholder{color:#63756b}
.mobileLayout #chatInput{font-size:16px}
.mobileLayout .chatPanel{gap:7px}
@media(max-width:700px){.homeHero{grid-template-columns:1fr}.heroArt{max-height:240px}.chatPanel{top:12px}}
`;
document.head.append(studioStyle);
const mobileQuery = window.matchMedia('(max-width: 760px), (pointer: coarse) and (max-width: 1024px)');
const mobileStyle = document.createElement('style');
mobileStyle.textContent = `
.mobileOnly{display:none}
.mobileLayout .mobileOnly{display:flex}
.mobileLayout button{min-height:44px}
.mobileLayout input,.mobileLayout select,.mobileLayout textarea{font-size:16px}
.mobileLayout #editorHeader{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:6px;padding:8px 10px;position:static;padding-top:max(8px,env(safe-area-inset-top))}
.mobileLayout #editorHeader .brand{display:none}
.mobileLayout #homeButton{grid-area:1/1}
.mobileLayout #title{grid-area:1/2;width:100%;min-width:0}
.mobileLayout #present{grid-area:1/3}
.mobileLayout #decks{grid-area:2/1/2/3;max-width:none;min-width:0;min-height:44px}
.mobileLayout #newDeck{grid-area:2/3}
.mobileLayout #status{grid-column:1/-1;margin:0;width:auto}
.mobileLayout .workspace,.mobileLayout.assistantOpen .workspace{display:grid;grid-template-columns:minmax(0,1fr);align-content:start;margin:0;min-height:0;padding-bottom:env(safe-area-inset-bottom)}
.mobileLayout .stage{display:contents}
.mobileLayout .canvasarea{grid-row:1;min-height:0;padding:18px 12px}
.mobileLayout #canvas .slide{max-width:690px}
.mobileLayout .bottom{grid-row:2;padding:5px 12px;min-height:44px}
.mobileLayout .mobileTabs{grid-row:3;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;padding:8px;background:#e7efe9;position:sticky;top:0;z-index:5}
.mobileLayout .mobileTabs button{padding:5px;min-width:0}
.mobileLayout .mobileTabs [aria-expanded=true]{color:white;background:#213f38;border-color:#213f38}
.mobileLayout :is(.film,.toolbar,.aiTools,.inspector){grid-row:4;grid-column:1;min-width:0;border:0;padding:10px 12px;display:none;background:white}
.mobileLayout .workspace[data-panel=slides] .film,.mobileLayout .workspace[data-panel=style] .inspector{display:block}
.mobileLayout .workspace[data-panel=insert] .toolbar,.mobileLayout .workspace[data-panel=ai] .aiTools{display:flex}
.mobileLayout #thumbs{display:flex;gap:8px;overflow:auto;scroll-snap-type:x proximity;overscroll-behavior-inline:contain}
.mobileLayout .thumb{flex:0 0 106px;width:106px;margin:0;scroll-snap-align:start}
.mobileLayout .panelhead{margin-bottom:8px}
.mobileLayout .toolbar button,.mobileLayout .aiTools button{flex:1 1 auto}
.mobileLayout .aiTools span{display:none}
.mobileLayout .inspector .section{margin-top:12px;padding-top:12px;border-top:1px solid var(--line)}
.mobileLayout .inspector label{min-height:38px}
.mobileLayout #cropControls input[type=range]{width:min(50%,260px)}
.mobileLayout #canvas .element{touch-action:none}
.mobileLayout #canvas .element[contenteditable=plaintext-only]{touch-action:auto}
.mobileLayout .elementHandle,.mobileLayout .elementResize{width:28px;height:28px;line-height:26px}
.mobileLayout .elementHandle{top:-27px}
.mobileLayout #mobileEditText{width:100%;justify-content:center;align-items:center}
.mobileLayout .chatPanel,.mobileLayout.assistantOpen .chatPanel{inset:0;width:100%;border:0;border-radius:0;padding:max(12px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom))}
.mobileLayout :is(.galleryDialog,.toolDialog){width:100%;max-height:94dvh;max-width:100%;margin:auto 0 0;border-radius:20px 20px 0 0;padding:16px 14px max(16px,env(safe-area-inset-bottom))}
.mobileLayout .templateGrid,.mobileLayout .cardGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.mobileLayout .homeHero{grid-template-columns:1fr;min-height:0}
.mobileLayout .heroArt{max-height:175px}
.mobileLayout .homeNav{gap:6px;flex-wrap:wrap;padding:8px 12px}
.mobileLayout .homeLinks{gap:2px}
.mobileLayout .homeLinks .primary{display:none}
.mobileLayout .homeLinks button{padding-inline:6px}
.mobileLayout #player{padding:max(12px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom))}
`;
document.head.append(mobileStyle);
function syncMobileViewport() {
  const viewport = window.visualViewport;
  const root = document.documentElement;
  if (mobileQuery.matches && viewport) {
    root.style.setProperty('--mobile-viewport-height',viewport.height + 'px');
    root.style.setProperty('--mobile-viewport-top',viewport.offsetTop + 'px');
  } else {
    root.style.removeProperty('--mobile-viewport-height');
    root.style.removeProperty('--mobile-viewport-top');
  }
}
function syncDeviceLayout() {
  document.body.classList.toggle('mobileLayout',mobileQuery.matches);
  syncMobileViewport();
}
mobileQuery.addEventListener('change',syncDeviceLayout);
window.visualViewport?.addEventListener('resize',syncMobileViewport);
window.visualViewport?.addEventListener('scroll',syncMobileViewport);
syncDeviceLayout();


function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function action(text, fn, className) {
  const button = element('button',text,className);
  button.type = 'button';
  button.onclick = fn;
  return button;
}
function dialog(title, className = 'toolDialog') {
  const box = element('dialog',undefined,className);
  const head = element('div',undefined,'dialogHead');
  head.append(element('h2',title),action('Close',() => box.close()));
  box.append(head);
  document.body.append(box);
  return box;
}
async function api(url, body) {
  const response = await fetch(url,body === undefined ? {} : {
    method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Request failed.');
  return result;
}
function readStore(name, fallback) {
  try { return JSON.parse(localStorage.getItem(name)) ?? fallback; } catch { return fallback; }
}
function writeStore(name, value) {
  try { localStorage.setItem(name,JSON.stringify(value)); return true; }
  catch { alert('Browser storage is full. Free some space before saving more images or chats.'); return false; }
}
function openEditor() { document.body.classList.remove('home'); render(); }
function goHome() { document.body.classList.add('home'); document.body.classList.remove('assistantOpen'); chatPanel.hidden = true; renderHome(); }

const home = element('section',undefined);
home.id = 'studioHome';
const nav = element('nav',undefined,'homeNav');
const brand = element('div',undefined,'brand');
brand.append(element('span','G','mark'),document.createTextNode('Goldeno Craft'));
const homeLinks = element('div',undefined,'homeLinks');
homeLinks.append(action('Home',() => window.scrollTo(0,0)),
  action('Presentations',() => featured.scrollIntoView({behavior:'smooth'})),
  action('Templates',() => openGallery(true,'web')),
  action('Projects',() => recent.scrollIntoView({behavior:'smooth'})),action('Editor',openEditor));
const homeActions = element('div',undefined,'homeActions');
const newPresentation = () => { $('newDeck').click(); openEditor(); };
const openHomeAI = () => { openEditor(); $('openAssistant').click(); };
homeActions.append(action('+ Create Design',newPresentation,'primary'),action('Goldeno AI',openHomeAI,'nightButton'));
const plansLink = element('a','Plans','plansLink');
plansLink.href = '/plans';
homeLinks.append(plansLink);
nav.append(brand,homeLinks,homeActions);
const hero = element('div',undefined,'homeHero');
const heroCopy = element('div');
heroCopy.append(element('h1','What will you craft today?'),
  element('p','Create polished presentations, browse design templates, or build a deck with Goldeno AI.'));
const heroSearch = element('form',undefined,'heroSearch');
const heroQuery = element('input');
heroQuery.type = 'search';
heroQuery.placeholder = 'Search presentation templates…';
heroQuery.setAttribute('aria-label','Search presentation templates');
const heroSubmit = element('button','Explore','primary');
heroSubmit.type = 'submit';
heroSearch.append(heroQuery,heroSubmit);
heroSearch.onsubmit = event => { event.preventDefault(); openGallery(true,'designs',heroQuery.value); };
const heroButtons = element('div',undefined,'heroButtons');
heroButtons.append(action('+ New Presentation',newPresentation),
  action('✦ Goldeno AI',openHomeAI),action('Resume Active Canvas',openEditor));
heroCopy.append(heroSearch,heroButtons);
hero.append(heroCopy);
const recent = element('div',undefined,'homeContent');
const featured = element('section',undefined,'homeContent featured');
home.append(nav,hero,featured,recent);
document.body.prepend(home);
function renderHome() {
  const heading = element('div',undefined,'sectionHeader');
  heading.append(element('h2','Featured Presentation Designs'),action('View all presentations →',() => openGallery(true,'designs')));
  const featuredGrid = element('div',undefined,'cardGrid');
  for (const template of presentationDesigns.filter((_,i) => i % 4 === 0)) featuredGrid.append(presentationCard(template,true));
  const popularHeading = element('div',undefined,'sectionHeader');
popularHeading.append(element('h2','Popular Templates'),action('Browse 100 web templates →',() => openGallery(true,'web')));
const popularGrid = element('div',undefined,'cardGrid');
for (const template of webTemplateCatalog.slice(0,4)) popularGrid.append(webTemplateCard(template,true));
featured.replaceChildren(heading,featuredGrid,popularHeading,popularGrid);
  recent.replaceChildren(element('h2','Your projects'));
  const grid = element('div',undefined,'cardGrid');
  state.decks.forEach((d,i) => {
    const card = action('',() => {
      state.active = i; slideIndex = Math.min(d.lastSlide || 0,d.slides.length-1); selected = -1; save(); openEditor();
    },'deckCard');
    card.append(makeSlide(d.slides[Math.min(d.lastSlide || 0,d.slides.length-1)],false),element('span',d.title || 'Untitled presentation','cardLabel'),
      element('span',d.slides.length + ' slides','designTag'));
    grid.append(card);
  });
  recent.append(grid);
}
$('homeButton').onclick = goHome;

const palettes = [
  ['Forest','#283728','#f1dfad'],['Oat','#eee6d2','#333c2c'],
  ['Terracotta','#783f35','#ffecd5'],['Midnight','#242b46','#f1e8d8'],
  ['Ocean','#123e51','#d3f0ed'],['Rose','#f2dce1','#593344'],
  ['Slate','#34414b','#edf2f5'],['Lavender','#e5def4','#392853'],
  ['Citrus','#f1d579','#343425'],['Clay','#d0a28d','#382b27']
];
const layouts = [
  [8,14,8,30,8,76,81], [8,12,8,25,48,53,62],
  [48,12,48,28,48,72,62], [8,15,8,33,8,62,65],
  [12,12,24,31,24,74,72], [8,10,8,27,8,56,55],
  [8,18,38,29,38,71,60], [10,10,10,38,10,80,90],
  [52,13,52,30,52,70,54], [8,12,18,30,18,73,70],
  [8,15,8,40,48,70,68], [12,10,12,24,12,66,58]
];
const fontSizes = [60,65,70,75,80,85,90,68,76,84];
const designNames = ['Editorial','Perspective','Field Notes','Briefing','Studio','Research',
  'Portfolio','Manifesto','Showcase','Classroom','Lookbook','Report'];
const templates = [];
for (let l=0;l<layouts.length;l++) for (let p=0;p<palettes.length;p++) for (let t=0;t<fontSizes.length;t++) {
  templates.push({layout:l,palette:p,type:t,name:designNames[l] + ' · ' + palettes[p][0] + ' · ' + (t+1)});
}
const featuredTemplates = [
  {id:'architecture', name:'Modern Architecture', category:'Business', palette:1, source:'basset-free-presentation-template/2579',
    bg:'#f6f7fa',fg:'#152c54',title:'Built for\nwhat’s next', body:'A proposal for better spaces.', serif:false,
    topics:[['The site','Describe the place and its constraints.'],['The proposal','Explain your design and the next decision.']]},
  {id:'neon', name:'Neon Pitch Deck', category:'Pitch', palette:3, source:'neon-pitch-deck/52753',
    bg:'#16112e',fg:'#fff2fb',title:'The next\nbig thing',body:'A pitch for an idea worth building.',serif:false,
    topics:[['The opportunity','Who needs it and what changes for them?'],['The ask','Say what you need to move forward.']]},
  {id:'scrapbook',name:'Vintage Scrapbook',category:'Creative',palette:9,source:'vintage-scrapbook-brainstorm-presentation/135313',
    bg:'#d6a58e',fg:'#412b27',title:'Ideas in\nprogress',body:'Collect, connect, and choose.',serif:true,
    topics:[['What we noticed','Collect the observations that sparked the idea.'],['What we’ll try','Choose one small experiment.']]},
  {id:'physics',name:'Retro Physics Lesson',category:'Education',palette:0,source:'science-subject-for-middle-school-physics/27445',
    bg:'#e5f1bc',fg:'#172e21',title:'Forces in\nmotion',body:'A lesson with a hands-on experiment.',serif:false,
    topics:[['Make a prediction','What happens when the force changes?'],['Test your idea','Record the results and explain the pattern.']]}
];
const presentationStyles = {
  Pitch:['#14382c','#f6fff2','#95ed77','pitch','sans'],
  Scoreboard:['#141827','#fff8e8','#ffce66','scoreboard','mono'],
  Grid:['#f4f6ff','#17174b','#5838c1','grid','sans'],
  Paper:['#fff4db','#301f20','#ad3c38','paper','serif'],
  Orbit:['#111734','#f6f7ff','#99aaff','orbit','humanist'],
  Field:['#e6edd8','#1c352a','#365d47','field','serif'],
  Pulse:['#3f1339','#ffecfa','#ffb2d8','pulse','sans']
};
function buildPresentationSlide(design, section) {
  const [bg,fg,accent,art,font] = presentationStyles[design.style];
  const [layout,title,body] = section || ['Cover',design.title,design.subtitle];
  const elements = [];
  const add = (text,x,y,width,size,options = {}) => elements.push({
    ...makeText(text,x,y,size,fg),width,font,...options
  });
  const cover = layout === 'Cover';
  const titleSize = cover ? 75 : 55;
  if (cover) {
    const centered = ['Orbit','Scoreboard'].includes(design.style);
    const left = centered ? 11 : design.style === 'Paper' ? 21 : 8;
    const width = centered ? 78 : design.style === 'Paper' ? 58 : 64;
    const align = centered || design.style === 'Paper' ? 'center' : 'left';
    add(design.category.toUpperCase(),left,17,width,19,{color:accent,bold:true,align,spacing:0.12});
    add(title,left,31,width,titleSize,{bold:true,align});
    add(body,left,74,width,24,{align});
  } else {
    add(title,8,13,84,titleSize,{bold:true});
    if (layout === 'Timeline') {
      body.split('|').forEach((part,i) => {
        add(String(i+1).padStart(2,'0'),8+i*29,43,25,55,{color:accent,bold:true});
        add(part,8+i*29,66,25,25,{bold:true});
      });
    } else if (layout === 'Metrics') {
      body.split(';').forEach((metric,i) => {
        const [value,label] = metric.split('|');
        add(value,8+i*29,40,25,69,{color:accent,bold:true});
        add(label,8+i*29,71,25,24);
      });
    } else if (['Split','Compare','Grid'].includes(layout)) {
      const parts = body.split('|');
      const width = 84/parts.length-2;
      parts.forEach((part,i) => {
        const left = 8+i*84/parts.length;
        add(layout === 'Compare' ? ['A','B'][i] : String(i+1),left,43,width,33,{color:accent,bold:true});
        add(part,left,60,width,32,{bold:true,leading:1.18});
      });
    } else {
      add(body,8,42,78,layout === 'Quote' ? 47 : 36,{italic:layout === 'Quote',leading:1.2});
    }
  }
  return {bg,fg,design:'craft-'+art,accent,elements};
}
function instantiatePresentation(design) {
  return {title:design.name,slides:[buildPresentationSlide(design),
    ...design.slides.map(section => buildPresentationSlide(design,section))]};
}
function usePresentationDesign(design, fromHome) {
  if (fromHome) {
    state.decks.push(instantiatePresentation(design));
    state.active = state.decks.length-1;
    slideIndex = 0;
  } else {
    const cover = buildPresentationSlide(design);
    Object.assign(slide(),{bg:cover.bg,fg:cover.fg,design:cover.design,
      accent:cover.accent,rings:false,source:undefined,webSource:undefined});
    for (const item of slide().elements) {
      if (!item.image && !item.video) item.color = cover.fg;
    }
  }
  selected = -1;
  save(); gallery.close(); openEditor();
}
function presentationCard(design, fromHome) {
  const card = action('',() => usePresentationDesign(design,fromHome),'templateCard');
  card.append(makeSlide(buildPresentationSlide(design),false),
    element('span',design.name,'cardLabel'),
    element('span',design.category + (fromHome ? ' · 4 slides' : ' · Apply theme'),'designTag'));
  if (fromHome) return card;
  const tile = element('div',undefined,'templateTile');
  tile.append(card,action('Insert 4 designed slides',() => {
    const additions = instantiatePresentation(design).slides;
    deck().slides.splice(slideIndex+1,0,...additions);
    slideIndex++;
    selected = -1;
    save(); gallery.close(); render();
  }));
  return tile;
}
function sourceLink(template) {
  const link = element('a','SlidesCarnival original · CC BY 4.0','templateSource');
  link.href = 'https://www.slidescarnival.com/template/' + template.source;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}
function curatedSlide(t,title = t.title,body = t.body) {
  const scrapbook = t.id === 'scrapbook';
  const left = scrapbook ? 22 : 8;
  const elements = [
    makeText(t.category.toUpperCase(),left,15,16,t.fg,true),
    makeText(title,left,31,scrapbook ? 68 : 71,t.fg,true,t.serif),
    makeText(body,left,77,21,t.fg)
  ];
  for (const e of elements) e.width = scrapbook ? 58 : 49;
  return {bg:t.bg,fg:t.fg,design:t.id,source:t.id,elements};
}
function templateSlide(t, heading = 'Your presentation', body = 'Add your key message here.') {
  if (t.source) return curatedSlide(t,heading,body);
  const [,bg,fg] = palettes[t.palette];
  const [ax,ay,tx,ty,bx,by,size] = layouts[t.layout];
  const s = {bg,fg,design:t.layout % 4,rings:false,elements:[
    makeText(designNames[t.layout].toUpperCase(),ax,ay,15,fg,true),
    makeText(heading,tx,ty,Math.round(size * fontSizes[t.type] / 85),fg,true,t.type % 2 === 0),
    makeText(body,bx,by,23,fg,false,t.type % 3 === 0)
  ]};
  for (const e of s.elements) e.width = e.x >= 48 ? 46 : 82;
  return s;
}
const gallery = dialog('Template gallery','galleryDialog');
const filters = element('div',undefined,'toolRow');
const search = element('input');
search.placeholder = 'Search templates';
search.setAttribute('aria-label','Search templates');
const paletteFilter = element('select');
paletteFilter.append(new Option('All palettes',''),...palettes.map((p,i) => new Option(p[0],i)));
const collection = element('select');
collection.setAttribute('aria-label','Template collection');
collection.append(new Option('Presentation designs','designs'),new Option('100 web templates','web'),new Option('Editable featured designs','curated'),new Option('Studio variations','all'));
const categoryFilter = element('select');
categoryFilter.setAttribute('aria-label','Presentation category');
categoryFilter.append(new Option('All categories',''),...Array.from(new Set(presentationDesigns.map(t => t.category)),
  category => new Option(category,category)));
filters.append(collection,search,categoryFilter,paletteFilter);
const templateGrid = element('div',undefined,'templateGrid');
const pager = element('div',undefined);
pager.id = 'templatePages';
let galleryPage = 0;
let galleryHome = false;
function templateCard(t,fromHome) {
  const card = action('',() => {
      if (fromHome) {
        const slides = t.source ? [curatedSlide(t),...t.topics.map(([title,body]) => curatedSlide(t,title,body))] : [
          templateSlide(t,designNames[t.layout],'Introduce your topic in one sentence.'),
          templateSlide({...t,layout:(t.layout+3)%layouts.length},'The main idea','Explain the point you want the audience to remember.'),
          templateSlide(t,'What comes next?','Close with a decision, takeaway or next step.')
        ];
        state.decks.push({title:t.source ? t.name : designNames[t.layout] + ' presentation',slides});
        state.active = state.decks.length-1;
        slideIndex = 0;
      } else {
        const old = slide();
        const design = templateSlide(t);
        const texts = old.elements.filter(e => !e.image && !e.video).sort((a,b) => b.size-a.size);
        const positions = [design.elements[1],design.elements[2],design.elements[0]];
        texts.forEach((e,i) => {
          const style = positions[i % positions.length];
          const offset = Math.floor(i / positions.length) * 8;
          Object.assign(e, {x:style.x,y:Math.min(90,style.y+offset),width:style.width,
            size:style.size,color:design.fg,bold:style.bold,serif:style.serif});
        });
        Object.assign(old,{bg:design.bg,fg:design.fg,rings:design.rings,design:design.design,source:design.source,webSource:undefined});
      }
      selected = -1; save(); gallery.close(); openEditor();
  },'templateCard');
  card.append(makeSlide(t.source ? curatedSlide(t) : templateSlide(t,designNames[t.layout],'Presentation template'),false),
    element('span',t.name,'cardLabel'));
  if (!t.source) return card;
  const tile = element('div',undefined,'templateTile');
  tile.append(card,sourceLink(t));
  return tile;
}
function webTemplateCard(t, fromHome) {
  const tile = element('div',undefined,'templateTile');
  const card = element('a',undefined,'templateCard webCard');
  card.href = 'https://www.slidescarnival.com/template/' + t.source;
  card.target = '_blank'; card.rel = 'noopener noreferrer';
  const preview = element('img');
  preview.loading = 'lazy'; preview.src = t.preview; preview.alt = '';
  card.append(preview,element('span',t.name,'cardLabel'));
  tile.append(card,sourceLink(t),action(fromHome ? 'Create editable starter' : 'Apply starter styling',() => {
    const id = Number(t.source.split('/')[1]);
    const family = featuredTemplates[id % featuredTemplates.length];
    const adapted = {...family,id:family.id,source:t.source,name:t.name,title:t.name,
      topics:[['Key points','Add the main points you want to present.'],['Next steps','Summarize the takeaway or next action.']]};
    templateCard(adapted,fromHome).querySelector('button').click();
    for (const current of fromHome ? deck().slides : [slide()]) current.webSource = t.source;
    save(); render();
  }));
  return tile;
}
function drawGallery() {
  const q = search.value.toLowerCase();
  const web = collection.value === 'web';
  const designs = collection.value === 'designs';
  paletteFilter.hidden = web || designs;
  categoryFilter.hidden = !designs;
  const candidates = web ? webTemplateCatalog : designs ? presentationDesigns :
    collection.value === 'curated' ? featuredTemplates : templates;
  const filtered = candidates.filter(t => (!q || [t.name,t.category,t.title].join(' ').toLowerCase().includes(q)) &&
    (designs ? !categoryFilter.value || t.category === categoryFilter.value :
      web || paletteFilter.value === '' || t.palette === Number(paletteFilter.value)));
  const pages = Math.max(1,Math.ceil(filtered.length/24));
  galleryPage = Math.min(galleryPage,pages-1);
  templateGrid.replaceChildren();
  for (const t of filtered.slice(galleryPage*24,galleryPage*24+24)) {
    templateGrid.append(web ? webTemplateCard(t,galleryHome) : designs ? presentationCard(t,galleryHome) : templateCard(t,galleryHome));
  }
  const back = action('Previous',() => { galleryPage--; drawGallery(); });
  const next = action('Next',() => { galleryPage++; drawGallery(); });
  back.disabled = galleryPage === 0;
  next.disabled = galleryPage >= pages-1;
  pager.replaceChildren(back,element('span','Page ' + (galleryPage+1) + ' of ' + pages + ' · ' + filtered.length + ' templates'),next);
}
function openGallery(fromHome, initialCollection = 'designs', query = '') {
  galleryHome = fromHome; galleryPage = 0; collection.value = initialCollection; search.value = query; paletteFilter.value = ''; categoryFilter.value = '';
  drawGallery(); gallery.showModal();
}
collection.onchange = search.oninput = categoryFilter.onchange = paletteFilter.onchange = () => { galleryPage = 0; drawGallery(); };
gallery.append(filters,templateGrid,pager);
document.querySelector('.toolbar').prepend(action('▦ Templates',() => openGallery(false)));

function placeImage(src, alt) {
  slide().elements.push({text:'',image:src,alt,x:15,y:20,width:45,height:55,size:20,color:slide().fg});
  selected = slide().elements.length-1;
  save(); render();
  $('canvas').querySelector('.selected')?.focus();
}
const photos = dialog('Image library');
const photoForm = element('form',undefined,'toolRow');
const photoQuery = element('input');
photoQuery.placeholder = 'Search Pexels photos';
photoQuery.required = true;
const photoSubmit = element('button','Search');
photoSubmit.type = 'submit';
photoForm.append(photoQuery,photoSubmit);
const photoStatus = element('p','','hint');
const photoGrid = element('div',undefined,'photoGrid');
let photoSearch = 0;
photoForm.onsubmit = async event => {
  event.preventDefault(); const searchId = ++photoSearch; photoStatus.textContent = 'Searching…'; photoGrid.replaceChildren();
  try {
    const result = await api('/api/photos?query=' + encodeURIComponent(photoQuery.value));
    if (searchId !== photoSearch) return;
    photoStatus.textContent = result.photos.length ? 'Photos from Pexels' : 'No photos found.';
    for (const photo of result.photos) {
      const card = action('',() => { placeImage(photo.src,photo.alt); photos.close(); });
      const img = element('img');
      img.src = photo.thumbnail; img.alt = photo.alt; img.loading = 'lazy';
      card.append(img,element('span','Add photo'));
      const credit = element('a',photo.photographer + ' · Pexels','hint');
      credit.href = photo.url; credit.target = '_blank'; credit.rel = 'noopener noreferrer';
      const tile = element('div');
      tile.append(card,credit); photoGrid.append(tile);
    }
  } catch (error) { if (searchId === photoSearch) photoStatus.textContent = error.message; }
};
photos.append(photoForm,photoStatus,photoGrid);
$('openPhotos').onclick = () => photos.showModal();

const generator = dialog('Generate an image');
const genForm = element('form');
const prompt = element('textarea');
prompt.placeholder = 'Describe the image, style and composition…';
prompt.rows = 4; prompt.required = true; prompt.maxLength = 3000;
prompt.style.width = '100%';
const genButton = element('button','Generate image · $0.02','primary');
genButton.type = 'submit';
const genStatus = element('p','','hint');
const genPreview = element('div');
genForm.append(prompt,element('p','Uses Grok Imagine Image. Each generation incurs an API charge.','hint'),genButton);
async function compressImage(src) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const scale = Math.min(1,1024 / Math.max(img.width,img.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(img.width*scale); canvas.height = Math.round(img.height*scale);
  canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
  return canvas.toDataURL('image/jpeg',0.75);
}
genForm.onsubmit = async event => {
  event.preventDefault(); genButton.disabled = true; genPreview.replaceChildren();
  genStatus.textContent = 'Generating…';
  const targetDeck = state.active;
  const targetSlide = slide();
  try {
    const result = await api('/api/images',{prompt:prompt.value});
    const src = await compressImage(result.image);
    const img = element('img'); img.src = src; img.alt = prompt.value; img.style.width = '100%';
    const insert = action('Insert into slide',() => {
      if (state.active !== targetDeck || !deck().slides.includes(targetSlide)) {
        genStatus.textContent = 'Return to the original presentation to insert this image.'; return;
      }
      slideIndex = deck().slides.indexOf(targetSlide);
      placeImage(src,prompt.value); generator.close();
    },'primary');
    genPreview.append(img,insert); genStatus.textContent = 'Image ready.';
  } catch (error) { genStatus.textContent = error.message; }
  finally { genButton.disabled = false; }
};
generator.append(genForm,genStatus,genPreview);
$('aiTools').append(action('Generate image',() => generator.showModal()));

const originalMakeSlide = makeSlide;
makeSlide = function(s, editable) {
  const paper = originalMakeSlide(s,editable);
  if (!editable) return paper;
  paper.querySelectorAll('.element').forEach((node,index) => {
    const e = s.elements[index];
    const isText = !e.image && !e.video;
    node.tabIndex = 0;
    node.style.cursor = 'grab';
    node.contentEditable = 'false';
    node.onpointerdown = event => {
      if (event.button !== 0 || node.isContentEditable || event.target !== node) return;
      node.focus();
      const rect = paper.getBoundingClientRect();
      const start = {x:event.clientX,y:event.clientY,left:e.x,top:e.y};
      node.setPointerCapture(event.pointerId);
      node.onpointermove = move => {
        const dx = move.clientX - start.x;
        const dy = move.clientY - start.y;
        if (Math.hypot(dx,dy) < 3) return;
        e.x = clamp(start.left + dx/rect.width*100,0,95);
        e.y = clamp(start.top + dy/rect.height*100,0,95);
        applyStyle(node,e);
      };
      node.onlostpointercapture = () => {
        node.onpointermove = null;
        save(); renderInspector(); renderSlides();
      };
    };
    if (isText) {
      const showText = (value) => {
        for (const child of [...node.childNodes]) {
          if (child.nodeType !== 1 || !child.matches('.elementHandle,.elementResize')) child.remove();
        }
        node.prepend(document.createTextNode(value));
      };
      const edit = () => {
        if (e.list && !node.isContentEditable) showText(e.text);
        node.contentEditable = 'plaintext-only';
        node.style.cursor = 'text';
        node.focus();
      };
      node.ondblclick = edit;
      node.onkeydown = event => {
        if (event.key === 'Enter' && !node.isContentEditable) { event.preventDefault(); edit(); }
        if (event.key === 'Escape' && node.isContentEditable) node.blur();
      };
      node.onblur = () => {
        if (e.list && node.isContentEditable) showText(displaySlideText(e));
        node.contentEditable = 'false';
        node.style.cursor = 'grab';
      };
    }
    if (!e.image && !e.video) {
      node.oninput = () => {
        const copy = node.cloneNode(true);
        copy.querySelectorAll('.elementHandle,.elementResize').forEach(n => n.remove());
        e.text = copy.innerText || copy.textContent;
        save(); renderSlides();
      };
    }
    for (const mode of ['move','resize']) {
      const handle = element('span',mode === 'move' ? '✥' : '↘',mode === 'move' ? 'elementHandle' : 'elementResize');
      handle.contentEditable = 'false';
      handle.title = mode === 'move' ? 'Drag to move' : 'Drag to resize';
      handle.onpointerdown = event => {
        event.preventDefault(); event.stopPropagation();
        selected = index;
        node.focus();
        paper.querySelectorAll('.element').forEach(n => n.classList.toggle('selected',n === node));
        renderInspector();
        handle.setPointerCapture(event.pointerId);
        const rect = paper.getBoundingClientRect();
        const start = {x:event.clientX,y:event.clientY,left:e.x,top:e.y,width:e.width || 83,height:e.height || 30};
        handle.onpointermove = move => {
          const dx = (move.clientX-start.x)/rect.width*100;
          const dy = (move.clientY-start.y)/rect.height*100;
          if (mode === 'move') {
            e.x = clamp(start.left+dx,0,95);
            e.y = clamp(start.top+dy,0,95);
          } else {
            e.width = clamp(start.width+dx,5,99-e.x);
            e.height = clamp(start.height+dy,5,99-e.y);
          }
          applyStyle(node,e);
        };
        handle.onlostpointercapture = () => { handle.onpointermove = null; save(); renderSlides(); };
      };
      node.append(handle);
    }
  });
  return paper;
};
const extraControls = element('div');
extraControls.id = 'cropControls';
$('textControls').append(extraControls);
const originalInspector = renderInspector;
renderInspector = function() {
  originalInspector();
  extraControls.replaceChildren();
  const e = item();
  if (!e) return;
  const fields = [['width','Width',5,95,1],['height','Height',5,95,1]];
  if (e.image) fields.push(
    ['cropLeft','Crop left',0,95,1],['cropRight','Crop right',0,95,1],
    ['cropTop','Crop top',0,95,1],['cropBottom','Crop bottom',0,95,1],
    ['cropX','Image horizontal position',0,100,1],['cropY','Image vertical position',0,100,1],['zoom','Crop zoom',1,3,0.1]
  );
  const opposite = {cropLeft:'cropRight',cropRight:'cropLeft',cropTop:'cropBottom',cropBottom:'cropTop'};
  for (const [key,label,min,max,step] of fields) {
    const row = element('label',label);
    const input = element('input');
    input.type = 'range'; input.min = min; input.max = opposite[key] ? 95 - (e[opposite[key]] || 0) : max; input.step = step;
    input.value = e[key] ?? ({width:83,height:30,cropX:50,cropY:50,zoom:1}[key] ?? 0);
    input.oninput = () => {
      e[key] = Number(input.value);
      const node = $('canvas').querySelectorAll('.element')[selected];
      if (node) {
        applyStyle(node,e);
        const img = node.querySelector('img');
        if (img) {
          img.parentElement.style.clipPath = imageCrop(e);
          img.style.objectPosition = (e.cropX ?? 50) + '% ' + (e.cropY ?? 50) + '%';
          img.style.transformOrigin = img.style.objectPosition;
          img.style.transform = 'scale(' + (e.zoom || 1) + ')';
        }
      }
      save();
    };
    if (opposite[key]) input.onchange = () => renderInspector();
    row.append(input); extraControls.append(row);
  }
};
$('hint').textContent = 'Drag objects to move them. Double-click text to edit it. Use the corner handle to resize.';

const chatKey = 'goldenocrafts.chats.v1';
const memoryKey = 'goldenocrafts.memory.v1';
let chats = readStore(chatKey,[]);
let memory = readStore(memoryKey,{enabled:true,text:''});
let activeChat = chats[0]?.id;
let busyChat;
let chatEdit;
function currentChat() { return chats.find(c => c.id === activeChat); }
function persistChats() { writeStore(chatKey,chats); writeStore(memoryKey,memory); }
function createChat() {
  chatEdit = null;
  chatInput.value = '';
  const c = {id:crypto.randomUUID(),title:'New chat',messages:[]};
  chats.unshift(c); activeChat = c.id; persistChats(); drawChat();
}
const chatPanel = element('section',undefined,'chatPanel');
chatPanel.hidden = true;
chatPanel.setAttribute('aria-label','Presentation assistant');
const chatHead = element('div',undefined,'dialogHead');
chatHead.append(element('h2','✦ Design assistant'),action('Close',() => { chatPanel.hidden = true; document.body.classList.remove('assistantOpen'); }));
const chatSelect = element('select');
chatSelect.setAttribute('aria-label','Choose chat');
chatSelect.onchange = () => { activeChat = chatSelect.value; chatEdit = null; chatInput.value = ''; drawChat(); };
const chatActions = element('div',undefined,'toolRow');
chatActions.append(
  action('Rename',() => {
    const c = currentChat();
    if (!c) return;
    const name = window.prompt('Chat name',c.title);
    if (name?.trim()) { c.title = name.trim().slice(0,80); persistChats(); drawChat(); }
  }),
  action('Delete',() => {
    if (!currentChat() || !window.confirm('Delete this chat?')) return;
    chats = chats.filter(c => c.id !== activeChat);
    activeChat = chats[0]?.id;
    persistChats();
    if (!activeChat) createChat(); else drawChat();
  }),
  action('Memory',() => memoryDialog.showModal())
);
const messages = element('div'); messages.id = 'messages'; messages.setAttribute('aria-live','polite');
const chatForm = element('form'); chatForm.id = 'chatForm';
const chatInput = element('textarea'); chatInput.id = 'chatInput';
chatInput.placeholder = 'Ask about your presentation…'; chatInput.required = true; chatInput.maxLength = 4000;
const sendButton = element('button','Send','primary'); sendButton.type = 'submit';
chatForm.append(chatInput,sendButton);
const chatContext = element('p','','chatContext');
const chatShortcuts = element('div',undefined,'toolRow assistantShortcuts');
for (const [label,prompt] of [
  ['Draft a deck','Ask me for the topic, audience and length if needed, then draft a presentation.'],
  ['Rewrite this slide','Rewrite the selected slide. Keep the point and make the wording concise.'],
  ['Speaker notes','Write short speaker notes for the selected slide.'],
  ['Review design','Review my selected slide and suggest concrete design and visual improvements.']
]) chatShortcuts.append(action(label,() => { assistantMode.value = /Draft|Rewrite/.test(label) ? 'edit' : 'advice'; chatInput.value = prompt; chatInput.focus(); }));
const headerTools = element('div',undefined,'chatHeaderTools');
headerTools.append(chatSelect,action('New chat',createChat));
const settings = element('details',undefined,'chatSettings');
settings.append(element('summary','Chat settings'),chatActions);
const assistantMode = element('select');
assistantMode.setAttribute('aria-label','Assistant mode');
assistantMode.append(new Option('Edit presentation','edit'),new Option('Ask for advice','advice'));
const assistantControls = element('div',undefined,'assistantControls');
assistantControls.append(assistantMode,chatContext);
chatPanel.append(chatHead,headerTools,assistantControls,settings,chatShortcuts,messages,chatForm);
chatInput.setAttribute('aria-label','Ask the design assistant');
chatInput.addEventListener('keydown',event => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && !mobileQuery.matches) {
    event.preventDefault();
    chatForm.requestSubmit();
  }
});
document.body.append(chatPanel);
const memoryDialog = dialog('Assistant memory');
const memoryEnabled = element('input'); memoryEnabled.type = 'checkbox'; memoryEnabled.checked = memory.enabled;
const memoryLabel = element('label','Use and save preferences'); memoryLabel.append(memoryEnabled);
const memoryText = element('textarea'); memoryText.rows = 6; memoryText.maxLength = 2000; memoryText.value = memory.text;
memoryText.style.width = '100%';
memoryDialog.append(memoryLabel,memoryText,action('Save memory',() => {
  memory = {enabled:memoryEnabled.checked,text:memoryText.value.trim()};
  persistChats(); memoryDialog.close();
},'primary'),action('Clear memory',() => { memoryText.value = ''; memory.text = ''; persistChats(); }));
function draftSlide(proposal, existing, index) {
  const designs = presentationDesigns.filter((_,i) => i % 4 === 0);
  const design = buildPresentationSlide(designs[index % designs.length],['Closing',proposal.title,proposal.body]);
  const [title,body] = design.elements;
  Object.assign(title,{size:proposal.title.length > 65 ? 42 : 57});
  Object.assign(body,{y:45,width:84,size:proposal.body.length > 300 ? 17 : 24});
  if (existing) for (const e of design.elements) e.color = existing.fg;
  return design;
}
function applySlides(proposals, target) {
  if (!state.decks.includes(target)) return;
  proposals.forEach((p,i) => target.slides.push(draftSlide(p,null,i)));
  state.active = state.decks.indexOf(target);
  slideIndex = target.slides.length-proposals.length;
  selected = -1; save(); openEditor();
}
function appendInline(target,text) {
  for (const part of text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)) {
    if (part.startsWith('**') && part.endsWith('**')) target.append(element('strong',part.slice(2,-2)));
    else if (part.startsWith('`') && part.endsWith('`')) target.append(element('code',part.slice(1,-1)));
    else target.append(document.createTextNode(part));
  }
}
function renderReply(text) {
  const reply = element('div',undefined,'replyText');
  let list;
  let block;
  let paragraph;
  for (const line of text.split('\n')) {
    if (line.trim().startsWith('```')) {
      if (block) block = null;
      else { block = element('pre'); reply.append(block); }
      list = paragraph = null;
      continue;
    }
    if (block) { block.textContent += line + '\n'; continue; }
    const heading = line.match(/^#{1,6}\s+(.+)/);
    const bullet = line.match(/^\s*(?:([-•*])|(\d+)[.)])\s+(.+)/);
    if (bullet) {
      const tag = bullet[2] ? 'OL' : 'UL';
      if (list?.tagName !== tag) {
        list = element(tag.toLowerCase());
        if (bullet[2]) list.start = Number(bullet[2]);
        reply.append(list);
      }
      paragraph = null;
      const row = element('li'); appendInline(row,bullet[3]); list.append(row);
      continue;
    }
    list = null;
    if (heading) {
      const title = element('h3'); appendInline(title,heading[1]); reply.append(title);
      paragraph = null;
    } else if (!line.trim()) paragraph = null;
    else {
      if (!paragraph) { paragraph = element('p'); reply.append(paragraph); }
      else paragraph.append(document.createTextNode('\n'));
      appendInline(paragraph,line);
    }
  }
  return reply;
}

function drawChat() {
  chatContext.textContent = (deck().title || 'Untitled presentation') + ' · Slide ' + (slideIndex+1);
  chatSelect.replaceChildren(...chats.map(c => new Option(c.title,c.id)));
  chatSelect.value = activeChat || '';
  messages.replaceChildren();
  const c = currentChat();
  if (!c || !c.messages.length) messages.append(element('p','Ask for an outline, a stronger title or new slides for your current presentation.','hint'));
  for (const [index,m] of (c?.messages || []).entries()) {
    const bubble = element('div',undefined,'message ' + m.role);
    const content = typeof m.content === 'string' ? m.content.trim() : '';
    bubble.append(element('small',m.role === 'user' ? 'You' : 'Design assistant'),
      m.role === 'user' ? element('div',content) : renderReply(content ||
        (m.slides?.length ? 'Review the suggested slides below.' : 'This reply was empty. Edit and resend the preceding message to try again.')));
    if (m.role === 'user') bubble.append(action('Edit',() => {
      if (busyChat) return;
      chatEdit = {id:c.id,index};
      chatInput.value = m.content;
      chatInput.focus();
      chatInput.setSelectionRange(chatInput.value.length,chatInput.value.length);
    }));
    if (m.editStatus) bubble.append(element('p',m.editStatus,'editStatus'));
    if (m.slides?.length) {
      const previews = element('div',undefined,'proposalList');
      for (const proposal of m.slides) {
        const preview = element('details');
        preview.append(element('summary',proposal.title),element('p',proposal.body));
        previews.append(preview);
      }
      bubble.append(previews);
      const target = state.decks.find(d => d.id === m.deckId);
      if (target) {
        const add = action(m.operation === 'replace' ? 'Apply rewrite' : 'Add ' + m.slides.length + ' slides',() => {
          if (m.operation === 'replace') {
            const targetSlide = target.slides[m.targetIndex];
            if (!targetSlide || slideTextSignature(targetSlide) !== m.originalText && JSON.stringify(targetSlide.elements) !== m.originalText) {
              window.alert('This slide changed. Ask for a fresh rewrite.');
              return;
            }
            const replacement = draftSlide(m.slides[0],targetSlide, m.targetIndex);
            targetSlide.elements = [...replacement.elements,...targetSlide.elements.filter(e => e.image || e.video)];
            state.active = state.decks.indexOf(target);
            slideIndex = m.targetIndex; selected = -1; save(); openEditor();
          } else applySlides(m.slides,target);
          m.slides = []; persistChats(); drawChat();
        },'primary');
        bubble.append(add);
      }
    }
    messages.append(bubble);
  }
  if (c && busyChat === c.id) messages.append(element('p','Writing a response…','hint'));
  messages.scrollTop = messages.scrollHeight;
}
function ensureDeckIds() {
  for (const d of state.decks) if (!d.id) d.id = crypto.randomUUID();
  save();
}
$('openAssistant').onclick = () => {
  ensureDeckIds();
  if (!currentChat()) createChat();
  chatPanel.hidden = false; document.body.classList.add('assistantOpen'); drawChat();
  if (!mobileQuery.matches) chatInput.focus();
};
const slideTextSignature = slide => JSON.stringify(slide.elements.map(({image,video,...rest}) => ({...rest,media:Boolean(image || video)})));
const isTextObject = object => object && !object.image && !object.video;
const validColor = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
function updateTextObject(object, changes, allowStyle = true) {
  if (typeof changes.text === 'string') object.text = changes.text.slice(0,1800);
  if (!allowStyle) return;
  for (const key of ['color','highlight']) if (validColor(changes[key])) object[key] = changes[key];
  for (const key of ['bold','italic','underline','strike']) {
    if (typeof changes[key] === 'boolean') object[key] = changes[key];
  }
  for (const [key,min,max] of [['size',12,150],['x',0,94],['y',0,95],['width',5,99]]) {
    if (Number.isFinite(changes[key])) object[key] = clamp(changes[key],min,max);
  }
  if (Object.hasOwn(textFonts,changes.font)) object.font = changes.font;
  if (['left','center','right','justify'].includes(changes.align)) object.align = changes.align;
}
let lastAIEdit;
function applyAIChanges(target, previous, edits, slides = [], operation, activeIndex) {
  if (!state.decks.includes(target)) return 'The original presentation was removed.';
  const updated = new Map();
  for (const edit of edits) {
    if (!edit || !Number.isInteger(edit.slide)) continue;
    const index = edit.slide-1;
    const snapshot = previous.get(index);
    if (!snapshot) continue;
    const current = target.slides[index];
    if (current !== snapshot.slide || JSON.stringify(current) !== snapshot.json) {
      return 'The presentation changed while I was working. Ask again to apply edits to the latest version.';
    }
    const copy = updated.get(index) || structuredClone(current);
    if (edit.type === 'slide') {
      const theme = Object.values(presentationStyles).find(style => style[3] === edit.theme);
      if (theme) {
        const [bg,fg,accent,design] = theme;
        Object.assign(copy,{bg,fg,accent,design:'craft-'+design,rings:false,source:undefined,webSource:undefined});
        for (const object of copy.elements.filter(isTextObject)) object.color = fg;
      }
      if (validColor(edit.background)) copy.bg = edit.background;
      if (validColor(edit.foreground)) {
        copy.fg = edit.foreground;
        for (const object of copy.elements.filter(isTextObject)) object.color = edit.foreground;
      }
      if (typeof edit.rings === 'boolean') copy.rings = edit.rings;
    } else if (edit.type === 'text') {
      const object = copy.elements[edit.element-1];
      if (!Number.isInteger(edit.element) || !isTextObject(object) || !isTextObject(current.elements[edit.element-1])) continue;
      updateTextObject(object,edit);
    } else if (edit.type === 'addText' && typeof edit.text === 'string' && edit.text.trim()) {
      const object = makeText('',8,68,25,copy.fg);
      updateTextObject(object,edit);
      copy.elements.push(object);
    } else continue;
    if (JSON.stringify(copy) !== snapshot.json) updated.set(index,copy);
  }
  if (slides.length && operation === 'replace') {
    const snapshot = previous.get(activeIndex);
    const current = target.slides[activeIndex];
    if (!snapshot || current !== snapshot.slide || JSON.stringify(current) !== snapshot.json) {
      return 'The selected slide changed while I was working. Ask again to apply the rewrite.';
    }
    const copy = updated.get(activeIndex) || structuredClone(current);
    const rewrite = draftSlide(slides[0],copy,activeIndex);
    copy.elements = [...rewrite.elements,...copy.elements.filter(e => !isTextObject(e))];
    updated.set(activeIndex,copy);
  }
  const additions = operation === 'append' ? slides.map((proposal,index) => draftSlide(proposal,null,index)) : [];
  if (!updated.size && !additions.length) return 'No slide changes could be applied.';
  lastAIEdit = {target,originals:new Map(),updated,after:new Map()};
  for (const [index,copy] of updated) {
    lastAIEdit.originals.set(index,target.slides[index]);
    lastAIEdit.after.set(index,JSON.stringify(copy));
    target.slides[index] = copy;
  }
  for (const copy of additions) {
    const index = target.slides.push(copy)-1;
    lastAIEdit.updated.set(index,copy);
    lastAIEdit.after.set(index,JSON.stringify(copy));
  }
  if (deck() === target) {
    if (slideIndex === activeIndex && additions.length) slideIndex = target.slides.length-additions.length;
    selected = -1;
    render();
  } else save();
  const count = updated.size;
  return count + (count === 1 ? ' slide updated.' : ' slides updated.');
}

function undoAIChanges() {
  if (!lastAIEdit || lastAIEdit.target !== deck()) return;
  const {target,originals,updated,after} = lastAIEdit;
  if ([...updated].some(([index,slide]) => target.slides[index] !== slide || JSON.stringify(slide) !== after.get(index))) {
    window.alert('This slide was edited again. The AI change cannot be undone without replacing your newer work.');
    return;
  }
  for (const index of [...updated.keys()].reverse()) {
    if (originals.has(index)) target.slides[index] = originals.get(index);
    else target.slides.splice(index,1);
  }
  slideIndex = Math.min(slideIndex,target.slides.length-1);
  lastAIEdit = null; selected = -1; render();
}
chatForm.onsubmit = async event => {
  event.preventDefault();
  const content = chatInput.value.trim();
  if (!content || busyChat) return;
  if (!currentChat()) createChat();
  const c = currentChat();
  ensureDeckIds();
  if (chatEdit?.id === c.id) c.messages.splice(chatEdit.index);
  chatEdit = null;
  const target = deck();
  const targetIndex = slideIndex;
  const mode = assistantMode.value;
  const requestedSlides = [...content.matchAll(/slides?\s+(\d+)(?:\s*(?:to|[-–])\s*(\d+))?/gi)]
    .flatMap(match => Array.from({length:Math.min(10,Math.max(1,Number(match[2] || match[1])-Number(match[1])+1))},
      (_,offset) => Number(match[1])+offset-1));
  const wholeDeck = /\b(all slides|every slide|entire (deck|presentation)|whole (deck|presentation))\b/i.test(content);
  const editIndices = [...new Set([targetIndex,...requestedSlides,...(wholeDeck ? target.slides.map((_,i) => i) : [])])].filter(index => target.slides[index]).slice(0,10);
  const previous = new Map(editIndices.map(index => {
    const current = target.slides[index];
    return [index,{slide:current,json:JSON.stringify(current)}];
  }));
  const selectedElement = selected+1;
  const slideDetails = editIndices.map(index => {
    const current = target.slides[index];
    return {slide:index+1,background:current.bg,foreground:current.fg,
      objects:current.elements.slice(0,35).map((e,i) => ({element:i+1,
        type:e.video ? 'video' : e.image ? 'image' : 'text',text:isTextObject(e) ? e.text.slice(0,170) : undefined,
        x:e.x,y:e.y,width:e.width || 83,color:e.color,size:e.size,bold:e.bold,font:e.font,align:e.align}))};
  });
  if (!c.messages.length) c.title = content.slice(0,42);
  c.messages.push({role:'user',content});
  chatInput.value = ''; busyChat = c.id; sendButton.disabled = true;
  persistChats(); drawChat();
  try {
    const context = target.slides.slice(0,40).map(s => ({
      title:[...s.elements].filter(e => !e.image && !e.video).sort((a,b) => b.size-a.size)[0]?.text || '',
      body:s.elements.filter(e => !e.image && !e.video).map(e => e.text).join('\n').slice(0,600)
    }));
    const result = await api('/api/chat',{
      messages:c.messages.filter(m => !m.failed && m.content?.trim()).slice(-6).map(m => ({role:m.role,content:m.content.slice(0,2000)})),
      mode,memory:memory.enabled ? memory.text : '',deck:context.slice(0,12),title:target.title,activeSlide:targetIndex+1,selectedElement,
      slideDetails:slideDetails.filter((_,index) => index === 0 || JSON.stringify(slideDetails.slice(0,index+1)).length < 18000)
    });
    if (!result.reply?.trim()) throw new Error('The assistant returned an empty reply.');
    const edits = Array.isArray(result.edits) ? result.edits : [];
    const slides = Array.isArray(result.slides) ? result.slides : [];
    const editStatus = mode === 'edit' && (edits.length || slides.length)
      ? applyAIChanges(target,previous,edits,slides,result.operation,targetIndex)
      : mode === 'edit' ? 'No changes applied to the presentation.' : '';
    c.messages.push({role:'assistant',content:result.reply,editStatus});
    if (memory.enabled && result.memory && !memory.text.includes(result.memory)) {
      memory.text = (memory.text + '\n' + result.memory).trim().slice(-2000);
      memoryText.value = memory.text;
    }
  } catch (error) {
    c.messages.push({role:'assistant',failed:true,content:error.message + ' You can edit your message and try again.'});
  } finally {
    busyChat = null; sendButton.disabled = false; persistChats(); drawChat();
  }
};
let clipDatabase;
const clipUrls = new Map();
function clipStore() {
  if (!clipDatabase) clipDatabase = new Promise((resolve,reject) => {
    const request = indexedDB.open('goldenocrafts-media',1);
    request.onupgradeneeded = () => request.result.createObjectStore('clips');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return clipDatabase;
}
async function loadClip(id) {
  if (!clipUrls.has(id)) clipUrls.set(id,clipStore().then(db => new Promise((resolve,reject) => {
    const request = db.transaction('clips').objectStore('clips').get(id);
    request.onsuccess = () => request.result ? resolve(URL.createObjectURL(request.result)) : reject();
    request.onerror = () => reject(request.error);
  })));
  return clipUrls.get(id);
}
async function saveClip(id,blob) {
  const db = await clipStore();
  await new Promise((resolve,reject) => {
    const transaction = db.transaction('clips','readwrite');
    transaction.objectStore('clips').put(blob,id);
    transaction.oncomplete = resolve;
    transaction.onabort = () => reject(transaction.error);
  });
}
const videoTool = dialog('Generate a video');
const videoForm = element('form');
const videoPrompt = element('textarea');
videoPrompt.placeholder = 'Describe the scene and the motion…';
videoPrompt.setAttribute('aria-label','Video prompt');
videoPrompt.rows = 4;
videoPrompt.required = true;
videoPrompt.maxLength = 2000;
videoPrompt.style.width = '100%';
const videoSubmit = element('button','Generate clip','primary');
videoSubmit.type = 'submit';
const videoStatus = element('p','','hint');
videoStatus.setAttribute('role','status');
const videoResult = element('div');
videoForm.append(videoPrompt,element('p','Grok Video Lite · 5 seconds · 480p · Uses paid API credits.','hint'),videoSubmit);
videoTool.append(videoForm,videoStatus,videoResult);
const generatorVideoButton = action('Generate video',() => videoTool.showModal());
$('aiTools').append(generatorVideoButton);
let previewUrl;
videoForm.onsubmit = async event => {
  event.preventDefault();
  const prompt = videoPrompt.value.trim();
  if (!prompt || videoSubmit.disabled) return;
  const target = deck();
  const targetSlide = slide();
  videoSubmit.disabled = true;
  videoResult.replaceChildren();
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  videoStatus.textContent = 'Starting video generation…';
  try {
    const {id} = await api('/api/videos',{prompt});
    if (!id) throw new Error('Grok did not return a job ID.');
    let clip;
    for (let attempt=0;attempt<45;attempt++) {
      await new Promise(resolve => setTimeout(resolve,4000));
      const response = await fetch('/api/videos/' + encodeURIComponent(id));
      if (!response.ok) throw new Error('Video status is unavailable.');
      if (response.headers.get('Content-Type')?.startsWith('video/')) {
        clip = await response.blob();
        break;
      }
      const {status} = await response.json();
      if (!['pending','queued','running','processing','in_progress'].includes(status)) {
        throw new Error('Grok did not finish the clip.');
      }
      videoStatus.textContent = 'Generating your clip…';
    }
    if (!clip) throw new Error('The video took too long to finish.');
    previewUrl = URL.createObjectURL(clip);
    const preview = element('video');
    preview.src = previewUrl; preview.controls = true; preview.playsInline = true;
    preview.style.width = '100%';
    const insert = action('Insert into slide',async () => {
      if (!target.slides.includes(targetSlide)) {
        videoStatus.textContent = 'The original slide was removed.'; return;
      }
      insert.disabled = true;
      try {
        await saveClip(id,clip);
        state.active = state.decks.indexOf(target);
        slideIndex = target.slides.indexOf(targetSlide);
        targetSlide.elements.push({text:'',video:id,alt:prompt,x:20,y:20,width:60,height:60,size:20,color:targetSlide.fg});
        selected = targetSlide.elements.length-1;
        save(); render(); videoTool.close();
      } catch {
        videoStatus.textContent = 'Could not save the video in this browser.';
        insert.disabled = false;
      }
    },'primary');
    videoResult.append(preview,insert);
    videoStatus.textContent = 'Clip ready.';
  } catch (error) {
    videoStatus.textContent = error.message;
  } finally {
    videoSubmit.disabled = false;
  }
};

const editorWorkspace = document.querySelector('.workspace');
const mobileTabs = element('nav',undefined,'mobileOnly mobileTabs');
mobileTabs.setAttribute('aria-label','Mobile editor tools');
const mobileButtons = [
  ['slides','Slides','film'],
  ['insert','Insert','editTools'],
  ['style','Style','inspector'],
  ['ai','AI tools','aiTools']
].map(([id,label,controls]) => {
  const button = action(label,() => showMobilePanel(id));
  button.setAttribute('aria-controls',controls);
  mobileTabs.append(button);
  return {id,button};
});
function showMobilePanel(panel) {
  editorWorkspace.dataset.panel = panel;
  for (const entry of mobileButtons) {
    entry.button.setAttribute('aria-expanded',String(entry.id === panel));
  }
  if (panel === 'slides' && mobileQuery.matches) {
    $('thumbs').querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest',inline:'nearest'});
  }
}

const mobileTextDialog = dialog('Edit slide text');
const mobileTextInput = element('textarea');
mobileTextInput.setAttribute('aria-label','Slide text');
mobileTextInput.rows = 5;
mobileTextInput.style.width = '100%';
let mobileTextTarget;
mobileTextDialog.append(mobileTextInput,action('Save text',() => {
  if (slide().elements.includes(mobileTextTarget)) {
    mobileTextTarget.text = mobileTextInput.value;
    save();
    render();
  }
  mobileTextDialog.close();
},'primary'));
const mobileEditText = action('Edit selected text',() => {
  mobileTextTarget = item();
  if (!mobileTextTarget || mobileTextTarget.image || mobileTextTarget.video) return;
  mobileTextInput.value = mobileTextTarget.text;
  mobileTextDialog.showModal();
  mobileTextInput.focus();
},'mobileOnly');
mobileEditText.id = 'mobileEditText';
document.querySelector('.bottom').append(mobileEditText);
editorWorkspace.append(mobileTabs);
showMobilePanel('slides');

const inspectDesktop = renderInspector;
renderInspector = function() {
  inspectDesktop();
  const selectedItem = item();
  mobileEditText.hidden = !selectedItem || Boolean(selectedItem.image || selectedItem.video);
};

const craftAppearance = element('style');
craftAppearance.textContent = `
:root{--line:#e2e8f0;--paper:#fff;--green:#b45309;--gold:#f59e0b;color:#0f172a;background:#f8fafc}
body.home #studioHome{background:#f8fafc;color:#0f172a}
#studioHome .homeNav{border-bottom-color:#e2e8f0;justify-content:space-between}
#studioHome .homeNav .brand{font:700 22px Georgia,serif;color:#0f172a}
#studioHome .mark{background:#f59e0b;color:white}
#studioHome .homeLinks{background:#f1f5f9;border:1px solid #e2e8f0;border-radius:12px;padding:4px;gap:2px}
#studioHome .homeLinks button{background:transparent;border-color:transparent;font-weight:650}
#studioHome .homeLinks button:hover{background:#fff}
.homeActions{display:flex;gap:8px}
.plansLink{align-self:center;padding:7px 10px;text-decoration:none;color:inherit;font-weight:650;white-space:nowrap}
#studioHome .primary,#present.primary{background:#d97706;border-color:#d97706;color:white;font-weight:700}
#studioHome .nightButton,#openAssistant{background:#0f172a;color:#fcd34d;border-color:#334155}
#studioHome .homeHero{display:block;margin:0;border-radius:0;text-align:center;min-height:0;padding:54px 18px 58px;
  background:radial-gradient(#fbbf2433 1px,transparent 1px) 0 0/28px 28px,linear-gradient(130deg,#020617,#0f172a 55%,#451a03)}
#studioHome .homeHero h1{max-width:none;margin:0 0 15px;color:#fff;letter-spacing:-.04em;font-size:clamp(36px,5vw,64px)}
#studioHome .homeHero p{max-width:650px;margin:0 auto;color:#cbd5e1}
#studioHome .heroButtons{justify-content:center;margin-top:20px}
#studioHome .heroButtons button{background:#ffffff13;border-color:#ffffff33;color:white}
#studioHome .heroButtons button:first-child{background:#f59e0b;color:#020617;border-color:#f59e0b}
.heroSearch{display:flex;max-width:620px;margin:24px auto 0;padding:5px;background:white;border-radius:14px;gap:6px}
.heroSearch input{flex:1;min-width:0;border:0;padding:8px 10px;color:#0f172a;background:white;border-radius:9px;font:inherit}
#studioHome .homeContent{max-width:1440px;margin:auto}
#studioHome .homeContent h2{font:750 clamp(18px,2.3vw,25px) Inter,system-ui,sans-serif;letter-spacing:-.025em}
#studioHome .sectionHeader:not(:first-child){margin-top:42px}
#studioHome .sectionHeader button{color:#92400e}
.webCard{display:block;color:inherit;text-decoration:none}
.webCard img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:7px;background:#e2e8f0}
.templateTile>button:last-child{font-size:12px}
.editStatus{background:#fffbeb;color:#78350f;border-radius:6px;padding:5px 8px;font-size:12px}
#editorHeader{background:#fff;color:#0f172a}
body:not(.mobileLayout) .workspace{grid-template-columns:176px minmax(0,1fr) 242px;min-height:calc(100dvh - 70px);gap:12px;padding:12px;background:#f8fafc;align-items:start}
body:not(.mobileLayout) .workspace .film,body:not(.mobileLayout) .workspace .inspector{border:1px solid #e2e8f0;border-radius:14px;box-shadow:0 1px 3px #0f172a10;max-height:calc(100dvh - 105px);overflow:auto}
body:not(.mobileLayout) .workspace .inspector{grid-column:3;display:block}
body:not(.mobileLayout) .stage{border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;min-height:570px}
body:not(.mobileLayout) .canvasarea{min-height:420px;background-color:#f1f5f9;background-image:radial-gradient(#adbcd066 1px,transparent 1px)}
.craftRibbon{flex:none;background:white;border-bottom:1px solid #e2e8f0}
.ribbonTabs{display:flex;overflow:auto;gap:5px;padding:6px 8px 0}
.ribbonTabs button{background:none;border-color:transparent;border-radius:7px 7px 0 0;white-space:nowrap;font-weight:650}
.ribbonTabs [aria-pressed=true]{background:#fffbeb;color:#92400e;box-shadow:inset 0 -2px #f59e0b}
.ribbonControls{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:9px 10px;min-height:60px}
.ribbonControls button,.formatGroup button{padding:5px 8px}
body:not(.mobileLayout) .stage[data-ribbon]:not([data-ribbon=insert])>.toolbar,
body:not(.mobileLayout) .stage[data-ribbon]:not([data-ribbon=ai])>.aiTools{display:none}
body:not(.mobileLayout) .stage .aiTools{background:#fffbeb;border-color:#fde68a}
body:not(.mobileLayout) .stage .aiTools span{color:#78350f}
.formatGroup{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.formatGroup input,.formatGroup select{border:1px solid #cbd5e1;border-radius:7px;background:white;color:#0f172a;padding:5px;min-width:0}
.formatGroup input[type=number]{width:64px}
.formatGroup input[type=color]{width:37px;height:32px;padding:3px}
.formatGroup button[aria-pressed=true]{background:#fef3c7;border-color:#f59e0b;color:#78350f}
.formatGroup label{margin:0;font-size:11px;gap:4px}
.mobileFormat{display:none}
.mobileLayout .mobileFormat{display:flex;margin-top:10px}
.mobileLayout .craftRibbon{display:none}
.mobileLayout .mobileFormat button,.mobileLayout .mobileFormat select{min-height:44px}
.thumbsPreview{pointer-events:none;box-shadow:none;border-radius:6px}
.chatPanel .dialogHead{background:#0f172a;color:#fcd34d;border-radius:10px;padding:9px 11px}
.message.user{background:#fffbeb;border-color:#fcdca2}
@media(max-width:900px){#studioHome .homeNav{flex-wrap:wrap}#studioHome .homeLinks{order:3;width:100%;overflow:auto}#studioHome .homeActions button{font-size:12px}body:not(.mobileLayout) .workspace{grid-template-columns:112px minmax(0,1fr) 184px}}
`;
document.head.append(craftAppearance);

function makeFormattingGroup(className) {
  const group = element('div',undefined,'formatGroup ' + className);
  function control(name, build, read, write) {
    const input = build();
    input.setAttribute('aria-label',name);
    input.title = name;
    const refresh = () => {
      const current = item();
      const enabled = isTextObject(current);
      input.disabled = !enabled;
      if (input.tagName === 'BUTTON' && read) input.setAttribute('aria-pressed',String(enabled && read(current)));
      if (input.tagName !== 'BUTTON') input.value = enabled ? read(current) : '';
    };
    const update = () => {
      if (!isTextObject(item())) return;
      write(item(),input);
      save(); render();
    };
    if (input.tagName === 'BUTTON') input.onclick = update;
    else input.onchange = update;
    group.append(input);
    return refresh;
  }
  const sync = [];
  function choice(name,key,options,fallback) {
    sync.push(control(name,() => {
      const menu = element('select');
      menu.append(...options.map(([label,value]) => new Option(label,value)));
      return menu;
    },e => e[key] ?? (typeof fallback === 'function' ? fallback(e) : fallback),(e,input) => { e[key] = input.value; }));
  }
  function number(name,key,min,max,step,fallback) {
    sync.push(control(name,() => {
      const input = element('input'); input.type = 'number';
      input.min = min; input.max = max; input.step = step; return input;
    },e => e[key] ?? fallback,(e,input) => {
      if (Number.isFinite(input.valueAsNumber)) e[key] = Math.max(min,Math.min(max,input.valueAsNumber));
    }));
  }
  function color(name,key,fallback) {
    sync.push(control(name,() => {const input = element('input'); input.type = 'color'; return input;},
      e => e[key] || fallback,(e,input) => { e[key] = input.value; }));
  }
  function toggle(label,name,key) {
    sync.push(control(name,() => element('button',label),e => e[key],e => { e[key] = !e[key]; }));
  }
  choice('Font family','font',[['Inter','sans'],['Georgia','serif'],['Monospace','mono'],['Trebuchet','humanist'],['Times New Roman','classic']],e => e.serif ? 'serif' : 'sans');
  number('Font size','size',12,150,1,40);
  toggle('B','Bold','bold');
  toggle('I','Italic','italic');
  toggle('U','Underline','underline');
  toggle('S̶','Strikethrough','strike');
  color('Text color','color','#0f172a');
  color('Text highlight','highlight','#fef08a');
  choice('Align text','align',[['Left','left'],['Center','center'],['Right','right'],['Justify','justify']],'left');
  choice('Lists','list',[['No list',''],['Bullets','bullet'],['Numbering','ordered']],'');
  choice('Change case','textCase',[['Original case',''],['UPPERCASE','uppercase'],['lowercase','lowercase'],['Title Case','capitalize']],'');
  choice('Text direction','direction',[['Auto direction',''],['Left to right','ltr'],['Right to left','rtl']],'');
  choice('Script','script',[['Normal text',''],['Superscript','super'],['Subscript','sub']],'');
  number('Line spacing','leading',0.8,3,0.1,1.08);
  number('Letter spacing','spacing',-0.1,0.5,0.02,0);
  sync.push(control('Clear formatting',() => element('button','Clear format'),null,e => {
    for (const key of ['font','bold','serif','italic','underline','strike','highlight','align','list','textCase','direction','script','leading','spacing']) delete e[key];
    e.color = slide().fg;
  }));
  return {group,sync:() => sync.forEach(update => update())};
}
const desktopFormatting = makeFormattingGroup('desktopFormat');
const mobileFormatting = makeFormattingGroup('mobileFormat');
$('textControls').prepend(mobileFormatting.group);
const formattingInspector = renderInspector;
renderInspector = function() {
  formattingInspector();
  desktopFormatting.sync(); mobileFormatting.sync();
};
const stage = document.querySelector('.stage');
const ribbon = element('section',undefined,'craftRibbon');
ribbon.setAttribute('aria-label','Editing ribbon');
const ribbonTabs = element('nav',undefined,'ribbonTabs');
const ribbonControls = element('div',undefined,'ribbonControls');
const slidesPanel = [action('New slide',() => $('addSlide').click()),
  action('Duplicate slide',() => $('duplicate').click()), action('Move up',() => $('up').click()),
  action('Move down',() => $('down').click()),action('Delete slide',() => $('deleteSlide').click())];
const undoEditButton = action('Undo AI edit',undoAIChanges);
const panes = [
  ['Home','home',[desktopFormatting.group]],
  ['Insert','insert',[]],
  ['Design','design',[action('Choose template',() => openGallery(false)),
    action('Slide background',() => $('background').click())]],
  ['Layout','layout',slidesPanel],
  ['Goldeno AI','ai',[undoEditButton]],
  ['View','view',[action('Present slideshow',() => $('present').click())]]
];
for (const [label,id,controls] of panes) {
  ribbonTabs.append(action(label,() => {
    stage.dataset.ribbon = id;
    for (const button of ribbonTabs.children) button.setAttribute('aria-pressed',String(button.textContent === label));
    ribbonControls.replaceChildren(...controls);
    ribbonControls.hidden = !controls.length;
    undoEditButton.disabled = lastAIEdit?.target !== deck();
  }));
}
ribbon.append(ribbonTabs,ribbonControls); stage.prepend(ribbon);
ribbonTabs.firstChild.click();
const aiToolUndo = action('Undo AI edit',undoAIChanges);
aiToolUndo.classList.add('mobileOnly'); $('aiTools').append(aiToolUndo);

const presentationWorkspaceStyle = element('style');
presentationWorkspaceStyle.textContent = `
.slide[data-design^="craft-"]::before,.slide[data-design^="craft-"]::after{color:var(--slide-accent,currentColor)}
.slide[data-design="craft-pitch"]::before{inset:9% 6%;border:1px solid;border-radius:1cqw}
.slide[data-design="craft-pitch"]::after{width:25%;aspect-ratio:1;border-radius:50%;border:1px solid;right:3%;top:20%}
.slide[data-design="craft-scoreboard"]::before{inset:7% 6%;border-block:1px solid}
.slide[data-design="craft-scoreboard"]::after{right:6%;bottom:9%;width:22%;height:9%;background:repeating-linear-gradient(90deg,currentColor 0 8%,transparent 8% 12%)}
.slide[data-design="craft-grid"]::before{inset:0;background:linear-gradient(currentColor 1px,transparent 1px),linear-gradient(90deg,currentColor 1px,transparent 1px);background-size:9% 15%;opacity:.11}
.slide[data-design="craft-paper"]::before{inset:5% 6%;border:1px solid;box-shadow:0 0 0 .55cqw #ffffff2f}
.slide[data-design="craft-paper"]::after{width:12%;height:2%;background:currentColor;left:44%;bottom:7%}
.slide[data-design="craft-orbit"]::before{width:60%;height:86%;border:1px solid;border-radius:50%;right:-18%;top:-15%;transform:rotate(-27deg)}
.slide[data-design="craft-orbit"]::after{width:68%;height:92%;border:1px solid;border-radius:50%;right:-20%;top:-19%;transform:rotate(-27deg)}
.slide[data-design="craft-field"]::before{inset:0 0 0 77%;background:radial-gradient(currentColor 12%,transparent 15%) 0 0/3cqw 3cqw}
.slide[data-design="craft-field"]::after{inset:8%;border-left:1px solid;transform:translateX(-3%)}
.slide[data-design="craft-pulse"]::before{width:55%;height:32%;right:-8%;top:37%;background:currentColor;transform:rotate(-32deg);opacity:.12}
.slide[data-design="craft-pulse"]::after{width:31%;height:23%;right:-3%;top:48%;border:1px solid;transform:rotate(-32deg)}
.studioRail{margin:0 0 14px;padding-bottom:12px;border-bottom:1px solid #e2e8f0}
.studioRail h2{font:700 12px Inter,system-ui,sans-serif;margin:0 0 8px}
.studioRailTools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
.studioRailTools button,.studioRailPane button{font-size:11px;padding:6px}
.studioRailTools button[aria-pressed=true]{background:#fffbeb;border-color:#f59e0b;color:#78350f}
.studioRailPane{display:grid;gap:5px;margin-top:8px}
.studioRailPane select{width:100%;min-height:34px;border:1px solid #cbd5e1;border-radius:6px;background:#fff;color:#172036}
.studioQuickTools{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:6px 10px;border-bottom:1px solid #e2e8f0;background:white}
.studioQuickTools button{font-size:12px;padding:5px 8px}
.studioQuickTools output{min-width:38px;text-align:center;font-size:12px}
#canvas{overflow:auto;grid-template-columns:minmax(0,1fr)}
.inspectorCopy{width:100%;display:block;resize:vertical;background:#fff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:7px;margin-bottom:6px;font:inherit}
.layerTools{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:7px}
.layerTools button{font-size:11px;padding:5px 7px}
.presentationPrint{display:none}
@media print{
  @page{size:landscape;margin:0}
  body.printingPresentation>:not(.presentationPrint){display:none!important}
  body.printingPresentation .presentationPrint{display:block}
  .presentationPrint .slide{width:100%;max-width:none;box-shadow:none;page-break-inside:avoid;
    break-after:page;print-color-adjust:exact;-webkit-print-color-adjust:exact}
  .presentationPrint .slide:last-child{break-after:auto}
}
.mobileLayout .studioRail{display:none}
.mobileLayout .studioQuickTools{grid-row:5;grid-column:1}
.mobileLayout .studioQuickTools .zoomControl{display:none}
@media(prefers-reduced-motion:no-preference){
  #screen .slide[data-motion="fade"]{animation:craftFade .36s both}
  #screen .slide[data-motion="rise"]{animation:craftRise .42s both}
  #screen .slide[data-motion="pop"]{animation:craftPop .4s both}
  #screen .slide[data-motion="slide"]{animation:craftSlide .42s both}
}
@keyframes craftFade{from{opacity:0}to{opacity:1}}
@keyframes craftRise{from{opacity:0;translate:0 16px}to{opacity:1;translate:0 0}}
@keyframes craftPop{from{opacity:0;scale:.93}to{opacity:1;scale:1}}
@keyframes craftSlide{from{opacity:0;translate:25px 0}to{opacity:1;translate:0 0}}
`;
document.head.append(presentationWorkspaceStyle);

const projectHistories = new WeakMap();
const persistPresentation = save;
const undoProject = action('↶ Undo',() => moveHistory(-1));
const redoProject = action('↷ Redo',() => moveHistory(1));
function projectSnapshot(project) {
  return {title:project.title,slides:structuredClone(project.slides),index:slideIndex};
}
function refreshHistoryControls() {
  const history = projectHistories.get(deck());
  undoProject.disabled = !history?.past.length;
  redoProject.disabled = !history?.future.length;
}
save = function() {
  const project = deck();
  const signature = JSON.stringify([project.title,project.slides]);
  const history = projectHistories.get(project);
  if (!history) {
    projectHistories.set(project,{signature,current:projectSnapshot(project),past:[],future:[]});
  } else if (signature !== history.signature) {
    history.past.push(history.current);
    if (history.past.length > 24) history.past.shift();
    history.current = projectSnapshot(project);
    history.signature = signature;
    history.future.length = 0;
  } else {
    history.current.index = slideIndex;
  }
  persistPresentation();
  refreshHistoryControls();
};
function moveHistory(delta) {
  const project = deck();
  const history = projectHistories.get(project);
  if (!history) return;
  const from = delta < 0 ? history.past : history.future;
  const to = delta < 0 ? history.future : history.past;
  if (!from.length) return;
  to.push(history.current);
  history.current = from.pop();
  const snapshot = history.current;
  project.title = snapshot.title;
  project.slides = structuredClone(snapshot.slides);
  history.signature = JSON.stringify([project.title,project.slides]);
  slideIndex = Math.min(snapshot.index,project.slides.length-1);
  selected = -1;
  render();
}
document.addEventListener('keydown',event => {
  if (document.body.classList.contains('home') || document.querySelector('dialog[open]')) return;
  if (event.target.closest?.('input,textarea,select,[contenteditable="plaintext-only"],.chatPanel')) return;
  if (!(event.ctrlKey || event.metaKey)) return;
  const key = event.key.toLowerCase();
  if (key !== 'z' && key !== 'y') return;
  event.preventDefault();
  moveHistory(key === 'y' || event.shiftKey ? 1 : -1);
});

let canvasZoom = 100;
const zoomText = element('output','100%','zoomControl');
zoomText.setAttribute('aria-label','Canvas zoom');
function syncCanvasZoom() {
  zoomText.textContent = canvasZoom + '%';
  const canvas = $('canvas');
  const paper = canvas.querySelector('.slide');
  if (!paper) return;
  const zoom = mobileQuery.matches ? 100 : canvasZoom;
  canvas.style.justifyItems = zoom > 100 ? 'start' : '';
  const style = getComputedStyle(canvas);
  const width = canvas.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  const height = canvas.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
  const fitted = Math.min(width,height*16/9,1100);
  paper.style.width = !mobileQuery.matches && fitted > 0 ? fitted*zoom/100 + 'px' : '';
  paper.style.maxWidth = zoom > 100 ? 'none' : '';
}
mobileQuery.addEventListener('change',syncCanvasZoom);
function changeZoom(change) {
  canvasZoom = change ? clamp(canvasZoom+change,50,150) : 100;
  syncCanvasZoom();
}
async function exportPresentation() {
  const pages = element('section',undefined,'presentationPrint');
  const project = deck();
  for (const current of project.slides) {
    const elements = current.elements.map(object => object.video ?
      {...object,video:undefined,text:'▶ ' + (object.alt || 'Video'),highlight:'#142231',color:'#ffffff'} : object);
    const page = makeSlide({...current,elements},false);
    pages.append(page);
  }
  document.body.append(pages);
  try {
    await Promise.race([
      Promise.allSettled([...pages.querySelectorAll('img')].map(image => image.decode())),
      new Promise(resolve => setTimeout(resolve,2500))
    ]);
    document.body.classList.add('printingPresentation');
    window.print();
  } finally {
    document.body.classList.remove('printingPresentation');
    pages.remove();
  }
}
const quickTools = element('div',undefined,'studioQuickTools');
quickTools.append(undoProject,redoProject,
  action('−',() => changeZoom(-10),'zoomControl'),zoomText,
  action('+',() => changeZoom(10),'zoomControl'),action('Reset zoom',() => changeZoom(0),'zoomControl'),
  action('New slide',() => $('addSlide').click()),action('Print / PDF',exportPresentation),action('Present',() => $('present').click()));
stage.insertBefore(quickTools,ribbon);

const selectedCopy = element('textarea',undefined,'inspectorCopy');
selectedCopy.rows = 3;
selectedCopy.setAttribute('aria-label','Selected text content');
selectedCopy.placeholder = 'Selected text';
selectedCopy.onchange = () => {
  if (!item() || item().image || item().video) return;
  item().text = selectedCopy.value;
  save(); render();
};
function moveLayer(step) {
  const elements = slide().elements;
  const index = selected+step;
  if (!item() || index < 0 || index >= elements.length) return;
  [elements[selected],elements[index]] = [elements[index],elements[selected]];
  selected = index;
  save(); render();
}
const layerTools = element('div',undefined,'layerTools');
layerTools.append(action('Send back',() => moveLayer(-1)),action('Bring forward',() => moveLayer(1)));
$('textControls').prepend(selectedCopy,layerTools);
const presentationInspector = renderInspector;
renderInspector = function() {
  presentationInspector();
  selectedCopy.hidden = !item() || Boolean(item().image || item().video);
  if (!selectedCopy.hidden && selectedCopy !== document.activeElement) selectedCopy.value = item().text;
  layerTools.children[0].disabled = !item() || selected === 0;
  layerTools.children[1].disabled = !item() || selected === slide().elements.length-1;
};

const rail = element('section',undefined,'studioRail');
rail.setAttribute('aria-label','Presentation design tools');
const railButtons = element('div',undefined,'studioRailTools');
const railPane = element('div',undefined,'studioRailPane');
const motionStyles = [['None',''],['Smooth fade','fade'],['Rising lift','rise'],['Pop scale','pop'],['Slide in','slide']];
const transition = element('select');
transition.setAttribute('aria-label','Slide transition');
transition.append(...motionStyles.map(([label,value]) => new Option(label,value)));
transition.onchange = () => { slide().motion = transition.value; save(); render(); };
const transitionLabel = element('label','Slide transition');
transitionLabel.append(transition);
function addGraphic(text,rounded) {
  const current = slide();
  const badge = makeText(text,12,20,25,current.fg,true);
  Object.assign(badge,{width:32,height:rounded ? 10 : 22,highlight:current.bg === '#f8fafc' ? '#e2e8f0' : '#ffffff33',
    align:'center',radius:rounded ? 99 : 6,frame:true});
  selected = current.elements.push(badge)-1;
  save(); render();
}
const localPhoto = element('input');
localPhoto.type = 'file'; localPhoto.accept = 'image/png,image/jpeg,image/webp,image/gif'; localPhoto.hidden = true;
document.body.append(localPhoto);
localPhoto.onchange = async () => {
  const file = localPhoto.files[0];
  localPhoto.value = '';
  if (!file) return;
  const target = slide();
  const url = URL.createObjectURL(file);
  try {
    const src = await compressImage(url);
    if (slide() === target) placeImage(src,file.name);
  } catch {
    window.alert('This image could not be opened.');
  } finally { URL.revokeObjectURL(url); }
};
const railPanes = [
  ['Design',[action('Browse deck designs',() => openGallery(false))]],
  ['Text',[action('Add text box',() => $('addText').click())]],
  ['Background',[action('Choose color',() => $('background').click())]],
  ['Animate',[transitionLabel,action('Preview slideshow',() => $('present').click())]],
  ['Photos',[action('Search Pexels',() => $('openPhotos').click()),action('Upload image',() => localPhoto.click())]],
  ['Graphics',[action('Add badge',() => addGraphic('New badge',true)),action('Add card',() => addGraphic('New card',false))]],
  ['Videos',[action('Generate Grok video',() => generatorVideoButton.click())]],
  ['Goldeno AI',[action('Open design assistant',() => $('openAssistant').click())]]
];
for (const [label,controls] of railPanes) {
  railButtons.append(action(label,() => {
    for (const button of railButtons.children) button.setAttribute('aria-pressed',String(button.textContent === label));
    railPane.replaceChildren(...controls);
  }));
}
rail.append(element('h2','Design tools'),railButtons,railPane);
$('film').append(rail);
railButtons.firstChild.click();
$('editTools').append(action('Add badge',() => addGraphic('New badge',true)),action('Upload image',() => localPhoto.click()));
$('inspector').append(transitionLabel.cloneNode(true));
const mobileTransition = $('inspector').lastElementChild;
mobileTransition.classList.add('mobileOnly');
mobileTransition.querySelector('select').onchange = event => {slide().motion = event.target.value;save();render();};

const canvasHeader = element('div',undefined,'canvasHeader');
const activeSlideLabel = element('strong');
const canvasActions = element('div');
const inspectorToggle = action('Inspector',() => {
  if (mobileQuery.matches) { showMobilePanel('style'); return; }
  const collapsed = editorWorkspace.classList.toggle('inspectorCollapsed');
  inspectorToggle.setAttribute('aria-expanded',String(!collapsed));
});
inspectorToggle.setAttribute('aria-controls','inspector');
inspectorToggle.setAttribute('aria-expanded','true');
canvasActions.append(action('Templates',() => openGallery(false)),inspectorToggle,
  action('✦ Goldeno AI',() => $('openAssistant').click(),'canvasAI'));
canvasHeader.append(activeSlideLabel,canvasActions);
stage.insertBefore(canvasHeader,$('canvas'));
$('canvas').addEventListener('pointerdown',event => {
  if (event.target !== $('canvas') && !event.target.classList.contains('slide')) return;
  if (selected !== -1) { selected = -1; render(); }
});
const editorSkin = element('style');
editorSkin.textContent = `
body:not(.home):not(.mobileLayout){overflow:hidden;background:#e9edf6}
body:not(.mobileLayout):not(.home) .workspace{height:calc(100dvh - 70px);min-height:0;grid-template-columns:178px minmax(0,1fr) 228px;align-items:stretch;gap:8px;padding:8px}
body:not(.mobileLayout):not(.home) .workspace.inspectorCollapsed{grid-template-columns:178px minmax(0,1fr)}
body:not(.mobileLayout):not(.home) .workspace.inspectorCollapsed .inspector{display:none}
body:not(.mobileLayout):not(.home) .workspace .stage{min-height:0;height:100%;display:flex}
body:not(.mobileLayout):not(.home) .workspace :is(.film,.inspector){min-height:0;max-height:none;overflow:auto}
body:not(.mobileLayout):not(.home) .workspace #canvas{min-height:0;padding:clamp(10px,2vw,32px);background-color:#e8edf6;grid-template-rows:minmax(0,1fr)}
body:not(.mobileLayout):not(.home) .workspace #canvas .slide{flex-shrink:0}
body:not(.mobileLayout).assistantOpen .workspace{margin-right:min(370px,32vw);grid-template-columns:110px minmax(0,1fr)}
body:not(.mobileLayout).assistantOpen .workspace .inspector{display:none}
body:not(.mobileLayout).assistantOpen .chatPanel{width:min(358px,31vw);right:8px;top:78px;bottom:8px}
.canvasHeader{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:8px 12px;background:#fff;border-bottom:1px solid #dbe2ef}
.canvasHeader>div{display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end}
.canvasHeader button{font-size:12px;padding:6px 8px}
.canvasHeader .canvasAI{background:#0f172a;border-color:#0f172a;color:#fcd34d}
.canvasHeader strong{font-size:12px;white-space:nowrap}
.studioRail{margin-top:18px;border-top:1px solid #dbe2ef;padding-top:12px;border-bottom:0}
.assistantControls{display:flex;align-items:center;gap:8px;min-width:0}
.assistantControls select{flex-shrink:0}
.assistantControls .chatContext{flex:1;min-width:0}
.mobileLayout .canvasHeader{grid-row:1;grid-column:1}
.mobileLayout .stage #canvas{grid-row:2}
.mobileLayout .stage .bottom{grid-row:3}
.mobileLayout .workspace .mobileTabs{grid-row:4}
.mobileLayout .workspace :is(.film,.toolbar,.aiTools,.inspector){grid-row:5}
.mobileLayout .workspace .studioQuickTools{grid-row:6}
@media(max-width:1050px){
  body:not(.mobileLayout):not(.home) .workspace{grid-template-columns:120px minmax(0,1fr) 175px}
  body:not(.mobileLayout).assistantOpen .workspace{grid-template-columns:100px minmax(0,1fr)}
}
@media(max-width:380px){.mobileLayout .canvasHeader{padding-inline:7px}.mobileLayout .canvasHeader button{padding-inline:5px}}
`;
document.head.append(editorSkin);
new ResizeObserver(syncCanvasZoom).observe($('canvas'));

const baseRender = render;
render = function() {
  deck().lastSlide = slideIndex;
  save();
  baseRender();
  activeSlideLabel.textContent = 'Slide ' + (slideIndex+1) + ' / ' + deck().slides.length;
  syncCanvasZoom();
  transition.value = mobileTransition.querySelector('select').value = slide().motion || '';
  undoEditButton.disabled = aiToolUndo.disabled = lastAIEdit?.target !== deck();
  const source = webTemplateCatalog.find(template => template.source === slide().webSource) ||
    featuredTemplates.find(template => template.id === slide().source);
  const credit = $('templateCredit');
  credit.hidden = !source;
  if (source) {
    credit.href = sourceLink(source).href;
    credit.textContent = 'Adapted from SlidesCarnival · CC BY 4.0';
  }
  if (!chatPanel.hidden) drawChat();
};
render();
goHome();
