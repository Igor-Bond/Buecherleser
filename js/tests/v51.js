import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v51', title: 'Variante 1', about: 'Stadtverwaltung online · Fahrräder und Zubehör · Müllgebühren, Wochenmarkt, Krankmeldung im Betrieb · Rundfunkbeitrag · Beschwerde beim Verkehrsbetrieb',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>stadt-bergenrode.example – Ihre Stadtverwaltung online</h3>
<p><b>Bürgerbüro</b> An- und Ummeldung des Wohnsitzes · Personalausweis und Reisepass · Meldebescheinigung · Führungszeugnis</p>
<p><b>Standesamt</b> Geburts- und Heiratsurkunden · Eheschließung · Namensänderung · Sterbefälle</p>
<p><b>Ausländerbehörde</b> Aufenthaltstitel · Verlängerung · Verpflichtungserklärung · Einbürgerung</p>
<p><b>Kfz-Zulassung & Führerschein</b> Fahrzeug an- und abmelden · Wunschkennzeichen · Umschreibung ausländischer Führerscheine</p>
<p><b>Verkehr & Parken</b> Bewohnerparkausweis · Halteverbot für Umzüge und Baustellen · Fundfahrräder · Straßenschäden melden</p>
<p><b>Familie & Bildung</b> Kita-Platz · Elterngeld · Schulanmeldung · Ferienbetreuung</p>
<p><b>Soziales & Wohnen</b> Wohngeld · Wohnberechtigungsschein · Bildungspaket · Hilfen für Senioren</p>
<p><b>Abfall & Umwelt</b> Abfallkalender · Sperrmüll anmelden · Wertstoffhöfe · Baumfällgenehmigung</p>
<p><b>Steuern & Gebühren</b> Hundesteuer (An- und Abmeldung) · Grundsteuer · Zweitwohnungssteuer · Mahnungen</p>
<p><b>Fundbüro & Ordnungsamt</b> Fundsachen (außer Fahrräder) · Lärmbeschwerden · Gewerbeanmeldung · Sondernutzung von Gehwegen</p></div>`,
      items: [
        { n: 1, q: 'Seit letzter Woche lebt bei Ihnen ein Hund aus dem Tierheim. Sie wissen, dass Sie das der Stadt mitteilen und dafür jedes Jahr etwas bezahlen müssen.', opts: ['Bürgerbüro', 'Steuern & Gebühren', 'andere Rubrik'], a: 1 },
        { n: 2, q: 'Das Rad Ihres Sohnes ist seit einer Woche verschwunden. Sie möchten nachsehen, ob es vielleicht jemand gefunden und bei der Stadt abgegeben hat.', opts: ['Fundbüro & Ordnungsamt', 'Verkehr & Parken', 'andere Rubrik'], a: 1 },
        { n: 3, q: 'Ihre Tochter ist vor drei Wochen zur Welt gekommen. Für den Antrag auf Elterngeld fehlt Ihnen noch das amtliche Dokument über die Geburt.', opts: ['Familie & Bildung', 'Bürgerbüro', 'andere Rubrik'], a: 2 },
        { n: 4, q: 'Sie ziehen am Samstag in eine andere Wohnung. Damit der Möbelwagen direkt vor dem Haus stehen kann, soll dort an diesem Tag niemand parken dürfen.', opts: ['Bürgerbüro', 'Kfz-Zulassung & Führerschein', 'andere Rubrik'], a: 2 },
        { n: 5, q: 'Die Fahrprüfung haben Sie vor Jahren in Ihrem Heimatland bestanden. Damit Sie in Deutschland weiter Auto fahren dürfen, brauchen Sie jetzt ein deutsches Dokument.', opts: ['Kfz-Zulassung & Führerschein', 'Ausländerbehörde', 'andere Rubrik'], a: 0 },
      ],
    }], { instr: 'Sie lesen eine Seite im Internet. Lesen Sie die Aufgaben 1–5 und die Übersicht. Wo finden Sie etwas Passendes? Wählen Sie a, b oder c.', ru: 'Прочитайте обзор сайта и выберите подходящую рубрику.' }),
    part(2, [{
      html: [
        ad('a', 'Rad-Schnelldienst Peukert', 'Reparaturen aller Art, auch Schaltung und Laufräder. Morgens gebracht – garantiert bis zum nächsten Werktag fertig. Mo–Sa 8–18 Uhr, Hafenstr. 3. Kein Abhol- oder Hausservice.'),
        ad('b', 'Wegen Umzug abzugeben', 'Damenrad, 26 Zoll, 3 Gänge, 90 € – fährt gut, nur das Licht geht nicht. Kinderrad, 18 Zoll, 40 €. Nur an Selbstabholer in Neudorf (15 km). Tel. 0151 555 02 11'),
        ad('c', 'Privatverkauf', 'E-Bike (Damen), 6 Jahre alt, 700 €, ohne Garantie. Kinderrad, 24 Zoll, für Kinder ab ca. 1,35 m, 70 €. Bringe beides gern bei Ihnen vorbei. Tel. 0151 555 02 24'),
        ad('d', 'E-Bike vom Fachhändler', 'Gebrauchtes City-E-Bike, 2 Jahre alt, neuer Akku, 950 €. 12 Monate Garantie auf Motor und Akku. Zweirad Hollmann, Tel. 0151 555 02 36'),
        ad('e', 'Damenrad zu verkaufen', '28 Zoll, 7 Gänge, mit Korb. Bremsen und Beleuchtung letzten Monat erneuert. 160 € VB. Besichtigung abends in der Weststadt. Tel. 0151 555 02 47'),
        ad('f', 'Kinderfahrrad', '18 Zoll, passend für ca. 1,10–1,25 m Körpergröße, mit Klingel und Ständer, 55 €. Lieferung innerhalb der Stadt für 5 € möglich. Tel. 0151 555 02 53'),
        ad('g', 'Mobile Radwerkstatt Jansen', 'Wir kommen zu Ihnen nach Hause: Reifen flicken, Bremsen einstellen, Licht reparieren. Größere Arbeiten (Schaltung, Laufräder) übernehmen wir nicht. Termine Mo–Fr 8–17 Uhr.'),
        ad('h', 'Fahrradladen Speiche', 'Geprüfte Gebrauchträder mit Garantie ab 220 €, gebrauchte E-Bikes ab 1.300 €. Werkstatt im Laden, Wartezeit zurzeit ca. eine Woche. Mo–Fr 10–18, Sa 9–14 Uhr.'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie suchen ein gebrauchtes Damenrad für höchstens 180 Euro. Weil Sie damit morgens im Dunkeln zur Arbeit fahren, muss die Lampe von Anfang an funktionieren.', opts: AX, a: 4 },
        { n: 7, q: 'Ihr Sohn ist 1,15 m groß und soll sein erstes eigenes Fahrrad bekommen. Sie wohnen in der Innenstadt und haben kein Auto, deshalb muss der Verkäufer das Rad zu Ihnen bringen.', opts: AX, a: 5 },
        { n: 8, q: 'Die Bremsen an Ihrem Fahrrad funktionieren nicht mehr richtig. Sie möchten, dass jemand das Rad bei Ihnen zu Hause repariert. Weil Sie unter der Woche bis abends arbeiten, geht das nur am Samstag.', opts: AX, a: 8 },
        { n: 9, q: 'An Ihrem Trekkingrad muss die Gangschaltung ausgetauscht werden. In eine Werkstatt bringen können Sie es selbst, aber Sie brauchen es täglich und können höchstens einen Tag darauf verzichten.', opts: AX, a: 0 },
        { n: 10, q: 'Ihr Arbeitsweg ist lang und bergig. Deshalb suchen Sie ein gebrauchtes Rad mit Motor für höchstens 1.000 Euro. Kaufen wollen Sie nur, wenn Sie eine Garantie bekommen.', opts: AX, a: 3 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Müllgebühren werden ab Januar anders berechnet</h4><p>Bergenrode. Der Stadtrat hat am Dienstagabend eine neue Gebührensatzung für die Abfallentsorgung beschlossen. Vom 1. Januar an wird die Gebühr für die Restmülltonne nicht mehr nach der Zahl der Personen im Haushalt berechnet, sondern nur noch nach der Größe der Tonne und der Häufigkeit der Leerung. Für eine 80-Liter-Tonne, die alle 14 Tage geleert wird, sind künftig 14,50 Euro im Monat zu zahlen. Wer seine Tonne lediglich alle vier Wochen leeren lässt, zahlt 9,80 Euro. Die Biotonne wird weiterhin ohne zusätzliche Gebühr abgeholt.</p><p>Begründet wird die Änderung mit gestiegenen Kosten für Personal und Müllverbrennung. Ein anderer Leerungsrhythmus muss bis zum 30. November vom Hauseigentümer schriftlich beantragt werden. Die Eigentümer erhalten ihre neuen Bescheide bis Ende Januar. Mieter müssen nichts unternehmen, da die Gebühr wie bisher über die Nebenkosten abgerechnet wird.</p>`,
        items: [
          { n: 11, q: 'Wie viele Menschen in einer Wohnung leben, spielt für die Höhe der Restmüllgebühr künftig keine Rolle mehr.', opts: RF, a: 0 },
          { n: 12, q: 'Mieter …', opts: ['bekommen bis Ende Januar einen Bescheid von der Stadt.', 'müssen bis zum 30. November einen schriftlichen Antrag stellen.', 'bezahlen die Müllabfuhr auch in Zukunft zusammen mit den Nebenkosten.'], a: 2 },
        ],
      },
      {
        html: `<h4>Bahnhofsviertel bekommt einen eigenen Wochenmarkt</h4><p>Bergenrode. Vom 3. April an werden auf dem Lessingplatz jeden Donnerstag von 14 bis 19 Uhr Obst, Gemüse, Käse, Brot und Blumen angeboten. Mit der ungewöhnlichen Uhrzeit will die Stadt vor allem Berufstätige erreichen, die die Märkte in der Innenstadt nicht besuchen können, weil diese nur vormittags stattfinden. Zugelassen wurden zunächst 18 Händler, überwiegend Erzeuger aus der Region; Kleidung und Haushaltswaren dürfen nicht verkauft werden.</p><p>Der Markt ist vorerst nur als Versuch für sechs Monate genehmigt. Erst danach soll anhand der Besucherzahlen entschieden werden, ob er dauerhaft bestehen bleibt. An Markttagen ist der Parkplatz auf dem Lessingplatz bereits ab 11 Uhr gesperrt. Anwohner mit Parkausweis können in dieser Zeit kostenlos das Parkhaus am Bahnhof nutzen. Die Buslinien 4 und 7 halten wie gewohnt am Platz.</p>`,
        items: [
          { n: 13, q: 'Die Marktzeit wurde so gewählt, dass auch Menschen einkaufen können, die am Vormittag arbeiten.', opts: RF, a: 0 },
          { n: 14, q: 'Ob der Markt auf Dauer stattfindet, …', opts: ['steht frühestens nach einem halben Jahr fest.', 'hat die Stadt wegen der vielen Händler schon entschieden.', 'hängt davon ab, wie viele Anwohner einen Parkausweis haben.'], a: 0 },
        ],
      },
      {
        html: `<h4>Aushang: Neue Regelung bei Krankmeldungen</h4><p>Liebe Kolleginnen und Kollegen,</p><p>ab dem 1. März gilt in unserem Betrieb ein geändertes Verfahren bei Krankheit. Wie bisher ist die Abwesenheit am ersten Krankheitstag vor Arbeitsbeginn telefonisch der Abteilungsleitung zu melden; eine E-Mail oder eine Nachricht an Kollegen genügt nicht. Neu ist, dass eine ärztliche Bescheinigung nicht mehr erst ab dem vierten, sondern bereits ab dem dritten Krankheitstag vorliegen muss.</p><p>Gesetzlich Versicherte brauchen die Bescheinigung nicht mehr selbst abzugeben, da sie von der Personalabteilung elektronisch bei der Krankenkasse abgerufen wird. Ausgenommen sind privat Versicherte sowie Beschäftigte, die im Ausland erkranken: Sie reichen die Bescheinigung weiterhin in Papierform ein, und zwar spätestens innerhalb einer Woche. Bei Fragen wenden Sie sich bitte an Frau Dölling in der Personalabteilung.</p><p>Die Geschäftsleitung<br>Möbelwerk Tannhoff GmbH</p>`,
        items: [
          { n: 15, q: 'Wer krank ist, kann sich am ersten Tag auch per E-Mail bei seiner Abteilungsleitung abmelden.', opts: RF, a: 1 },
          { n: 16, q: 'Beschäftigte, die privat krankenversichert sind, …', opts: ['müssen schon am ersten Krankheitstag eine Bescheinigung vorlegen.', 'geben das Papier vom Arzt wie bisher selbst im Betrieb ab.', 'brauchen keine ärztliche Bescheinigung mehr.'], a: 1 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Rundfunkbeitrag: Wer zahlen muss – und wer nicht</h4>
<p>In Deutschland wird für jede Wohnung ein Rundfunkbeitrag erhoben, mit dem die öffentlich-rechtlichen Sender finanziert werden. Er beträgt derzeit etwas mehr als 18 Euro im Monat und wird in der Regel alle drei Monate fällig. Ob in der Wohnung ein Fernseher, ein Radio oder gar kein Gerät vorhanden ist, spielt dabei keine Rolle. Auch die Zahl der Bewohner ist unerheblich: Leben mehrere Erwachsene zusammen, etwa in einer Wohngemeinschaft, muss nur einer von ihnen zahlen. Die übrigen können sich abmelden, sofern sie die Beitragsnummer des zahlenden Mitbewohners angeben.</p>
<p>Von der Beitragspflicht befreit werden kann, wer bestimmte Sozialleistungen bezieht, zum Beispiel Bürgergeld, Grundsicherung im Alter oder BAföG. Die Befreiung erfolgt jedoch nicht automatisch, sondern muss beantragt und mit einem aktuellen Bescheid nachgewiesen werden. Ein geringes Einkommen allein reicht nicht aus; auch wer lediglich Wohngeld erhält, bleibt in der Regel beitragspflichtig.</p>
<p>Wer umzieht, sollte dem Beitragsservice die neue Anschrift rechtzeitig mitteilen. Zwar erhält dieser die Daten auch vom Einwohnermeldeamt, doch kann es dann vorkommen, dass für die neue Wohnung ein zweites Beitragskonto angelegt wird, das erst auf Antrag wieder gelöscht wird. Wer auf Schreiben des Beitragsservice nicht reagiert, wird in der Regel automatisch angemeldet und muss die Beiträge rückwirkend zahlen. Bleiben Zahlungen dauerhaft aus, kommen Mahngebühren hinzu; am Ende kann der Betrag sogar zwangsweise eingezogen werden.</p>`,
      items: [
        { n: 17, q: 'Wer mit jemandem zusammenwohnt, der den Beitrag bereits bezahlt, muss selbst nicht noch einmal zahlen.', opts: RF, a: 0 },
        { n: 18, q: 'Wer Bürgergeld bekommt, muss selbst aktiv werden, damit er den Beitrag nicht mehr zahlen muss.', opts: RF, a: 0 },
        { n: 19, q: 'Menschen, die vom Staat einen Zuschuss zur Miete bekommen, werden normalerweise vom Rundfunkbeitrag befreit.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrte Damen und Herren,</p>
<p>seit drei Jahren fahre ich jeden Morgen mit der Buslinie 12 zur Arbeit und besitze dafür ein Jahresabonnement. Leider muss ich mich heute über die Zustände auf dieser Linie beschweren.</p>
<p>In den vergangenen vier Wochen kam der Bus um 6.42 Uhr an der Haltestelle Mühlenweg ${gap(20)} pünktlich, noch wurden die wartenden Fahrgäste über die Verspätungen informiert. Dreimal ist diese Fahrt, ${gap(21)} ich angewiesen bin, sogar ganz ausgefallen, sodass ich ein Taxi nehmen musste, um rechtzeitig im Betrieb zu sein. Am 14. März ${gap(22)} mir an Ihrem Kundentelefon versprochen, dass man sich um die Sache kümmern werde. Geändert hat sich seitdem jedoch nichts.</p>
<p>Wenn ich mich auf Ihre Busse verlassen ${gap(23)}, müsste ich nicht ständig Angst haben, zu spät zur Arbeit zu kommen. Je länger dieses Problem besteht, ${gap(24)} schwieriger wird es für mich, meinem Arbeitgeber die Verspätungen zu erklären.</p>
<p>Ich bitte Sie daher ${gap(25)} eine Erstattung der Taxikosten in Höhe von 46,50 Euro; die Quittungen lege ich bei. Außerdem erwarte ich bis zum 15. April eine schriftliche Stellungnahme. Andernfalls sehe ich mich gezwungen, mein Abonnement zu kündigen.</p>
<p>Mit freundlichen Grüßen<br>Milena Kostova</p>`,
      items: [
        { n: 20, q: '', opts: ['weder', 'entweder', 'sowohl'], a: 0 },
        { n: 21, q: '', opts: ['an der', 'auf die', 'für die'], a: 1 },
        { n: 22, q: '', opts: ['wurde', 'hat', 'bin'], a: 0 },
        { n: 23, q: '', opts: ['kann', 'konnte', 'könnte'], a: 2 },
        { n: 24, q: '', opts: ['mehr', 'desto', 'als'], a: 1 },
        { n: 25, q: '', opts: ['für', 'um', 'nach'], a: 1 },
      ],
    }], { gaps: true }),
  ],
};
