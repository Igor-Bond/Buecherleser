import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v52', title: 'Variante 2', about: 'Ärztehaus · Garten und Balkon · Wasserzähler, Betriebspraktikum, Bürgeramt nur mit Termin · Minijob und Sozialversicherung · Schimmel in der Wohnung',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>Ärztehaus am Rosengarten – Wegweiser</h3>
<p><b>4. OG</b> Orthopädie Dr. Hansmann (alle Kassen) · HNO-Praxis Dr. Feldhues · Praxis für Psychotherapie Lohse</p>
<p><b>3. OG</b> Privatpraxis für Orthopädie und Sportmedizin Dr. Wittkamp (nur Privatversicherte und Selbstzahler) · Physiotherapie Brandl</p>
<p><b>2. OG</b> Kinder- und Jugendarztpraxis Dr. Okafor (Patienten bis zum 18. Geburtstag) · Frauenarztpraxis Dr. Lindqvist · Logopädie</p>
<p><b>1. OG</b> Hausarztpraxis Dr. Mertin und Kollegen · Zahnarztpraxis Dr. Ilić · Labor</p>
<p><b>Erdgeschoss</b> Apotheke am Rosengarten · Sanitätshaus Böhm (orthopädische Hilfsmittel nach Maß) · Information · Café</p>
<p><b>Untergeschoss</b> Radiologie Dr. Sommerfeldt (Röntgen, MRT) · Tiefgarage · Toiletten</p></div>`,
      items: [
        { n: 1, q: 'Ihr Knie tut seit Wochen weh, und Sie suchen einen Facharzt für Knochen und Gelenke. Sie sind bei einer gesetzlichen Krankenkasse versichert.', opts: ['3. OG', '1. OG', 'anderer Stock'], a: 2 },
        { n: 2, q: 'Ihre 16-jährige Tochter hat seit Tagen starke Ohrenschmerzen. Der Kinderarzt hat sie deshalb an einen Spezialisten überwiesen.', opts: ['2. OG', '4. OG', 'anderer Stock'], a: 1 },
        { n: 3, q: 'Ihr Orthopäde hat Ihnen Einlagen für die Schuhe verschrieben. Mit dem Rezept wollen Sie diese jetzt für Ihre Füße anfertigen lassen.', opts: ['Erdgeschoss', '3. OG', 'anderer Stock'], a: 0 },
        { n: 4, q: 'Ihr Sohn ist vor Kurzem 18 geworden und hat seit gestern Fieber und Husten. Bisher war er immer in der Kinderarztpraxis in diesem Haus.', opts: ['2. OG', '1. OG', 'anderer Stock'], a: 1 },
        { n: 5, q: 'Ihre Hausärztin möchte, dass von Ihrer Lunge eine Aufnahme gemacht wird, und hat Ihnen dafür eine Überweisung mitgegeben.', opts: ['Untergeschoss', '1. OG', 'anderer Stock'], a: 0 },
      ],
    }]),
    part(2, [{
      html: [
        ad('a', 'Kleingarten abzugeben', 'Anlage „Sonnenhang“, 280 m², Laube mit Strom- und Wasseranschluss, drei Obstbäume. Pacht 320 € im Jahr, Ablöse 900 €. Hunde sind in der Anlage nicht erlaubt. Tel. 0151 555 03 12'),
        ad('b', 'Gartengrundstück zu verpachten', '400 m² am Stadtrand, kleines Gartenhaus, Wasser aus dem Brunnen, kein Stromanschluss. 250 € jährlich, keine Ablöse. Hunde willkommen. Tel. 0151 555 03 25'),
        ad('c', 'Gemeinschaftsgarten Nordstadt', 'Wir vergeben Beete (10 m²) für 40 € pro Saison. Geräte und Wasser vorhanden, Strom nur im Vereinsraum. Eigene Hütten dürfen nicht gebaut werden. Hunde nur an der Leine.'),
        ad('d', 'Haushaltsauflösung', 'Elektro-Rasenmäher mit 25-m-Kabel, 40 €. Gartentisch mit 6 Stühlen (Kunststoff), 60 €. Nur Abholung am Samstag, 10–14 Uhr, Birkenweg 5.'),
        ad('e', 'Terrassenmöbel aus Holz', 'Tisch 140 × 80 cm mit 4 Stühlen, 2 Jahre alt, 130 €. Im Winter trocken lagern. Bringe die Möbel im Stadtgebiet gern vorbei. Tel. 0151 555 03 38'),
        ad('f', 'Balkonset aus Metall', 'Klapptisch 60 × 60 cm und 2 Klappstühle, rostfrei, können das ganze Jahr im Freien stehen. 70 €. Nur Selbstabholung. Tel. 0151 555 03 44'),
        ad('g', 'Akku-Rasenmäher', '2 Jahre alt, wenig benutzt, mit zwei Akkus und Ladegerät. Für Flächen bis 250 m². 95 € Festpreis. Tel. 0151 555 03 57'),
        ad('h', 'Gartencenter Grünland – Angebote der Woche', 'Benzin-Rasenmäher 189 €, Balkonset (Tisch + 2 Klappstühle, wetterfest) 99 €, Sitzgruppe mit 4 Stühlen 249 €. Lieferung im Stadtgebiet kostenlos.'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie möchten einen Garten pachten, in dem eine Hütte mit Stromanschluss steht. Wichtig ist Ihnen außerdem, dass Sie Ihren Hund dorthin mitnehmen dürfen.', opts: AX, a: 8 },
        { n: 7, q: 'Sie suchen für Ihre Familie einen Garten mit einer Hütte, in der Sie am Wochenende elektrisch kochen können. Die Pacht darf höchstens 350 Euro im Jahr kosten; für die Übernahme haben Sie 1.000 Euro gespart.', opts: AX, a: 0 },
        { n: 8, q: 'Zu Ihrer neuen Wohnung gehört ein kleiner Garten, in dem es keine Steckdose gibt. Sie suchen einen Rasenmäher, der dort trotzdem funktioniert, und wollen höchstens 120 Euro ausgeben.', opts: AX, a: 6 },
        { n: 9, q: 'Ihr Balkon ist sehr schmal. Sie suchen einen Tisch und zwei Stühle, die sich zusammenklappen lassen und auch bei Regen und im Winter draußen bleiben können. Mehr als 80 Euro möchten Sie nicht bezahlen.', opts: AX, a: 5 },
        { n: 10, q: 'Für Ihre Terrasse brauchen Sie einen Tisch mit mindestens vier Stühlen für höchstens 150 Euro. Da Sie kein Auto haben, müssen die Möbel zu Ihnen gebracht werden.', opts: AX, a: 4 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Austausch der Wasserzähler</h4><p>Sehr geehrte Mieterinnen und Mieter der Kastanienallee 22–26,</p><p>die Eichfrist der Kalt- und Warmwasserzähler in Ihrem Haus läuft in diesem Jahr ab. Die Zähler werden deshalb am Mittwoch, dem 8. Oktober, zwischen 8 und 13 Uhr von der Firma Aquaterm Messdienst ausgetauscht. Der Austausch dauert pro Wohnung etwa 20 Minuten; währenddessen wird das Wasser von den Monteuren kurz abgestellt. Kosten entstehen Ihnen dadurch nicht. Bitte sorgen Sie dafür, dass die Zähler in Küche und Bad frei zugänglich sind.</p><p>Sollten Sie an diesem Vormittag nicht zu Hause sein, können Sie Ihren Schlüssel einem Nachbarn überlassen oder bis spätestens 1. Oktober mit der Firma einen Ersatztermin vereinbaren. Dieser ist einmalig kostenlos. Erst wenn auch der Ersatztermin nicht eingehalten wird, werden dem Mieter 35 Euro für die zusätzliche Anfahrt berechnet. Die alten Zählerstände werden von den Monteuren notiert.</p><p>Mit freundlichen Grüßen<br>Hausverwaltung Rehbein</p>`,
        items: [
          { n: 11, q: 'Wer am 8. Oktober nicht zu Hause sein kann und deshalb einen anderen Termin braucht, muss dafür 35 Euro bezahlen.', opts: RF, a: 1 },
          { n: 12, q: 'Die Mieter sollen …', opts: ['vor dem Termin dafür sorgen, dass man gut an die Zähler herankommt.', 'die alten Zählerstände selbst notieren und der Hausverwaltung melden.', 'am Vormittag des 8. Oktober das Wasser in ihrer Wohnung abstellen.'], a: 0 },
        ],
      },
      {
        html: `<h4>Information zum Betriebspraktikum der 9. Klassen</h4><p>Liebe Eltern, liebe Schülerinnen und Schüler,</p><p>vom 2. bis 13. März findet für alle 9. Klassen das zweiwöchige Betriebspraktikum statt. Die Teilnahme ist verpflichtend, da das Praktikum als Unterrichtszeit gilt. Den Praktikumsplatz suchen sich die Jugendlichen selbst; der unterschriebene Vertrag mit dem Betrieb muss bis zum 16. Januar bei der Klassenleitung abgegeben werden. Wer bis dahin keinen Platz gefunden hat, wird von unserem Berufsberater, Herrn Brückner, bei der Suche unterstützt. Ein Praktikum im Betrieb der eigenen Eltern ist nicht zulässig.</p><p>Die tägliche Arbeitszeit darf sieben Stunden nicht überschreiten. Fahrtkosten werden von der Stadt nur erstattet, wenn der Betrieb mehr als drei Kilometer vom Wohnort entfernt liegt und der Antrag vor Beginn des Praktikums gestellt wurde. Im Krankheitsfall sind am selben Morgen sowohl der Betrieb als auch die Schule zu benachrichtigen.</p><p>Mit freundlichen Grüßen<br>Die Schulleitung der Gesamtschule am Weiher</p>`,
        items: [
          { n: 13, q: 'Jugendliche, die Mitte Januar noch keinen Betrieb haben, bekommen von der Schule Hilfe.', opts: RF, a: 0 },
          { n: 14, q: 'Das Geld für den Weg zum Betrieb …', opts: ['bekommen alle Jugendlichen nach dem Praktikum zurück.', 'zahlt der Betrieb, wenn er weiter als drei Kilometer entfernt ist.', 'gibt es nur, wenn man es beantragt, bevor das Praktikum anfängt.'], a: 2 },
        ],
      },
      {
        html: `<h4>Bürgeramt: Ab Juli nur noch mit Termin</h4><p>Lindhausen. Wer einen neuen Ausweis beantragen oder seinen Wohnsitz ummelden will, braucht im Bürgeramt künftig einen Termin. Wie die Stadtverwaltung mitteilte, werden vom 1. Juli an keine Wartenummern mehr ausgegeben. Termine können online oder telefonisch gebucht werden, frühestens jedoch vier Wochen im Voraus. Ohne Anmeldung werden nur noch Fundsachen angenommen und fertige Dokumente ausgegeben; dafür steht ein eigener Schalter zur Verfügung.</p><p>Mit der Umstellung reagiert die Stadt auf Beschwerden über Wartezeiten von bis zu drei Stunden. Zugleich werden die Öffnungszeiten geändert: Donnerstags ist das Amt künftig bis 19 Uhr statt bis 17 Uhr geöffnet, der Samstagvormittag entfällt dagegen. Wer einen gebuchten Termin nicht wahrnehmen kann, wird gebeten, ihn mindestens 24 Stunden vorher abzusagen, damit er neu vergeben werden kann.</p>`,
        items: [
          { n: 15, q: 'Wer seinen fertigen Personalausweis abholen möchte, muss dafür ab Juli vorher einen Termin buchen.', opts: RF, a: 1 },
          { n: 16, q: 'Das Bürgeramt …', opts: ['ist ab Juli zusätzlich am Samstagvormittag geöffnet.', 'schließt künftig an einem Wochentag später als bisher.', 'vergibt Termine höchstens 24 Stunden im Voraus.'], a: 1 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Minijob: Was gilt bei der Sozialversicherung?</h4>
<p>Als Minijob gilt eine Beschäftigung, bei der der Verdienst regelmäßig eine bestimmte Grenze nicht überschreitet. Sie liegt derzeit bei rund 600 Euro im Monat und steigt, sobald der gesetzliche Mindestlohn erhöht wird. Für Minijobber gelten besondere Regeln: Beiträge zur Kranken-, Pflege- und Arbeitslosenversicherung werden ihnen nicht vom Lohn abgezogen. Das bedeutet allerdings auch, dass man durch den Minijob allein nicht krankenversichert ist. Wer nicht bereits über den Ehepartner, das Studium oder eine Hauptbeschäftigung versichert ist, muss sich deshalb selbst um eine Krankenversicherung kümmern.</p>
<p>Anders ist es bei der Rente: Minijobber sind grundsätzlich rentenversicherungspflichtig und zahlen einen kleinen Eigenanteil. Davon kann man sich befreien lassen, indem man beim Arbeitgeber einen schriftlichen Antrag stellt. Dieser Schritt will jedoch gut überlegt sein, weil dadurch Ansprüche bei der Rente verloren gehen können.</p>
<p>Häufig wird übersehen, dass Minijobber im Arbeitsrecht nicht schlechter gestellt sind als andere Beschäftigte: Ihnen stehen der gesetzliche Mindestlohn, bezahlter Urlaub und in der Regel auch Lohnfortzahlung im Krankheitsfall zu. Gegen Arbeitsunfälle sind sie über den Arbeitgeber versichert.</p>
<p>Wer mehrere Minijobs gleichzeitig ausübt, muss beachten, dass die Verdienste zusammengerechnet werden. Wird die Grenze dadurch überschritten, gilt keine der Beschäftigungen mehr als Minijob, und es werden für alle die üblichen Sozialabgaben fällig.</p>`,
      items: [
        { n: 17, q: 'Wer nur einen Minijob hat und nicht auf anderem Weg versichert ist, braucht eine eigene Krankenversicherung.', opts: RF, a: 0 },
        { n: 18, q: 'Solange Minijobber keinen Antrag stellen, wird ein Teil ihres Lohns in die Rentenversicherung eingezahlt.', opts: RF, a: 0 },
        { n: 19, q: 'Bei zwei Minijobs gilt die Verdienstgrenze für jede der beiden Stellen einzeln.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrter Herr Vossberg,</p>
<p>seit dem 1. September wohne ich mit meiner Tochter in der Wohnung im zweiten Stock der Gartenstraße 9. Leider muss ich Ihnen mitteilen, dass sich im Schlafzimmer Schimmel gebildet hat. Betroffen sind ${gap(20)} die Außenwand als auch die Decke über dem Fenster.</p>
<p>Die Stelle, ${gap(21)} ich Ihnen bereits vor zwei Wochen am Telefon berichtet habe, ist inzwischen fast einen Quadratmeter groß. Ich lüfte mehrmals täglich und heize alle Räume regelmäßig; ${gap(22)} wird der Fleck von Woche zu Woche größer. Ein Bekannter, der als Maler arbeitet, vermutet, dass beim Einbau der neuen Fenster im Sommer ein Fehler gemacht ${gap(23)}.</p>
<p>Da meine Tochter Asthma hat, mache ich mir große Sorgen um ihre Gesundheit. Ich ${gap(24)} Ihnen deshalb sehr dankbar, wenn Sie sich den Schaden noch in dieser Woche ansehen und eine Fachfirma beauftragen könnten. Tagsüber erreichen Sie mich unter 0160 555 01 29.</p>
<p>${gap(25)} der Schimmel nicht bis zum 30. November beseitigt werden, sehe ich mich leider gezwungen, die Miete zu mindern. Fotos der betroffenen Stellen lege ich diesem Schreiben bei.</p>
<p>Mit freundlichen Grüßen<br>Dariusz Wolny</p>`,
      items: [
        { n: 20, q: '', opts: ['weder', 'entweder', 'sowohl'], a: 2 },
        { n: 21, q: '', opts: ['an die', 'mit der', 'von der'], a: 2 },
        { n: 22, q: '', opts: ['trotzdem', 'obwohl', 'denn'], a: 0 },
        { n: 23, q: '', opts: ['hat', 'hatte', 'wurde'], a: 2 },
        { n: 24, q: '', opts: ['würde', 'wäre', 'hätte'], a: 1 },
        { n: 25, q: '', opts: ['Sollte', 'Wenn', 'Falls'], a: 0 },
      ],
    }], { gaps: true }),
  ],
};
