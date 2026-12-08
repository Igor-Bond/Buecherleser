import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v42', title: 'Variante 2', about: 'Jobcenter · Computer und Handy · Bewohnerparken, Hitzeschutz, Zählerablesung · Nebenkostenabrechnung prüfen · Bitte um Ratenzahlung',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>Jobcenter Wendelstadt – Wegweiser</h3>
<p><b>3. Stock</b> Arbeitgeberservice: Meldung freier Stellen (nur für Firmen) · Widerspruchsstelle · Geschäftsführung</p>
<p><b>2. Stock</b> Arbeitsvermittlung für Erwachsene ab 25 Jahren: Stellenangebote, Bewerbungshilfe, Weiterbildung und Umschulung · Beratung zur Anerkennung ausländischer Abschlüsse</p>
<p><b>1. Stock</b> Leistungsabteilung: Bürgergeld (nur laufende Fälle), Kosten für Miete und Heizung · Bildung und Teilhabe: Zuschüsse für Schulbedarf, Klassenfahrten und Mittagessen</p>
<p><b>Erdgeschoss</b> Empfang · Erstanmeldung und neue Anträge · Abgabe von Unterlagen · Jugendberufsagentur: Beratung und Vermittlung für alle unter 25 Jahren · Computer für Bewerbungen, Kopierer</p>
<p><b>Untergeschoss</b> Ärztlicher Dienst (nur mit Einladung) · Schulungsräume</p></div>`,
      items: [
        { n: 1, q: 'Sie sind 22 Jahre alt und haben gerade Ihre Ausbildung als Verkäufer beendet. Jetzt brauchen Sie Hilfe bei der Suche nach einer festen Stelle.', opts: ['1. Stock', '2. Stock', 'anderer Stock'], a: 2 },
        { n: 2, q: 'Die Klasse Ihrer Tochter fährt im Mai für eine Woche an die Nordsee. Sie bekommen Bürgergeld und möchten fragen, ob das Jobcenter die Kosten der Reise übernimmt.', opts: ['Erdgeschoss', '1. Stock', 'anderer Stock'], a: 1 },
        { n: 3, q: 'Sie sind 34 Jahre alt und haben in Ihrem Heimatland Elektriker gelernt. Sie möchten wissen, ob Ihr Zeugnis auch in Deutschland gilt.', opts: ['2. Stock', '1. Stock', 'anderer Stock'], a: 0 },
        { n: 4, q: 'Ihr Arbeitgeber hat Ihnen gekündigt. Bisher hatten Sie nie mit dem Jobcenter zu tun, heute möchten Sie zum ersten Mal Bürgergeld beantragen.', opts: ['Erdgeschoss', '1. Stock', 'anderer Stock'], a: 0 },
        { n: 5, q: 'Sie führen eine kleine Reinigungsfirma und suchen zwei neue Mitarbeiter. Sie möchten dem Jobcenter mitteilen, dass bei Ihnen Arbeitsplätze frei sind.', opts: ['2. Stock', 'Erdgeschoss', 'anderer Stock'], a: 2 },
      ],
    }]),
    part(2, [{
      html: [
        ad('a', 'PC-Notdienst Aksoy', 'Ihr Computer oder Drucker macht Probleme? Wir kommen zu Ihnen nach Hause, auch abends. Anfahrt im Stadtgebiet kostenlos, 45 € pro Stunde. Tel. 0531 555 01 12'),
        ad('b', 'Handy-Klinik Ruppert', 'Displays und Akkus für alle Marken. Reparatur meist in 60 Minuten – Sie können im Laden warten. Mo–Sa 10–19 Uhr, Bahnhofstraße 8.'),
        ad('c', 'Smartphone-Kurs für Einsteiger 60+', 'Vier Vormittage in kleiner Gruppe, Schritt für Schritt und ohne Fachwörter. Kursgebühr 49 €. Anmeldung: Bildungswerk Wendelstadt, Tel. 0531 555 01 27'),
        ad('d', 'PC-Werkstatt Lindau', 'Geprüfte gebrauchte Laptops ab 220 €, mit 12 Monaten Garantie. Reparaturen nur bei uns in der Werkstatt, keine Hausbesuche. Mo–Fr 9–18 Uhr.'),
        ad('e', 'Handy kaputt? Reparatur per Post', 'Gerät einschicken, wir reparieren günstig und senden es in 5 bis 7 Werktagen zurück. Display ab 59 €. Infos: Tel. 0531 555 01 38'),
        ad('f', 'Laptop von privat', '15 Zoll, zwei Jahre alt, kaum benutzt, mit Tasche. 250 €. Privatverkauf, daher keine Garantie und keine Rücknahme. Tel. 0531 555 01 44 (abends)'),
        ad('g', 'Smartphone-Treff für Seniorinnen und Senioren', 'Jeden Dienstag, 10–12 Uhr, in der Stadtbibliothek: Ehrenamtliche erklären in der Gruppe Ihr Gerät. Kostenlos und ohne Anmeldung.'),
        ad('h', 'Wir kaufen Ihr altes Handy oder Tablet', 'Gerät kostenlos einschicken, wir prüfen es. Das Geld erhalten Sie nach etwa einer Woche per Überweisung. Tel. 0531 555 01 56'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie haben ein neues Tablet gekauft und möchten das alte, das noch gut funktioniert, verkaufen. Sie wollen es persönlich abgeben und das Geld sofort bar bekommen.', opts: AX, a: 8 },
        { n: 7, q: 'Das Display Ihres Handys ist gebrochen. Sie brauchen das Gerät jeden Tag für die Arbeit und wollen es deshalb noch am selben Tag repariert zurückhaben.', opts: AX, a: 1 },
        { n: 8, q: 'Ihre Mutter ist 72 und hat ihr erstes Smartphone bekommen. Sie möchte zusammen mit anderen lernen, wie man es bedient, kann dafür aber kein Geld ausgeben.', opts: AX, a: 6 },
        { n: 9, q: 'Ihr Sohn braucht für die Schule einen Laptop. Ein neues Gerät ist Ihnen zu teuer; Sie können höchstens 300 Euro ausgeben und möchten auf jeden Fall eine Garantie haben.', opts: AX, a: 3 },
        { n: 10, q: 'Ihr großer Computer startet seit gestern nicht mehr. Sie haben kein Auto und können das schwere Gerät nicht in ein Geschäft bringen.', opts: AX, a: 0 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Bewohnerparken im Bahnhofsviertel ab 1. Juni</h4><p>Ab dem 1. Juni dürfen in den Straßen rund um den Bahnhof montags bis samstags von 8 bis 20 Uhr nur noch Bewohnerinnen und Bewohner mit Parkausweis ohne zeitliche Begrenzung parken. Alle anderen können ihr Fahrzeug dort mit Parkschein höchstens zwei Stunden abstellen. Sonntags und nachts bleibt das Parken für alle frei.</p><p>Einen Parkausweis erhält, wer im Viertel mit Hauptwohnsitz gemeldet ist und ein Auto besitzt oder dauerhaft nutzt. Er kostet 60 Euro im Jahr und kann ab sofort online oder im Bürgerbüro beantragt werden; dazu benötigen Sie Ihren Personalausweis und den Fahrzeugschein. Bitte beachten Sie: Der Ausweis gibt Ihnen kein Recht auf einen freien Platz. Für Besucher können Bewohner Tageskarten zu je 3 Euro kaufen, höchstens jedoch 20 Stück pro Jahr.</p><p>Stadt Wendelstadt, Amt für Verkehr</p>`,
        items: [
          { n: 11, q: 'Wer nicht im Bahnhofsviertel wohnt, darf dort ab Juni an Werktagen tagsüber gar nicht mehr parken.', opts: RF, a: 1 },
          { n: 12, q: 'Bewohner des Viertels …', opts: ['können auch mit Ausweis nicht sicher sein, dass sie einen Parkplatz finden.', 'bekommen für ihre Gäste 20 kostenlose Tageskarten im Jahr.', 'müssen den Ausweis persönlich im Bürgerbüro beantragen.'], a: 0 },
        ],
      },
      {
        html: `<h4>Stadt bereitet sich auf heiße Tage vor</h4><p>Wendelstadt. Weil Hitzewellen immer häufiger werden, hat der Stadtrat am Dienstag einen Hitzeschutzplan beschlossen. Schon in diesem Sommer werden in der Innenstadt sechs Trinkbrunnen aufgestellt, an denen sich jeder kostenlos Wasser holen kann. Außerdem öffnen die Stadtbibliothek und zwei Kirchen an Tagen mit mehr als 30 Grad als „kühle Räume“, in denen man sich ohne Anmeldung ausruhen darf.</p><p>Besonders gefährdet sind ältere Menschen, die allein leben. Für sie richtet die Stadt ein Hitzetelefon ein: Wer sich dort registriert, wird bei einer Hitzewarnung täglich angerufen und an das Trinken erinnert. Die geplanten 200 neuen Bäume können dagegen erst im Herbst gepflanzt werden, da junge Bäume im Sommer zu leicht vertrocknen. „Wir können die Hitze nicht verhindern, aber wir können ihre Folgen mildern“, sagte Bürgermeisterin Carola Tennstedt.</p>`,
        items: [
          { n: 13, q: 'Die Stadtbibliothek steht den ganzen Sommer über jeden Tag als kühler Raum zur Verfügung.', opts: RF, a: 1 },
          { n: 14, q: 'Das Hitzetelefon …', opts: ['kann jeder anrufen, der Fragen zum Wetter hat.', 'ruft automatisch bei allen älteren Einwohnern an.', 'meldet sich an sehr heißen Tagen bei Menschen, die sich dafür angemeldet haben.'], a: 2 },
        ],
      },
      {
        html: `<p>Sehr geehrter Herr Dombrowski,</p><p>einmal im Jahr lesen wir die Zähler für Strom und Gas ab, um Ihre Jahresabrechnung zu erstellen. Unser Mitarbeiter kommt am Donnerstag, dem 14. November, zwischen 8 und 12 Uhr zu Ihnen. Er trägt einen Dienstausweis, den Sie sich bitte zeigen lassen.</p><p>Sollten Sie an diesem Vormittag nicht zu Hause sein, haben Sie zwei Möglichkeiten: Sie können einem Nachbarn den Schlüssel geben, oder Sie lesen die Zählerstände selbst ab und teilen sie uns bis zum 21. November online oder mit der beiliegenden Karte mit. Erhalten wir bis dahin keine Werte, müssen wir Ihren Verbrauch schätzen. In diesem Fall kann Ihre Rechnung höher oder niedriger ausfallen, als es Ihrem tatsächlichen Verbrauch entspricht. Für die Ablesung entstehen Ihnen keine Kosten.</p><p>Mit freundlichen Grüßen<br>Stadtwerke Wendelstadt, Kundenservice</p>`,
        items: [
          { n: 15, q: 'Herr Dombrowski muss am 14. November nicht unbedingt selbst in seiner Wohnung sein.', opts: RF, a: 0 },
          { n: 16, q: 'Wenn die Stadtwerke bis zum 21. November keine Zählerstände haben, …', opts: ['schicken sie den Mitarbeiter ein zweites Mal vorbei.', 'berechnen sie den Verbrauch nicht genau, sondern nur ungefähr.', 'muss Herr Dombrowski für die Ablesung bezahlen.'], a: 1 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Nebenkostenabrechnung: Prüfen lohnt sich</h4>
<p>Einmal im Jahr bekommen Mieter die Abrechnung über die Nebenkosten – und oft sollen sie Geld nachzahlen. Fachleute gehen davon aus, dass viele dieser Abrechnungen Fehler enthalten. Deshalb sollten Sie nicht einfach bezahlen, sondern das Schreiben genau lesen.</p>
<p>Achten Sie zuerst auf das Datum: Der Vermieter muss die Abrechnung spätestens zwölf Monate nach dem Ende des Abrechnungszeitraums schicken. Für das Jahr 2023 muss sie also bis zum 31. Dezember 2024 bei Ihnen sein. Kommt sie später, darf der Vermieter in der Regel keine Nachzahlung mehr verlangen. Ein Guthaben muss er Ihnen aber trotzdem auszahlen.</p>
<p>Prüfen Sie dann die einzelnen Posten. Abgerechnet werden dürfen nur Kosten, die im Mietvertrag vereinbart sind, zum Beispiel für Wasser, Müllabfuhr, Hausmeister oder Gartenpflege. Reparaturen und die Kosten der Hausverwaltung gehören nicht dazu; sie muss der Vermieter selbst tragen.</p>
<p>Wenn Ihnen etwas unklar ist, dürfen Sie beim Vermieter die Rechnungen und Belege ansehen. Einwände können Sie ihm bis zu zwölf Monate nach Erhalt der Abrechnung mitteilen, am besten schriftlich. Hilfe bekommen Sie bei einem Mieterverein oder bei der Verbraucherzentrale; die Beratung ist dort allerdings meist nur für Mitglieder oder gegen eine Gebühr möglich.</p>`,
      items: [
        { n: 17, q: 'Trifft die Abrechnung zu spät ein, bekommt der Mieter auch das Geld nicht mehr zurück, das er zu viel gezahlt hat.', opts: RF, a: 1 },
        { n: 18, q: 'Lässt der Vermieter die kaputte Haustür reparieren, darf er diese Kosten nicht über die Nebenkosten auf die Mieter verteilen.', opts: RF, a: 0 },
        { n: 19, q: 'Wer mit der Abrechnung nicht einverstanden ist, muss das dem Vermieter innerhalb eines Monats sagen.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p><b>Ihre Rechnung Nr. 0718 vom 3. Mai – Bitte um Ratenzahlung</b></p>
<p>Sehr geehrte Frau Dr. Ellermann,</p>
<p>vielen Dank für Ihre Rechnung über 840 Euro für meine Zahnbehandlung. Leider ist es mir im Moment nicht möglich, den ganzen Betrag auf einmal zu bezahlen, ${gap(20)} ich seit zwei Monaten nur noch in Teilzeit arbeite. Ich möchte Sie deshalb ${gap(21)} eine Ratenzahlung bitten.</p>
<p>Ich schlage vor, die Summe in sechs Raten von je 140 Euro zu überweisen. Die erste Rate ${gap(22)} ich schon am 1. Juni bezahlen, die weiteren jeweils am Monatsanfang. ${gap(23)} meiner schwierigen Lage möchte ich die Rechnung auf jeden Fall vollständig begleichen.</p>
<p>Ich wäre Ihnen sehr dankbar, wenn Sie mit ${gap(24)} Vorschlag einverstanden wären. Bitte geben Sie mir kurz Bescheid, ${gap(25)} ich bei meiner Bank einen Dauerauftrag einrichten kann. Für Rückfragen erreichen Sie mich tagsüber unter 0160 555 01 39.</p>
<p>Mit freundlichen Grüßen<br>Nadia Karimi</p>`,
      items: [
        { n: 20, q: '', opts: ['deshalb', 'obwohl', 'weil'], a: 2 },
        { n: 21, q: '', opts: ['um', 'für', 'nach'], a: 0 },
        { n: 22, q: '', opts: ['hätte', 'wäre', 'könnte'], a: 2 },
        { n: 23, q: '', opts: ['Obwohl', 'Trotz', 'Trotzdem'], a: 1 },
        { n: 24, q: '', opts: ['dieser', 'diesem', 'diesen'], a: 1 },
        { n: 25, q: '', opts: ['damit', 'deshalb', 'trotzdem'], a: 0 },
      ],
    }], { gaps: true }),
  ],
};
