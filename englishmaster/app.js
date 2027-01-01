const main=document.getElementById('main'),dialog=document.getElementById('gloss'),termBox=document.getElementById('term'),meaningBox=document.getElementById('meaning'),sayButton=document.getElementById('say'),speechStatus=document.getElementById('speech-status');
const pages=['home','words','reading','practice','ted'];
const links={weekly:['מטלות השבוע','https://nrumdm-ai.github.io/module-E/weekly.html','פתחו את הקישורים המעודכנים באתר המקורי.'],classGame:['משחק המילים של הכיתה','https://nrumdm.wixsite.com/my-site-5/module-e-classroom-pilot','הכניסה דרך אתר הכיתה הקיים.'],activities:['כרטיסיות, חידון והקלדה','https://nrumdm-ai.github.io/module-E/practice.html','תרגול נוסף באתר המקורי.'],weeks:['כל השבועות של התוכנית הרשמית','https://nrumdm-ai.github.io/module-E/index.html','המסלול המלא באתר המקורי.'],reading:['קריאה מודרכת לפי רמה באתר המקורי','https://nrumdm-ai.github.io/module-E/reading.html','גרסת המקור של הקריאה.'],anki:['כרטיסיות Anki','https://nrumdm-ai.github.io/module-E/anki.html','הורדת חפיסות מאתר המקור.']};
const state={series:'official',week:1,rweek:1,level:'3',tedDate:'',mode:'list',quizIndex:0,order:[],activeWord:'',pronounce:false};let revision=0;
const el=(tag,text,classes)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(classes)n.className=classes;return n;};
function append(p,...c){p.append(...c);return p;}
function link(entry,classes){const a=el('a',entry[0],classes);a.href=entry[1];return a;}
function btn(text,fn,classes){const b=el('button',text,classes);b.type='button';b.addEventListener('click',fn);return b;}
function hero(label,title,description){return append(el('header'),el('p',label,'eyebrow'),el('h1',title),el('p',description,'lead'));}
const runtime = (()=>{
  const files=new Map(); let settingsPromise;
  const localStorageProvider={
    read(key){try{const raw=JSON.parse(localStorage.getItem(key)||'{}');return raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};}catch{return {};}},
    write(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{}}
  };
  async function settings(){return settingsPromise||=(fetch('./runtime-config.json').then(r=>{if(!r.ok)throw Error('settings unavailable');return r.json();}).then(c=>{
    if(c.version!==1||!['public','disabled'].includes(c.content?.mode)||c.content.root!=='./'||c.progress?.mode!=='local'||typeof c.progress.key!=='string')throw Error('unsupported deployment settings');return c;
  }).catch(e=>{settingsPromise=undefined;throw e;}));}
  async function content(name){const c=await settings();if(c.content.mode!=='public'||!['vocabulary','reading','ted'].includes(name))throw Error('content unavailable');
    if(!files.has(name)){files.set(name,fetch(`${c.content.root}${name}.json`).then(r=>{if(!r.ok)throw Error('content unavailable');return r.json();}).catch(e=>{files.delete(name);throw e;}));}return files.get(name);
  }
  async function progress(){const {progress:c}=await settings();const values=localStorageProvider.read(c.key);return {saved:k=>values[k]===true, save(k,val){if(val)values[k]=true;else delete values[k];localStorageProvider.write(c.key,values);}};}
  return {content,progress};
})();
function currentPage(){let h=location.hash.slice(1).split('?')[0];return pages.includes(h)?h:'home';}
function currentParams(){const q=location.hash.split('?')[1]||'',out={};for(const part of q.split('&')){if(!part)continue;const i=part.indexOf('=');const k=decodeURIComponent(i<0?part:part.slice(0,i));const v=i<0?'':decodeURIComponent(part.slice(i+1));out[k]=v;}return out;}
function selector(title,options,value,choose,wide=false){const label=el('label',title,wide?'wide':undefined),sel=el('select');for(const [v,txt] of options){const o=el('option',txt);o.value=v;sel.add(o);}sel.value=value;sel.addEventListener('change',()=>choose(sel.value));return append(label,sel);}
function cardIcon(kind){const ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg'),stroke=document.createElementNS(ns,'path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.setAttribute('fill','none');stroke.setAttribute('stroke','currentColor');stroke.setAttribute('stroke-width','1.8');stroke.setAttribute('stroke-linecap','round');stroke.setAttribute('stroke-linejoin','round');stroke.setAttribute('d',kind==='book'?'M12 5.5c-2.3-2-5.2-2.3-8.5-1v13c3.3-1.3 6.2-1 8.5 1 2.3-2 5.2-2.3 8.5-1v-13c-3.3-1.3-6.2-1-8.5 1v13':'M6 3.5h11.3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Zm0 13.8h12.3');s.append(stroke);return s;}
function home(){
  const menu=[
    ['vocab','#words','אוצר מילים','4,162 מילים · 13 שבועות · כרטיסיות וחידון'],
    ['reading','#reading','קריאה לפי רמה','3, 4 ו-5 יחידות · פירוש בלחיצה לכל מילה'],
    ['ted','https://english-master-2c61b82f.base44.app/Reading','TED יומי','טקסט חדש כל בוקר · שלוש רמות · עשר שאלות'],
    ['games','#practice','תרגול ומשחקים','כרטיסיות, חידון, הקלדה ומשחק הזיכרון'],
    ['class','https://nrumdm.wixsite.com/my-site-5/module-e-classroom-pilot','משחק הכיתה','כניסה עם קוד הכיתה']
  ];
  const grid=el('div','','menu');
  for(const [tone,href,title,desc] of menu){
    const a=el('a','','tile '+tone);a.href=href;
    const head=el('span','','tile-head');
    head.append(menuIcon(tone),english(el('span',title,'tile-title')));
    a.append(head,el('span',desc,'tile-desc'),el('span','','tile-go'));
    grid.append(a);
  }
  main.append(hero('אנגלית לתיכון · Module E','מה מתרגלים היום?','בוחרים כרטיס ומתחילים. כל מה שהיה כאן נשאר במקומו.'),grid,
    append(el('section','','panel weekly'),el('h2','מטלות השבוע'),el('p',links.weekly[2]),link(links.weekly,'cta quiet')));
}
function menuIcon(tone){
  const ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
  s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.setAttribute('fill','none');
  p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.9');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');
  p.setAttribute('d',tone==='vocab'?'M4 5.5h7a2 2 0 0 1 2 2V19a2 2 0 0 0-2-2H4Zm16 0h-7a2 2 0 0 0-2 2V19a2 2 0 0 1 2-2h7Z'
    :tone==='reading'?'M5 4.5h9.5a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3Zm3.5 4h6m-6 3.5h6'
    :tone==='ted'?'M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3Zm-6 8a6 6 0 0 0 12 0M12 18v3m-3 0h6'
    :tone==='games'?'M9 6.5 17 12l-8 5.5Z'
    :'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm9 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 19c0-2.8 2.2-4.5 5-4.5s5 1.7 5 4.5m1.5-4.2c2.6.2 4.5 1.9 4.5 4.2');
  s.append(p);return s;
}
function english(n){n.dir='ltr';n.lang='en';return n;}
function canonical(s){return s.toLocaleLowerCase('en').trim().replaceAll('’',"'");}
function speak(s,status){if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){status.textContent='ההגייה אינה זמינה בדפדפן הזה.';return;}try{const u=new SpeechSynthesisUtterance(s);u.lang='en-US';u.rate=.88;const voices=speechSynthesis.getVoices(),voice=voices.find(v=>v.lang==='en-US')||voices.find(v=>v.lang.startsWith('en'));if(voice)u.voice=voice;u.onerror=()=>{status.textContent='לא ניתן להשמיע הגייה במכשיר הזה כרגע.';};u.onstart=()=>{status.textContent='משמיע הגייה באנגלית.';};u.onend=()=>{status.textContent='';};status.textContent='טוען הגייה…';speechSynthesis.cancel();speechSynthesis.speak(u);}catch{status.textContent='ההגייה אינה זמינה בדפדפן הזה.';}}
function gloss(word,meaning,canSpeak){state.activeWord=word;state.pronounce=canSpeak;termBox.textContent=word;meaningBox.textContent=meaning||'אין פירוש נקודתי במילון הזה. אפשר לבדוק בתרגום הפסקה.';sayButton.hidden=!canSpeak;speechStatus.textContent='';if(dialog.showModal)dialog.showModal();else dialog.setAttribute('open','');}
sayButton.addEventListener('click',()=>{if(state.pronounce)speak(state.activeWord,speechStatus);});
function shuffled(list){const out=[...list];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function wordBody(row,onCount,reset,{saved,save}){const box=el('section','','panel'); const lookup=w=>`${state.series}/${row.number}/${canonical(w.en)}`;if(state.mode==='list'){const list=el('ul','','wordlist');for(const w of row.words){const b=btn(saved(lookup(w))?'נלמדה':'סימון כנלמדה',()=>{const x=!saved(lookup(w));save(lookup(w),x);b.textContent=x?'נלמדה':'סימון כנלמדה';b.setAttribute('aria-pressed',String(x));onCount();},'quiet pill known');b.setAttribute('aria-pressed',String(saved(lookup(w))));b.setAttribute('aria-label',`סימון ${w.en} כמילה שנלמדה`);list.append(append(el('li'),append(el('span'),english(el('bdi',w.en)),el('small',` · ${w.he}`)),append(el('div','','stack'),btn('🔊',()=>gloss(w.en,w.he,true),'quiet pill'),b)));}return append(box,list);}
if(!state.order.length)state.order=shuffled(row.words);const w=state.order[state.quizIndex % state.order.length];const status=el('p','','feedback');status.setAttribute('role','status');const count=el('p',`${state.quizIndex % state.order.length+1} / ${state.order.length}`,'small');let content=el('div','','quiz'); const next=btn('הבא',()=>{state.quizIndex++;reset();},'quiet');if(state.mode==='cards'){const reveal=el('p',w.he,'feedback');reveal.hidden=true;append(content,english(el('h2',w.en)),btn('הצגת תרגום',()=>{reveal.hidden=!reveal.hidden;}),reveal,el('p'),btn('🔊 הגייה',()=>speak(w.en,status),'quiet'),status,next);}
if(state.mode==='quiz'){const others=[...new Set(row.words.map(x=>x.he).filter(x=>x!==w.he))];const choices=shuffled([w.he,...shuffled(others).slice(0,3)]);const controls=el('div','','stack');for(const option of choices)controls.append(btn(option,()=>{status.textContent=option===w.he?'נכון!':'עוד ניסיון.';},'choice quiet'));append(content,english(el('h2',w.en)),el('p','בחרו את התרגום המתאים.'),controls,status,next);}
if(state.mode==='type'){const form=el('form'),label=el('label','כתבו באנגלית:'),input=english(el('input'));input.autocomplete='off';input.required=true;label.htmlFor='typed-word';input.id='typed-word';const check=el('button','בדיקה');check.type='submit';form.addEventListener('submit',e=>{e.preventDefault();status.textContent=canonical(input.value)===canonical(w.en)?'נכון!':'עוד ניסיון.';});append(content,el('h2',w.he),append(form,label,input,check),status,next);}return append(box,count,content);}
async function words(r){main.append(hero('אוצר מילים','תרגול מילים','בחרו סדרה, שבוע ומצב תרגול.'));const [d,progressStore]=await Promise.all([runtime.content('vocabulary'),runtime.progress()]);if(r!==revision)return;const tools=el('div','','tools'),progress=el('p','','progress'),area=el('div');main.append(tools,progress,area);function draw(){const options=d[state.series];const row=options.find(x=>x.number===state.week)||options[0];function count(){progress.textContent=`${row.words.filter(w=>progressStore.saved(`${state.series}/${row.number}/${canonical(w.en)}`)).length} מתוך ${row.words.length} מילים סומנו כנלמדות במכשיר הזה`;}function renderWords(){area.replaceChildren(wordBody(row,count,renderWords,progressStore));}function select(set){return x=>{set(x);state.order=[];state.quizIndex=0;draw();};}tools.replaceChildren(selector('סדרה',[['official','Module E · המסלול הרשמי'],['classwork','תרגול נוסף']],state.series,select(x=>{state.series=x;state.week=1;}),true),selector('שבוע',options.map(x=>[x.number,`שבוע ${x.number}`]),state.week,select(x=>{state.week=Number(x);})),selector('מצב',[['list','כל המילים'],['cards','כרטיסיות'],['quiz','חידון תרגום'],['type','הקלדה']],state.mode,select(x=>{state.mode=x;})));count();renderWords();}draw();main.append(append(el('p','','small'),el('span','תרגומים לעברית הם חומר לימוד, לא רשימה רשמית. '),link(['מקור ומסמכי משרד החינוך',d.reference])));}
function readingTokens(text,lookup,canSpeak){const frag=document.createDocumentFragment();for(const token of text.split(/([A-Za-z]+(?:['’][A-Za-z]+)*)/)){if(!token)continue;if(!/^[A-Za-z]/.test(token)){frag.append(document.createTextNode(token));continue;}const b=btn(token,()=>gloss(token,lookup(token),canSpeak),'term');b.setAttribute('aria-haspopup','dialog');frag.append(b);}return frag;}
async function reading(r){main.append(hero('לפי רמת בגרות','קריאה מודרכת','לחצו על מילה לקבלת פירוש בעברית. תרגום מלא נמצא מתחת לכל פסקה.'));const d=await runtime.content('reading');if(r!==revision)return;const controls=el('div','','tools'),area=el('div');main.append(controls,area);function display(){const row=d.weeks.find(x=>x.number===state.rweek)||d.weeks[0],p=row.levels[state.level],base=d.glossaries.find(x=>x.week_numbers.includes(row.number));const lookup=s=>{const k=canonical(s);return p.gl[k]||p.voc[k]?.[1]||base?.common[k]||base?.phraseGlosses[k];};const card=append(el('article','','panel'),english(el('h2',p.title)),el('p',p.note,'small'));for(const [i,para] of p.paras.entries()){const passage=english(el('p',undefined,'passage'));passage.append(readingTokens(para,lookup,true));const details=append(el('details','','paragraph-tip'),el('summary',`תרגום פסקה ${i+1}`),el('p',p.he[i]));card.append(passage,details);}area.replaceChildren(card);}controls.append(selector('שבוע',d.weeks.map(x=>[x.number,`שבוע ${x.number}`]),state.rweek,x=>{state.rweek=Number(x);display();}),selector('רמה',[['3','3 יחידות'],['4','4 יחידות'],['5','5 יחידות']],state.level,x=>{state.level=x;display();}));display();}
function practice(){
  const items=[
    ['vocab','#words?mode=cards','כרטיסיות','מילה באנגלית, תרגום מאחור, ומעבר למילה הבאה'],
    ['reading','#words?mode=quiz','חידון תרגום','ארבע אפשרויות, בחירה אחת נכונה'],
    ['vocab','#words?mode=type','הקלדה','כותבים את המילה באנגלית ובודקים'],
    ['ted','#ted','TED יומי באפליקציה','טקסט מקורי, פירוש בלחיצה ועשר שאלות'],
    ['games','#reading','קריאה עם פירוש','לחיצה על כל מילה בקטע ומשפטי שאלות'],
    ['class','https://nrumdm-ai.github.io/module-E/english-games.html','משחקי מילים','זיכרון, צלילה ומשחקי אותיות'],
    ['slate','https://nrumdm-ai.github.io/module-E/anki.html','כרטיסיות Anki','הורדה למכשיר לתרגול לא מקוון']
  ];
  const hub=el('div','','hub');
  for(const [tone,href,title,desc] of items){
    const a=el('a','','hub-row '+tone);a.href=href;
    const text=el('span','','hub-text');
    text.append(english(el('span',title,'hub-title')),el('span',desc,'hub-desc'));
    a.append(menuIcon(tone),text,el('span','','hub-go'));
    hub.append(a);
  }
  main.append(hero('תרגול','מה מתרגלים עכשיו?','כל התרגולים כאן בתוך האפליקציה. מה שמוביל לאתר חיצוני מסומן בחץ.'),hub,
    append(el('section','','panel'),el('h2','קישורים חיצוניים'),el('p','המסלול הרשמי, מטלות השבוע וקריאה במקור.',"small"),append(el('div','','stack'),link(links.weekly,'cta quiet'),link(links.weeks,'cta quiet'),link(links.reading,'cta quiet'))));
}
async function ted(r){
  main.append(hero('TED יומי','טקסט חדש כל יום','טקסט מקורי שנכתב בעקבות הרצאה רשמית של TED. ההרצאה עצמה נפתחת בקישור, והטקסט כאן חדש ולא תמלול שלה.'));
  const d=await runtime.content('ted');if(r!==revision)return;
  const editions=[...d.editions].sort((a,b)=>b.date.localeCompare(a.date));
  if(!editions.length){main.append(el('p','עוד אין טקסטים כאן.','alert'));return;}
  const controls=el('div','','tools'),area=el('div');main.append(controls,area);
  function display(){
    const ed=editions.find(x=>x.date===state.tedDate)||editions[0];
    const p=ed.levels[state.level]||ed.levels['4'];
    const lookup=s=>p.glosses[canonical(s)]||'';
    const card=el('article','','panel');
    card.append(el('p',`${ed.date} · רמה ${state.level}`,"small"),english(el('h2',p.title)),append(el('p','',"small"),el('span','בעקבות ההרצאה: '),english(el('bdi',ed.source_title))));
    for(const para of p.passage.split(/\n{2,}/).map(x=>x.trim()).filter(Boolean)){
      const passage=english(el('p',undefined,'passage'));passage.append(readingTokens(para,lookup,true));card.append(passage);
    }
    const focus=english(el('p',undefined,'passage'));
    for(const w of p.focus){const b=btn(w,()=>gloss(w,lookup(w),true),'term');b.setAttribute('aria-haspopup','dialog');focus.append(b,document.createTextNode(' '));}
    card.append(el('h3','מילות מיקוד'),focus);
    const q=english(el('ol',undefined,'questions'));
    for(const item of p.questions)q.append(el('li',item));
    card.append(el('h3','שאלות'),q,el('p','אין תשובות באפליקציה. את התשובות בודקים בכיתה.','small'));
    card.append(append(el('p','',"small"),link(['פתיחת ההרצאה באתר TED',ed.ted_url,'ההרצאה הרשמית'],'cta quiet')));
    area.replaceChildren(card);
  }
  controls.append(selector('תאריך',editions.map(x=>[x.date,x.date]),editions[0].date,x=>{state.tedDate=x;display();}),selector('רמה',[['3','3 יחידות'],['4','4 יחידות'],['5','5 יחידות']],state.level,x=>{state.level=x;display();}));
  display();
}
async function render(){let p=currentPage(),r=++revision;const params=currentParams();if(p==='words')state.mode=['list','cards','quiz','type'].includes(params.mode)?params.mode:'list';for(const a of document.querySelectorAll('nav a[data-page]')){if(a.dataset.page===p)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}main.replaceChildren();try{if(p==='words')await words(r);else if(p==='reading')await reading(r);else if(p==='practice')practice();else if(p==='ted')await ted(r);else home();}catch{if(r===revision)main.append(el('p','לא ניתן לטעון את החומר. בדקו את החיבור ונסו שוב.','alert'),btn('טעינה מחדש',render));}}
addEventListener('hashchange',()=>{if(location.hash==='#main'){main.focus();return;}render();window.scrollTo(0,0);main.focus({preventScroll:true});});render();
let installEvent;const install=document.getElementById('install');addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;install.hidden=false;});install.addEventListener('click',async()=>{if(!installEvent)return;await installEvent.prompt();installEvent=undefined;install.hidden=true;});addEventListener('appinstalled',()=>{install.hidden=true;});if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
