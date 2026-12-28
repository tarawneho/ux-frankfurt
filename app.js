const $=q=>document.querySelector(q);
const shapes={
  wind:'<path d="M2 8h11a3 3 0 1 0-3-3M1 12h19a3 3 0 1 0-3-3M3 16h10a3 3 0 1 1-3 3"/>',
  wave:'<path d="M1 6q2.75 3 5.5 0t5.5 0t5.5 0t5.5 0M1 12q2.75 3 5.5 0t5.5 0t5.5 0t5.5 0M1 18q2.75 3 5.5 0t5.5 0t5.5 0t5.5 0"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  compass:'<circle cx="12" cy="12" r="10"/><path d="m16.7 7.3-3 6.4-6.4 3 3-6.4Z"/>',
  plus:'<path d="M4 12h16M12 4v16"/>'
};
const icon=k=>`<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${shapes[k]}</svg>`;
$('.air-icon').innerHTML=icon('wind');
$('.water-icon').innerHTML=icon('wave');
const projects={
  aeronauten:{name:'Aeronauten',element:'Luft',icon:'wind',place:'Alter Flugplatz',location:'Alter Flugplatz, Bonames',address:'Kleiner Hangar · Am Burghof 55, 60437 Frankfurt am Main',photo:'hangar',cover:'in0p0',feature:'in0p2',
  directions:'Von der Station Kalbach (U2, U9 oder S6) geht ihr gut zehn Minuten die Straße Am Burghof entlang. Der Hangar liegt rechts. Mit dem Rad erreicht ihr ihn vom GrünGürtel-Radrundweg über die Nidda hinter der Landebahn und dem Tower Café. Mit dem Auto folgt ihr der Beschilderung zum Parkplatz links der Straße. Bitte achtet auf den Fuß- und Radverkehr.',
  intro:'Was hält ein Luftschiff in der Schwebe? Im alten Hubschrauberhangar bauen wir Flugobjekte und testen, wie wenig Material sie zum Fliegen brauchen.',
  history:'Seit 2004 erforschen wir am Alten Flugplatz die Luft. Die Werkstatt entstand gemeinsam mit dem Frankfurter Umweltamt. Hier schauen sich Kinder, Jugendliche und Erwachsene Tricks aus der Natur ab und setzen sie in eigene Modelle um.'},
  aquanauten:{name:'Aquanauten',element:'Wasser',icon:'wave',place:'Fischerhallen',location:'Fischerhallen, Alte Brücke',address:'Mainkai · Alte Brücke, Frankfurt-Innenstadt',photo:'hallen',cover:'in1p2',feature:'in1p1',
  directions:'Die historischen Fischerhallen liegen am nördlichen Mainufer direkt an der Alten Brücke. Vom Mainkai führt eine breite Treppe hinunter zum Fluss und zu den Hallen.',
  intro:'Wer lebt im Main? Wie hat der Fluss Frankfurt geprägt? In den Fischerhallen erkunden wir das Wasser direkt an der Alten Brücke.',
  history:'2011 gründeten wir die Werkstatt mit dem Grünflächenamt Frankfurt am Niederräder Mainufer. 2026 zogen wir mit Unterstützung des Dezernats Mobilität in die Fischerhallen um. Hier erforschen Kinder, Jugendliche und Erwachsene Artenvielfalt, Bionik und den nachhaltigen Umgang mit Wasser.'}
};
const keys=Object.keys(projects);
const label=p=>`<span class="label">${icon(p.icon)}${p.element}</span>`;
const rays='<svg viewBox="0 0 54 46" class="rays" aria-hidden="true"><path fill="currentColor" d="M3 26 9 0l6 2-8 25ZM16 30 39 5l5 5-25 23ZM24 39l29-6 1 7-30 3Z"/></svg>';
function card(key){
 const p=projects[key];
 return `<a class="project-card ${key}" href="#${key}">
 <div class="card-image">${pic(p.feature)}</div>
 <div>${label(p)}<h3>${p.name}-Werkstatt</h3><span class="loc">${icon('pin')}${p.location}</span><span class="round-link">${arrowIcon}</span></div></a>`;
}
const choices=()=>`<section class="wrap section" id="werkstaetten"><h2>Unsere Werkstätten${rays}</h2><div class="grid">${keys.map(card).join('')}</div></section>`;
function home(){
 return `<section class="cover-story"><img class="cover-image" src="${typeof illustrations==='undefined'?'museo.jpg':illustrations.museo}" fetchpriority="high" alt="Das Museo Aero Solar aus bunten Kunststofffolien füllt sich vor dem Hangar mit Luft.">
 <div class="wrap"><div class="copy">
 <h1>Umwelt<br><span>begreifen.<svg viewBox="0 0 500 36" preserveAspectRatio="none" aria-hidden="true"><path fill="#ffdb00" d="M1 21Q188 -8 492 6l-9 5 17 2-6 6Q285 13 12 35l3-6-12 1 8-5Z"/></svg></span></h1>
 <p>Wie fliegt ein Luftschiff? Was lebt im Main? In unseren Frankfurter Werkstätten erforschen Kinder, Jugendliche und Erwachsene ihre Umwelt.</p>
 <a href="#workshops" class="pill">${icon('compass')}Workshops entdecken</a>
 </div><a class="photo-source" href="#projekt/ve3">Museo Aero Solar ${arrowIcon}</a></div></section>${choices()}${frontArchive()}
 <section class="wrap about"><h2>Wer steckt hinter U-X?</h2><div><p>1994 gründeten Absolventinnen und Absolventen der Hochschule für Gestaltung Offenbach das Umwelt-Exploratorium. Bis heute verbinden wir Umweltbildung mit Gestaltung und Kunst.</p><a class="under" href="#verein">Mehr über den Verein</a></div></section>`;
}
const back='<a class="under back" href="#start">U-X Startseite</a>';
const coursePath=o=>'#'+o.site+'/workshops/'+o.slug;
const courseLabel=o=>o.format==='Ergänzungsmodul'?'Modul anfragen':'Workshop anfragen';
function listing(key='',local=false){
 return offers.filter(o=>!key||o.site===key).map(o=>{
 const p=projects[o.site],i=archiveId(o),photo=i>=0?photoSet(i)[0]:aquaticText[offers.filter(x=>x.site===o.site).indexOf(o)].at(-1)[0];
 return `<a class="offer course story-row ${o.site}" href="${coursePath(o)}" id="thema-${o.slug}" data-group="${o.group}">
 ${pic(photo||p.photo)}<div><span class="story-kicker">${local?o.group:p.name}${o.format==='Ergänzungsmodul'?' · Ergänzungsmodul':''}</span><h3>${o.title}</h3></div><span class="story-question">${o.q}</span><span class="open">${arrowIcon}</span></a>`;
 }).join('');
}
function localWorkshops(k){
 const air=k==='aeronauten',p=projects[k],rows=offers.filter(o=>o.site===k),groups=[...new Set(rows.map(o=>o.group))];
 return `<section class="local-program ${k}" id="workshops">
 <div class="program-title"><div><span class="label">${icon(p.icon)} ${p.name} · ${p.place}</span><h2>Workshops</h2></div>
 <div><p>${air?'Vom ersten Gleitflug bis zum eigenen Windkraftmodell. Für Schulklassen und Gruppen wählen wir aus 14 Themen das passende Experiment für euer Alter aus.':'Wie wurde aus einer Furt eine Stadt? Was lebt im Main? Vier Themen aus den Fischerhallen und zwei ergänzende Module geben euch Ideen für den Besuch. Welche davon für eure Gruppe möglich sind, klären wir auf Anfrage.'}</p>
 <div class="actions"><a href="#${k}/angebote" class="under">${air?'Altersgruppen und Anmeldung':'Besuch in den Fischerhallen'}</a>${localLink('#'+k+'/schulprogramm','Schulprogramm')}${air?localLink('#werkstattarchiv','Werkstattarchiv'):localLink('#aquanauten/netzwerk','Projektpartner')}</div></div></div>
 <div class="filters" role="group" aria-label="Workshops nach Thema filtern">${['',...groups].map(g=>`<button class="pill ${g?'outline':''}" data-topic="${g}" aria-pressed="${!g}">${g||'Alle'} · ${rows.filter(o=>!g||o.group===g).length}</button>`).join('')}</div>
 <div class="course-list">${listing(k,true)}</div>
 <div class="actions after"><button class="under" data-contact="group">Gruppe anfragen</button><a class="under" href="#${k}/veranstaltungen">Zu den Veranstaltungen ↓</a></div>
 </section>`;
}
function filterCourses(value){
 document.querySelectorAll('#workshops [data-topic]').forEach(b=>{
 const chosen=b.dataset.topic===value;
 b.setAttribute('aria-pressed',String(chosen));b.classList.toggle('outline',!chosen);
 });
 document.querySelectorAll('#workshops [data-group]').forEach(d=>{d.hidden=!!value&&d.dataset.group!==value});
}
function datedEntry(e){
 const topic=offers.find(o=>o.site===e.site&&o.slug===e.topic);
 return `<article class="event" id="termin-${e.date}" data-owner="${e.site}"><div class="stamp"><time datetime="${e.date}">${e.day}</time><span>${e.time}</span></div>
 <div><span class="kind">${e.audience}</span><h3><a href="${eventPath(e)}">${e.title}</a></h3></div><div><p>${e.text}</p><div class="actions">${topic?`<a class="under" href="${coursePath(topic)}">Zum Workshop</a>`:''}${localLink(eventPath(e),"Zum Rückblick →")}</div></div></article>`;
}
function localCalendar(k){
 const p=projects[k],air=k==='aeronauten',rows=eventRows.filter(e=>e.site===k);
 const dates=rows.map((e,i)=>(!air&&e.time==='Schultermin'&&rows[i-1]?.time!==e.time?'<h3 class="school-heading">Schulbesuche</h3>':'')+datedEntry(e)).join('');
 return `<section id="veranstaltungen" class="local-program dates ${k}"><div class="program-title">
 <div><span class="label">${icon(p.icon)}${p.name} · Rückblick 2026</span><h2>Veranstaltungen</h2></div>
 <div><p>${air?'Vier Wochenenden lang wurde der Hangar zum Labor für Kunststoff und Recycling. Die Sommerwerkstatt war kostenlos und ohne Voranmeldung zugänglich. Kinder unter 14 Jahren kamen in Begleitung eines Erwachsenen. Im August folgte der Wasserraketen-Flugtag.':'Im Juni öffneten die Fischerhallen an zwei Tagen für die Öffentlichkeit. Hier findet ihr auch die beiden Besuche der Holzhausenschule im Mai und Juni.'}</p><div class="actions"><button class="under" data-contact="dates">Neue Termine erfragen</button><a class="under" href="#${k}/ort">${p.place} · Anfahrt</a></div></div></div>
 ${air?'':'<h3 class="school-heading">Offene Werkstätten</h3>'}${dates}
 ${air?`<div class="past"><h3>Aus der Geschichte der Aeronauten</h3><p>Schon im September 2003 fand der erste große Raketenwettbewerb statt. Seitdem kamen viele weitere Aktionen auf dem Alten Flugplatz hinzu.</p>
 <div class="past-grid">${['ve0','ve1','ve3'].map(id=>{const r=record(id);return `<details><summary>${pic(id+'p0')}<span>${r.title} ${icon('plus')}</span></summary><p>${r.lead}</p><p>${r.body}</p>${localLink(id==="ve1"?"#aeronauten/veranstaltungen/2026-07-04":archivePath(id==="ve0"?10:30),"Zum Beitrag")}</details>`}).join('')}</div>
 <a class="under" href="#werkstattarchiv">Alle 38 Beiträge im Werkstattarchiv</a></div>`:''}
 </section>`;
}

