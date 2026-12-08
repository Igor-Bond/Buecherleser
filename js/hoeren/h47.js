import { part, RF, AF } from './fmt.js';

export default {
  id: 'h47', title: 'Variante 7', about: 'Gepäckausgabe, gesperrte Bankkarte, Arztpraxis, Schwimmbad · Frühlingswetter, Schnee, Bahnstrecke, Sportstudio, Stadtbibliothek · Stromabschlag, Fahrkartenkontrolle, Reklamation, Autowerkstatt · Umwelt im Alltag',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Sehr geehrte Fluggäste, eine Information zur Gepäckausgabe. Das Gepäck des Fluges aus Lissabon wird nicht, wie auf den Bildschirmen angezeigt, an Band 3 ausgegeben, sondern an Band 7. An Band 3 kommen stattdessen die Koffer aus Warschau an. Reisende aus Athen bitten wir noch um etwas Geduld: Ihr Gepäck wird wegen eines technischen Fehlers erst in etwa vierzig Minuten an Band 5 erwartet. Sperrgepäck wie Kinderwagen oder Fahrräder wird grundsätzlich nicht auf die Bänder gelegt, es muss am Schalter neben Ausgang B abgeholt werden. Sollte ein Koffer fehlen, melden Sie das bitte noch vor dem Zoll, danach wäre eine Meldung nur noch schriftlich möglich.']],
        items: [{ n: 1, q: 'Eine Frau ist mit Koffer und Kinderwagen aus Lissabon gekommen. Wo bekommt sie den Kinderwagen?', opts: ['An Band 7, zusammen mit den Koffern aus Lissabon.', 'An einer besonderen Stelle, an keinem der Bänder.', 'An Band 3, wie es auf den Bildschirmen steht.'], a: 1 }],
      },
      {
        audio: [['m1', 'Guten Tag, Herr Demir, hier ist Falk von der Sparbank Wellingen. Ihre Karte wurde gestern Abend automatisch gesperrt, weil dreimal eine falsche Geheimzahl eingegeben wurde. Falls Sie das selbst waren, ist es nicht schlimm: Dann könnten Sie die Karte mit Ihrem Ausweis in jeder Filiale wieder freischalten lassen. Sollten Sie die Karte gestern aber gar nicht benutzt haben, müssten wir sie ersetzen, und eine neue käme erst in sechs bis acht Tagen per Post. Bitte rufen Sie mich deshalb zurück, bevor Sie etwas unternehmen. Heute bin ich bis 18 Uhr erreichbar, morgen nur bis 12 Uhr, und am Donnerstag erst ab 14 Uhr. Auf Wiederhören.']],
        items: [{ n: 2, q: 'Was möchte Herr Falk von Herrn Demir vor allem erfahren?', opts: ['Ob er am Vorabend selbst den Fehler gemacht hat.', 'Ob die neue Karte schon per Post angekommen ist.', 'In welcher Filiale er seinen Ausweis gezeigt hat.'], a: 0 }],
      },
      {
        audio: [['f1', 'Praxis Doktor Lindqvist, guten Tag. Sie rufen außerhalb unserer Sprechzeiten an. Die Praxis ist montags bis donnerstags von 8 bis 17 Uhr geöffnet, freitags nur bis 13 Uhr. In der kommenden Woche bleibt sie wegen einer Fortbildung allerdings von Mittwoch bis Freitag geschlossen. Termine, die in diese Zeit fallen, werden nicht automatisch verschoben; die betroffenen Patienten werden von uns angerufen. Bei starken Schmerzen wenden Sie sich an diesen Tagen bitte an die Praxis Doktor Marek in der Brunnenstraße. Rezepte können weiterhin auf dieses Band bestellt werden, sie liegen dann aber erst am Montag darauf zur Abholung bereit. Vielen Dank für Ihren Anruf.']],
        items: [{ n: 3, q: 'Herr Olsen hat in der kommenden Woche am Donnerstag einen Kontrolltermin in der Praxis. Was folgt aus der Ansage für ihn?', opts: ['Er soll am Donnerstag in die Praxis in der Brunnenstraße gehen.', 'Er wartet ab, bis sich jemand bei ihm meldet.', 'Sein Termin wird automatisch auf den Montag darauf verschoben.'], a: 1 }],
      },
      {
        audio: [['m1', 'Liebe Badegäste, bitte beachten Sie: Das Außenbecken wird heute wegen des Gewitters bereits um 17 Uhr geschlossen. Das Hallenbad bleibt wie gewohnt bis 21 Uhr geöffnet, die Sauna bis 22 Uhr. Wer eine Tageskarte nur für das Freibad gekauft hat, darf heute ohne Aufpreis in die Halle wechseln; dafür muss die Karte allerdings an der Kasse umgetauscht werden. Geld wird nicht zurückgegeben. Der Schwimmkurs für Kinder, der um 17 Uhr 30 draußen stattgefunden hätte, wird ins Lehrbecken der Halle verlegt. Eltern, die zuschauen möchten, werden gebeten, am Beckenrand keine Straßenschuhe zu tragen. Wir danken für Ihr Verständnis.']],
        items: [{ n: 4, q: 'Familie Brandt hat Tageskarten für das Freibad und will um 18 Uhr noch schwimmen. Was muss sie tun?', opts: ['An der Kasse einen Aufpreis für die Halle bezahlen.', 'Am Lehrbecken warten, bis der Schwimmkurs zu Ende ist.', 'Sich vorher andere Tickets holen, ohne etwas zu bezahlen.'], a: 2 }],
      },
    ]),
    part(2, [
      {
        audio: [['m1', 'Das Wetter für das Wochenende. Der Samstag beginnt freundlich, im Rheintal werden bis zu 19 Grad erreicht, im Bergland etwa 14. Am Nachmittag ziehen von Westen Wolken auf, und zunächst im Bergland, gegen Abend auch im Rheintal fällt Regen. Der Sonntag wird überall deutlich kühler, es bleibt aber bis zum Abend trocken, bei höchstens 11 Grad. Wer Tomaten oder Blumen schon auf den Balkon gestellt hat, sollte sie in der Nacht zum Montag noch einmal hereinholen: Dann wird bei klarem Himmel leichter Frost erwartet. Ab Dienstag, so meinen die Meteorologen, dürfte sich der Frühling endgültig durchsetzen.']],
        items: [{ n: 5, q: 'Was kann man aus der Vorhersage schließen?', opts: ['Im Rheintal regnet es am Samstag früher als im Bergland.', 'Am Sonntag ist es wärmer als am Samstag, aber nass.', 'Für empfindliche Pflanzen wird es draußen kurz zu kalt.'], a: 2 }],
      },
      {
        audio: [['f1', 'Und jetzt die Wetterlage. In der Nacht hat es im ganzen Sendegebiet geschneit, in Hohenried liegen bereits 20 Zentimeter. Bis zum Mittag kommen noch einmal 5 bis 10 Zentimeter dazu, danach lässt der Schneefall nach. Die Hauptstraßen wurden schon geräumt, in den Wohngebieten kommt der Räumdienst nach Angaben der Stadt erst am Nachmittag durch. Die Schulbusse fahren heute nicht. Der Unterricht fällt deshalb aber nicht aus: Die Schulen bleiben geöffnet, und Kinder, die nicht kommen können, gelten als entschuldigt. In der kommenden Nacht sinkt die Temperatur auf minus 8 Grad, dann würde nasser Schnee auf den Gehwegen gefährlich glatt.']],
        items: [{ n: 6, q: 'Was bedeutet die Meldung für ein Kind, das sonst mit dem Schulbus fährt?', opts: ['Es bekommt keinen Ärger, wenn es heute zu Hause bleibt.', 'Es hat frei, weil der Unterricht heute ausfällt.', 'Sein Bus fährt erst am Nachmittag, wenn geräumt ist.'], a: 0 }],
      },
      {
        audio: [['m1', 'Hinweise für Bahnreisende. Zwischen Altenbrück und Seeheim werden an diesem Wochenende die Gleise erneuert. Die Regionalbahnen der Linie 4 fahren deshalb von Samstag, 6 Uhr, bis Sonntag, 22 Uhr, nur bis Altenbrück. Von dort werden Busse eingesetzt, die allerdings nicht am Bahnhof, sondern an der Haltestelle Marktplatz abfahren, fünf Minuten zu Fuß. Fahrräder können in den Bussen nicht mitgenommen werden. Die Fahrt nach Seeheim dauert mit dem Bus rund 25 Minuten länger als sonst. Fahrkarten gelten in den Bussen ohne Aufpreis. Die Schnellzüge der Linie 1 sind nicht betroffen, sie fahren aber wie immer nicht über Seeheim.']],
        items: [{ n: 7, q: 'Jemand will am Sonntagmittag mit dem Fahrrad nach Seeheim fahren. Was folgt aus der Meldung?', opts: ['Er steigt in Altenbrück am Bahnhof in den Bus um.', 'Mit dem Rad kommt er per Bahn und Bus nicht ans Ziel.', 'Er braucht für den Bus eine zusätzliche Fahrkarte.'], a: 1 }],
      },
      {
        audio: [['f1', 'Fit ins neue Jahr mit dem Sportstudio Vitalis am Stadtpark! Wer sich bis zum 31. Januar anmeldet, zahlt im ersten Vierteljahr nur 19 Euro im Monat, danach 29 Euro. Die Anmeldegebühr von 40 Euro wird Ihnen erlassen, wenn Sie einen Vertrag über mindestens zwölf Monate abschließen. Schüler und Auszubildende trainieren dauerhaft für 15 Euro, allerdings nur werktags bis 16 Uhr. Kurse wie Rückengymnastik sind im Preis enthalten, für die Sauna wird ein Zuschlag berechnet. Ein Probetraining ist jederzeit möglich und kostet nichts. Bringen Sie nur ein Handtuch und saubere Schuhe mit. Sportstudio Vitalis, wir bewegen die Stadt.']],
        items: [{ n: 8, q: 'Frau Peters, eine Verkäuferin, meldet sich am 20. Januar für ein halbes Jahr an. Was gilt für sie?', opts: ['Sie zahlt sechs Monate lang jeweils 19 Euro.', 'Sie zahlt nur die Monatsbeiträge, die Anmeldegebühr wird erlassen.', 'Zu den monatlichen Kosten kommt einmalig ein Betrag für den Einstieg.'], a: 2 }],
      },
      {
        audio: [['m1', 'Aus der Stadt: Die Stadtbibliothek Marbeck zieht um. Am alten Standort in der Schillerstraße können Bücher nur noch bis Samstag, den 14. Juni, ausgeliehen werden. Danach bleibt die Bibliothek drei Wochen geschlossen, und am 7. Juli wird sie im ehemaligen Postgebäude am Bahnhof wieder eröffnet. Wer jetzt noch etwas ausleiht, muss sich um die Rückgabe keine Sorgen machen: Für die Zeit des Umzugs werden keine Mahngebühren berechnet, alle Fristen werden bis zum 12. Juli verlängert. Für den Umzug werden übrigens noch freiwillige Helfer gesucht. Die Leiterin sagte, dass sich bisher erst zehn Personen gemeldet hätten.']],
        items: [{ n: 9, q: 'Herr Yilmaz hat ein Buch, das er eigentlich am 20. Juni zurückgeben müsste. Was gilt für ihn?', opts: ['Er muss es bis zum 14. Juni in die Schillerstraße bringen.', 'Er kann es ohne Strafe am neuen Ort abgeben.', 'Er soll es den freiwilligen Helfern am Bahnhof geben.'], a: 1 }],
      },
    ]),
    part(3, [
      {
        who: { m1: 'Mitarbeiter', f1: 'Frau Okafor' },
        audio: [
          ['m1', 'Energie Nordtal, Kundenservice, mein Name ist Brenner. Was kann ich für Sie tun?'],
          ['f1', 'Guten Tag, Okafor hier. Ich habe Ihren Brief bekommen: Mein Abschlag soll von 85 auf 120 Euro steigen. Dabei verbrauchen wir doch nicht mehr als früher.'],
          ['m1', 'Ich sehe es mir an. Hm, Ihr Verbrauch wurde im letzten Jahr nur geschätzt, weil uns kein Zählerstand gemeldet wurde.'],
          ['f1', 'Geschätzt? Ich war drei Monate im Ausland, in der Zeit wurde in der Wohnung fast kein Strom verbraucht.'],
          ['m1', 'Dann wäre die Schätzung natürlich zu hoch. Wenn Sie mir den aktuellen Zählerstand nennen, rechne ich sofort neu.'],
          ['f1', 'Den kann ich jetzt nicht ablesen, ich bin bei der Arbeit. Mein Mann meinte, man könne ihn auch online eintragen.'],
          ['m1', 'Das stimmt, im Kundenportal. Machen Sie das bitte bis Freitag, denn am Montag würden sonst die 120 Euro abgebucht.'],
          ['f1', 'Und wenn ich es erst am Wochenende schaffe?'],
          ['m1', 'Dann wird einmal der hohe Betrag abgebucht, und was Sie zu viel bezahlt haben, wird mit der Jahresrechnung verrechnet.'],
          ['f1', 'Nein, so lange möchte ich nicht auf mein Geld warten. Ich lese heute Abend ab und trage die Zahl gleich im Portal ein.'],
          ['m1', 'Gut. Sobald der Stand da ist, bekommen Sie einen neuen Brief. Ich schätze, es werden dann etwa 90 Euro.'],
        ],
        items: [
          { n: 10, q: 'Der höhere Abschlag wurde festgelegt, ohne dass die Firma wusste, wie viel Strom Frau Okafor wirklich gebraucht hat.', opts: RF, a: 0 },
          { n: 11, q: 'Was hat Frau Okafor vor?', opts: ['Sie nennt Herrn Brenner den Zählerstand gleich am Telefon.', 'Sie bezahlt einmal 120 Euro und wartet auf die Jahresrechnung.', 'Sie gibt die Zahl noch am selben Tag im Internet ein.'], a: 2 },
        ],
      },
      {
        who: { m1: 'Kontrolleur', f1: 'Frau Marini' },
        audio: [
          ['m1', 'Guten Tag, die Fahrkarten bitte.'],
          ['f1', 'Moment, ich habe ein Monatsticket auf dem Handy. Oh nein, der Akku ist leer! Gerade eben ging es noch.'],
          ['m1', 'Dann kann ich es leider nicht prüfen. Haben Sie die Karte vielleicht auch ausgedruckt dabei?'],
          ['f1', 'Nein, aber ich habe wirklich ein gültiges Ticket. Ich fahre diese Strecke jeden Tag. Hat hier vielleicht jemand ein Ladekabel?'],
          ['m1', 'Das glaube ich Ihnen ja. Trotzdem muss ich jetzt einen Beleg über 60 Euro ausstellen, so sind die Vorschriften.'],
          ['f1', '60 Euro, obwohl ich bezahlt habe? Das ist doch ungerecht!'],
          ['m1', 'Warten Sie. Wenn Sie Ihr Ticket innerhalb von 14 Tagen im Kundenzentrum am Hauptbahnhof vorzeigen, bleiben davon nur 7 Euro Bearbeitungsgebühr übrig.'],
          ['f1', 'Geht das nicht auch online? Das Kundenzentrum hat doch nur bis 16 Uhr geöffnet, und ich arbeite bis 17 Uhr.'],
          ['m1', 'Online leider nicht. Aber donnerstags ist bis 19 Uhr geöffnet. Oder Sie schicken eine Kopie mit der Nummer vom Beleg per Post.'],
          ['f1', 'Per Post dauert mir das zu lange, und am Ende geht noch etwas verloren. Dann gehe ich übermorgen nach der Arbeit hin, da ist ja Donnerstag.'],
          ['m1', 'Gut. Ich brauche jetzt nur noch Ihren Ausweis.'],
        ],
        items: [
          { n: 12, q: 'Auch wenn Frau Marini rechtzeitig beweist, dass sie ein Ticket hat, kostet sie die Kontrolle etwas.', opts: RF, a: 0 },
          { n: 13, q: 'Wie will Frau Marini die Sache erledigen?', opts: ['Sie geht an dem Tag hin, an dem das Büro länger offen ist.', 'Sie schickt eine Kopie ihres Tickets mit der Post.', 'Sie zeigt das Ticket online vor, weil sie bis 17 Uhr arbeitet.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Frau Lindner', m1: 'Verkäufer' },
        audio: [
          ['f1', 'Guten Tag. Ich habe vor fünf Wochen bei Ihnen diese Kaffeemaschine gekauft, und jetzt läuft unten Wasser heraus.'],
          ['m1', 'Oh, das tut mir leid, das sollte natürlich nicht passieren. Haben Sie den Kassenzettel dabei?'],
          ['f1', 'Den finde ich leider nicht mehr. Aber ich habe mit Karte bezahlt, hier ist der Kontoauszug.'],
          ['m1', 'Das reicht als Nachweis. Also, wir würden das Gerät an den Hersteller einschicken, die Reparatur dauert ungefähr drei Wochen.'],
          ['f1', 'Drei Wochen ohne Kaffee? Könnten Sie mir nicht einfach eine neue geben? Oder das Geld zurück?'],
          ['m1', 'Geld zurück gäbe es nur in den ersten 14 Tagen. Und umtauschen dürfen wir erst, wenn eine Reparatur nicht gelungen ist.'],
          ['f1', 'Hm. Eine Kollegin meinte, sie hätte bei Ihnen für die Wartezeit ein Leihgerät bekommen.'],
          ['m1', 'Das stimmt, Leihgeräte gibt es, allerdings nur bei Geräten über 300 Euro. Was hat Ihre denn gekostet?'],
          ['f1', '349 Euro, im Angebot. Normal kostet sie 420.'],
          ['m1', 'Dann geht das. Im Moment ist aber keins da, das nächste kommt am Freitag zurück.'],
          ['f1', 'Dann bringe ich die Maschine lieber erst am Freitag. Bis dahin stelle ich eben eine Schüssel darunter.'],
          ['m1', 'Einverstanden. Ich reserviere das Leihgerät auf Ihren Namen, Frau Lindner.'],
        ],
        items: [
          { n: 14, q: 'Frau Lindner muss etwa drei Wochen lang ohne Kaffeemaschine auskommen.', opts: RF, a: 1 },
          { n: 15, q: 'Was passiert am Freitag?', opts: ['Frau Lindner gibt ihr Gerät ab und nimmt ein anderes mit nach Hause.', 'Die reparierte Maschine kommt vom Hersteller zurück.', 'Frau Lindner bekommt im Umtausch eine neue Maschine.'], a: 0 },
        ],
      },
      {
        who: { m1: 'Herr Popescu', f1: 'Mitarbeiterin' },
        audio: [
          ['m1', 'Guten Morgen, Popescu. Mein Wagen muss zur Hauptuntersuchung, die Plakette läuft Ende des Monats ab. Haben Sie diese Woche noch etwas frei?'],
          ['f1', 'Diese Woche ist alles voll. Der Prüfer kommt nur dienstags und freitags zu uns. Ich könnte Ihnen Dienstag, den 24., anbieten.'],
          ['m1', 'Da bin ich leider beruflich unterwegs. Und am Freitag, dem 27.?'],
          ['f1', 'Da wäre um 8 Uhr noch ein Platz. Allerdings: Falls etwas repariert werden muss, schaffen wir das dann nicht mehr vor dem Monatsende.'],
          ['m1', 'Wäre das schlimm? Meine Schwester meinte, man hätte danach sowieso noch zwei Monate Zeit.'],
          ['f1', 'Eine Strafe gibt es erst nach zwei Monaten, das stimmt. Ich würde trotzdem nicht so lange warten.'],
          ['m1', 'Die Bremsen machen seit kurzem Geräusche, wahrscheinlich muss da etwas gemacht werden.'],
          ['f1', 'Dann bringen Sie das Auto doch schon am Donnerstag. Wir sehen uns die Bremsen an und reparieren, was nötig ist. Am Freitag geht es dann gleich zum Prüfer.'],
          ['m1', 'Dann hätte ich zwei Tage keinen Wagen. Am Donnerstag muss ich zur Arbeit … ach, da nimmt mich ein Kollege mit. Machen wir es so.'],
          ['f1', 'Gut. Bringen Sie bitte den Fahrzeugschein mit. Abholen können Sie das Auto am Freitag ab 15 Uhr.'],
        ],
        items: [
          { n: 16, q: 'Am Dienstag, dem 24., hat die Werkstatt keinen Platz mehr frei.', opts: RF, a: 1 },
          { n: 17, q: 'Was wurde vereinbart?', opts: ['Das Auto bleibt über Nacht in der Werkstatt und wird am Tag darauf geprüft.', 'Herr Popescu kommt am Freitag um 8 Uhr und wartet auf den Prüfer.', 'Die Bremsen werden erst nach der Prüfung repariert.'], a: 0 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 5,
        audio: [['f1', 'Früher habe ich über Leute gelacht, die jede Plastiktüte dreimal benutzen. Umweltschutz, dachte ich, das sollen andere machen. Dann kam vor vier Jahren meine Tochter zur Welt, und plötzlich habe ich mich gefragt, in was für einer Welt sie einmal leben wird. Seitdem kaufen wir fast nichts mehr in Plastik, und in die Stadt fahren wir mit dem Rad. Teurer ist unser Leben dadurch übrigens nicht geworden, billiger aber auch nicht. Mir geht es einfach um die Zukunft der Kleinen.']],
        items: [],
      },
      {
        audio: [['m1', 'Viele sagen ja, Umweltschutz sei etwas für Leute mit viel Geld. Das habe ich auch lange geglaubt. Aber dann habe ich einmal nachgerechnet: Seit ich das Auto verkauft habe und mit der Bahn fahre, bleiben mir jeden Monat fast 200 Euro mehr. Kleidung kaufe ich gebraucht, und Leitungswasser kostet fast nichts im Vergleich zu Wasser in Flaschen. Mein Bruder meinte neulich, ich würde auf alles verzichten. Ich sehe das anders: Am Monatsende habe ich mehr auf dem Konto als er.']],
        items: [{ n: 18, q: '', opts: AF, a: 2 }],
      },
      {
        audio: [['f2', 'Natürlich könnte ich im Supermarkt das billigste Fleisch nehmen und Gemüse, das von weit her kommt. Mein Mann fände das völlig in Ordnung, er meint, wir würden zu viel für Essen ausgeben. Ich kaufe trotzdem beim Bauern hier in der Gegend und zahle dafür ungefähr ein Drittel mehr. Auch unser Strom kommt aus Wind und Sonne, obwohl dieser Tarif teurer ist. Dafür fahren wir eben nur einmal im Jahr in den Urlaub. Das ist es mir wert, auch wenn er den Kopf schüttelt.']],
        items: [{ n: 19, q: '', opts: AF, a: 3 }],
      },
      {
        audio: [['m2', 'Man hört oft, jeder müsse für die Umwelt Opfer bringen. Ehrlich gesagt, da mache ich nur zum Teil mit. Müll trennen, das Licht ausmachen, kurze Wege zu Fuß gehen, das ist für mich selbstverständlich, und es kostet ja nichts. Aber Gemüse vom Biohof zum doppelten Preis oder ein teures Elektroauto? Leisten könnte ich mir das schon, ich verdiene nicht schlecht. Ich sehe nur nicht ein, warum ich draufzahlen soll, solange die großen Firmen weitermachen wie bisher. Da bin ich ganz ehrlich.']],
        items: [{ n: 20, q: '', opts: AF, a: 4 }],
      },
    ], {
      topic: 'Thema: Umwelt im Alltag',
      stmts: [
        'Ich finde, über Umweltschutz wird heute viel zu viel geredet.',
        'Ich würde gern mehr für die Umwelt tun, aber dafür fehlt mir das Geld.',
        'Seit ich umweltfreundlich lebe, gebe ich weniger Geld aus.',
        'Für die Umwelt bezahle ich bewusst mehr und verzichte dafür auf anderes.',
        'Mehr bezahlen will ich für den Umweltschutz nicht, obwohl ich es könnte.',
        'Wegen meines Kindes ist mir die Umwelt wichtig geworden.',
      ],
    }),
  ],
};
