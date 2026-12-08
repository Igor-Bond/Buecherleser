import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v41', title: 'Variante 1', about: 'Rathaus · Veranstaltungen in der Stadt · Arbeitszeiterfassung, Sperrmüll, Kursverschiebung · Mülltrennung und Bußgelder · Antrag auf eine Kur',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>Rathaus Marlenburg – Wegweiser</h3>
<p><b>3. Stock</b> Standesamt: Eheschließungen, Geburts- und Sterbeurkunden · Stadtkasse: Zahlung von Gebühren und Steuern, auch bar · Büro der Bürgermeisterin</p>
<p><b>2. Stock</b> Ordnungsamt: Bewohnerparkausweise, Gewerbeanmeldung, Lärmbeschwerden · Steueramt: Hundesteuer, Grundsteuer (nur Auskunft, keine Zahlung) · Elterngeld- und Wohngeldstelle</p>
<p><b>1. Stock</b> Bürgerbüro: An- und Ummeldung des Wohnsitzes, Personalausweis und Reisepass (nur Antrag), Führungszeugnis · Kfz-Zulassung: Fahrzeuge an- und abmelden</p>
<p><b>Erdgeschoss</b> Information · Ausgabe fertiger Ausweise und Pässe (ohne Termin) · Fundbüro · Kassenautomat (nur Kartenzahlung) · Passbildautomat</p>
<p><b>Untergeschoss</b> Stadtarchiv · Kantine (für Besucher 11.30–14 Uhr geöffnet)</p></div>`,
      items: [
        { n: 1, q: 'Vor vier Wochen haben Sie einen neuen Reisepass beantragt. Gestern kam die Nachricht, dass er fertig ist, und Sie wollen ihn heute holen.', opts: ['1. Stock', 'Erdgeschoss', 'anderer Stock'], a: 1 },
        { n: 2, q: 'Sie sind letzte Woche innerhalb der Stadt in eine größere Wohnung gezogen und müssen der Stadt nun Ihre neue Adresse mitteilen.', opts: ['1. Stock', '3. Stock', 'anderer Stock'], a: 0 },
        { n: 3, q: 'Den Antrag auf Elterngeld haben Sie schon ausgefüllt. Es fehlt Ihnen nur noch die Urkunde über die Geburt Ihres Sohnes, und die wollen Sie heute besorgen.', opts: ['1. Stock', '2. Stock', 'anderer Stock'], a: 2 },
        { n: 4, q: 'Vor Ihrem Haus stehen abends immer fremde Autos. Sie möchten einen Ausweis beantragen, mit dem Sie als Anwohner in Ihrer Straße parken dürfen.', opts: ['1. Stock', '2. Stock', 'anderer Stock'], a: 1 },
        { n: 5, q: 'Sie haben eine Mahnung bekommen, weil die Steuer für Ihren Hund noch offen ist. Eine Bankkarte haben Sie nicht dabei, Sie möchten den Betrag gleich mit Bargeld bezahlen.', opts: ['2. Stock', 'Erdgeschoss', 'anderer Stock'], a: 2 },
      ],
    }]),
    part(2, [{
      html: [
        ad('a', 'Kinderfest im Stadtpark', 'Sonntag, 11–17 Uhr: Hüpfburg, Kinderschminken, Spiele für Kinder von 3 bis 12 Jahren. Eintritt und alle Angebote frei. Bei Regen in der Turnhalle am Park.'),
        ad('b', 'Familiensonntag im Stadtmuseum', 'So., 14 Uhr: Führung zur Geschichte unserer Stadt für Eltern und Kinder ab 6 Jahren, danach Basteln. Erwachsene 6 €, Kinder 3 €.'),
        ad('c', 'Kammerkonzert im Schloss', 'Freitag, 20 Uhr: Werke von Mozart und Schubert im Spiegelsaal. Karten ab 24 € an der Abendkasse oder unter Tel. 0471 555 01 33.'),
        ad('d', 'Salsa-Nacht im Tanzstudio Rivera', 'Samstag ab 21 Uhr, Eintritt 8 €. Nur für Fortgeschrittene – an diesem Abend gibt es keinen Unterricht.'),
        ad('e', 'Stadtführung „Alte Mauern“', 'Mittwochs und freitags um 10 Uhr: 90 Minuten durch die Altstadt, vom Mittelalter bis heute. Treffpunkt Marktbrunnen, 7 € pro Person.'),
        ad('f', 'Flohmarkt auf dem Rathausplatz', 'Samstag, 8–14 Uhr, nur für Privatleute. Standgebühr 10 €, Tische können Sie vor Ort für 5 € leihen. Anmeldung: Tel. 0471 555 01 46.'),
        ad('g', 'Tanzabend im Bürgerhaus', 'Samstag, 20 Uhr, Musik aus fünf Jahrzehnten. Ab 19 Uhr zeigt eine Tanzlehrerin Anfängern die wichtigsten Schritte. Eintritt 8 €, Kurs inklusive.'),
        ad('h', 'Kindersachen-Basar der Kita Sonnenhof', 'Sa., 9–13 Uhr: Kleidung, Spielzeug, Kinderwagen. Verkäufer zahlen 5 € und müssen einen eigenen Tisch mitbringen. Tel. 0471 555 01 59.'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie möchten am Samstagabend mit Ihrer Frau tanzen gehen. Sie haben beide noch nie getanzt und möchten deshalb vorher ein paar Schritte lernen.', opts: AX, a: 6 },
        { n: 7, q: 'Sie suchen für Sonntag ein Programm für Ihre Kinder (6 und 8 Jahre). Weil das Geld in diesem Monat knapp ist, darf es nichts kosten.', opts: AX, a: 0 },
        { n: 8, q: 'Sie wohnen erst seit Kurzem hier und möchten bei einer Führung etwas über die Vergangenheit der Stadt erfahren. Am Wochenende arbeiten Sie, frei haben Sie nur von Montag bis Freitag am Vormittag.', opts: AX, a: 4 },
        { n: 9, q: 'Ihre Kinder sind aus vielen Sachen herausgewachsen. Sie möchten die Kleidung und das Spielzeug selbst verkaufen, haben aber keinen Tisch, den Sie mitnehmen könnten.', opts: AX, a: 5 },
        { n: 10, q: 'Ihre Schwester kommt am Freitag zu Besuch und liebt klassische Musik. Sie möchten am Abend mit ihr in ein Konzert gehen, können aber höchstens 15 Euro pro Karte ausgeben.', opts: AX, a: 8 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Aushang: Neue Arbeitszeiterfassung ab 1. März</h4><p>Liebe Kolleginnen und Kollegen,</p><p>ab dem 1. März erfassen wir die Arbeitszeit nicht mehr auf Papier, sondern elektronisch. An beiden Eingängen hängt dann ein Terminal. Bitte halten Sie dort Ihren Mitarbeiterausweis an das Gerät, wenn Sie kommen und wenn Sie gehen. Die Mittagspause von 30 Minuten wird automatisch abgezogen; nur wer länger Pause macht, bucht sich bitte zusätzlich aus und wieder ein.</p><p>Haben Sie eine Buchung vergessen, melden Sie das spätestens am folgenden Arbeitstag Ihrer Teamleitung, die die Zeit dann nachträgt. Den Stand Ihres Zeitkontos können Sie jederzeit am Terminal ansehen. Überstunden müssen wie bisher vorher genehmigt werden; nicht genehmigte Mehrarbeit wird dem Zeitkonto nicht gutgeschrieben. Eine kurze Einweisung findet am 26. Februar um 14 Uhr in der Kantine statt.</p><p>Ihre Personalabteilung<br>Hollweg Verpackungen GmbH</p>`,
        items: [
          { n: 11, q: 'Wer mittags eine halbe Stunde Pause macht, muss sich dafür am Terminal aus- und wieder einbuchen.', opts: RF, a: 1 },
          { n: 12, q: 'Wer am Feierabend nicht daran gedacht hat, den Ausweis an das Gerät zu halten, …', opts: ['kann den Fehler später selbst am Terminal korrigieren.', 'bekommt für diesen Tag keine Arbeitszeit gutgeschrieben.', 'soll bis zum nächsten Arbeitstag seiner Teamleitung Bescheid sagen.'], a: 2 },
        ],
      },
      {
        html: `<h4>Sperrmüll: So funktioniert die Abholung</h4><p>Die Stadt Marlenburg holt Sperrmüll nicht an festen Tagen ab, sondern nur nach Anmeldung. Jeder Haushalt kann zweimal im Jahr kostenlos einen Termin bestellen, online oder telefonisch unter 0471 555 01 20; jede weitere Abholung kostet 25 Euro. Den Termin erhalten Sie in der Regel innerhalb von drei Wochen per Post.</p><p>Stellen Sie die Gegenstände frühestens am Abend vor dem Termin und spätestens bis 6 Uhr am Abholtag so an den Straßenrand, dass der Gehweg frei bleibt. Mitgenommen werden zum Beispiel Möbel, Matratzen und Teppiche, insgesamt jedoch höchstens drei Kubikmeter. Elektrogeräte, Farbreste und Bauschutt gehören nicht zum Sperrmüll; sie können dienstags bis samstags beim Wertstoffhof in der Hafenstraße abgegeben werden. Wer Sperrmüll ohne Termin an die Straße stellt, muss mit einem Bußgeld rechnen.</p>`,
        items: [
          { n: 13, q: 'Lässt ein Haushalt im selben Jahr zum dritten Mal Sperrmüll abholen, muss er dafür bezahlen.', opts: RF, a: 0 },
          { n: 14, q: 'Einen alten Kühlschrank …', opts: ['nimmt der Sperrmüll nicht mit, man kann ihn aber zum Wertstoffhof bringen.', 'holt die Stadt zusammen mit Möbeln und Matratzen ab.', 'darf man erst am Abend vor dem Termin an den Straßenrand stellen.'], a: 0 },
        ],
      },
      {
        html: `<p>Sehr geehrte Frau Okafor,</p><p>vielen Dank für Ihre Anmeldung zum Kurs „Deutsch für den Beruf“. Leider müssen wir Ihnen mitteilen, dass der Kurs nicht wie geplant am 4. September beginnen kann, weil die Kursleiterin erkrankt ist. Neuer Starttermin ist Montag, der 18. September. Der Unterricht findet weiterhin montags und mittwochs von 18 bis 20.15 Uhr statt, allerdings nicht in der Hauptstelle, sondern im Schulzentrum Nord, Raum 2.07.</p><p>Damit keine Stunde ausfällt, endet der Kurs auch zwei Wochen später als angekündigt, also erst am Mittwoch, dem 13. Dezember. Die Kursgebühr von 180 Euro bleibt gleich. Falls Ihnen die neuen Termine nicht passen, können Sie bis zum 11. September kostenlos zurücktreten; danach berechnen wir 30 Euro Bearbeitungsgebühr. Eine kurze E-Mail genügt.</p><p>Mit freundlichen Grüßen<br>Tamara Wiesinger, Volkshochschule Marlenburg</p>`,
        items: [
          { n: 15, q: 'Trotz des späteren Beginns bekommen die Teilnehmer so viele Unterrichtsstunden wie ursprünglich geplant.', opts: RF, a: 0 },
          { n: 16, q: 'Frau Okafor …', opts: ['muss für den Kurs jetzt 30 Euro mehr bezahlen.', 'kann sich ohne Kosten abmelden, wenn sie das rechtzeitig tut.', 'hat an anderen Wochentagen Unterricht als bisher vorgesehen.'], a: 1 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Müll richtig trennen – sonst kann es teuer werden</h4>
<p>In Deutschland sind Haushalte grundsätzlich verpflichtet, ihren Abfall zu trennen. Papier, Bioabfall, Verpackungen und Restmüll kommen in verschiedene Tonnen, Glas wird in Containern gesammelt. Welche Farbe die Tonnen haben und wann sie geleert werden, regelt jede Stadt oder Gemeinde selbst; die Regeln finden Sie im Abfallkalender Ihres Wohnorts.</p>
<p>Wer falsch trennt, muss zunächst meist nur damit rechnen, dass die Tonne stehen bleibt. Die Müllabfuhr klebt dann häufig einen Hinweis darauf, und der Inhalt muss neu sortiert oder gegen eine Gebühr als Restmüll abgeholt werden. In Mietshäusern zahlen diese zusätzlichen Kosten in der Regel alle Mieter gemeinsam über die Nebenkosten – auch diejenigen, die sorgfältig getrennt haben.</p>
<p>Bußgelder sind möglich, werden aber vor allem dann verhängt, wenn jemand wiederholt oder absichtlich gegen die Regeln verstößt. Deutlich teurer wird es, wenn Müll einfach in der Natur oder neben den Containern abgestellt wird: Je nach Bundesland und Menge kann das mehrere hundert Euro kosten. Das gilt auch für Kartons oder Tüten, die man neben einen vollen Altglascontainer stellt.</p>
<p>Batterien, Farben und Energiesparlampen gehören übrigens nie in die Tonnen zu Hause, sondern zum Wertstoffhof oder in die Sammelboxen der Geschäfte.</p>`,
      items: [
        { n: 17, q: 'Wird in einem Mietshaus falsch getrennt, kann das auch für Mieter teurer werden, die selbst alles richtig gemacht haben.', opts: RF, a: 0 },
        { n: 18, q: 'Schon beim ersten Fehler beim Sortieren muss man normalerweise ein Bußgeld bezahlen.', opts: RF, a: 1 },
        { n: 19, q: 'Wer Verpackungen neben einem überfüllten Glascontainer zurücklässt, kann dafür ein Bußgeld bekommen.', opts: RF, a: 0 },
      ],
    }]),
    part(5, [{
      html: `<p><b>Antrag auf eine Kur – Versichertennummer K 204 558 113</b></p>
<p>Sehr geehrte Damen und Herren,</p>
<p>seit über einem Jahr habe ich starke Rückenschmerzen. ${gap(20)} ich regelmäßig zur Krankengymnastik gehe und jeden Tag Übungen mache, sind die Beschwerden bisher nicht besser geworden. Mein Hausarzt, Herr Dr. Brandmeier, hat mir deshalb ${gap(21)} einer Kur geraten. Seine Bescheinigung und den ausgefüllten Antrag finden Sie in der Anlage.</p>
<p>Ich arbeite als Lagerist bei einer Spedition und muss dort oft schwer heben. Wegen ${gap(22)} Arbeit im Schichtdienst wäre für mich ein Termin im März oder April am günstigsten, weil in diesen Monaten in der Firma weniger zu tun ist.</p>
<p>${gap(23)} Sie noch weitere Unterlagen benötigen, schicke ich sie Ihnen gern zu. Ich ${gap(24)} Ihnen sehr dankbar, wenn Sie meinen Antrag bald prüfen könnten. Bitte teilen Sie mir Ihre Entscheidung schriftlich mit, ${gap(25)} ich die Kur rechtzeitig mit meinem Arbeitgeber planen kann.</p>
<p>Mit freundlichen Grüßen<br>Milan Petrović</p>`,
      items: [
        { n: 20, q: '', opts: ['Weil', 'Obwohl', 'Damit'], a: 1 },
        { n: 21, q: '', opts: ['zu', 'für', 'an'], a: 0 },
        { n: 22, q: '', opts: ['meiner', 'meine', 'meinem'], a: 0 },
        { n: 23, q: '', opts: ['Damit', 'Falls', 'Ob'], a: 1 },
        { n: 24, q: '', opts: ['würde', 'wäre', 'hätte'], a: 1 },
        { n: 25, q: '', opts: ['obwohl', 'trotzdem', 'damit'], a: 2 },
      ],
    }], { gaps: true }),
  ],
};