function venue(k){
 const p=projects[k];
 return `<section id="ort-${k}" class="venue"><img src="${p.photo}.webp" alt="${p.place} in Frankfurt am Main"><div>
 <a href="#${k}" class="under">${p.name}-Werkstatt</a><h2>${p.place}</h2>
 <span class="loc">${icon('pin')}${p.address}</span><p>${p.directions}</p><p class="coordinates">${k==='aeronauten'?'50°10′41,7″ N · 8°39′29,3″ E':'50°06′34,0″ N · 8°41′14,7″ E'}</p><div class="actions">${localLink('#'+k+'/anfrage','Besuch anfragen')}${localLink('#'+k+'/workshops','Workshops')}</div>
 </div></section>`;
}
function project(k){
 const p=projects[k], air=k==='aeronauten', file=record(air?'in0':'in1');
 return `<section class="workshop-cover ${k}"><div class="wrap"><div class="copy">
 <a href="#start" class="under">Ein Projekt des Umwelt-Exploratoriums e.V.</a>
 <h1>${p.name}-<br>Werkstatt</h1><p>${p.intro}</p>
 <div class="actions"><a href="#${k}/workshops" class="pill">${icon(p.icon)} Workshops</a><a href="#${k}/veranstaltungen" class="under">Veranstaltungen</a></div></div>
 <a href="#${k}/galerie" class="photo-entry"><img src="${getPic(p.cover)}" fetchpriority="high" alt="${describePhoto(file,air?0:2)}"><span>Galerie · ${file.n} Fotos ${arrowIcon}</span></a>
 </div></section>
 <div class="wrap">
 ${localWorkshops(k)}${localCalendar(k)}
 <section id="werkstatt" class="local-intro"><h2>Die ${p.name}</h2><div><p>${p.history}</p>
 <p>${air?'In der Lernstation 1 im Frankfurter GrünGürtel verbinden wir Bionik und Ökologie. Wie lässt sich die Form eines Flügels auf ein selbst gebautes Flugobjekt übertragen?':'Wir betrachten den Main als Lebensraum, Verkehrsweg und Energiequelle. Am Ufer fragen wir, wie das Wasser die Stadt im Sommer kühlt und was die Tiere im Fluss zum Leben brauchen.'}</p></div></section>
 ${visit(k)}
 <section id="galerie" class="photo-section ${k}"><div class="gallery-head"><div><span class="label">${icon(p.icon)} ${p.name}-Werkstatt</span><h2>Galerie</h2></div><div><p>${air?'Im Hangar und auf dem Alten Flugplatz':'Aus der Geschichte der Aquanauten seit 2011'}</p><p class="local-credit">${file.n} Fotos · Umwelt-Exploratorium e.V.</p></div></div>${gallery(file)}</section>
 ${venue(k)}</div>`;
}
function pageShell(title,intro,body){
 return `<div class="wrap page">${back}<h1>${title}</h1><p class="lead">${intro}</p>${body}</div>`;
}
function workshops(filter){
 return pageShell('Workshops','Wählt ein Thema aus den beiden Werkstätten und fragt einen Termin für eure Gruppe an. Die Bauprojekte des Vereins findet ihr im U-X-Archiv.',
 `<div class="actions entry"><a href="#taetigkeiten/workshops" class="under">Alle acht U-X-Bauprojekte mit Fotos</a><a href="#werkstattarchiv" class="under">Aeronauten-Archiv</a></div><div class="filters" aria-label="Nach Werkstatt filtern">${['',...keys].map(k=>`<a class="pill ${filter===k?'':'outline'}" ${filter===k?'aria-current="true"':''} href="#workshops${k?'/'+k:''}">${k?icon(projects[k].icon)+projects[k].name:'Alle'}</a>`).join('')}</div>
 <div>${listing(filter)}</div><div class="about"><h2>Mit der Klasse oder privat?</h2><div><p>Für Schulen und Kitas planen wir den Besuch passend zur Altersgruppe. Auch für eine private Gruppe könnt ihr direkt bei uns anfragen. Nennt uns bitte eure Gruppengröße und den gewünschten Zeitraum.</p><button class="under" data-contact>Kontakt aufnehmen</button></div></div>`);
}
function association(){
 return pageShell('Der Verein','Das Umwelt-Exploratorium e.V. ist ein gemeinnütziger Verein in Frankfurt am Main. Seit 1994 bringen wir Menschen über gemeinsames Bauen, Beobachten und Experimentieren ins Gespräch.',
 `<div class="about"><h2>Vom Entwurf zum Experiment</h2><div><p>Unser Verein hat seine Wurzeln an der Hochschule für Gestaltung Offenbach. Deshalb beginnt ein Versuch bei uns oft mit einem Entwurf. Aus einem gefalteten Blatt wird zum Beispiel eine Brücke, deren Tragfähigkeit wir gemeinsam prüfen.</p>
 <p>Mit Schulen, Museen und städtischen Partnern entwickeln wir auch Mitmach-Exponate, Ausstellungen und Werkstattkoffer für den Unterricht.</p>
 <a class="under" href="#taetigkeiten">Tätigkeiten entdecken</a></div></div>
 <div class="about"><h2>Umwelt und Kultur</h2><div><p>Mit unserer Arbeit möchten wir Menschen dazu ermutigen, das eigene Lebensumfeld mitzugestalten. Fachleute aus unterschiedlichen Disziplinen begleiten die Gruppen. Welche Fragen wir vertiefen, hängt auch von den Erfahrungen der Teilnehmenden ab.</p><p>Wir untersuchen Klima, Boden, Wasser und Luft, biologische Vielfalt und Bioökonomie. Rohstoffknappheit, Abfallvermeidung, Recycling und erneuerbare Energien beschäftigen uns ebenso wie die Ursachen und Folgen von Flucht.</p><div class="actions"><a href="#taetigkeiten" class="under">Unsere Tätigkeiten</a><a href="#partnerschaften" class="under">Unsere Partnerschaften</a></div></div></div>
 <div class="about"><h2>Fördermitglied werden</h2><div><p>Mit einem Jahresbeitrag ab 50 € unterstützt ihr unsere Projekte ohne Verpflichtung zur aktiven Mitarbeit. Wir informieren euch per E-Mail über öffentliche Veranstaltungen und schicken euch einen Jahresrückblick. Die Mitgliedschaft beginnt mit Eingang des ausgefüllten und unterschriebenen Vertrags.</p><p><a class="under" href="mailto:info@u-x.de?subject=Mitgliedsvertrag%20anfordern">Mitgliedsvertrag anfordern</a></p></div></div><div class="about"><h2>Geschäftsstelle</h2><div><p>Umwelt-Exploratorium e.V.<br>Mörfelder Landstraße 70 H<br>60598 Frankfurt am Main<br>069 219 295 51 · info@u-x.de</p><p>Vorstand · Susanne Schiffke, Stefan Majer und Uwe Tischer<br>Amtsgericht Frankfurt am Main · 73 VR 10365<br>Inhaltlich verantwortlich · Till Hergenhahn</p><button class="pill" data-contact>Verein kontaktieren</button></div></div></div>`)+choices();
}
const main=$('main'),nav=$('nav'),burger=$('#burger'),dialog=$('dialog');
const logo=$('.logo'),footLinks=$('footer .footrow'),office=$('footer .office'),footLabel=$('footer .small span');
const hub={nav:nav.innerHTML,logo:logo.innerHTML,foot:footLinks.innerHTML,office:office.innerHTML,label:footLabel.innerHTML};
let activeSite='start';
function siteFor(route){return route==='werkstattarchiv'?'aeronauten':keys.includes(route)?route:'start'}
function setSite(site){
 if(activeSite===site)return;
 activeSite=site;
 const isHub=site==='start',p=projects[site],air=site==='aeronauten';
 const other=air?'aquanauten':'aeronauten', title=isHub?'U-X · Umwelt-Exploratorium e.V.':p.name+'-Werkstatt';
 logo.setAttribute('href','#'+site);
 logo.setAttribute('aria-label',title+' – Startseite');
 nav.setAttribute('aria-label',title+' · Hauptmenü');
 $('header').setAttribute('data-site',site);
 $('footer').setAttribute('data-site',site);
 if(isHub){
  logo.innerHTML=hub.logo;nav.innerHTML=hub.nav;footLinks.innerHTML=hub.foot;office.innerHTML=hub.office;footLabel.innerHTML=hub.label;
  return;
 }
 logo.innerHTML=`${hub.logo}<span class="project-sign ${site}">${p.name}-Werkstatt</span>`;
 const localLinks=`<a href="#${site}/workshops">Workshops</a><a href="#${site}/veranstaltungen">Veranstaltungen</a><a href="#${site}/werkstatt">Die Werkstatt</a><a href="#${site}/galerie">Galerie</a><a href="#${site}/ort">Anfahrt</a>`;
 nav.innerHTML=localLinks+'<a class="to-hub" href="#start">Zum U-X</a>';
 footLinks.innerHTML=`<a class="local-name" href="#${site}">${title}</a>${localLinks}<button data-contact>Kontakt</button>`;
 office.innerHTML=`<span>${p.address}</span><a href="mailto:${air?'anmeldung@aeronauten.org':'info@u-x.de'}">${air?'anmeldung@aeronauten.org':'info@u-x.de'}</a><div class="network"><a href="#start">U-X · Umwelt-Exploratorium e.V.</a><a href="#${other}">Zur ${projects[other].name}-Werkstatt</a></div>`;
 footLabel.textContent='Website-Entwurf · '+title;
}

