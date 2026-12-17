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
@media(max-width:700px){.homeHero{grid-template-columns:1fr}.heroArt{max-height:240px}.chatPanel{top:12px}}
`;
document.head.append(studioStyle);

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
function goHome() { document.body.classList.add('home'); renderHome(); }

const home = element('section',undefined);
home.id = 'studioHome';
const nav = element('nav',undefined,'homeNav');
const brand = element('div',undefined,'brand');
brand.append(element('span','✦','mark'),document.createTextNode('Goldenocrafts'));
nav.append(brand,action('Open studio',openEditor,'primary'));
const hero = element('div',undefined,'homeHero');
const heroCopy = element('div');
heroCopy.append(element('div','PRESENTATION STUDIO','eyebrow'),element('h1','Ideas, beautifully presented.'),
  element('p','Create polished presentations with flexible layouts, creative tools and an AI design assistant.'));
const heroButtons = element('div',undefined,'heroButtons');
heroButtons.append(action('Create presentation',() => { $('newDeck').click(); openEditor(); }),
  action('Explore templates',() => openGallery(true)));
heroCopy.append(heroButtons);
const heroArt = element('div',undefined,'heroArt');
heroArt.setAttribute('aria-hidden','true');
heroArt.append(element('div','','heroCard'),element('div','A new perspective','heroCard'));
hero.append(heroCopy,heroArt);
const recent = element('div',undefined,'homeContent');
home.append(nav,hero,recent);
document.body.prepend(home);
function renderHome() {
  recent.replaceChildren(element('h2','Your presentations'));
  const grid = element('div',undefined,'cardGrid');
  state.decks.forEach((d,i) => {
    const card = action('',() => {
      state.active = i; slideIndex = 0; selected = -1; save(); openEditor();
    },'deckCard');
    card.append(makeSlide(d.slides[0],false),element('span',d.title || 'Untitled presentation','cardLabel'),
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
const templates = [];
for (let l=0;l<layouts.length;l++) for (let p=0;p<palettes.length;p++) for (let t=0;t<fontSizes.length;t++) {
  templates.push({layout:l,palette:p,type:t,name:palettes[p][0] + ' · Layout ' + (l+1) + ' · Type ' + (t+1)});
}
function templateSlide(t, heading = 'Your presentation', body = 'Add your key message here.') {
  const [,bg,fg] = palettes[t.palette];
  const [ax,ay,tx,ty,bx,by,size] = layouts[t.layout];
  const s = {bg,fg,rings:t.layout % 3 === 0,elements:[
    makeText('GOLDENOCRAFTS',ax,ay,15,fg,true),
    makeText(heading,tx,ty,Math.min(size,fontSizes[t.type]),fg,true,t.type % 2 === 0),
    makeText(body,bx,by,23,fg,false,t.type % 3 === 0)
  ]};
  for (const e of s.elements) e.width = e.x >= 48 ? 46 : 82;
  return s;
}
const gallery = dialog('Template gallery','galleryDialog');
const filters = element('div',undefined,'toolRow');
const search = element('input');
search.placeholder = 'Search palettes or layouts';
const paletteFilter = element('select');
paletteFilter.append(new Option('All palettes',''),...palettes.map((p,i) => new Option(p[0],i)));
filters.append(search,paletteFilter);
const templateGrid = element('div',undefined,'templateGrid');
const pager = element('div',undefined);
pager.id = 'templatePages';
let galleryPage = 0;
let galleryHome = false;
function drawGallery() {
  const q = search.value.toLowerCase();
  const filtered = templates.filter(t => (!q || t.name.toLowerCase().includes(q)) &&
    (paletteFilter.value === '' || t.palette === Number(paletteFilter.value)));
  const pages = Math.max(1,Math.ceil(filtered.length/24));
  galleryPage = Math.min(galleryPage,pages-1);
  templateGrid.replaceChildren();
  for (const t of filtered.slice(galleryPage*24,galleryPage*24+24)) {
    const card = action('',() => {
      if (galleryHome) {
        state.decks.push({title:t.name,slides:[templateSlide(t)]});
        state.active = state.decks.length-1;
        slideIndex = 0;
      } else {
        const old = slide();
        const design = templateSlide(t);
        const texts = old.elements.filter(e => !e.image).sort((a,b) => b.size-a.size);
        const positions = [design.elements[1],design.elements[2],design.elements[0]];
        texts.forEach((e,i) => {
          const style = positions[i % positions.length];
          const offset = Math.floor(i / positions.length) * 8;
          Object.assign(e, {x:style.x,y:Math.min(90,style.y+offset),width:style.width,
            size:style.size,color:design.fg,bold:style.bold,serif:style.serif});
        });
        Object.assign(old,{bg:design.bg,fg:design.fg,rings:design.rings});
      }
      selected = -1; save(); gallery.close(); openEditor();
    },'templateCard');
    card.append(makeSlide(templateSlide(t),false),element('span',t.name,'cardLabel'));
    templateGrid.append(card);
  }
  const back = action('Previous',() => { galleryPage--; drawGallery(); });
  const next = action('Next',() => { galleryPage++; drawGallery(); });
  back.disabled = galleryPage === 0;
  next.disabled = galleryPage >= pages-1;
  pager.replaceChildren(back,element('span','Page ' + (galleryPage+1) + ' of ' + pages + ' · ' + filtered.length + ' templates'),next);
}
function openGallery(fromHome) {
  galleryHome = fromHome; galleryPage = 0; search.value = ''; paletteFilter.value = '';
  drawGallery(); gallery.showModal();
}
search.oninput = paletteFilter.onchange = () => { galleryPage = 0; drawGallery(); };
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
photoForm.onsubmit = async event => {
  event.preventDefault(); photoStatus.textContent = 'Searching…'; photoGrid.replaceChildren();
  try {
    const result = await api('/api/photos?query=' + encodeURIComponent(photoQuery.value));
    photoStatus.textContent = result.photos.length ? 'Photos from Pexels' : 'No photos found.';
    for (const photo of result.photos) {
      const card = action('',() => { placeImage(photo.src,photo.alt); photos.close(); });
      const img = element('img');
      img.src = photo.thumbnail; img.alt = photo.alt; img.loading = 'lazy';
      card.append(img,element('span',photo.photographer + ' · Pexels'));
      photoGrid.append(card);
    }
  } catch (error) { photoStatus.textContent = error.message; }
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
document.querySelector('.toolbar').append(action('✧ Generate image',() => generator.showModal()));

const originalMakeSlide = makeSlide;
makeSlide = function(s, editable) {
  const paper = originalMakeSlide(s,editable);
  if (!editable) return paper;
  paper.querySelectorAll('.element').forEach((node,index) => {
    const e = s.elements[index];
    if (!e.image) {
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
  if (e.image) fields.push(['cropX','Crop horizontal',0,100,1],['cropY','Crop vertical',0,100,1],['zoom','Crop zoom',1,3,0.1]);
  for (const [key,label,min,max,step] of fields) {
    const row = element('label',label);
    const input = element('input');
    input.type = 'range'; input.min = min; input.max = max; input.step = step;
    input.value = e[key] ?? ({width:83,height:30,cropX:50,cropY:50,zoom:1}[key]);
    input.oninput = () => {
      e[key] = Number(input.value);
      const node = $('canvas').querySelectorAll('.element')[selected];
      if (node) {
        applyStyle(node,e);
        const img = node.querySelector('img');
        if (img) {
          img.style.objectPosition = (e.cropX ?? 50) + '% ' + (e.cropY ?? 50) + '%';
          img.style.transformOrigin = img.style.objectPosition;
          img.style.transform = 'scale(' + (e.zoom || 1) + ')';
        }
      }
      save();
    };
    row.append(input); extraControls.append(row);
  }
};
$('hint').textContent = 'Select an object. Drag its move or resize handle to arrange it. Image controls include cropping.';

const chatKey = 'goldenocrafts.chats.v1';
const memoryKey = 'goldenocrafts.memory.v1';
let chats = readStore(chatKey,[]);
let memory = readStore(memoryKey,{enabled:true,text:''});
let activeChat = chats[0]?.id;
let busy = false;
function currentChat() { return chats.find(c => c.id === activeChat); }
function persistChats() { writeStore(chatKey,chats); writeStore(memoryKey,memory); }
function createChat() {
  const c = {id:crypto.randomUUID(),title:'New chat',messages:[]};
  chats.unshift(c); activeChat = c.id; persistChats(); drawChat();
}
const chatPanel = element('section',undefined,'chatPanel');
chatPanel.hidden = true;
chatPanel.setAttribute('aria-label','Presentation assistant');
const chatHead = element('div',undefined,'dialogHead');
chatHead.append(element('h2','✦ Design assistant'),action('Close',() => { chatPanel.hidden = true; }));
const chatSelect = element('select');
chatSelect.setAttribute('aria-label','Choose chat');
chatSelect.onchange = () => { activeChat = chatSelect.value; drawChat(); };
const chatActions = element('div',undefined,'toolRow');
chatActions.append(
  action('New chat',createChat),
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
chatPanel.append(chatHead,chatSelect,chatActions,messages,chatForm);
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
function applySlides(proposals, target) {
  if (!state.decks.includes(target)) return;
  for (const p of proposals) {
    const s = blank(themes[0]);
    s.rings = true;
    s.elements = [makeText(p.title,8,20,58,s.fg,true,true),makeText(p.body,8,50,26,s.fg)];
    target.slides.push(s);
  }
  state.active = state.decks.indexOf(target);
  slideIndex = target.slides.length-proposals.length;
  selected = -1; save(); openEditor();
}
function drawChat() {
  chatSelect.replaceChildren(...chats.map(c => new Option(c.title,c.id)));
  chatSelect.value = activeChat || '';
  messages.replaceChildren();
  const c = currentChat();
  if (!c || !c.messages.length) messages.append(element('p','Ask for an outline, a stronger title or new slides for your current presentation.','hint'));
  for (const [index,m] of (c?.messages || []).entries()) {
    const bubble = element('div',undefined,'message ' + m.role);
    bubble.append(element('small',m.role === 'user' ? 'You' : 'Assistant'),element('div',m.content));
    if (m.role === 'user') bubble.append(action('Edit',() => {
      if (busy) return;
      const revised = window.prompt('Edit message',m.content);
      if (!revised?.trim()) return;
      c.messages.splice(index,c.messages.length-index,{role:'user',content:revised.trim().slice(0,4000)});
      persistChats(); drawChat();
      chatInput.value = revised.trim().slice(0,4000);
      c.messages.pop();
    }));
    if (m.slides?.length) {
      const target = state.decks.find(d => d.id === m.deckId);
      if (target) {
        const add = action('Add ' + m.slides.length + ' slides',() => {
          applySlides(m.slides,target);
          m.slides = []; persistChats(); drawChat();
        },'primary');
        bubble.append(add);
      }
    }
    messages.append(bubble);
  }
  messages.scrollTop = messages.scrollHeight;
}
function ensureDeckIds() {
  for (const d of state.decks) if (!d.id) d.id = crypto.randomUUID();
  save();
}
$('openAssistant').onclick = () => {
  ensureDeckIds();
  if (!currentChat()) createChat();
  chatPanel.hidden = false; drawChat(); chatInput.focus();
};
chatForm.onsubmit = async event => {
  event.preventDefault();
  const content = chatInput.value.trim();
  if (!content || busy) return;
  if (!currentChat()) createChat();
  const c = currentChat();
  ensureDeckIds();
  const target = deck();
  if (!c.messages.length) c.title = content.slice(0,42);
  c.messages.push({role:'user',content});
  chatInput.value = ''; busy = true; sendButton.disabled = true;
  persistChats(); drawChat();
  try {
    const context = target.slides.map(s => ({
      title:[...s.elements].filter(e => !e.image).sort((a,b) => b.size-a.size)[0]?.text || '',
      body:s.elements.filter(e => !e.image).map(e => e.text).join('\n')
    }));
    const result = await api('/api/chat',{
      messages:c.messages.map(m => ({role:m.role,content:m.content})),
      memory:memory.enabled ? memory.text : '',deck:context
    });
    c.messages.push({role:'assistant',content:result.reply,slides:result.slides,deckId:target.id});
    if (memory.enabled && result.memory && !memory.text.includes(result.memory)) {
      memory.text = (memory.text + '\n' + result.memory).trim().slice(-2000);
      memoryText.value = memory.text;
    }
  } catch (error) {
    c.messages.push({role:'assistant',content:error.message + ' You can edit your message and try again.'});
  } finally {
    busy = false; sendButton.disabled = false; persistChats(); drawChat();
  }
};
goHome();
