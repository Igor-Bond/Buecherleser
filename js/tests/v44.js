import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v44', title: 'Variante 4', about: 'Verkehrsverbund · Wohnungsangebote · Tarifumstellung, Bibliothek, Freibad · Online einkaufen und Widerruf · Anfrage an die Kita',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>verkehrsverbund-mittelland.example – Unterwegs mit Bus und Bahn</h3>
<p><b>Fahrplan & Verbindungen</b> Verbindungssuche · Linienpläne · Abfahrtszeiten an Ihrer Haltestelle</p>
<p><b>Aktuelle Meldungen</b> Störungen · Baustellen und Umleitungen · Streikinformationen</p>
<p><b>Tickets & Preise</b> Einzel- und Tageskarten · Gruppenkarten · Preisrechner</p>
<p><b>Abos & Zeitkarten</b> Monatskarte · Jahresabo · Schüler- und Azubi-Ticket · Abo ändern oder kündigen</p>
<p><b>Ermäßigungen</b> Sozialticket · Seniorenkarte ab 65 · Schwerbehinderte (nur mit Nachweis)</p>
<p><b>Mitnahme & Barrierefreiheit</b> Fahrrad · Kinderwagen · Hunde · Aufzüge und Rampen</p>
<p><b>Service & Kontakt</b> Kundenzentren · Fundsachen · Beschwerden · Erstattung bei Verspätung</p></div>`,
      items: [
        { n: 1, q: 'Ihr Sohn beginnt im August eine Lehre und fährt dann jeden Tag mit der Bahn zum Betrieb. Sie suchen eine passende Karte für ihn.', opts: ['Tickets & Preise', 'Abos & Zeitkarten', 'andere Rubrik'], a: 1 },
        { n: 2, q: 'Sie haben gehört, dass die Straßenbahnlinie 4 diese Woche wegen Bauarbeiten eine andere Strecke fährt. Sie wollen wissen, welche Haltestellen ausfallen.', opts: ['Fahrplan & Verbindungen', 'Service & Kontakt', 'andere Rubrik'], a: 2 },
        { n: 3, q: 'Sie wollen am Sonntag mit der S-Bahn einen Ausflug machen und Ihr Rad dabeihaben. Sie möchten wissen, ob das zu jeder Uhrzeit erlaubt ist.', opts: ['Mitnahme & Barrierefreiheit', 'Tickets & Preise', 'andere Rubrik'], a: 0 },
        { n: 4, q: 'Ihr Zug ist gestern mehr als eine Stunde zu spät angekommen. Sie möchten einen Teil des Fahrpreises zurückbekommen.', opts: ['Service & Kontakt', 'Aktuelle Meldungen', 'andere Rubrik'], a: 0 },
        { n: 5, q: 'Ihre Mutter ist 70 Jahre alt und fährt oft mit dem Bus. Sie wollen wissen, ob es für Fahrgäste in ihrem Alter günstigere Karten gibt.', opts: ['Abos & Zeitkarten', 'Tickets & Preise', 'andere Rubrik'], a: 2 },
      ],
    }], { instr: 'Sie lesen eine Seite im Internet. Lesen Sie die Aufgaben 1–5 und die Übersicht. Wo finden Sie etwas Passendes? Wählen Sie a, b oder c.', ru: 'Прочитайте обзор сайта и выберите подходящую рубрику.' }),
    part(2, [{
      html: [
        ad('a', '3-Zi.-Whg., Gartenstadt', '78 m², EG mit Terrasse, EBK. KM 890 € + NK 180 €, 3 MM Kt. Haustiere nicht erlaubt. Frei ab 1.6. Tel. 0151 555 03 12'),
        ad('b', '1-Zi.-Apartment, Zentrum', '32 m², 2. OG, Aufzug, möbliert. 480 € warm. Vermietung nur an Studierende und Azubis (Nachweis). Ab sofort. Tel. 0151 555 03 25'),
        ad('c', '3-Zi.-Whg., Westend', '82 m², 1. OG, Balkon, Keller. KM 820 € + NK 170 €, 2 MM Kt. Hund/Katze nach Absprache erlaubt. Frei ab 1.6. Tel. 0151 555 03 38'),
        ad('d', '2-Zi.-Whg., Lindenhof', '55 m², 3. OG mit Aufzug, Dusche ohne Stufe, Bushaltestelle vor dem Haus. 640 € warm. Frei ab 1.5. Tel. 0151 555 03 41'),
        ad('e', '2-Zi.-Whg., Altbau', '60 m², 3. OG ohne Aufzug, Balkon, hohe Decken. 610 € warm, 2 MM Kt. Ab sofort. Tel. 0151 555 03 54'),
        ad('f', '1-Zi.-Apartment, Bahnhofsnähe', '30 m², möbliert, 5 Min. zum Hbf. 450 € warm. Ideal für Berufstätige und Pendler. Ab sofort. Tel. 0151 555 03 67'),
        ad('g', '4-Zi.-Whg., Neubau am Stadtrand', '102 m², 2. OG, Aufzug, 2 Bäder, Stellplatz. KM 1.250 € + NK 230 €. Frei ab 1.7. Tel. 0151 555 03 79'),
        ad('h', '4-Zi.-Whg., Schulviertel', '95 m², EG, kleiner Garten. KM 1.050 € + NK 200 €, 3 MM Kt. Grundschule und Kita 300 m. Frei ab 1.8. Tel. 0151 555 03 83'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie suchen für sich, Ihren Mann und Ihre drei Kinder eine Wohnung mit vier Zimmern. Zusammen mit den Nebenkosten darf die Miete nicht über 1.300 Euro liegen.', opts: AX, a: 7 },
        { n: 7, q: 'Sie haben eine neue Arbeitsstelle in der Stadt und fahren jedes Wochenende zu Ihrer Familie. Für die Arbeitstage brauchen Sie eine kleine eingerichtete Wohnung. Student oder Auszubildender sind Sie nicht.', opts: AX, a: 5 },
        { n: 8, q: 'Ihr Vater ist 79 Jahre alt und kann keine Treppen mehr steigen. Er sucht eine Zweizimmerwohnung für höchstens 650 Euro warm.', opts: AX, a: 3 },
        { n: 9, q: 'Sie und Ihr Partner suchen ab Juni eine Wohnung mit drei Zimmern. Ihr Hund ist alt und schafft keine Treppen mehr, deshalb muss die Wohnung im Erdgeschoss liegen.', opts: AX, a: 8 },
        { n: 10, q: 'Sie ziehen mit Ihrer Frau und Ihrer Katze um. Sie brauchen eine Wohnung mit drei Zimmern, die spätestens im Juni frei ist.', opts: AX, a: 2 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<p>Sehr geehrter Herr Novak,</p><p>Ihr bisheriger Tarif „Netz 50“ wird zum 30. September eingestellt. Ab dem 1. Oktober stellen wir Ihren Anschluss deshalb automatisch auf den Tarif „Netz 100“ um. Sie surfen dann doppelt so schnell wie bisher. Der monatliche Preis steigt von 29,90 Euro auf 34,90 Euro; in den ersten sechs Monaten zahlen Sie jedoch weiter den alten Preis. Ihren Router können Sie behalten, ein Technikerbesuch ist nicht nötig.</p><p>Sie müssen nichts unternehmen, wenn Sie mit der Umstellung einverstanden sind. Möchten Sie den neuen Tarif nicht, können Sie Ihren Vertrag bis zum 31. August schriftlich kündigen, ohne die normale Kündigungsfrist einzuhalten. Ihre Telefonnummer dürfen Sie in diesem Fall zu einem anderen Anbieter mitnehmen. Fragen beantwortet unser Kundenservice montags bis samstags unter 0800 555 01 90.</p><p>Mit freundlichen Grüßen<br>Ihr Team von Talnetz</p>`,
        items: [
          { n: 11, q: 'Im ersten halben Jahr nach der Umstellung wird das Internet für Herrn Novak noch nicht teurer.', opts: RF, a: 0 },
          { n: 12, q: 'Wenn Herr Novak den neuen Tarif akzeptiert, …', opts: ['muss er das dem Anbieter bis Ende August schreiben.', 'braucht er sich um nichts zu kümmern.', 'bekommt er von einem Techniker ein neues Gerät.'], a: 1 },
        ],
      },
      {
        html: `<h4>Stadtbibliothek Neuhofen – Neue Regeln ab 1. Februar</h4><p>Liebe Leserinnen und Leser,</p><p>ab dem 1. Februar gelten in unserer Bibliothek einige Änderungen. Bücher können Sie weiterhin vier Wochen ausleihen; für Filme und Spiele verkürzen wir die Leihfrist dagegen von zwei Wochen auf eine Woche, weil die Nachfrage sehr hoch ist. Verlängern können Sie alle Medien zweimal – online, telefonisch oder an der Theke –, sofern sie niemand anderes vorbestellt hat.</p><p>Neu ist auch: Wer Medien zu spät zurückbringt, bekommt keine Mahnung mehr per Post, sondern nur noch per E-Mail. Bitte prüfen Sie daher, ob Ihre E-Mail-Adresse bei uns noch aktuell ist. Die Gebühr beträgt wie bisher 50 Cent pro Medium und Woche.</p><p>Der Jahresausweis kostet für Erwachsene künftig 18 statt 15 Euro. Für Kinder und Jugendliche unter 18 Jahren bleibt er kostenlos.</p><p>Ihr Bibliotheksteam</p>`,
        items: [
          { n: 13, q: 'Ein Buch, das ein anderer Leser reserviert hat, kann man trotzdem noch einmal verlängern.', opts: RF, a: 1 },
          { n: 14, q: 'Wer ein Buch zu spät zurückgibt, …', opts: ['muss ab Februar mehr bezahlen als bisher.', 'bekommt deshalb einen Brief von der Bibliothek.', 'wird darüber nicht mehr auf Papier informiert.'], a: 2 },
        ],
      },
      {
        html: `<h4>Freibad öffnet in diesem Jahr später</h4><p>Talheim. Das Freibad am Mühlenweg startet nicht wie üblich Mitte Mai, sondern erst am 14. Juni in die Saison. Grund ist die Reparatur des großen Schwimmbeckens, die länger dauert als geplant: Bei den Arbeiten wurden weitere Schäden an den Rohren entdeckt. Das Hallenbad, das sonst Ende Mai schließt, bleibt deshalb bis zum 13. Juni geöffnet.</p><p>Wer schon eine Saisonkarte für das Freibad gekauft hat, kann sie bis zur Eröffnung auch im Hallenbad benutzen. Eine Rückzahlung ist dagegen nicht vorgesehen. „Wir wissen, dass viele Familien enttäuscht sind“, sagt Bäderleiter Arne Vosskamp. „Dafür verlängern wir die Saison bei gutem Wetter bis Ende September.“ Normalerweise schließt das Freibad schon am ersten Sonntag im September. Die Eintrittspreise bleiben unverändert.</p>`,
        items: [
          { n: 15, q: 'Mit einer Saisonkarte für das Freibad kann man Anfang Juni im Hallenbad schwimmen.', opts: RF, a: 0 },
          { n: 16, q: 'Das Freibad …', opts: ['soll im Herbst später schließen als sonst, wenn das Wetter schön ist.', 'gibt Besitzern einer Saisonkarte einen Teil des Geldes zurück.', 'öffnet später, weil das Hallenbad repariert werden muss.'], a: 0 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Online bestellt – und es gefällt nicht?</h4>
<p>Wer im Internet bei einem Händler einkauft, kann die Ware vorher nicht ansehen oder anprobieren. Deshalb haben Kundinnen und Kunden ein Widerrufsrecht: Innerhalb von 14 Tagen dürfen sie den Kauf rückgängig machen, ohne einen Grund zu nennen. Die Frist beginnt nicht am Tag der Bestellung, sondern erst, wenn Sie die Ware erhalten haben.</p>
<p>Wichtig: Rechtlich reicht es nicht, das Paket einfach zurückzuschicken. Sie müssen dem Händler deutlich mitteilen, dass Sie den Kauf widerrufen, am besten per E-Mail oder mit dem Formular, das oft im Paket liegt. Viele Shops sind allerdings großzügiger und akzeptieren auch eine Rücksendung ohne Erklärung.</p>
<p>Nach dem Widerruf muss der Händler Ihnen den Kaufpreis und die Kosten für die normale Lieferung innerhalb von 14 Tagen erstatten. Die Kosten für die Rücksendung tragen dagegen in der Regel Sie selbst, wenn der Händler nicht freiwillig anbietet, sie zu übernehmen.</p>
<p>Nicht jede Ware kann man zurückgeben. Ausgenommen sind zum Beispiel Produkte, die extra für Sie angefertigt wurden, etwa ein Fotobuch, sowie frische Lebensmittel. Und bei Käufen von Privatpersonen gibt es normalerweise gar kein Widerrufsrecht.</p>`,
      items: [
        { n: 17, q: 'Wer am 3. Mai bestellt und das Paket am 8. Mai bekommt, kann den Kauf auch am 20. Mai noch widerrufen.', opts: RF, a: 0 },
        { n: 18, q: 'Das Porto für das Zurückschicken der Ware muss normalerweise der Händler bezahlen.', opts: RF, a: 1 },
        { n: 19, q: 'Einen Kalender mit eigenen Familienbildern, den man im Internet hat drucken lassen, kann man in der Regel nicht zurückgeben.', opts: RF, a: 0 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrte Frau Albrecht,</p>
<p>wir sind im März nach Neuhofen gezogen und interessieren uns sehr ${gap(20)} einen Platz in Ihrer Kindertagesstätte. Unsere Tochter Mira wird im Juli drei Jahre alt und hat an unserem alten Wohnort bereits eine Krippe besucht.</p>
<p>${gap(21)} meine Frau ab September wieder ganztags arbeitet, brauchen wir eine Betreuung von 8 bis 15 Uhr mit Mittagessen. ${gap(22)} Sie uns bitte mitteilen, ob ab August noch ein Platz frei ist und wie hoch der monatliche Beitrag ist?</p>
<p>Gern würden wir vorher ${gap(23)} einem Besuchstag teilnehmen, um die Gruppe und die Erzieherinnen kennenzulernen. Das wäre für uns ganz einfach, denn wir wohnen nur fünf Minuten von ${gap(24)} Kita entfernt.</p>
<p>${gap(25)} im Moment kein Platz frei ist, bitten wir Sie, Mira auf die Warteliste zu setzen. Schreiben Sie uns bitte auch, welche Unterlagen Sie für die Anmeldung benötigen.</p>
<p>Vielen Dank im Voraus für Ihre Antwort.</p>
<p>Mit freundlichen Grüßen<br>Tomasz Wolny</p>`,
      items: [
        { n: 20, q: '', opts: ['an', 'um', 'für'], a: 2 },
        { n: 21, q: '', opts: ['Obwohl', 'Weil', 'Deshalb'], a: 1 },
        { n: 22, q: '', opts: ['Könnten', 'Hätten', 'Wären'], a: 0 },
        { n: 23, q: '', opts: ['an', 'bei', 'in'], a: 0 },
        { n: 24, q: '', opts: ['Ihre', 'Ihrer', 'Ihren'], a: 1 },
        { n: 25, q: '', opts: ['Falls', 'Ob', 'Damit'], a: 0 },
      ],
    }], { gaps: true }),
  ],
};
