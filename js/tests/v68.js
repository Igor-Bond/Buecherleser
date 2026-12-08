import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v68', title: 'Variante 8', about: 'Stadtwerke online · Hilfe im Haushalt · Apotheken-Notdienst, Urlaubsanträge, Wochenmarkt zieht um · Rückgabe und Umtausch · Bitte um einen neuen Termin beim Amt',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>stadtwerke-ahrenshagen.example – Übersicht</h3>
<p><b>Strom & Gas</b> Tarife vergleichen · Neu anmelden · Anbieter wechseln · Ökostrom</p>
<p><b>Wasser & Abwasser</b> Wasserqualität und Härtegrad · Hausanschluss beantragen · Rohrbruch melden</p>
<p><b>Fernwärme</b> Versorgungsgebiet · Anschluss für Hausbesitzer · Preise</p>
<p><b>Mein Kundenkonto</b> Zählerstand eingeben · Rechnungen ansehen · Bankverbindung ändern · monatlichen Abschlag ändern*<br>* Online nur für Strom und Gas. Für Wasser und Fernwärme nutzen Sie bitte das Formular unter „Kontakt & Formulare“.</p>
<p><b>Umzug</b> Einzug und Auszug melden · Vertrag mitnehmen oder beenden · Schlussrechnung</p>
<p><b>Energie sparen</b> Beratung bei Ihnen zu Hause · Strommessgerät kostenlos leihen · Förderprogramme · Tipps</p>
<p><b>Störungen & Notfälle</b> Stromausfall · Gasgeruch · Straßenbeleuchtung defekt · aktuelle Meldungen</p>
<p><b>Bus & Bahn</b> Fahrplan · Tickets und Abos · Fundsachen · Umleitungen</p>
<p><b>Bäder</b> Hallenbad · Freibad · Öffnungszeiten und Preise · Schwimmkurse</p>
<p><b>Kontakt & Formulare</b> Kundenzentrum · Rückruf vereinbaren · Lob und Beschwerde · Formulare zum Herunterladen</p></div>`,
      items: [
        { n: 1, q: 'Seit gestern Abend ist es vor Ihrem Haus dunkel, weil die Laterne an der Straße nicht mehr brennt. In Ihrer Wohnung funktioniert alles. Sie möchten das den Stadtwerken mitteilen.', opts: ['Störungen & Notfälle', 'Strom & Gas', 'andere Rubrik'], a: 0 },
        { n: 2, q: 'Sie ziehen am Monatsende in eine andere Stadt. Sie wollen wissen, wie Sie Ihren Stromvertrag beenden und wann Sie die letzte Abrechnung bekommen.', opts: ['Strom & Gas', 'Mein Kundenkonto', 'andere Rubrik'], a: 2 },
        { n: 3, q: 'Ihre letzte Stromrechnung war sehr hoch. Sie möchten selbst herausfinden, welches Ihrer Geräte am meisten verbraucht, wollen dafür aber nichts kaufen.', opts: ['Energie sparen', 'Strom & Gas', 'andere Rubrik'], a: 0 },
        { n: 4, q: 'Sie zahlen jeden Monat 60 Euro für Wasser. Seit Ihre Kinder ausgezogen sind, verbrauchen Sie viel weniger und möchten den monatlichen Betrag senken lassen.', opts: ['Mein Kundenkonto', 'Kontakt & Formulare', 'andere Rubrik'], a: 1 },
        { n: 5, q: 'Ihre Tochter hat heute Morgen in der Linie 4 ihren Turnbeutel liegen lassen. Sie möchten nachfragen, ob er abgegeben wurde.', opts: ['Kontakt & Formulare', 'Störungen & Notfälle', 'andere Rubrik'], a: 2 },
      ],
    }], { instr: 'Sie lesen eine Seite im Internet. Lesen Sie die Aufgaben 1–5 und die Übersicht. Wo finden Sie etwas Passendes? Wählen Sie a, b oder c.', ru: 'Прочитайте обзор сайта и выберите подходящую рубрику.' }),
    part(2, [{
      html: [
        ad('a', 'Fensterreinigung Glanzwerk', 'Für Wohnungen und Einfamilienhäuser, Rahmen inklusive. Termine Mo–Sa, meist innerhalb von 3 Tagen. Ab 4 € pro Fenster, Anfahrt im Stadtgebiet frei. Tel. 0151 555 03 12'),
        ad('b', 'Fensterputzer Kolbe', 'Büros, Praxen und Schaufenster, Rahmen inklusive. Nur feste Verträge (wöchentlich oder monatlich). Keine Privathaushalte. Tel. 0151 555 03 25'),
        ad('c', 'Haushaltshilfe Viktoria', 'Putzt, wäscht und bügelt regelmäßig in Privathaushalten. Mo–Fr nur vormittags, mind. 3 Std. pro Einsatz. 17 €/Std., angemeldet und mit Rechnung. Tel. 0151 555 03 38'),
        ad('d', 'Putzhilfe sucht feste Stelle', 'Erfahrene Frau putzt 1–2-mal pro Woche Ihre Wohnung, nachmittags ab 15 Uhr oder samstags. 14 €/Std., Barzahlung. Kein Bügeln, keine Fenster. Tel. 0151 555 03 41'),
        ad('e', 'Reinigungsdienst Blitzblank', 'Endreinigung bei Auszug, inkl. Fenster und Backofen, zum Festpreis. Auch samstags und sonntags. Termine frühestens 2 Wochen nach Ihrer Anfrage. Tel. 0151 555 03 56'),
        ad('f', 'Bügelservice Dampfwolke', 'Sie bringen uns Ihre saubere Wäsche, nach 48 Std. ist sie fertig. Hemd oder Bluse 1,80 €. Abholung und Lieferung erst ab 20 Teilen. Tel. 0151 555 03 69'),
        ad('g', 'Teppich- und Polsterreinigung Sauberland', 'Wir reinigen Sofas, Matratzen und Teppichböden bei Ihnen zu Hause. Termine Mo–Sa. Preis nach Fläche, Angebot kostenlos. Tel. 0151 555 03 74'),
        ad('h', 'Entrümpelung Hartwig', 'Wir räumen Wohnungen, Keller und Dachböden leer. Anschließende Grundreinigung möglich – nur zusammen mit einer Entrümpelung. Auch am Wochenende. Tel. 0151 555 03 87'),
      ].join(''),
      items: [
        { n: 6, q: 'In drei Wochen geben Sie Ihre Mietwohnung zurück; sie muss dann komplett sauber sein, auch die Fenster. Ihre Möbel nehmen Sie alle selbst mit. Die Reinigungsfirma können Sie nur an einem Samstag oder Sonntag in die Wohnung lassen.', opts: AX, a: 4 },
        { n: 7, q: 'Ihre Mutter (82) schafft den Haushalt nicht mehr allein. Sie suchen jemanden, der jede Woche bei ihr sauber macht und sich auch um die Wäsche kümmert. Sie brauchen eine Rechnung, weil die Pflegekasse einen Teil der Kosten übernimmt.', opts: AX, a: 2 },
        { n: 8, q: 'Sie wohnen in einem Reihenhaus und bekommen am Wochenende Besuch. Heute ist Montag. Bis dahin sollen einmalig alle Fenster samt Rahmen geputzt werden; alles andere machen Sie selbst.', opts: AX, a: 0 },
        { n: 9, q: 'Sie brauchen für das Büro jede Woche fünf gebügelte Hemden. Waschen können Sie selbst, zum Bügeln fehlt Ihnen die Zeit. Eine fremde Person möchten Sie nicht in Ihrer Wohnung haben; die Hemden irgendwohin zu bringen, macht Ihnen nichts aus.', opts: AX, a: 5 },
        { n: 10, q: 'Sie arbeiten bis mittags und möchten zu Hause sein, wenn jemand bei Ihnen putzt. Sie suchen eine Hilfe, die einmal pro Woche die Wohnung sauber macht und dabei auch Ihre Blusen bügelt. Bezahlen möchten Sie bar.', opts: AX, a: 8 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Linden-Apotheke – Information zum Notdienst</h4><p>Außerhalb unserer Öffnungszeiten (Montag bis Freitag 8 bis 18.30 Uhr, Samstag 8 bis 13 Uhr) ist in Wellingen immer eine Apotheke für dringende Fälle geöffnet. Welche das ist, wechselt täglich. Die diensthabende Apotheke finden Sie auf dem Aushang an unserer Tür, in der Tageszeitung oder unter der kostenlosen Telefonnummer 0800 555 01 22.</p><p>Bitte beachten Sie: Zwischen 20 Uhr und 6 Uhr sowie an Sonn- und Feiertagen wird pro Einkauf eine gesetzliche Notdienstgebühr von 2,50 Euro erhoben. Sie müssen sie nicht selbst tragen, wenn der Arzt auf dem Rezept das Feld „noctu“ angekreuzt hat – dann übernimmt Ihre Krankenkasse den Betrag.</p><p>Während des Notdienstes bleibt die Tür aus Sicherheitsgründen geschlossen; klingeln Sie bitte, Sie werden am Fenster bedient. Der Notdienst ist für Medikamente gedacht, die nicht bis zum nächsten Werktag warten können. Kosmetik oder Babynahrung erhalten Sie in dieser Zeit nur, soweit sie dringend benötigt werden; eine ausführliche Beratung zu Pflegeprodukten ist dann nicht möglich.</p>`,
        items: [
          { n: 11, q: 'Wer an einem Samstag um 19 Uhr in der Notdienst-Apotheke Tabletten kauft, muss dafür 2,50 Euro zusätzlich bezahlen.', opts: RF, a: 1 },
          { n: 12, q: 'Frau Demir holt in der Nacht zum Dienstag ein Medikament für ihr krankes Kind. Der Arzt hat auf dem Rezept „noctu“ markiert. Was gilt für sie?', opts: ['Sie bezahlt die Gebühr zuerst und bekommt sie später vom Arzt zurück.', 'Die 2,50 Euro muss sie nicht aus eigener Tasche bezahlen.', 'Sie darf die Apotheke betreten, um das Medikament abzuholen.'], a: 1 },
        ],
      },
      {
        html: `<p><b>An alle Mitarbeiterinnen und Mitarbeiter: Urlaubsplanung für das kommende Jahr</b></p><p>Liebe Kolleginnen und Kollegen,</p><p>ab dem 1. Januar werden Urlaubsanträge nicht mehr auf Papier, sondern ausschließlich über das Mitarbeiterportal gestellt. Anträge für mehr als fünf Arbeitstage am Stück müssen mindestens sechs Wochen vor dem ersten Urlaubstag eingehen, für kürzere Abwesenheiten genügen zwei Wochen. Ihre Teamleitung entscheidet innerhalb von zehn Tagen; erst mit ihrer Bestätigung im Portal gilt der Urlaub als genehmigt. Bitte buchen Sie vorher keine Reisen – Stornokosten werden von der Firma nicht übernommen.</p><p>In den Sommerferien der Schulen haben Beschäftigte mit schulpflichtigen Kindern Vorrang. Damit alle planen können, bitten wir Sie, Ihre Sommerwünsche bis zum 28. Februar einzutragen. Später eingereichte Wünsche werden nur berücksichtigt, soweit die Besetzung der Abteilung es zulässt.</p><p>Resturlaub aus dem laufenden Jahr muss bis zum 31. März genommen werden, sonst verfällt er. Eine Auszahlung ist nicht vorgesehen.</p><p>Mit freundlichen Grüßen<br>Marlene Uhlig, Personalabteilung</p>`,
        items: [
          { n: 13, q: 'Herr Novak möchte ab dem 4. Mai zwei Wochen Urlaub nehmen. Wenn er den Antrag erst am 20. April stellt, ist das zu spät.', opts: RF, a: 0 },
          { n: 14, q: 'Was folgt aus dem Schreiben für eine Mitarbeiterin ohne Kinder, die im August verreisen möchte?', opts: ['Sie sollte ihren Wunsch bis Ende Februar eintragen, muss aber damit rechnen, dass Eltern zuerst berücksichtigt werden.', 'Sie darf in den Schulferien grundsätzlich keinen Urlaub nehmen.', 'Sie kann ihre Reise buchen, sobald sie den Antrag im Portal gestellt hat.'], a: 0 },
        ],
      },
      {
        html: `<h4>Wochenmarkt zieht wegen Bauarbeiten um</h4><p>Grünhagen. Der Wochenmarkt auf dem Rathausplatz muss für voraussichtlich acht Monate weichen: Ab dem 7. April wird der Platz neu gepflastert, außerdem werden Leitungen erneuert. Die rund 40 Händler bauen ihre Stände in dieser Zeit auf dem Parkplatz an der Stadthalle auf, wie bisher mittwochs und samstags von 7 bis 13 Uhr. Die Stadt rechnet damit, dass der Markt Anfang Dezember an den alten Ort zurückkehren kann.</p><p>Nicht alle sind mit der Lösung zufrieden. „Zur Stadthalle kommen unsere älteren Stammkunden kaum zu Fuß“, sagt Gemüsehändler Enno Pauls, der mit deutlich weniger Umsatz rechnet. Die Stadt verweist darauf, dass die Buslinie 3 direkt vor der Halle hält, und will an Markttagen die Fahrt zwischen Rathaus und Stadthalle kostenlos anbieten. Autofahrer müssen sich dagegen umstellen: Von den 120 Parkplätzen an der Halle bleibt an Markttagen nur ein Drittel frei. Als Ausgleich für die Händler werden die Standgebühren während der Bauzeit um die Hälfte gesenkt.</p>`,
        items: [
          { n: 15, q: 'An Markttagen können an der Stadthalle noch 80 Autos parken.', opts: RF, a: 1 },
          { n: 16, q: 'Der Gemüsehändler Enno Pauls …', opts: ['hält den neuen Standort für leichter erreichbar als den alten.', 'will wegen der Standgebühren nicht mit an die Stadthalle umziehen.', 'macht sich Sorgen, dass ihm am neuen Ort Kundschaft verloren geht.'], a: 2 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Umtausch, Rückgabe, Reklamation – was Kunden wirklich zusteht</h4>
<p>Die Jacke passt doch nicht zur Hose, das Geschenk gefällt nicht: Viele glauben, sie könnten Waren innerhalb von zwei Wochen einfach ins Geschäft zurückbringen. Ein gesetzliches Recht darauf gibt es jedoch nicht. Wer im Laden einwandfreie Ware kauft, ist auf das Entgegenkommen des Händlers angewiesen. Die meisten Geschäfte nehmen Ware zwar zurück, legen die Bedingungen aber selbst fest: Sie dürfen den Kassenbon verlangen, reduzierte Artikel ausschließen oder statt Bargeld nur einen Gutschein ausgeben.</p>
<p>Anders ist die Lage bei Bestellungen im Internet oder am Telefon. Hier können Kunden den Kauf in der Regel innerhalb von 14 Tagen nach Erhalt der Ware widerrufen, ohne einen Grund zu nennen. Das gilt allerdings nicht für alles: Ausgenommen sind unter anderem Produkte, die nach den Wünschen des Kunden angefertigt wurden, schnell verderbliche Lebensmittel sowie versiegelte Hygieneartikel, sobald die Verpackung geöffnet wurde. Die Kosten der Rücksendung trägt der Kunde, sofern der Händler sie nicht freiwillig übernimmt.</p>
<p>Wieder anders ist es, wenn die Ware einen Mangel hat. Dann haftet der Händler zwei Jahre lang – gleichgültig, ob im Laden oder online gekauft wurde und ob der Artikel reduziert war. Zunächst darf er allerdings versuchen, den Fehler zu beheben oder Ersatz zu liefern; erst wenn das scheitert, können Kunden ihr Geld zurückverlangen. Einen Gutschein müssen sie in diesem Fall nicht akzeptieren. Wurde ein Artikel aber gerade wegen eines kleinen Fehlers billiger verkauft und wurde darauf hingewiesen, kann man diesen Fehler später nicht mehr reklamieren.</p>
<p>Der Kassenbon erleichtert die Reklamation, ist aber nicht zwingend nötig: Auch ein Kontoauszug kann den Kauf belegen.</p>`,
      items: [
        { n: 17, q: 'Ein Geschäft darf sich weigern, einen fehlerfreien Pullover zurückzunehmen, den der Kunde dort im Schlussverkauf günstiger bekommen hat.', opts: RF, a: 0 },
        { n: 18, q: 'Wer im Internet ein T-Shirt mit einem eigenen Foto bedrucken lässt, kann es in der Regel nicht zurückschicken, nur weil es ihm nicht mehr gefällt.', opts: RF, a: 0 },
        { n: 19, q: 'Zeigt ein im Laden gekaufter Mixer nach einem halben Jahr einen Mangel, kann der Kunde sofort den Kaufpreis zurückverlangen.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrter Herr Tischler,</p>
<p>vielen Dank für Ihre Einladung zu einem Beratungsgespräch am Dienstag, dem 14. Mai, um 9.30 Uhr (Ihr Zeichen: 37-B/2291). ${gap(20)} einer Prüfung, die genau an diesem Vormittag stattfindet, kann ich den Termin leider nicht wahrnehmen: Ich lege an der Volkshochschule den mündlichen Teil meiner Deutschprüfung ab, und dieser Termin lässt sich nicht verlegen. Ich ${gap(21)} Sie gern früher informiert, habe das genaue Datum aber selbst erst gestern erfahren. Eine Bestätigung der Volkshochschule lege ich diesem Schreiben bei.</p>
<p>Könnten Sie mir bitte mitteilen, ${gap(22)} das Gespräch auch in der folgenden Woche stattfinden kann? Am Montag und am Donnerstag stehe ich Ihnen den ganzen Tag zur Verfügung, an den übrigen Tagen erst ab 15 Uhr, da ich bis 14 Uhr arbeite. Für eine baldige Antwort wäre ich dankbar, damit ich meinem Arbeitgeber rechtzeitig Bescheid ${gap(23)} kann.</p>
<p>Die Unterlagen, um die Sie gebeten haben – den Arbeitsvertrag und die letzten drei Lohnabrechnungen –, bringe ich selbstverständlich zu dem ${gap(24)} Termin mit. Sollten Sie vorher noch weitere Nachweise benötigen, reiche ich sie gern nach.</p>
<p>Ich bedanke mich im Voraus ${gap(25)}, dass Sie meine Bitte prüfen, und entschuldige mich für die Umstände.</p>
<p>Mit freundlichen Grüßen<br>Samira Haddad</p>`,
      items: [
        { n: 20, q: '', opts: ['Trotz', 'Weil', 'Wegen'], a: 2 },
        { n: 21, q: '', opts: ['würde', 'hätte', 'wäre'], a: 1 },
        { n: 22, q: '', opts: ['obwohl', 'ob', 'was'], a: 1 },
        { n: 23, q: '', opts: ['geben', 'machen', 'nehmen'], a: 0 },
        { n: 24, q: '', opts: ['neuen', 'neue', 'neuem'], a: 0 },
        { n: 25, q: '', opts: ['darauf', 'dafür', 'darüber'], a: 1 },
      ],
    }], { gaps: true }),
  ],
};
