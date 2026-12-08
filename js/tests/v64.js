import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v64', title: 'Variante 4', about: 'Volkshochschule im Internet · Angebote für Senioren · Ganztagsangebot, Versicherungsschaden, Sperrmüll · Handyvertrag und Kostenfallen · Renovierung im Haus',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>vhs-marlenau.example – Volkshochschule Marlenau</h3>
<p>Wenn nichts anderes angegeben ist, richten sich unsere Kurse an Erwachsene ab 18 Jahren.</p>
<p><b>Deutsch & Integration</b> Integrationskurse · Deutsch A1 bis C1 · Sprachprüfungen · Einbürgerungstest: Termine und Anmeldung</p>
<p><b>Fremdsprachen</b> Englisch · Spanisch · Türkisch · Arabisch · Auffrischungs- und Konversationskurse</p>
<p><b>Beruf & Computer</b> Textverarbeitung · Tabellen · Präsentationen · Bewerbungstraining · Buchführung</p>
<p><b>Gesundheit & Bewegung</b> Yoga · Rückenfit · Entspannung · Erste Hilfe – alle Kurse in unseren Räumen</p>
<p><b>Kreativ & Kultur</b> Malen · Nähen · Fotografie · Gitarre · Theater</p>
<p><b>Gesellschaft & Leben</b> Vorträge zu Politik, Recht, Rente und Verbraucherfragen · Erziehung · Stadtführungen</p>
<p><b>Schulabschlüsse</b> Hauptschul- und Realschulabschluss am Abend · Vorbereitung in Mathematik und Englisch (nur für Teilnehmende der Abschlusskurse)</p>
<p><b>Junge vhs</b> Ferienkurse für Kinder und Jugendliche bis 17 Jahre: Sprachen, Computer, Kreatives</p>
<p><b>vhs digital</b> Kurse aus allen Bereichen, die nur im Internet stattfinden – sie stehen ausschließlich hier</p>
<p><b>Service</b> Anmeldung und Abmeldung · Ermäßigungen · Bildungsgutschein · Räume und Anfahrt · Teilnahmebescheinigungen</p></div>`,
      items: [
        { n: 1, q: 'Sie wollen den deutschen Pass beantragen. Dafür fehlt Ihnen noch die Prüfung mit den Fragen zu Politik, Geschichte und Gesellschaft in Deutschland, und Sie suchen einen Termin.', opts: ['Deutsch & Integration', 'Gesellschaft & Leben', 'andere Rubrik'], a: 0 },
        { n: 2, q: 'Ihr 15-jähriger Sohn muss in der Schule bald ein Referat halten. In den Osterferien möchte er lernen, wie man dafür am Computer Folien gestaltet.', opts: ['Beruf & Computer', 'Junge vhs', 'andere Rubrik'], a: 1 },
        { n: 3, q: 'Sie möchten irgendwann den Realschulabschluss nachholen, haben sich aber noch für keinen Kurs angemeldet. Zuerst wollen Sie Ihr Englisch aus der Schulzeit wieder in Schwung bringen.', opts: ['Schulabschlüsse', 'Fremdsprachen', 'andere Rubrik'], a: 1 },
        { n: 4, q: 'Sie haben oft Rückenschmerzen und möchten etwas dagegen tun. Wegen Ihrer wechselnden Schichten suchen Sie einen Kurs, an dem Sie zu Hause vor dem Bildschirm teilnehmen können.', opts: ['Gesundheit & Bewegung', 'Beruf & Computer', 'andere Rubrik'], a: 2 },
        { n: 5, q: 'Sie beziehen Wohngeld und haben gehört, dass Sie deshalb für einen Kurs weniger bezahlen müssen. Sie möchten nachlesen, welchen Nachweis die Volkshochschule dafür verlangt.', opts: ['Service', 'Gesellschaft & Leben', 'andere Rubrik'], a: 0 },
      ],
    }], { instr: 'Sie lesen eine Seite im Internet. Lesen Sie die Aufgaben 1–5 und die Übersicht. Wo finden Sie etwas Passendes? Wählen Sie a, b oder c.', ru: 'Прочитайте обзор сайта и выберите подходящую рубрику.' }),
    part(2, [{
      html: [
        ad('a', 'Smartphone-Kurs für Einsteiger ab 60', 'Sechs Termine in der kleinen Gruppe (höchstens 8 Personen), immer dienstags 14–15.30 Uhr im Seniorenzentrum Am Mühlbach. 45 €. Übungsgeräte werden gestellt. Tel. 0151 555 03 12'),
        ad('b', 'Handy-Sprechstunde 60plus', 'Ehrenamtliche erklären Ihnen einzeln und in Ruhe Ihr eigenes Handy oder Tablet – bitte Gerät mitbringen. Jeden Donnerstag 10–12 Uhr im Stadtteiltreff Lindenhof. Kostenlos, ohne Anmeldung. Tel. 0151 555 03 25'),
        ad('c', 'Seniorentaxi Marlenau', 'Für alle ab 70: Fahrten im Stadtgebiet zum halben Preis, auch zum Arzt. Der Fahrer hilft beim Ein- und Aussteigen und bringt Sie bis zur Tür; faltbare Rollstühle werden mitgenommen. Keine Begleitung in die Praxis. Tel. 0151 555 03 31'),
        ad('d', 'Begleitdienst „Hand in Hand“', 'Wir holen Sie zu Hause ab, begleiten Sie zum Arzt oder zur Behörde und bleiben auf Wunsch während des ganzen Termins bei Ihnen. Auch für Rollstuhlfahrer. 12 € pro Stunde, Anmeldung mindestens drei Tage vorher. Tel. 0151 555 03 46'),
        ad('e', 'Sitzgymnastik und Sturzvorbeugung', 'Übungen im Sitzen und am Stuhl für alle, die nicht mehr sicher auf den Beinen sind. Mittwochs 10–11 Uhr, Gemeindehaus St. Anna (ebenerdig). 3 € pro Termin, Einstieg und Ausstieg jederzeit. Tel. 0151 555 03 54'),
        ad('f', 'Mittagstisch im Seniorenzentrum Am Mühlbach', 'Mo–Fr um 12 Uhr warmes Essen in geselliger Runde, 5,50 €, auch vegetarisch. Anmeldung bis zum Vortag. Wer nicht gut zu Fuß ist, wird im ganzen Stadtgebiet abgeholt und zurückgebracht (2 €). Tel. 0151 555 03 67'),
        ad('g', 'Fit ab 65 – Gymnastik und Wandern', 'Montags 9.30 Uhr Gymnastik in der Turnhalle Weiherschule (1. Stock, kein Aufzug), einmal im Monat Wanderung über 8 km. Jahresbeitrag 60 €, Kündigung zum Jahresende. Tel. 0151 555 03 73'),
        ad('h', 'Essen auf Rädern Kordes', 'Wir bringen Ihnen täglich, auch am Wochenende, ein warmes Mittagessen bis an die Wohnungstür. Menü ab 7,90 €, auf Wunsch Schonkost oder vegetarisch. Bestellung wochenweise. Tel. 0151 555 03 88'),
      ].join(''),
      items: [
        { n: 6, q: 'Ihr Vater (68) will endlich lernen, mit einem Smartphone umzugehen – am liebsten in einem richtigen Kurs mit mehreren Terminen. Ein eigenes Gerät hat er noch nicht. Dienstags und donnerstags betreut er den ganzen Tag seine Enkel.', opts: AX, a: 8 },
        { n: 7, q: 'Ihr Vater (81) sitzt im Rollstuhl und hat am Donnerstag in zwei Wochen einen Termin beim Augenarzt. Sie selbst müssen arbeiten. Jemand soll ihn zu Hause abholen und auch beim Gespräch mit dem Arzt dabei sein, weil er schlecht hört.', opts: AX, a: 3 },
        { n: 8, q: 'Ihre Nachbarin (79) ist zweimal gestürzt und geht seitdem unsicher. Der Arzt rät ihr zu regelmäßiger Bewegung. Treppen schafft sie nicht mehr, und sie will sich nicht gleich für ein ganzes Jahr festlegen.', opts: AX, a: 4 },
        { n: 9, q: 'Ihre Mutter (74) hat ein Tablet geschenkt bekommen und kommt damit nicht zurecht. Sie wünscht sich, dass ihr jemand genau dieses Gerät erklärt, und zwar ihr allein. Geld möchte sie dafür nicht ausgeben.', opts: AX, a: 1 },
        { n: 10, q: 'Ihr Onkel (83) lebt seit dem Tod seiner Frau allein und kocht kaum noch. Sie möchten, dass er an Wochentagen etwas Warmes isst und dabei unter Leute kommt. Weite Wege zu Fuß schafft er allerdings nicht mehr.', opts: AX, a: 5 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<p>Liebe Eltern,</p><p>ab dem kommenden Schuljahr erweitert die Grundschule am Weiher ihr Ganztagsangebot. Bisher endete die Betreuung um 15 Uhr; künftig können die Kinder montags bis donnerstags bis 16.30 Uhr bleiben. Freitags findet wie bisher keine Nachmittagsbetreuung statt. Nach dem gemeinsamen Mittagessen, an dem alle angemeldeten Kinder teilnehmen müssen, gibt es eine Lernzeit für die Hausaufgaben, danach Sport-, Musik- und Bastelgruppen.</p><p>Die Betreuung selbst ist kostenlos, für das Essen berechnet die Stadt 4 Euro pro Tag. Familien mit Anspruch auf Leistungen aus dem Bildungspaket zahlen dafür nichts, müssen dies aber selbst beim Jobcenter beantragen.</p><p>Sie können Ihr Kind für zwei, drei oder vier feste Tage anmelden. Die Anmeldung gilt für das ganze Schuljahr; ein Wechsel der Tage ist nur zum Halbjahr möglich. Da wir lediglich 75 Plätze haben, werden zuerst Kinder von Alleinerziehenden und Kinder, deren Eltern beide berufstätig sind, berücksichtigt. Formulare, die nach dem 20. Mai im Sekretariat eingehen, kommen auf die Warteliste.</p><p>Mit freundlichen Grüßen<br>Margit Seebald, Schulleiterin</p>`,
        items: [
          { n: 11, q: 'Eltern ohne Anspruch auf das Bildungspaket, deren Kind an drei Tagen angemeldet ist, zahlen für den Ganztag zwölf Euro pro Woche.', opts: RF, a: 0 },
          { n: 12, q: 'Frau Demir hat ihre Tochter für Montag und Dienstag angemeldet. Im November tritt sie eine neue Stelle an und braucht die Betreuung nun mittwochs und donnerstags. Sie …', opts: ['kann die Tage sofort tauschen, weil sie jetzt berufstätig ist.', 'muss ein neues Formular abgeben und kommt damit auf die Warteliste.', 'kann die Tage erst einige Monate später ändern.'], a: 2 },
        ],
      },
      {
        html: `<p>Schadennummer HR-2291-07</p><p>Sehr geehrter Herr Novak,</p><p>wir haben Ihre Schadenmeldung vom 3. Februar geprüft. Sie teilen uns mit, dass am 28. Januar in Ihrer Küche der Schlauch der Spülmaschine geplatzt ist und dass dabei der Fußboden sowie ein Unterschrank Ihrer Küche beschädigt wurden.</p><p>Für bewegliche Sachen in Ihrer Wohnung, also für den Unterschrank, kommt Ihre Hausratversicherung auf. Laut Kostenvoranschlag der Schreinerei Holl beträgt der Schaden 340 Euro. Diesen Betrag erstatten wir Ihnen abzüglich der vereinbarten Selbstbeteiligung von 150 Euro; die Überweisung erfolgt innerhalb von 14 Tagen.</p><p>Der fest verlegte Fußboden dagegen gehört zum Gebäude und ist über Ihren Vertrag nicht versichert. Bitte wenden Sie sich deswegen an Ihren Vermieter, der den Schaden seiner Gebäudeversicherung melden kann.</p><p>Bewahren Sie die beschädigten Teile bitte auf, bis unsere Zahlung bei Ihnen eingegangen ist, und senden Sie uns nach der Reparatur eine Kopie der Rechnung. Sollte diese niedriger ausfallen als der Kostenvoranschlag, behalten wir uns vor, den Unterschied zurückzufordern.</p><p>Mit freundlichen Grüßen<br>Halvenia Versicherung, Schadenabteilung</p>`,
        items: [
          { n: 13, q: 'Die Versicherung überweist Herrn Novak für den Schrank den Betrag, den die Schreinerei genannt hat.', opts: RF, a: 1 },
          { n: 14, q: 'Was den Fußboden betrifft, …', opts: ['soll Herr Novak der Versicherung noch einen Kostenvoranschlag schicken.', 'muss Herr Novak mit der Person sprechen, von der er die Wohnung gemietet hat.', 'bekommt Herr Novak das Geld erst, wenn er die Rechnung vorgelegt hat.'], a: 1 },
        ],
      },
      {
        html: `<h4>Sperrmüll wird künftig nur noch auf Bestellung abgeholt</h4><p>Marlenau. Die festen Sperrmülltermine, an denen zweimal im Jahr alte Möbel einfach an die Straße gestellt werden konnten, gehören ab Januar der Vergangenheit an. Wie der städtische Abfallbetrieb mitteilt, wird Sperrmüll dann nur noch nach Anmeldung abgeholt. Jeder Haushalt hat pro Kalenderjahr Anspruch auf eine kostenlose Abholung; jede weitere kostet 25 Euro. Zwischen Anmeldung und Abholung liegen derzeit etwa drei Wochen.</p><p>Der Betrieb begründet die Umstellung damit, dass an den festen Terminen immer wieder Müll aus Nachbargemeinden dazugestellt wurde. „Die Straßen sahen danach tagelang schlimm aus“, so Betriebsleiter Arnulf Dreesen. Elektrogeräte werden nach wie vor nicht mitgenommen; sie können am Wertstoffhof abgegeben werden. Wer dort auch seine Möbel selbst anliefert, zahlt nichts und behält seinen Anspruch auf die kostenlose Abholung.</p><p>Ilka Brandhorst vom Mieterverein begrüßt die Änderung grundsätzlich. Drei Wochen Wartezeit seien jedoch zu lang, wenn jemand kurzfristig aus seiner Wohnung ausziehen müsse.</p>`,
        items: [
          { n: 15, q: 'Familie Roth lässt im nächsten Jahr im März ein Sofa und im Oktober einen Schrank vom Abfallbetrieb abholen. Für beide Abholungen zusammen muss sie nichts bezahlen.', opts: RF, a: 1 },
          { n: 16, q: 'Frau Brandhorst …', opts: ['hält die neue Regelung im Prinzip für richtig, sieht aber einen Nachteil bei Umzügen.', 'lehnt die Umstellung ab, weil die Abholung für Mieter zu teuer wird.', 'fordert, dass der Abfallbetrieb in Zukunft auch Elektrogeräte mitnimmt.'], a: 0 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Handyvertrag: So vermeiden Sie teure Überraschungen</h4>
<p>Ein Mobilfunkvertrag darf beim Abschluss höchstens 24 Monate laufen. Kündigen Sie nicht rechtzeitig, verlängert er sich zwar automatisch, doch anders als früher sind Sie dann nicht mehr für ein weiteres Jahr gebunden: Nach Ablauf der ersten Laufzeit können Sie jederzeit mit einer Frist von einem Monat kündigen.</p>
<p>Haben Sie den Vertrag im Internet oder am Telefon abgeschlossen, dürfen Sie ihn in der Regel innerhalb von 14 Tagen ohne Angabe von Gründen widerrufen. Wer dagegen im Laden unterschreibt, hat dieses Recht nicht – es sei denn, der Anbieter räumt es freiwillig ein.</p>
<p>Unerwartete Beträge auf der Rechnung stammen oft von sogenannten Drittanbietern, etwa für Spiele oder Abos, die man mit einem unbedachten Klick bestellt hat. Dagegen hilft eine Drittanbietersperre, die Ihr Anbieter auf Wunsch kostenlos einrichten muss. Bereits berechnete Beträge erhalten Sie dadurch allerdings nicht zurück; diese müssen Sie schriftlich beanstanden, am besten innerhalb von acht Wochen nach Erhalt der Rechnung.</p>
<p>Im Urlaub innerhalb der EU telefonieren und surfen Sie grundsätzlich zu denselben Preisen wie zu Hause. Vorsicht ist jedoch auf Schiffen und in Flugzeugen geboten sowie in Ländern, die nicht zur EU gehören, zum Beispiel in der Schweiz oder der Türkei: Dort gilt diese Regel nicht automatisch, und je nach Tarif können schon wenige Minuten im Internet teuer werden.</p>
<p>Wenn Sie eine Rechnung nicht bezahlen, darf der Anbieter Ihren Anschluss nicht sofort sperren. Das ist in der Regel erst erlaubt, wenn Sie mit mindestens 100 Euro im Rückstand sind und die Sperre zwei Wochen vorher schriftlich angekündigt wurde.</p>`,
      items: [
        { n: 17, q: 'Frau Lang hat ihren Vertrag vor 26 Monaten abgeschlossen und nie gekündigt. Wenn sie das jetzt tut, läuft der Vertrag trotzdem noch zehn Monate weiter.', opts: RF, a: 1 },
        { n: 18, q: 'Wer seinen Handyvertrag in einem Geschäft abgeschlossen hat, kann ihn normalerweise nicht nach einer Woche einfach wieder rückgängig machen.', opts: RF, a: 0 },
        { n: 19, q: 'Schuldet ein Kunde dem Anbieter 60 Euro, darf dieser den Anschluss sperren, sofern er das 14 Tage vorher schriftlich mitgeteilt hat.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p>Liebe Nachbarinnen und Nachbarn,</p>
<p>wie einige von Ihnen schon wissen, haben wir die Wohnung im zweiten Stock links gekauft. Bevor wir Mitte Mai einziehen, muss sie gründlich renoviert werden. Die Arbeiten beginnen am 3. März und dauern voraussichtlich sechs Wochen.</p>
<p>${gap(20)} der ersten beiden Wochen wird es leider laut, weil das alte Bad herausgerissen und eine Wand entfernt wird. Trotz aller Vorsicht lässt sich auch Staub im Treppenhaus nicht ganz vermeiden, ${gap(21)} wir Sie schon jetzt um Verständnis bitten. Die Firma hat uns aber zugesagt, auf alle Bewohner Rücksicht zu ${gap(22)}: Gearbeitet wird nur montags bis freitags zwischen 8 und 17 Uhr, und das Treppenhaus wird jeden Freitag auf unsere Kosten gereinigt.</p>
<p>Wir ${gap(23)} Sie gern früher informiert, doch der Termin steht erst seit gestern fest. Außerdem muss das Wasser im ganzen Haus zweimal für etwa drei Stunden abgestellt werden. An ${gap(24)} Tagen das sein wird, können wir noch nicht sagen; wir hängen aber rechtzeitig einen Zettel im Hausflur aus.</p>
<p>Da die Handwerker viel Material nach oben tragen müssen, bitten wir Sie ${gap(25)}, in dieser Zeit keine Kinderwagen und Fahrräder im Hausflur abzustellen. Sollte etwas beschädigt werden oder der Lärm einmal zu viel sein, rufen Sie uns bitte an: 0171 555 01 29.</p>
<p>Herzliche Grüße<br>Jelena und Marko Kovac</p>`,
      items: [
        { n: 20, q: '', opts: ['Während', 'Seit', 'Bei'], a: 0 },
        { n: 21, q: '', opts: ['worüber', 'womit', 'wofür'], a: 2 },
        { n: 22, q: '', opts: ['nehmen', 'geben', 'machen'], a: 0 },
        { n: 23, q: '', opts: ['wären', 'hätten', 'würden'], a: 1 },
        { n: 24, q: '', opts: ['welche', 'welcher', 'welchen'], a: 2 },
        { n: 25, q: '', opts: ['darum', 'dafür', 'danach'], a: 0 },
      ],
    }], { gaps: true }),
  ],
};
