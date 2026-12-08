import { part, RF, AF } from './fmt.js';

export default {
  id: 'h46', title: 'Variante 6', about: 'Umzugsfirma, Wartenummern im Rathaus, Geburtstagsfeier, Parkhaus · Unfall auf der Bundesstraße, Bürgerbüro, Fitnessstudio, Flohmarkt, Hitze und Gewitter · Waschmaschine, Jobwechsel, Blutabnahme, Badrenovierung · Kinder und Bildschirmzeit',
  parts: [
    part(1, [
      {
        audio: [['m1', 'Guten Tag, Frau Abebe, hier ist Kranz von der Umzugsfirma Blitz und Söhne. Ich rufe wegen Ihres Umzugs am Samstag, dem 9. Mai, an. Unser großer Lastwagen ist an dem Tag leider erst am Nachmittag frei. Wir könnten also nicht wie vereinbart um 8 Uhr, sondern erst um 14 Uhr anfangen. Falls Ihnen das zu spät ist, biete ich Ihnen den Freitag davor an, dann wie geplant um 8 Uhr. Am Freitag wäre der Umzug außerdem 60 Euro günstiger. Die Kartons, die Sie bestellt haben, werden auf jeden Fall schon am Mittwoch geliefert. Sagen Sie mir bitte bis morgen Mittag, wie Sie sich entscheiden. Auf Wiederhören.']],
        items: [{ n: 1, q: 'Was bietet Herr Kranz Frau Abebe an?', opts: ['Den Umzug am Samstag um 8 Uhr für 60 Euro weniger.', 'Einen Umzug am 8. Mai zur ursprünglichen Uhrzeit.', 'Die Lieferung der Kartons am Freitag statt am Mittwoch.'], a: 1 }],
      },
      {
        audio: [['f1', 'Sehr geehrte Besucherinnen und Besucher, bitte beachten Sie: Wegen eines technischen Problems werden die Wartenummern heute nicht auf dem Bildschirm angezeigt, sondern nur über Lautsprecher aufgerufen. Bitte bleiben Sie deshalb im Wartebereich im ersten Stock. Wer seinen Aufruf verpasst, muss leider eine neue Nummer ziehen. Nummern mit dem Buchstaben A werden an den Schaltern 1 bis 4 bedient, Nummern mit B für Ausweise und Pässe an Schalter 6. Für die Kraftfahrzeugstelle, Buchstabe C, werden heute keine Nummern mehr ausgegeben, da dort bereits zu viele Personen warten. Wer schon eine Nummer mit C hat, wird selbstverständlich noch bedient. Das Rathaus schließt um 12 Uhr 30.']],
        items: [{ n: 2, q: 'Was gilt für jemanden, der gerade ins Rathaus kommt und sein Auto anmelden will?', opts: ['Er wird an Schalter 6 bedient.', 'Er muss im ersten Stock auf seinen Aufruf warten.', 'Er muss es an einem anderen Tag noch einmal versuchen.'], a: 2 }],
      },
      {
        audio: [['f1', 'Hallo Selma, hier ist Britta. Du, wegen meines Geburtstags am Samstag: Wir feiern doch nicht bei mir im Garten, es soll ja den ganzen Tag regnen. Mein Bruder hat angeboten, dass wir in seine Wohnung in der Gerberstraße gehen, die ist größer als meine. Es geht auch nicht um 16 Uhr los, sondern erst um 18 Uhr, weil er vorher noch arbeiten muss. Du hattest gefragt, ob du einen Salat machen sollst. Salate haben wir inzwischen genug, Jonas und Meike bringen schon welche mit. Und noch etwas: Erik weiß von alldem noch nichts, ich erreiche ihn einfach nicht. Du siehst ihn doch morgen beim Training, oder? Bis Samstag!']],
        items: [{ n: 3, q: 'Was möchte Britta von Selma?', opts: ['Dass sie jemandem die neuen Pläne weitersagt.', 'Dass sie um 16 Uhr in die Gerberstraße kommt.', 'Dass sie einen Salat für die Feier macht.'], a: 0 }],
      },
      {
        audio: [['m1', 'Liebe Kundinnen und Kunden, eine Information zu unserem Parkhaus: Wegen Reinigungsarbeiten wird die Ebene 3 heute um 18 Uhr gesperrt. Fahrzeuge, die dort stehen, sollten bis dahin auf eine andere Ebene gefahren werden. Die Ebenen 1 und 2 bleiben wie gewohnt bis 22 Uhr geöffnet. Und denken Sie daran: Wenn Sie in einem unserer Geschäfte für mindestens 20 Euro einkaufen, parken Sie zwei Stunden kostenlos. Lassen Sie dazu Ihr Parkticket an der Kasse des Geschäfts stempeln, am Automaten ist das nicht möglich. Jede weitere Stunde kostet 1 Euro 50. Wir wünschen Ihnen weiterhin einen angenehmen Einkauf im Lindencenter.']],
        items: [{ n: 4, q: 'Eine Kundin hat für 35 Euro eingekauft, ihr Ticket im Geschäft stempeln lassen und drei Stunden geparkt. Was bezahlt sie für das Parken?', opts: ['Nichts.', '1 Euro 50.', '3 Euro.'], a: 1 }],
      },
    ]),
    part(2, [
      {
        audio: [['m1', 'Eine Verkehrsmeldung: Auf der Bundesstraße 51 sind am frühen Morgen bei Steinau zwei Autos zusammengestoßen. Verletzt wurde nach Angaben der Polizei niemand, aber die Straße musste in beiden Richtungen gesperrt werden, weil Öl ausgelaufen war. Die Fahrbahn in Richtung Hagenfeld ist seit 7 Uhr wieder frei. In Richtung Lohberg dauert die Reinigung noch an. Die Polizei geht davon aus, dass die Sperrung dort erst gegen 10 Uhr aufgehoben wird. Bis dahin wird der Verkehr über Ulmenau umgeleitet. Die Buslinie 14 fährt ebenfalls über Ulmenau und hält deshalb nicht an der Haltestelle Sägewerk. Rechnen Sie mit etwa 15 Minuten Verspätung.']],
        items: [{ n: 5, q: 'Was bedeutet die Meldung für Autofahrer, die um 8 Uhr nach Lohberg wollen?', opts: ['Sie können die Bundesstraße seit 7 Uhr wieder benutzen.', 'Sie müssen einen Umweg über einen anderen Ort fahren.', 'Sie müssen etwa 15 Minuten an der Unfallstelle warten.'], a: 1 }],
      },
      {
        audio: [['f1', 'Aus dem Rathaus Sandhofen: Das Bürgerbüro ändert ab dem 1. März seine Öffnungszeiten. Montags und mittwochs ist künftig durchgehend von 8 bis 16 Uhr geöffnet, die Mittagspause entfällt. Dienstags bleibt das Büro dafür geschlossen. Neu ist der lange Donnerstag: Dann kann man bis 19 Uhr kommen, allerdings nur mit Termin, der online oder telefonisch vereinbart wird. Freitags bleibt es wie bisher bei 8 bis 12 Uhr. Die Stadt erklärte, man wolle vor allem Berufstätigen helfen. Wer nur einen fertigen Ausweis abholen will, braucht dafür auch in Zukunft keinen Termin, das ist allerdings nur vormittags möglich.']],
        items: [{ n: 6, q: 'Herr Brandl arbeitet montags bis freitags von 7 bis 17 Uhr und möchte einen neuen Pass beantragen. Was sollte er tun?', opts: ['Am Mittwoch ohne Termin kurz nach der Arbeit kommen.', 'Sich für einen Donnerstag nach der Arbeit anmelden.', 'Am Dienstag in der Mittagspause vorbeigehen.'], a: 1 }],
      },
      {
        audio: [['m1', 'Fit ins neue Jahr mit dem Studio Aktivpark! Wer sich im Januar anmeldet, trainiert die ersten zwei Monate kostenlos und zahlt danach nur 29 Euro im Monat statt 39 Euro. Dieses Angebot gilt für Verträge mit einer Laufzeit von zwölf Monaten. Sie möchten sich nicht so lange binden? Dann gibt es unseren flexiblen Tarif für 45 Euro, den Sie jeden Monat kündigen können. Alle Kurse, von Yoga bis Rückentraining, sind in beiden Tarifen enthalten, nur für die Sauna wird ein Aufpreis von 5 Euro im Monat berechnet. Ein Probetraining ist jederzeit möglich, bitte melden Sie sich dafür telefonisch an. Aktivpark – direkt am Bahnhof Neustadt.']],
        items: [{ n: 7, q: 'Frau Simon zieht vielleicht bald weg und will deshalb jederzeit aufhören können. Sie möchte auch die Sauna nutzen. Was zahlt sie im Monat?', opts: ['50 Euro.', '45 Euro.', '34 Euro.'], a: 0 }],
      },
      {
        audio: [['f1', 'Unser Tipp zum Wochenende: Am Sonntag findet rund um den Stadtpark in Erlbach der große Familienflohmarkt statt. Verkauft werden darf von 9 bis 16 Uhr, aufgebaut wird ab 7 Uhr. Wer einen Stand haben möchte, hätte sich eigentlich bis gestern anmelden müssen. Weil noch Plätze frei sind, wurde die Frist aber bis Freitag verlängert. Ein Stand kostet 8 Euro. Kinder, die auf einer Decke ihr Spielzeug verkaufen, zahlen nichts und brauchen auch keine Anmeldung. Neue Waren und Lebensmittel sind nicht erlaubt. Sollte es regnen, wird der Flohmarkt nicht abgesagt, sondern in die Markthalle verlegt, wo es allerdings nur halb so viele Plätze gibt.']],
        items: [{ n: 8, q: 'Was erfährt man über den Flohmarkt?', opts: ['Bei Regen wird er abgesagt.', 'Auch Kinder müssen für ihren Platz 8 Euro bezahlen.', 'Erwachsene können noch ein paar Tage lang einen Verkaufsplatz bekommen.'], a: 2 }],
      },
      {
        audio: [['m1', 'Und nun das Wetter. Die Hitze der letzten Tage geht zu Ende. Heute werden im Süden noch einmal 33 Grad erreicht, im Norden sind es mit 27 Grad schon etwas weniger. Am Nachmittag bilden sich zuerst über den Bergen Gewitter, die sich bis zum Abend auf das ganze Land ausbreiten. Dabei kann es örtlich stark regnen und stürmisch werden. Der Wetterdienst hat deshalb davon abgeraten, am Abend Veranstaltungen im Freien zu besuchen. Morgen ist es dann überall wechselhaft mit Schauern, und die Temperaturen gehen im ganzen Land um zehn Grad zurück. Erst zum Wochenende wird es wieder freundlicher, aber nicht mehr so heiß.']],
        items: [{ n: 9, q: 'Wie warm wird es morgen im Norden?', opts: ['27 Grad.', '17 Grad.', '23 Grad.'], a: 1 }],
      },
    ]),
    part(3, [
      {
        who: { m1: 'Herr Lenz', f1: 'Frau Brkic' },
        audio: [
          ['m1', 'Elektro Lenz, Kundendienst, guten Tag.'],
          ['f1', 'Guten Tag, Brkic. Ich habe vor drei Wochen bei Ihnen eine Waschmaschine gekauft, und seit gestern läuft unten Wasser heraus.'],
          ['m1', 'Das tut mir leid. Passiert das bei jedem Programm?'],
          ['f1', 'Ja, sogar beim kurzen. Meine Nachbarin meinte, dass ich die Maschine einfach zurückgeben und mein Geld verlangen soll.'],
          ['m1', 'Das ginge nur in den ersten vierzehn Tagen nach dem Kauf. Aber Sie haben natürlich zwei Jahre Garantie. Wir schicken einen Techniker, das kostet Sie nichts.'],
          ['f1', 'Und wann? Wir sind fünf Personen, ich kann nicht lange ohne Maschine sein.'],
          ['m1', 'Der nächste freie Termin wäre am Donnerstag zwischen 8 und 12 Uhr.'],
          ['f1', 'Erst Donnerstag? Heute ist Montag! Geht es nicht früher?'],
          ['m1', 'Morgen Nachmittag hätte ich noch etwas, aber da käme nur unser Auszubildender. Falls ein Teil ausgetauscht werden muss, dürfte er das nicht allein machen.'],
          ['f1', 'Hm. Dann lieber am Donnerstag, dafür richtig. Und wenn die Maschine nicht repariert werden kann?'],
          ['m1', 'Dann bekommen Sie ein neues Gerät. Bis dahin könnten wir Ihnen übrigens eine Leihmaschine bringen, für 15 Euro.'],
          ['f1', 'Das Geld spare ich mir. Bis Donnerstag wasche ich bei meiner Schwester.'],
          ['m1', 'In Ordnung. Dann trage ich Sie für Donnerstag ein.'],
        ],
        items: [
          { n: 10, q: 'Frau Brkic hat die Maschine schon zu lange, um sie gegen Geld zurückzugeben.', opts: RF, a: 0 },
          { n: 11, q: 'Wie löst Frau Brkic das Problem bis zur Reparatur?', opts: ['Sie benutzt das Gerät einer Verwandten.', 'Sie leiht für 15 Euro eine Maschine.', 'Sie lässt morgen den Auszubildenden kommen.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Nadja', m1: 'Lukas' },
        audio: [
          ['f1', 'Lukas, ich muss dir was erzählen. Die Firma Holtmann hat mir die Stelle angeboten.'],
          ['m1', 'Glückwunsch! Das wolltest du doch unbedingt. Oder freust du dich gar nicht?'],
          ['f1', 'Doch, schon. Sie zahlen 300 Euro mehr im Monat, und die Aufgaben sind interessanter. Aber ich müsste jeden Tag nach Rheinau fahren, das sind fünfzig Minuten pro Strecke. Jetzt brauche ich zehn.'],
          ['m1', 'Das ist viel. Könntest du nicht teilweise zu Hause arbeiten?'],
          ['f1', 'In der Probezeit nicht, haben sie gesagt. Danach wären zwei Tage pro Woche möglich.'],
          ['m1', 'Und wie lange dauert die Probezeit?'],
          ['f1', 'Ein halbes Jahr. Mein Mann meinte, das halte ich schon aus. Aber wer holt in der Zeit Emma vom Kindergarten ab? Der schließt um 16 Uhr 30.'],
          ['m1', 'Kann er das nicht übernehmen?'],
          ['f1', 'Nur dienstags und donnerstags, sonst hat er Spätdienst.'],
          ['m1', 'Frag doch bei Holtmann, ob du an den anderen Tagen früher anfangen und früher gehen darfst. Mehr als Nein sagen können sie nicht.'],
          ['f1', 'Stimmt eigentlich. Ich wollte morgen sowieso absagen … nein, weißt du was, ich rufe erst an und frage. Wenn das geht, unterschreibe ich.'],
          ['m1', 'Und wenn nicht?'],
          ['f1', 'Dann bleibe ich, wo ich bin. Emma geht vor.'],
        ],
        items: [
          { n: 12, q: 'Mit der neuen Stelle wäre Nadja jeden Tag über eine Stunde länger unterwegs als jetzt.', opts: RF, a: 0 },
          { n: 13, q: 'Wovon hängt Nadjas Entscheidung ab?', opts: ['Davon, ob ihr Mann künftig keinen Spätdienst mehr hat.', 'Davon, ob sie schon in der Probezeit zu Hause arbeiten darf.', 'Davon, ob die neue Firma ihr an drei Tagen andere Arbeitszeiten erlaubt.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Frau Engel', m1: 'Herr Castillo' },
        audio: [
          ['f1', 'Praxis Doktor Marquardt, Engel, guten Tag.'],
          ['m1', 'Guten Tag, Castillo. Ich habe am Dienstag um 9 Uhr einen Termin zur Blutabnahme, den muss ich leider verschieben. Meine Firma schickt mich bis Mittwoch nach Leipzig.'],
          ['f1', 'Kein Problem. Wie wäre es am Donnerstag um 7 Uhr 30?'],
          ['m1', 'Donnerstag ginge, aber so früh … Ich bringe vorher meinen Sohn zur Schule. Ab halb neun wäre besser.'],
          ['f1', 'Nach 9 Uhr nehmen wir allerdings kein Blut mehr ab, weil dann das Labor die Proben abholt. Um 8 Uhr 45 hätte ich noch etwas.'],
          ['m1', 'Das nehme ich. Und das Gespräch mit dem Doktor über die Ergebnisse? Das war für Freitag geplant.'],
          ['f1', 'Das klappt dann nicht mehr, die Ergebnisse sind frühestens am Montag da.'],
          ['m1', 'Am Montag bin ich auf einer Schulung. Dienstag?'],
          ['f1', 'Am Dienstag ist Doktor Marquardt nicht im Haus, seine Kollegin Frau Doktor Sahin vertritt ihn. Oder Sie warten bis Mittwoch, dann ist er wieder da.'],
          ['m1', 'Nein, ich möchte es schnell wissen. Dann eben bei Frau Doktor Sahin.'],
          ['f1', 'Gut, Dienstag um 11 Uhr. Und denken Sie daran: Am Donnerstag bitte vorher nichts essen und nur Wasser trinken.'],
          ['m1', 'Mache ich. Vielen Dank und bis Donnerstag.'],
        ],
        items: [
          { n: 14, q: 'Herr Castillo wartet mit dem Gespräch lieber, bis Doktor Marquardt wieder in der Praxis ist.', opts: RF, a: 1 },
          { n: 15, q: 'Wann wird Herrn Castillo Blut abgenommen?', opts: ['Am Dienstag um 9 Uhr.', 'Am Donnerstag um 7 Uhr 30.', 'Am Donnerstag um 8 Uhr 45.'], a: 2 },
        ],
      },
      {
        who: { m1: 'Herr Petersen', f1: 'Frau Dobler' },
        audio: [
          ['m1', 'Guten Abend, Frau Dobler. Entschuldigen Sie die Störung. Ich wollte Ihnen nur sagen, dass wir ab Montag unser Bad renovieren lassen.'],
          ['f1', 'Ach so. Wie lange dauert das denn?'],
          ['m1', 'Die Firma hat von zwei Wochen gesprochen. Laut wird es aber nur an den ersten drei Tagen, wenn die alten Fliesen entfernt werden.'],
          ['f1', 'Hm. Ich arbeite ja nachts im Krankenhaus und schlafe danach bis etwa 13 Uhr. Wann fangen die Handwerker an?'],
          ['m1', 'Eigentlich um 7 Uhr. Das wäre für Sie natürlich schlecht.'],
          ['f1', 'Allerdings. Könnten sie nicht erst mittags kommen?'],
          ['m1', 'Das habe ich schon gefragt, aber dann würden sie nicht fertig. Der Chef meinte, dass sie spätestens um 9 Uhr anfangen müssten.'],
          ['f1', 'Das hilft mir auch nicht. Aber warten Sie, in den Nächten auf Montag und auf Dienstag arbeite ich gar nicht, da schlafe ich nachts und bin vormittags unterwegs. Es geht also nur um den Mittwoch.'],
          ['m1', 'Und wenn Sie am Mittwoch bei uns im Gästezimmer … nein, das liegt ja direkt neben dem Bad.'],
          ['f1', 'Lassen Sie nur. Ich schlafe am Mittwoch einfach bei meiner Tochter, die wohnt nicht weit.'],
          ['m1', 'Das ist sehr nett von Ihnen. Dafür lade ich Sie zum Essen ein, wenn alles fertig ist.'],
          ['f1', 'Da sage ich nicht Nein.'],
        ],
        items: [
          { n: 16, q: 'Frau Dobler wird an drei Vormittagen durch die Arbeiten beim Schlafen gestört.', opts: RF, a: 1 },
          { n: 17, q: 'Wie wird das Problem gelöst?', opts: ['Frau Dobler verbringt einen Vormittag woanders.', 'Die Handwerker fangen erst um 9 Uhr an.', 'Frau Dobler schläft im Gästezimmer von Herrn Petersen.'], a: 0 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 4,
        audio: [['f1', 'Ich habe lange geschimpft, wenn mein Sohn beim Essen aufs Handy geschaut hat, und fand, dass Kinder heute einfach keine Disziplin mehr haben. Dann hat er einmal gesagt: Mama, du machst das doch selbst die ganze Zeit. Das hat gesessen, denn er hatte recht. Ich lese Nachrichten am Frühstückstisch und beantworte abends auf dem Sofa noch E-Mails. Seitdem liegt mein Handy bei den Mahlzeiten im Flur. Solange wir Eltern es nicht anders vorleben, brauchen wir von den Kindern nichts zu verlangen.']],
        items: [],
      },
      {
        audio: [['m1', 'Am Anfang hatten wir eine feste Regel: eine halbe Stunde am Tag, dann ist Schluss. Ich war überzeugt, dass das richtig ist. Inzwischen zähle ich nicht mehr so genau. Meine Tochter baut am Tablet kleine Trickfilme und telefoniert per Video mit ihrer Oma in Portugal, manchmal eine Stunde lang. Soll ich das wirklich verbieten, nur weil die Uhr abgelaufen ist? Wenn sie dagegen nur ein Video nach dem anderen anschaut, mache ich schon nach zehn Minuten aus. Für mich macht das den Unterschied.']],
        items: [{ n: 18, q: '', opts: AF, a: 3 }],
      },
      {
        audio: [['f2', 'Mein Mann und ich dachten, unsere Kinder sind vernünftig und merken selbst, wann es genug ist. Wir wollten ihnen vertrauen. Das Ergebnis war, dass unser Zwölfjähriger am Wochenende sechs Stunden gespielt hat und montags müde in der Schule saß. Jetzt gilt: an Schultagen eine Stunde, am Wochenende zwei, und das Gerät schaltet sich danach automatisch ab. Natürlich gab es Streit, und beliebt machen wir uns damit nicht. Aber seit die Grenze klar ist, wird auch nicht mehr jeden Abend diskutiert.']],
        items: [{ n: 19, q: '', opts: AF, a: 2 }],
      },
      {
        audio: [['m2', 'Natürlich könnte ich meinen Kindern das Tablet einfach wegnehmen, manche Eltern in unserer Straße machen das so. Ich habe es probiert, das gab nur Tränen, und am nächsten Tag ging alles von vorn los. Was bei uns besser funktioniert: Ich frage, wer mit in den Keller kommt, ein Fahrrad reparieren, oder wir spielen eine Runde Karten. Dann legen sie das Ding meistens von allein weg. Das kostet mich Zeit und abends auch Kraft, klar, aber es lohnt sich, und Streit gibt es kaum noch.']],
        items: [{ n: 20, q: '', opts: AF, a: 5 }],
      },
    ], {
      topic: 'Thema: Kinder und Bildschirmzeit',
      stmts: [
        'Am besten ist es, wenn Kinder erst in der Schule einen Bildschirm benutzen.',
        'Kinder sollten selbst bestimmen dürfen, wie lange sie am Bildschirm sind.',
        'Ohne klare Zeitgrenzen, die die Eltern festlegen, geht es nicht.',
        'Es kommt weniger auf die Minuten an als darauf, was Kinder am Bildschirm tun.',
        'Eltern sollten zuerst selbst weniger am Handy sein.',
        'Statt etwas zu verbieten, sollte man lieber gemeinsam mit den Kindern etwas anderes machen.',
      ],
    }),
  ],
};