function closeMenus(){
 nav.classList.remove('show');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Menü öffnen');if(activeSite==='start'){$('#werkmenu').hidden=true;$('#toggle').setAttribute('aria-expanded','false')}
}
burger.onclick=()=>{const show=!nav.classList.contains('show');closeMenus();if(show){nav.classList.add('show');burger.setAttribute('aria-expanded','true');burger.setAttribute('aria-label','Menü schließen')}};
nav.addEventListener('click',e=>{if(!e.target.closest('#toggle'))return;const menu=$('#werkmenu'),toggle=$('#toggle');menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden))});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open){const target=nav.classList.contains('show')?burger:activeSite==='start'&&!$('#werkmenu').hidden?$('#toggle'):null;closeMenus();target?.focus()}});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))closeMenus()});
let current='',activeDetail=null,subpage='';
function render(){
 closeMenus();dialog.close();dialog.classList.remove('viewer');
 let [k,part,entry]=location.hash.slice(1).split('/');
 if(k==='inhalt'){main.focus();return}
 let r=k==='projekt'?record(part):null;
 if(![...keys,'verein','workshops','standorte','partnerschaften','taetigkeiten','projekt','werkstattarchiv','datenschutz','impressum'].includes(k)||(k==='projekt'&&!r))k='start';
 setSite(siteFor(k));
 const prefix=activeSite==='start'?'#':'#'+activeSite+'/';
 $('#imprint').setAttribute('href',prefix+'impressum');$('#privacy').setAttribute('href',prefix+'datenschutz');
 activeDetail=getDetail(k,part,entry);
 const extra=information(k,part)||(k==='impressum'||k==='datenschutz'?`<div class="wrap page school">${back}${legalBody(k)}</div>`:'');
 const special=!!(activeDetail||extra);
 const c=categoryKey(part);
 const title=keys.includes(k)?projects[k].name+'-Werkstatt':({start:'Umwelt-Exploratorium e.V.',verein:'Der Verein',workshops:'Workshops',standorte:'Standorte',partnerschaften:'Partnerschaften',taetigkeiten:c?sections[c][1]:'Tätigkeiten',projekt:r?.title,werkstattarchiv:'Werkstattarchiv'})[k];
 document.title=(activeDetail?activeDetail.title+' · ':'')+(keys.includes(k)&&['workshops','veranstaltungen'].includes(part)?(part==='workshops'?'Workshops':'Veranstaltungen')+' · ':'')+title+(activeSite==='start'?' · U-X Frankfurt':k==='werkstattarchiv'?' · Aeronauten-Werkstatt':' · Frankfurt am Main');
 if(extra)document.title=extra.match(/<h1>(.*?)<\/h1>/)?.[1]+' · '+(projects[k]?.name||'U-X');
 if(k==='partnerschaften'&&part)partnersQuery='';
 if(k==='taetigkeiten'&&current!=='taetigkeiten'&&current!=='projekt')archiveQuery='';
 if(k==='taetigkeiten'&&current==='projekt'&&c&&c!==lastCategory)archiveQuery='';
 if(k==='taetigkeiten')lastCategory=c;
 if(current!==k||!keys.includes(k)||special||subpage){
  selectedImage=0;
  main.innerHTML=activeDetail?detailPage(activeDetail):extra|| (keys.includes(k)?project(k):k==='verein'?association():k==='workshops'?workshops(keys.includes(part)?part:''):k==='standorte'?pageShell('Standorte','Vom Alten Flugplatz bis zum Main. Hier findet ihr unsere beiden Werkstätten in Frankfurt.',keys.map(venue).join('')):k==='partnerschaften'?partnersPage():k==='projekt'?dossier(r):k==='taetigkeiten'?archive(c):k==='werkstattarchiv'?aeronautenArchive():home());
 }
 subpage=special;current=k;
 if(['taetigkeiten','partnerschaften','werkstattarchiv'].includes(k))$('#find').value=k==='taetigkeiten'?archiveQuery:k==='partnerschaften'?partnersQuery:airQuery;
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash===(activeSite==='start'?'#'+(k==='projekt'?'taetigkeiten':k):location.hash.split('/').slice(0,2).join('/')))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});

 if(special){main.focus({preventScroll:true});window.scrollTo(0,0);return}
 let target=keys.includes(k)?(part==='ort'?$('#ort-'+k):['angebote','galerie','werkstatt','workshops','veranstaltungen'].includes(part)?$('#'+part):null):null;
 if(keys.includes(k)&&part==='workshops')filterCourses('');
 if(k==='partnerschaften'&&part&&/^(gruppe-[0-4]|[0-4]-[0-9]{1,2})$/.test(part)){
 target=$('#'+(part.startsWith('gruppe')?part:'partner-'+part));target?.classList.add('spotlight')}
 if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView()}
 else{main.focus({preventScroll:true});window.scrollTo(0,0)}
}
let lastCategory;
dialog.addEventListener('close',()=>{if(!dialog.open){dialog.classList.remove('viewer');$('#modal').innerHTML=''}});
function openModal(html){
 $('#modal').innerHTML=html;dialog.showModal();
}
function contact(i,item=null,intent=''){
 const offer=i!=null?offers[Number(i)]:null;
 const projectKey=item?.site||offer?.site||(activeSite!=='start'?activeSite:current==='workshops'?location.hash.split('/')[1]:'');
 const p=keys.includes(projectKey)?projects[projectKey]:null;
 const email=projectKey==='aeronauten'?'anmeldung@aeronauten.org':'info@u-x.de';
 const request=intent==='dates'?'Neue Veranstaltungen':intent==='group'?'Gruppenbesuch':'';
 const subject=request&&p?request+' · '+p.name+'-Werkstatt':item?'Anfrage · '+item.title:offer?'Anfrage · '+p.name+' · '+offer.title:p?'Anfrage · '+p.name+'-Werkstatt':'Anfrage an das Umwelt-Exploratorium';
 const body=intent==='dates'&&p?'Hallo '+p.name+'-Team,\n\nwann finden die nächsten öffentlichen Veranstaltungen bei euch statt? Was müssen wir für die Teilnahme beachten?\n\nViele Grüße\n':intent==='group'&&p?'Hallo '+p.name+'-Team,\n\nwir möchten euch als Gruppe besuchen. Welche Themen und Termine passen zu uns?\n\nGruppengröße und Alter: \nEinrichtung: \nWunschzeitraum: \n\nViele Grüße\n':item?'Hallo U-X-Team,\n\nwir interessieren uns für „'+item.title+'“. Welche Möglichkeiten gibt es für unsere Gruppe?\n\nGruppengröße und Alter: \nWunschzeitraum: \n\nViele Grüße\n':'Hallo U-X-Team,\n\n'+(offer?'wir interessieren uns für das Thema „'+offer.title+'“ in der '+p.name+'-Werkstatt.\n\nGruppengröße und Alter: \nWunschzeitraum: \nEinrichtung oder private Gruppe: \n\nWelche Termine und Kosten kommen für uns infrage?\n\nViele Grüße\n':'');
 openModal(`<h2 id="modalHeading">${request||(item?'Projekt anfragen':offer?courseLabel(offer):'Kontakt')}</h2><p><strong>${item?item.title+'<br>':offer?offer.title+'<br>':''}${p?p.name+'-Werkstatt':'Umwelt-Exploratorium e.V.'}</strong><br>${p?p.location:'Geschäftsstelle<br>Mörfelder Landstr. 70H<br>60598 Frankfurt am Main'}</p>
 <p>${email}<br>U-X-Geschäftsstelle · 069 219 295 51</p><p>Die Anfrage öffnet sich als Entwurf in eurem E-Mail-Programm. Ihr könnt sie dort ergänzen und selbst versenden.</p><div class="actions"><a class="pill" href="mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(p?body.replace('Hallo U-X-Team','Hallo '+p.name+'-Team'):body)}">E-Mail verfassen</a><button class="under" id="copyMail">Adresse kopieren</button></div>`);
 $('#copyMail').onclick=async e=>{try{await navigator.clipboard.writeText(email);e.target.textContent='Kopiert!'}catch{e.target.outerHTML='<input aria-label="Adresse zum Kopieren" readonly value="'+email+'">';$('#modal input').select()}};
}
$('#credits').onclick=()=>openModal(`<h2 id="modalHeading">Bildnachweise</h2><p>Wortmarke, Standorte, Museo Aero Solar und Projektbilder · Umwelt-Exploratorium e.V.</p><p>Werkstattarchiv · Aeronauten-Werkstatt, 38 Beiträge mit 189 Aufnahmen und Abbildungen. Die Projektfotos der Aquanauten zeigen unterschiedliche Jahre und Standorte.</p><p>Fördergrafik · World Design Capital Frankfurt RheinMain 2026</p><p>Schrift · Raleway Black, SIL Open Font License 1.1.</p>`);
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
document.addEventListener('click',e=>{
 const a=e.target.closest('a'),btn=e.target.closest('[data-contact],[data-offer]');
 if(!e.target.closest('nav,#burger')||a)closeMenus();
 const topicButton=e.target.closest('button[data-topic]');
 if(topicButton)filterCourses(topicButton.dataset.topic);
 const archiveButton=e.target.closest('button[data-archive-topic]');
 if(archiveButton)contact(null,{site:'aeronauten',title:airArchive[Number(archiveButton.dataset.archiveTopic)][0]});
 if(btn)contact(btn.dataset.offer,null,btn.dataset.contact);
 if(a&&a.hash==='#inhalt'){e.preventDefault();main.focus();return}
 if(a&&a.hash&&a.hash===location.hash){e.preventDefault();render()}
});
window.addEventListener('hashchange',render);
render();
