const getPic=name=>typeof illustrations==='undefined'?name+'.webp':illustrations[name];
const escapeHTML=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const simplify=s=>s.toLowerCase().replaceAll('ß','ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const partnerLinks={'0-0':'ex1','0-1':'ve6','0-4':'in2','0-5':'ex3 ve4','0-6':'ko2','1-0':'in0 ve1','1-2':'in1','1-8':'in1','1-9':'ex0','1-11':'in0','1-12':'in1','1-14':'ko3 ex2 ex6','1-15':'ve1','1-18':'ex4 ex5','1-19':'in1 ve1','1-20':'in4','1-21':'ve1','1-22':'in1'};
const directory=partnerGroups.flatMap(([group,rows],g)=>rows.map(([name,url,second],i)=>({name,url,second,group,g,id:g+'-'+i,refs:(partnerLinks[g+'-'+i]||'').split(' ').filter(Boolean)})));
const names={in5:'Schulprojekte',ve8:'Kindermatinee Siemens Forum',ve9:'Mobilität und Papier',ex1:'Mitmach-Exponate für Science Center',au0:'Nachhaltigkeit · Die Umweltchecker'};
const records=sourceIndex.map(([id,full,n])=>{
 const cat=id.slice(0,2), [slug,section]=sections[cat],title=names[id]||full;
 const [meta,lead,body,related,site]=stories[id];
 const partners=directory.filter(d=>d.refs.includes(id));
 const synonyms={in1:'Wasser Aquanauten Stadt Gewässer Klima',in0:'Aeronauten Luft Fliegen',ve4:'Klima aquanauten Wasser Main',wo1:'erneuerbare Energie Wind',wo3:'Heißluft Luft',ex4:'Wasser Filter Klärwerk',ko0:'Klima',in3:'Architektur Brücke',ve3:'Kunst Nachhaltigkeit Recycling',au0:'Solarenergie',ve1:'Familie Ferien Kunststoff Recycling'};
 return {id,cat,slug,section,title,full,meta,lead,body,site,n,partners,related:related.split(' '),search:simplify([title,full,meta,section,lead,body,site,synonyms[id],...partners.map(p=>p.name)].join(' '))};
});
const record=id=>records.find(p=>p.id===id);
const categoryKey=slug=>Object.keys(sections).find(k=>sections[k][0]===slug);
const projectHref=id=>id==='in0'?'#aeronauten':id==='in1'?'#aquanauten':'#projekt/'+id;
const overviewHref=c=>'#taetigkeiten/'+sections[c][0];
const pic=(name,alt='')=>`<img loading="lazy" src="${getPic(name)}" alt="${escapeHTML(alt)}">`;
const browse=()=>`<div class="catalog-grid">${Object.values(sections).map(([slug,name,desc])=>`<a href="#taetigkeiten/${slug}" class="tile">${pic(slug==='mitmach-exponate'?'exponate':slug)}<h3>${name}</h3><p>${desc}</p></a>`).join('')}</div>`;
const frontArchive=()=>`<section class="wrap section archive-home"><h2>Unsere Tätigkeiten</h2><p class="lead">Ein Koffer voller Wetterversuche, eine fliegende Ausstellung oder ein Wettbewerb für Lastenräder. Seit über 30 Jahren entwickeln wir mit Vereinen, öffentlichen Einrichtungen und privaten Initiativen Formate für verschiedene Altersgruppen und Orte.</p>${browse()}<div class="actions"><a class="pill" href="#taetigkeiten">Alle Projekte durchsuchen</a><a class="under" href="#partnerschaften">Unsere Partnerschaften</a></div></section>`;
function tile(r){
 const cardLink=`<a class="tile" href="${projectHref(r.id)}">${pic(r.id+'p0')}<span class="subline">${r.section}</span><h3>${r.title}</h3><p>${r.meta}</p></a>`;
 return r.id==='in0'||r.id==='in1'?`<div class="initiative-tile">${cardLink}<a class="under" href="#projekt/${r.id}">Eintrag im U-X-Archiv</a></div>`:cardLink;
}
const gridOf=items=>`<div class="catalog-grid">${items.map(tile).join('')}</div>`;
const queryFields=(type,placeholder)=>`<div class="finder"><label for="find">${type}</label><input id="find" type="search" autocomplete="off" placeholder="${placeholder}"><button type="button" class="under" data-clear>Zurücksetzen</button></div>`;
const crumb=()=>`<div class="crumb"><a href="#start">U-X</a><span>/</span><a href="#taetigkeiten">Tätigkeiten</a></div>`;
let archiveQuery='',partnersQuery='',airQuery='';
const matchWords=(text,q)=>simplify(q).split(' ').every(w=>text.includes(w));
function partnerAnchor(d){
 return `<a class="under" href="#partnerschaften/${d.id}">${escapeHTML(d.name)}</a>`;
}
function archiveResults(c,query){
 const list=records.filter(r=>(!c||r.cat===c)&&matchWords(r.search,query));
 const partners=!c&&simplify(query)?directory.filter(p=>matchWords(simplify(p.name+' '+p.group),query)):[];
 return `<p class="result-count" role="status">${list.length===1?'1 Projekt':list.length+' Projekte'}${partners.length?' und '+partners.length+' Einträge im Partnerverzeichnis':''}</p>
 ${partners.length?'<div class="linkstack">'+partners.map(partnerAnchor).join('')+'</div>':''}
 ${gridOf(list)}${!list.length&&!partners.length?'<p>Kein Treffer. Versucht es mit einem kürzeren Wort oder durchsucht alle Tätigkeiten.</p>':''}`;
}
function archive(c){
 return `<div class="wrap page archive">${c?crumb():back}<h1>${c?sections[c][1]:'Tätigkeiten'}</h1>
 <p class="lead">${c?sections[c][3]:'Mehr als 30 Jahre Umweltbildung in Frankfurt und darüber hinaus. Hier findet ihr Projekte für Schulen, Museen und öffentliche Räume, von der ersten Skizze bis zur gemeinsamen Erprobung.'}</p>
 ${c==='ve'?'<div class="actions entry"><a href="#aeronauten/veranstaltungen" class="under">Veranstaltungen der Aeronauten</a><a href="#aquanauten/veranstaltungen" class="under">Veranstaltungen der Aquanauten</a></div>':''}
 ${c==='wo'?'<div class="actions entry"><a href="#workshops" class="pill">Besuch planen</a><a href="#aeronauten" class="under">Aeronauten</a><a href="#aquanauten" class="under">Aquanauten</a></div>':''}
 ${queryFields('Projektsuche','Projekt, Thema, Ort oder Partner')}
 <div class="chips"><a href="#taetigkeiten" ${!c?'aria-current="page"':''}>Alle</a>${Object.keys(sections).map(k=>`<a href="${overviewHref(k)}" ${k===c?'aria-current="page"':''}>${sections[k][1]}</a>`).join('')}</div>
 <div id="results">${archiveResults(c,archiveQuery)}</div>
 <div class="actions endlinks"><button class="pill" data-contact>Projekt anfragen</button><a class="under" href="#partnerschaften">Partnerschaften</a></div></div>`;
}

function projectPhotos(r){
 if(r.photos)return r.photos;
 const names=Array.from({length:r.n},(_,i)=>r.id+'p'+i).filter(n=>!missingPhotos.includes(n));
 return names;
}
const descriptions={
 in0:[
 'Eine schwarze Luftskulptur vor dem Hangar','Gemeinsames Bauen an den Werkstatttischen','Ein Flügelmodell aus Folie und Stäben','Flugversuche mit selbst gebauten Modellen auf der Wiese','Ein Modell startet auf dem Boden des Hangars','Material und Bauanleitungen an einer Werkstattstation','Die Luftskulptur passt gerade durch das Hangartor','Im Gegenlicht am offenen Hangartor','Experimente zwischen den Werkstatttischen','Eine große schwarze Skulptur schwebt im Hangar','Gemeinsam am Entwurf zeichnen','Ein Drachen mit langen Bändern am Himmel','Startversuche auf der ehemaligen Landebahn','Ein Modellfahrzeug auf dem Rollfeld','Eine große weiße Hülle wird im Hangar ausgebreitet','Am Arbeitstisch neben den Projektplakaten','Grünes Modellfahrzeug auf der Piste','Drei farbige Fahrzeuge vor dem Start'
 ],
 in1:[
 'Ein selbst gebautes Floß aus Holz und Schwimmkörpern','Mit Paddeln auf dem Wasser unterwegs','Mit Taschenlampen durch die Gewölbe der Fischerhallen','Die Aquanauten stellen die Werkstatt an der Alten Brücke vor','Ein Bauteil aus Holz am Ufer','Ein Modell aus Draht spiegelt sich im Wasser','Gemeinsam bauen und experimentieren am Werkstatttisch','Kleine Objekte auf der Wasseroberfläche'
 ]
};
const describePhoto=(r,i)=>descriptions[r.id]?.[i]||r.title+' · Aufnahme '+(i+1);
const slideCount=(i,n)=>String(i+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');
const arrowIcon=`<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg>`;
const expandIcon=`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/></svg>`;
const stepButton=dir=>`<button type="button" class="slide-step" data-step="${dir}" aria-label="${dir===1?'Nächstes':'Vorheriges'} Foto">${arrowIcon}</button>`;
function gallery(r){
 const list=projectPhotos(r);
 return `<div class="photo-view" role="region" aria-label="Fotogalerie · ${r.title}" aria-roledescription="Karussell">
 <div class="frame"><button class="big-photo" data-photo="${r.id}" aria-label="Foto in Großansicht öffnen"><img loading="lazy" src="${getPic(list[0])}" alt="${escapeHTML(describePhoto(r,0))}" draggable="false"><span>${expandIcon}</span></button>
 ${list.length>1?stepButton(-1)+stepButton(1):''}</div>
 <div class="photo-note" aria-live="polite" aria-atomic="true"><span id="slideCount">${slideCount(0,list.length)}</span><strong id="slideTitle">${escapeHTML(describePhoto(r,0))}</strong><button class="under" data-photo="${r.id}">Großansicht</button></div>
 <div class="photo-grid" ${list.length<2?"hidden":""} role="group" aria-label="Alle Fotos">${list.map((name,i)=>`<button type="button" data-thumb="${i}" aria-label="Foto ${i+1} von ${list.length} · ${escapeHTML(describePhoto(r,i))}" aria-pressed="${i===0}">${pic(name)}<span>${String(i+1).padStart(2,'0')}</span></button>`).join('')}</div>
 </div>`;
}

function dossier(r){
 const parts=records.filter(e=>e.cat===r.cat), next=parts[(parts.indexOf(r)+1)%parts.length];
 return `<div class="wrap page dossier"><div class="crumb"><a href="#start">U-X</a><span>/</span><a href="#taetigkeiten">Tätigkeiten</a><span>/</span><a href="${overviewHref(r.cat)}">${r.section}</a></div>
 <section class="spread">${gallery(r)}<article>${r.cat==='in'&&r.site?`<div class="source-context"><span>U-X-Archiv · Initiativen</span><a class="under" href="#${r.site}">Zur ${projects[r.site].name}-Werkstatt</a></div>`:''}<p class="meta">${r.meta}</p><h1>${r.title}</h1>${r.title!==r.full&&r.id!=='au0'?'<p class="subname">'+r.full+'</p>':''}<p>${r.lead}</p><p>${r.body}</p>
 ${({wo0:37,wo1:24,wo2:2,wo3:1,wo6:28,ve0:10,ve3:30,ko2:17})[r.id]!==undefined?`<div class="actions">${localLink(archivePath(({wo0:37,wo1:24,wo2:2,wo3:1,wo6:28,ve0:10,ve3:30,ko2:17})[r.id]),'Zum Beitrag der Aeronauten')}</div>`:''}
 ${r.id==='ve1'?'<p>Die kostenfreie Sommerwerkstatt 2026 wurde von der Metzler Stiftung, der Stiftung Zukunft bilden und der Union Investment Stiftung unterstützt. Bis zum 14. Geburtstag war eine erwachsene Begleitperson erforderlich.</p>':''}
 ${r.partners.length?'<div class="by"><h3>Im Partnerverzeichnis</h3>'+r.partners.map(partnerAnchor).join('')+'</div>':''}
 ${r.id==='ve1'?'<a class="under" href="#aeronauten/veranstaltungen">Termine im Rückblick der Aeronauten</a>':''}
 <div class="actions"><button class="pill" data-item="${r.id}">${r.cat==='wo'?'Workshop':'Projekt'} anfragen</button>${r.site&&r.cat!=='in'?`<a class="under" href="#${r.site}">Zur ${projects[r.site].name}-Werkstatt</a>`:''}</div>
 </article></section>
 <div class="actions endlinks"><a class="under" href="${overviewHref(r.cat)}">Alle ${r.section}</a><a class="under" href="${projectHref(next.id)}">Weiter zu „${next.title}“</a></div>
 <h2>Passende Projekte</h2>${gridOf(r.related.map(record))}</div>`;
}
function partnerList(q){
 let count=0;
 const cards=partnerGroups.map(([group],g)=>{
 const items=directory.filter(d=>d.g===g&&matchWords(simplify(d.name+' '+d.group+' '+d.refs.map(id=>record(id).title).join(' ')),q));count+=items.length;
 if(!items.length)return '';
 return `<section class="partners-block" id="gruppe-${g}"><h2>${group}</h2><div>${items.map(d=>`<article id="partner-${d.id}"><h3>${escapeHTML(d.name)}</h3><div class="actions">
 ${d.url&&!/aeronauten\.org|u-x\.de/.test(d.url)?`<span class="web-address">${escapeHTML(d.url)}</span>`:''}
 ${d.second?`<span class="web-address">${escapeHTML(d.second)}</span>`:''}
 ${d.refs.map(id=>`<a class="under" href="${projectHref(id)}">${record(id).title}</a>`).join('')}
 </div></article>`).join('')}</div></section>`;
 }).join('');
 return `<p role="status" class="result-count">${count===1?'1 Eintrag':count+' Einträge'}</p>${cards||'<p>Keine passende Partnerschaft gefunden.</p>'}`;
}
function partnersPage(){
 return `<div class="wrap page archive">${back}<h1>Partnerschaften</h1><p class="lead">Wer hat den Windradkoffer mit uns entwickelt? Wo ist die Gamma-Werkstatt entstanden? Hier findet ihr unser Netzwerk und die gemeinsamen Projekte.</p>
 ${queryFields('Partner suchen','Name, Fachgebiet oder gemeinsames Projekt')}
 <div class="chips">${partnerGroups.map(([g],i)=>`<a href="#partnerschaften/gruppe-${i}">${g}</a>`).join('')}</div>
 <div id="results">${partnerList(partnersQuery)}</div><div class="supporters"><h2>World Design Capital 2026</h2><p>Die World Design Capital Frankfurt RheinMain 2026 wird vom Land Hessen, der Stadt Frankfurt am Main und dem Kulturfonds Frankfurt RheinMain gefördert.</p>${pic('marks','World Design Capital Frankfurt RheinMain 2026, Hessen, Stadt Frankfurt am Main und Kulturfonds Frankfurt RheinMain')}<a href="#aquanauten" class="under">Aquanauten und die Fischerhallen</a></div>
 <div class="actions endlinks"><button class="pill" data-contact>Zusammenarbeit anfragen</button></div></div>`;
}
const visit=(k)=>k==='aquanauten'?`<section id="angebote" class="about"><h2>Die Fischerhallen</h2><div><p>Wo früher Fisch und Waren vom Fluss in die Stadt gelangten, erkunden wir heute den Main. Mit Making Frankfurt e.V. entwickelten wir die Werkstatt im Rahmen der World Design Capital Frankfurt RheinMain 2026 weiter.</p><p>Für Schulen und Kitas verbinden wir Flussökologie mit Stadtgeschichte. Die Gruppen arbeiten in den Hallen und draußen am Ufer. Termine vereinbaren wir direkt mit der Schule oder Kita.</p><div class="actions"><button class="pill" data-contact>Kontakt</button>${localLink("#aquanauten/anfrage","Besuch anfragen")}${localLink('#aquanauten/netzwerk','Projektpartner')}${localLink('#aquanauten/schulprogramm','Schulprogramm')}</div></div></section>`:`<section id="angebote" class="about"><h2>Besuch planen</h2><div><p>In der Lernstation 1 am Alten Flugplatz wählen Kinder und Jugendliche ihre Aufgabe selbst. Gemeinsam mit Fachleuten entwickeln und testen sie unterschiedliche Lösungen, auch wenn der erste Versuch misslingt.</p>
 <div class="info"><details open><summary>Schulen und Projekttage</summary><p>Das städtische Programm „Entdecken, Forschen und Lernen“ bietet für öffentliche Frankfurter Einrichtungen eine begrenzte Zahl geförderter Kurse mit einem kleinen Eigenbeitrag an. Je nach Thema gibt es Angebote für 8–11, 12–14 und 17–18 Jahre sowie für Studierende. Das städtische Angebot für Frankfurter Schulen und Kitas richtet sich an Gruppen ab Klasse 3 mit bis zu 30 Kindern oder Jugendlichen. Die Stadt nennt 3,5 bis 4 Stunden und 3 € pro Person. Der Ort ist nicht barrierefrei. Inklusive Gruppen können die Teilnahme vorab besprechen. Andere Schulen können direkt anfragen.</p>${localLink('#aeronauten/schulprogramm','Schulprogramm und Fortbildungen')}</details>
 <details><summary>GrünGürtel und Partnerschaften</summary><p>Das städtische Bildungsprogramm im GrünGürtel erhielt für 2005/06, 2007/08 und 2009/10 eine Auszeichnung im Rahmen der UN-Dekade Bildung für nachhaltige Entwicklung. Weitere Anerkennungen folgten 2019/20 und 2021/22. Bei den Aeronauten gehören unter anderem Hochschulen, Schulen, Stiftungen und Gestaltungsbüros wie das Studio Hergenhahn zum Netzwerk.</p><div class="actions">${localLink('#aeronauten/netzwerk','Partner der Aeronauten')}</div></details><details><summary>Private Gruppen</summary><p>Für alle Altersgruppen sind eigene Formate möglich. Werkzeug und Material werden gestellt. Die Kosten umfassen Betreuung und Material. Neben dem Hangar kommt in der kalten Jahreszeit das Grüne Klassenzimmer infrage. Ob das Tower Café die Verpflegung übernehmen kann, bitte vorab klären.</p></details>
 <details><summary>Fortbildungen</summary><p>Lehrkräfte und Interessierte, die ein- bis zweimal im Jahr selbst eine Gruppe anleiten möchten, erproben einen Werkstattkoffer, bauen die Modelle und üben eigene Versuche. Kontakt für Fortbildungen · info@u-x.de</p></details>
 </div>
 <p>Für die Anmeldung bitte Vor- und Nachname, E-Mail, Thema, Wunschtag, Uhrzeit, Klassenstufe und Gruppengröße angeben. Eine Telefonnummer ist optional.</p><p>Projektleitung · Christoph Blum und Till Hergenhahn<br><a class="under" href="mailto:anmeldung@aeronauten.org">anmeldung@aeronauten.org</a></p>
 <div class="actions"><a href="#aeronauten/anfrage" class="pill">Besuch anfragen</a><a class="under" href="#werkstattarchiv">Alle 38 Archivbeiträge</a>${localLink('#aeronauten/schulprogramm','Schulprogramm')}</div></div></section>`;
let selectedImage=0;
function currentGallery(){
 if(activeDetail)return activeDetail;
 return record(activeSite==='aeronauten'?'in0':activeSite==='aquanauten'?'in1':location.hash.split('/')[1]);
}
function showPicture(n,modal){
 const r=currentGallery();if(!r)return;
 const list=projectPhotos(r);
 selectedImage=((n%list.length)+list.length)%list.length;
 const photo=getPic(list[selectedImage]),title=describePhoto(r,selectedImage),count=slideCount(selectedImage,list.length);
 $('.big-photo img').src=photo;$('.big-photo img').alt=title;
 $('#slideTitle').textContent=title;$('#slideCount').textContent=count;
 document.querySelectorAll('[data-thumb]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===selectedImage)));
 if(!modal)return;
 if(!dialog.open){
  dialog.classList.add('viewer');
  openModal(`<h2 id="modalHeading">${r.title}</h2><img id="expanded" draggable="false" alt=""><div class="zoom-row">${stepButton(-1)}<div aria-live="polite" aria-atomic="true"><span id="sequence"></span> <span id="zoomTitle"></span></div>${stepButton(1)}</div>`);
 }
 $('#expanded').src=photo;$('#expanded').alt=title;$('#sequence').textContent=count;$('#zoomTitle').textContent=title;
}
function chooseFromGrid(n){
 showPicture(n,false);
 const frame=$('.frame'),hero=$('.big-photo');
 hero.focus({preventScroll:true});
 const bounds=frame.getBoundingClientRect();
 if(bounds.top<$('header').getBoundingClientRect().bottom||bounds.bottom>window.innerHeight)frame.scrollIntoView({block:'start'});
}
document.addEventListener('keydown',e=>{
 const expanded=dialog.open&&dialog.classList.contains('viewer');
 if(!expanded&&(dialog.open||!e.target.closest('.photo-view')))return;
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 const delta={ArrowLeft:-1,ArrowRight:1}[e.key];
 if(!delta&&!['Home','End'].includes(e.key))return;
 e.preventDefault();
 showPicture(delta?selectedImage+delta:e.key==='Home'?0:-1,expanded);
 if(!expanded&&e.target.closest('[data-thumb]'))document.querySelector('[data-thumb="'+selectedImage+'"]')?.focus();
});
let swipe=null,preventTapUntil=0;
document.addEventListener('touchstart',e=>{
 swipe=null;
 if(e.touches.length!==1||!e.target.closest('.big-photo,#expanded'))return;
 const t=e.touches[0];swipe={x:t.clientX,y:t.clientY};
},{passive:true});
document.addEventListener('touchcancel',()=>{swipe=null},{passive:true});
document.addEventListener('touchend',e=>{
 if(!swipe||!e.changedTouches.length)return;
 const t=e.changedTouches[0], dx=t.clientX-swipe.x, dy=t.clientY-swipe.y;swipe=null;
 if(Math.abs(dx)<42||Math.abs(dx)<Math.abs(dy)*1.5)return;
 preventTapUntil=Date.now()+450;
 showPicture(selectedImage+(dx<0?1:-1),dialog.open);
},{passive:true});

function updateFinder(q){
 if(current==='taetigkeiten'){$('#results').innerHTML=archiveResults(categoryKey(location.hash.split('/')[1]),q);archiveQuery=q}
 if(current==='partnerschaften'){$('#results').innerHTML=partnerList(q);partnersQuery=q}
 if(current==='werkstattarchiv'){$('#results').innerHTML=airResults(q);airQuery=q}
}
document.addEventListener('input',e=>{if(e.target.id==='find')updateFinder(e.target.value)});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.clear!==undefined){$('#find').value='';updateFinder('');$('#find').focus()}
 if(d.thumb!==undefined)chooseFromGrid(Number(d.thumb));
 if(d.photo&&Date.now()>preventTapUntil)showPicture(selectedImage,true);
 if(d.step)showPicture(selectedImage+Number(d.step),dialog.open);
 if(d.item)contact(null,record(d.item));
});
