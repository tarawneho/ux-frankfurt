// The organiser is explicit, never inferred from subject, medium or venue.
const cityAir='https://frankfurt.de/themen/arbeit-bildung-und-wissenschaft/bildung/bildungsangebote-fuer-schulen/wegweiser-bildungsangebote/umweltamt/umweltbildungsprogramm-entdecken-forschen-und-lernen---aeronauten-werkstatt';
const waterSchool='https://wdc2026.org/de/frames/aquanauten-werkstatt';
const waterOpen='https://wdc2026.org/de/events/aquanauten-werkstatt-in-den-fischerhallen-2';
const airHome='http://aeronauten.org/wordpress/';
const topics={
 aeronauten:[
 ['zeppelin','Zeppelin','Fliegen','Wie bleibt ein Luftschiff auf einer Höhe?','Eine leichte Hülle mit Helium trägt das Modell. Im Team stimmen wir Gewicht, Ruder und Gummibandantrieb aufeinander ab, bis das Luftschiff durch den Hangar schwebt.',2],
 ['rotorkran','Rotorkran','Wind und Energie','Wie hebt der Wind eine Last?','Wir falten und kleben einen Kran aus Karton. Am senkrechten Savoniusrotor testen wir, wie Wind aus verschiedenen Richtungen ein Seil aufwickelt. Welche Konstruktion hebt am meisten?',24],
 ['klimagase','Heiße Luft und Klimagase','Klima und Natur','Warum steigt ein Heißluftballon auf?','Was verändert sich, wenn Luft wärmer wird? Wir beobachten den Auftrieb am Ballonmodell und untersuchen, wie sich Wärme in der Atmosphäre verhält.',1],
 ['wasserrakete','Wasserrakete','Antrieb','Wie bringt Wasser eine Rakete zum Fliegen?','Wir bauen eine Wasserrakete und beobachten beim Start das Rückstoßprinzip. Wie lässt sich eine sichere, möglichst sanfte Landung erreichen?',36],
 ['propeller','Schneller Propeller','Antrieb','Wie weit fährt ein Auto mit Gummimotor?','Aus einem Schnittbogen entsteht ein Fahrzeug. Wir verändern die Form der Propellerblätter, ihre Anzahl und ihren Winkel und vergleichen die zurückgelegten Strecken.',37],
 ['luftschrauber','Luftschrauber','Fliegen','Wie trägt ein Rotor einen Hubschrauber?','Wir lassen einen kleinen Rotor aufsteigen. Wir verändern die Stellung der Flügel und prüfen, wann der Luftschrauber besonders ruhig fliegt.',0],
 ['bodengleiter','Bodengleiter','Fliegen','Was passiert kurz über dem Boden?','Wir vergleichen die Bewegung eines Modells direkt über einer Fläche und in größerer Höhe. Dabei erkunden wir den Bodeneffekt.',3],
 ['walk-along','Walk-along-Glider','Fliegen','Kann ein Flugzeug mit uns spazieren gehen?','Mit einer bewegten Fläche erzeugen wir vor uns aufsteigende Luft. Wir versuchen, einen leichten Gleiter in dieser Strömung zu halten.',27],
 ['startbahnsegler','Startbahnsegler','Wind und Energie','Wie segelt ein Fahrzeug auf drei Rädern?','Auf der Landebahn vergleichen wir ein flexibles Segel, ein Starrsegel und einen Flettnerrotor. Was bringt den besten Vortrieb?',18],
 ['raketenwagen','Raketenwagen','Antrieb','Wie beschleunigt ein Fahrzeug ohne Motor?','Bei einem Wagen mit Wassertank sorgt ein Strahl für den Rückstoß. Wir vergleichen die Reichweite unserer Modelle und beobachten, wie gut sie die Spur halten.',28],
 ['wind','Wind of Change','Wind und Energie','Wie wird Wind zu nutzbarer Energie?','Wir erproben, wie eine Luftströmung einen Rotor antreibt. Anschließend untersuchen wir, welche Rotorform die Bewegung besonders gut überträgt.',35],
 ['pflanzen','Pflanzen im Klimawandel','Klima und Natur','Wie kommen Pflanzen mit Veränderungen zurecht?','Wir untersuchen, wie sich Pflanzen ausbreiten. Was entscheidet darüber, ob ein Samen einen neuen, geeigneten Standort erreichen kann?',11],
 ['frosch','Vom Frosch zum Katapult','Bionik','Wie speichert ein Sprung Energie?','Wir nehmen den Sprung eines Frosches als Vorbild und vergleichen ihn mit dem Mechanismus eines kleinen Katapults. Wir testen, was die Sprungweite verändert.',19],
 ['schnabel','Vom Grünschnabel zum Kernbeißer','Bionik','Welches Werkzeug passt zu welcher Nahrung?','An unterschiedlichen Schnabelformen erforschen wir, wie Vögel Nahrung greifen oder aufbrechen. Wir vergleichen die Formen mit Werkzeugen und entwickeln eigene Lösungen.',14]
 ],
 aquanauten:[
 ['fischerhallen','Mit der Taschenlampe durch die Fischerhallen','Stadtgeschichte','Warum liegt Frankfurt am Fluss?','Auf einer Entdeckungstour durch die Hallen verfolgen wir den Weg von der Furt zur Brücke. Wir erkunden, wie Fischerei, Handel und Versorgung die Stadt am Main geprägt haben.',waterSchool],
 ['mainfische','Mainfische und verborgene Wasserwege','Flussökologie','Welche Wege nahmen die Fische in die Stadt?','Mit Kreide und Schablonen lassen wir Fische über die alten Kanäle vom Fluss in die Hallen wandern. Wir fragen, welche Lebensbedingungen sie im Main brauchen.',waterSchool],
 ['stroemung','Strömung und Versickerung','Experimente','Wo fließt Wasser schnell und wo versickert es?','Wir beobachten die Fließgeschwindigkeit und vergleichen Oberflächen. Auf welchem Untergrund sammelt sich das Wasser, und wo kann es im Boden verschwinden?',waterSchool],
 ['bruecken','Brücken bauen an der Alten Brücke','Stadtgeschichte','Wie viel trägt eine leichte Brücke?','Unter der Alten Brücke bauen wir eigene Modelle aus leichten Materialien. Wir testen unterschiedliche Formen und überprüfen, welche Konstruktionen einer Belastung standhalten.',waterOpen],
 ['wasserqualitaet','Wasserqualität und Filterung','Experimente','Was kann ein Filter zurückhalten?','Als Ergänzung zu einem Schulbesuch vergleichen wir Wasserproben vor und nach einem Filterversuch. Wir besprechen auch, welche Eigenschaften von Wasser sich mit dem Auge nicht beurteilen lassen.',waterSchool,'Ergänzungsmodul'],
 ['speicher','Wasserspeicher in der Stadt','Experimente','Wo bleibt das Regenwasser in Frankfurt?','Dieses zusätzliche Modul untersucht, wie die Stadt Regen aufnehmen und speichern kann. Wir vergleichen versiegelte und durchlässige Flächen und fragen, was das bei Hitze und Starkregen bedeutet.',waterSchool,'Ergänzungsmodul']
 ]
};
const offers=Object.entries(topics).flatMap(([site,rows])=>rows.map(([slug,title,group,q,detail,source,format])=>({site,slug,title,group,q,detail,source:typeof source==='number'?airArchive[source][1]:source,format:format||'Workshop'})));
// Entries document actual past dates. Enquiries are separate from registration.
const calendar={
 aeronauten:[
 ['2026-08-30','30. Aug.','11–16 Uhr','Wasserraketen-Flugtag','Familien · ab 5 Jahren','Auf dem Alten Flugplatz wurden von 11 bis 15 Uhr Raketen gebaut. Zwischen 12 und 16 Uhr starteten die Modelle. Pro Rakete kostete die Teilnahme 3 €. Die Familien brachten eine 1-Liter-PET-Normbrunnenflasche mit.','wasserrakete',airHome],
 ['2026-07-25','25.–26. Juli','Sa 11–16 Uhr · So 6–14 Uhr','Plastik hebt ab · Museo Aero Solar','Sommerwerkstatt · re\\plastik','Zum Abschluss der Sommerwerkstatt brachten Familien alte Tüten und Folien in den Hangar. Beim gemeinsamen Bau wuchs eine fliegende Skulptur aus wiederverwendetem Kunststoff.',null,'https://wdc2026.org/de/frames/re-plastik'],
 ['2026-07-18','18.–19. Juli','jeweils 11–16 Uhr','Plastik anders','Sommerwerkstatt · re\\plastik','Beim dritten Wochenende erprobten die Familien Möglichkeiten, wie sich im Alltag Kunststoff einsparen lässt, vom Reparieren und Tauschen bis zum Einkauf ohne Verpackung.',null,airHome],
 ['2026-07-11','11.–12. Juli','jeweils 11–16 Uhr','Plastikwaage','Sommerwerkstatt · re\\plastik','Die Teilnehmenden bauten eine Balkenwaage für zu Hause. Damit konnten sie eine Woche lang wiegen, wie viele Verpackungen sie tatsächlich verbrauchen.',null,airHome],
 ['2026-07-04','4.–5. Juli','jeweils 11–16 Uhr','Plastikträume','Sommerwerkstatt · re\\plastik','Beim Auftakt führte ein Mitmachparcours vom Rohstoff Erdöl bis zur entsorgten Verpackung. Kinder und Jugendliche machten einen Plastikführerschein und untersuchten die Grenzen des Recyclings.',null,airHome]
 ],
 aquanauten:[
 ['2026-06-14','14. Juni','15–18 Uhr','Offene Werkstatt an der Alten Brücke','Öffentlich · Off the Wall','Bei der zweiten Öffnung der Fischerhallen konnten Besucherinnen und Besucher die alten Wasserwege nachzeichnen und eigene Brückenmodelle bauen. Die Teilnahme war kostenlos und ohne Anmeldung möglich.','bruecken',waterOpen],
 ['2026-06-12','12. Juni','10–13 Uhr','Offene Werkstatt in den Fischerhallen','Öffentlich · Off the Wall','Junge Menschen erkundeten die historischen Hallen unter der Alten Brücke. Zeichnungen zeigten, wo einst Schiffe und Fische ihren Weg in die Stadt fanden.','mainfische','https://wdc2026.org/de/events/offene-werkstatt-in-den-fischerhallen'],
 ['2026-06-03','3. Juni','Schultermin','Wie fließt und versickert Wasser?','Holzhausenschule','Beim zweiten Besuch untersuchten die Schülerinnen und Schüler Fließgeschwindigkeit und Versickerung. Sie verglichen, was auf unterschiedlichen Oberflächen mit dem Wasser passiert.','stroemung',waterSchool],
 ['2026-05-26','26. Mai','Schultermin','Von der Furt zur Stadt','Holzhausenschule · 2. Klasse','Eine zweite Klasse erkundete mit Taschenlampen die Fischerhallen. Gemeinsam untersuchte die Gruppe den Zusammenhang zwischen der Alten Brücke, der Entwicklung Frankfurts und der Versorgung mit Lebensmitteln.','fischerhallen',waterSchool]
 ]
};
const eventRows=Object.entries(calendar).flatMap(([site,rows])=>rows.map(([date,day,time,title,audience,text,topic,url])=>({site,date,day,time,title,audience,text,topic,url}))).sort((a,b)=>b.date.localeCompare(a.date));
