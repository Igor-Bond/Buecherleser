import { part, RF, AF } from './fmt.js';

export default {
  id: 'h43', title: 'Variante 3', about: 'Zahnarztpraxis, Vereinstrainer, Bahnhof, Volkshochschule · Lesung, Herbststurm, Marathon, Fitnessstudio, Hallenbad · Umzug, Ausbildung oder Studium, Schichtplan, Waschmaschine · Fahrrad in der Stadt',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Guten Tag, Herr Demir, Praxis Doktor Lenhardt, Sie sprechen mit Frau Voss. Ihr Heil- und Kostenplan für die Krone ist fertig. Die Gesamtkosten betragen 640 Euro, davon würde Ihre Krankenkasse normalerweise 260 Euro übernehmen. Mit einem Bonusheft, das fünf Jahre ohne Lücke geführt wurde, wären es 310 Euro. Bei uns ist allerdings nur Ihr Besuch vom letzten Jahr eingetragen. Falls Sie früher bei einem anderen Zahnarzt waren, lassen Sie sich die Stempel bitte dort nachtragen. Der Plan muss von Ihnen unterschrieben und bei der Kasse eingereicht werden, bevor wir anfangen. Der Termin am 12. Mai bleibt erst einmal bestehen. Auf Wiederhören.']],
        items: [{ n: 1, q: 'Was sollte Herr Demir tun, damit er weniger selbst bezahlen muss?', opts: ['Den Termin am 12. Mai verschieben, bis die Kasse den Plan hat.', 'Den Plan in der Praxis unterschreiben und dort einreichen lassen.', 'Sich seine älteren Kontrollen von der früheren Praxis bestätigen lassen.'], a: 2 }],
      },
      {
        audio: [['m1', 'Hallo Frau Okafor, hier ist Bernd Sievers, der Trainer von Jonas. Es geht um das Hallenturnier am Samstag in Feldkirchen. Uns wurde mitgeteilt, dass unser erstes Spiel nicht um 10 Uhr, sondern schon um 9 Uhr 15 angepfiffen wird. Weil drei Eltern abgesagt haben, fehlen uns außerdem Autos. Deshalb wird der Vereinsbus eingesetzt, und der fährt um 8 Uhr am Sportplatz ab. Wer selbst fährt, müsste um Viertel vor neun an der Halle sein. Sie hatten ja gesagt, dass Ihr Auto bis nächste Woche in der Werkstatt bleibt. Für Jonas halte ich also einen Platz frei. Trikots bringe ich mit, Hallenschuhe mit heller Sohle bitte nicht vergessen.']],
        items: [{ n: 2, q: 'Was bedeutet die Nachricht für Jonas?', opts: ['Er muss um Viertel vor neun an der Halle in Feldkirchen sein.', 'Er muss um 8 Uhr zur gemeinsamen Abfahrt kommen.', 'Er spielt erst um 10 Uhr und kann deshalb später kommen.'], a: 1 }],
      },
      {
        audio: [['f1', 'Sehr geehrte Fahrgäste, bitte beachten Sie: Der Regionalexpress nach Marbach, planmäßige Abfahrt 16 Uhr 42 auf Gleis 3, wird heute wegen einer Störung an der Strecke nur bis Tannrode geführt. Von dort werden Sie mit Bussen weiterbefördert, die Fahrzeit verlängert sich dadurch um etwa 40 Minuten. Fahrgäste nach Marbach können stattdessen auch die Regionalbahn um 17 Uhr 05 von Gleis 5 nehmen. Diese fährt über Lindau und erreicht Marbach um 18 Uhr 10, also nur etwa eine halbe Stunde später als sonst der Express. Fahrräder können in den Bussen leider nicht mitgenommen werden. In der Regionalbahn ist die Mitnahme wie gewohnt möglich.']],
        items: [{ n: 3, q: 'Was sollte ein Fahrgast tun, der sein Fahrrad nach Marbach mitnehmen will?', opts: ['Um 16 Uhr 42 einsteigen und in Tannrode in den Bus wechseln.', 'Bis Tannrode fahren und dort auf die Regionalbahn warten.', 'Etwas später von einem anderen Bahnsteig abfahren.'], a: 2 }],
      },
      {
        audio: [['m1', 'Guten Tag, Frau Marini, hier ist Keller von der Volkshochschule Sonnberg. Sie hatten sich für den Computerkurs am Dienstagabend angemeldet. Leider wurde der Kurs abgesagt, weil sich zu wenige Teilnehmer gemeldet haben. Die Kursleiterin meinte, dass Sie in ihren Kurs am Donnerstagvormittag wechseln könnten, dort sind noch zwei Plätze frei. Am Samstag gäbe es einen Wochenendkurs, der ist aber 30 Euro teurer. Wenn Sie wechseln, wird die schon bezahlte Gebühr einfach übertragen. Sonst bekommen Sie Ihr Geld zurück, dafür bräuchten wir allerdings Ihre Bankverbindung. Melden Sie sich bitte bis Freitag, danach werden die freien Plätze an die Warteliste vergeben.']],
        items: [{ n: 4, q: 'Was kann passieren, wenn Frau Marini sich erst nach Freitag meldet?', opts: ['Sie wird automatisch in den Kurs am Donnerstag eingetragen.', 'Am Donnerstagvormittag ist für sie vielleicht nichts mehr frei.', 'Sie muss für den Wochenendkurs 30 Euro nachzahlen.'], a: 1 }],
      },
    ]),
    part(2, [
      {
        audio: [['m1', 'Unser Tipp für Donnerstag: In der Stadtbibliothek Auental liest die Autorin Hanna Brecht aus ihrem neuen Roman „Der letzte Sommer am Fluss“. Beginn ist um 19 Uhr 30, Einlass schon ab 19 Uhr. Der Eintritt kostet 8 Euro, mit Bibliotheksausweis 5 Euro. Karten werden nur an der Abendkasse verkauft, reservieren kann man nicht, und im Lesesaal gibt es nur 60 Plätze. Bei der letzten Lesung mussten viele wieder nach Hause geschickt werden. Im Anschluss beantwortet die Autorin Fragen und signiert Bücher. Die Bibliothek selbst schließt an diesem Tag übrigens schon um 18 Uhr, die Rückgabe von Büchern ist dann nicht mehr möglich.']],
        items: [{ n: 5, q: 'Was sollte man tun, wenn man die Lesung auf jeden Fall besuchen möchte?', opts: ['Vorher mit dem Bibliotheksausweis eine Karte reservieren.', 'Bis 18 Uhr in der Bibliothek eine Karte kaufen.', 'Schon da sein, wenn die Türen geöffnet werden.'], a: 2 }],
      },
      {
        audio: [['f1', 'Das Wetter: Der erste Herbststurm des Jahres erreicht uns heute Nacht. An der Küste werden schon ab Mitternacht Böen bis 110 Kilometer pro Stunde erwartet. Im Binnenland zieht der Sturm erst gegen 6 Uhr morgens auf und bleibt mit 80 Kilometern pro Stunde etwas schwächer. Dazu regnet es bis in den Vormittag hinein kräftig. Danach lässt der Regen überall nach, der Wind allerdings erst am späten Nachmittag. Die Fähren zu den Inseln fallen morgen bis 15 Uhr aus. Wer im Binnenland mit dem Auto unterwegs ist, sollte Alleen und Waldstrecken meiden. Die Temperaturen gehen auf 9 Grad zurück, in der Nacht zum Freitag sogar auf 4 Grad.']],
        items: [{ n: 6, q: 'Womit muss jemand rechnen, der morgen um 7 Uhr im Binnenland zur Arbeit fährt?', opts: ['Mit starkem Wind und nassen Straßen.', 'Nur mit Regen, weil der Sturm dort erst am späten Nachmittag ankommt.', 'Mit Böen bis 110 Kilometer pro Stunde.'], a: 0 }],
      },
      {
        audio: [['m1', 'Und jetzt der Verkehr in der Stadt. Wegen des Marathons wird die Innenstadt am Sonntag zwischen 8 und 14 Uhr für Autos gesperrt. Die Straßenbahnlinien 2 und 6 fahren in dieser Zeit nur bis zum Hauptbahnhof. Die Linie 4 wird über die Nordbrücke umgeleitet und hält nicht am Rathaus. Wer zum Rathaus möchte, steigt am besten am Theaterplatz aus und geht fünf Minuten zu Fuß. Die Parkhäuser am Ring bleiben die ganze Zeit erreichbar. Das Parkhaus am Markt liegt dagegen direkt an der Strecke. Weil dort nach dem Lauf noch abgebaut wird, kann es erst ab 15 Uhr wieder verlassen werden.']],
        items: [{ n: 7, q: 'Herr Albrecht hat sein Auto am Samstagabend im Parkhaus am Markt abgestellt und möchte am Sonntagmittag wegfahren. Was bedeutet die Meldung für ihn?', opts: ['Vor dem Nachmittag kommt er mit dem Wagen nicht heraus.', 'Er kann jederzeit über den Ring wegfahren.', 'Ab 14 Uhr darf er wieder aus dem Parkhaus fahren.'], a: 0 }],
      },
      {
        audio: [['f1', 'Neu in Bergheim: das Fitnessstudio Vitalpunkt in der Gartenstraße. Zur Eröffnung schenken wir Ihnen die Aufnahmegebühr von 40 Euro, wenn Sie bis zum 31. Oktober einen Vertrag abschließen. Der Monatsbeitrag liegt bei 29 Euro, wenn Sie sich für zwei Jahre entscheiden. Bei einem Jahr sind es 35 Euro, und wer monatlich kündigen möchte, zahlt 45 Euro. Kurse wie Rückentraining oder Yoga sind im Preis enthalten, die Sauna kostet 5 Euro extra pro Besuch. Schüler, Auszubildende und Studierende bekommen 10 Prozent Rabatt, allerdings nicht auf den Zweijahresvertrag. Kommen Sie zum Probetraining, jeden Tag von 7 bis 22 Uhr!']],
        items: [{ n: 8, q: 'Was gilt für eine Auszubildende, die sich für ein Jahr anmeldet?', opts: ['Sie zahlt pro Monat etwas weniger als 35 Euro.', 'Sie zahlt 29 Euro im Monat, bekommt aber keinen Rabatt.', 'Sie bekommt den Rabatt nur, wenn sie monatlich kündigen kann.'], a: 0 }],
      },
      {
        audio: [['m1', 'Aus der Region: Das Hallenbad in Neustadt wird später wieder geöffnet als geplant. Eigentlich sollte nach der Renovierung schon am 1. November wieder geschwommen werden. Bei den Arbeiten wurden jedoch Schäden am Dach entdeckt, deshalb rechnet die Stadt jetzt mit Mitte Januar. Die Schwimmkurse für Kinder fallen aber nicht aus: Sie finden bis dahin im Bad der Nachbarstadt Eschbach statt, und zwar dienstags statt wie bisher mittwochs. Für die Fahrt wird ein kostenloser Bus eingesetzt. Vereine müssten dagegen selbst nach Möglichkeiten suchen, sagte der Bürgermeister. Jahreskarten werden um die Zeit der Schließung verlängert, Geld wird nicht zurückgezahlt.']],
        items: [{ n: 9, q: 'Ein Kind war bisher mittwochs im Schwimmkurs in Neustadt. Was gilt jetzt für dieses Kind?', opts: ['Sein Kurs fällt bis Mitte Januar aus.', 'Es fährt an einem anderen Wochentag gratis ins Nachbarbad.', 'Es schwimmt weiter mittwochs, aber in Eschbach.'], a: 1 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Carla', m1: 'Timo' },
        audio: [
          ['f1', 'Timo, die Firma in Hallstedt hat angerufen. Ich könnte die Stelle haben, allerdings schon ab dem ersten März.'],
          ['m1', 'Glückwunsch! Aber das heißt umziehen, oder? Jeden Tag 90 Kilometer hin und 90 zurück, das hältst du nicht durch.'],
          ['f1', 'Eben. Die Personalchefin meinte, dass die Firma im ersten halben Jahr ein möbliertes Zimmer bezahlen würde. Ich wäre dann nur am Wochenende hier.'],
          ['m1', 'Hm. Und ich sitze mit Leni allein da. Wenn wir gleich alle zusammen gingen, müsste sie mitten im Schuljahr die Schule wechseln.'],
          ['f1', 'Das will ich auch nicht. Deshalb dachte ich: Ich nehme erst einmal das Zimmer, und im Sommer zieht ihr nach. Dann kommt sie sowieso in die fünfte Klasse.'],
          ['m1', 'Und meine Arbeit? Mein Chef hat gesagt, zwei Tage Homeoffice wären möglich, mehr nicht.'],
          ['f1', 'Ich habe schon nachgeschaut: Von Hallstedt fährt ein direkter Zug, 50 Minuten. Dreimal pro Woche würde das doch gehen.'],
          ['m1', 'Wenn die Wohnung in der Nähe vom Bahnhof liegt, ja. Sonst bräuchten wir ein zweites Auto, und das können wir uns nicht leisten.'],
          ['f1', 'Dann suchen wir eben nur dort. Soll ich also zusagen?'],
          ['m1', 'Sag zu. Aber bis Juli bleibt für Leni alles, wie es ist, das musst du mir versprechen.'],
        ],
        items: [
          { n: 10, q: 'Leni soll erst zum neuen Schuljahr in Hallstedt zur Schule gehen.', opts: RF, a: 0 },
          { n: 11, q: 'Unter welcher Bedingung ist Timo mit dem Umzug einverstanden?', opts: ['Die Firma muss ihnen ein zweites Auto bezahlen.', 'Die neue Wohnung muss so liegen, dass er leicht zum Zug kommt.', 'Sein Chef muss ihm drei Tage Homeoffice erlauben.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Jana', m1: 'Vater' },
        audio: [
          ['f1', 'Papa, ich habe mich entschieden: Ich bewerbe mich doch nicht für das Studium in Bauingenieurwesen.'],
          ['m1', 'Was? Vor zwei Wochen hast du noch gesagt, du willst unbedingt an die Hochschule.'],
          ['f1', 'Ja, aber dann war ich bei der Berufsberatung. Die Beraterin meinte, dass ich mit einer Ausbildung zur Bauzeichnerin anfangen und danach immer noch studieren könnte.'],
          ['m1', 'Danach, danach. Wer einmal Geld verdient, geht nicht mehr an die Uni. Das habe ich bei deinem Onkel gesehen.'],
          ['f1', 'Bei mir wäre das anders. Die Firma Brandner bietet ein duales Studium an: drei Tage Betrieb, zwei Tage Hochschule. Dafür braucht man aber zuerst die Ausbildung.'],
          ['m1', 'Und wie lange dauert das alles zusammen?'],
          ['f1', 'Die Ausbildung normalerweise drei Jahre, aber mit meinem Abitur verkürze ich auf zweieinhalb. Danach kommt das Studium, das sind noch einmal dreieinhalb Jahre.'],
          ['m1', 'Das dauert ja ewig. Wenn du direkt studieren würdest, wärst du in vier Jahren fertig.'],
          ['f1', 'Dafür verdiene ich von Anfang an mein eigenes Geld, und du müsstest mir kein Zimmer in einer anderen Stadt bezahlen.'],
          ['m1', 'Ums Geld geht es mir nicht. Ich möchte nur, dass du es dir nicht zu schwer machst. Aber gut, schreib die Bewerbung, ich lese sie mir heute Abend durch.'],
        ],
        items: [
          { n: 12, q: 'Der Vater befürchtet, dass Jana nach der Ausbildung auf das Studium verzichtet.', opts: RF, a: 0 },
          { n: 13, q: 'Wie lange braucht Jana auf ihrem Weg bis zum Abschluss des Studiums?', opts: ['Vier Jahre.', 'Sechseinhalb Jahre.', 'Sechs Jahre.'], a: 2 },
        ],
      },
      {
        who: { m1: 'Herr Yilmaz', f1: 'Frau Brandt' },
        audio: [
          ['m1', 'Frau Brandt, haben Sie kurz Zeit? Es geht um den Schichtplan für die nächste Woche.'],
          ['f1', 'Ja, bitte. Sie sind für die Spätschicht eingetragen, oder?'],
          ['m1', 'Genau, Montag bis Freitag. Am Mittwoch hat mein Sohn aber um 17 Uhr seine Abschlussfeier in der Schule. Da wäre ich gern dabei, er hat so lange dafür gelernt.'],
          ['f1', 'Verstehe. Frei geben kann ich Ihnen nicht, wir sind ohnehin zu wenige. Könnten Sie mit jemandem tauschen?'],
          ['m1', 'Herr Koslow hat gesagt, er würde meine Spätschicht übernehmen, wenn ich dafür seine Frühschicht mache.'],
          ['f1', 'Am Mittwoch? Das geht leider nicht, auch wenn er es gern machen würde. Herr Koslow hat Dienstagnacht Bereitschaft, und danach sind elf Stunden Pause vorgeschrieben.'],
          ['m1', 'Ach so. Und Frau Lindner?'],
          ['f1', 'Die ist bis Donnerstag im Urlaub. Aber warten Sie: Wenn Sie am Mittwoch schon um 12 statt um 14 Uhr anfangen, könnten Sie um halb fünf gehen. Den Rest würde der Auszubildende mit mir zusammen schaffen.'],
          ['m1', 'Das wäre eine Lösung. Die Schule ist nur zehn Minuten von hier.'],
          ['f1', 'Dafür bräuchte ich Sie in derselben Woche am Samstag für vier Stunden, da wird Ware geliefert.'],
          ['m1', 'Einverstanden. Samstagvormittag passt mir sogar gut, da ist meine Frau zu Hause.'],
        ],
        items: [
          { n: 14, q: 'Herr Yilmaz tauscht am Mittwoch die Schicht mit Herrn Koslow.', opts: RF, a: 1 },
          { n: 15, q: 'Was folgt aus dem Gespräch für Herrn Yilmaz?', opts: ['Er arbeitet am Mittwoch bis 17 Uhr und geht dann zur Feier.', 'Er übernimmt am Samstag die Schicht des Auszubildenden.', 'Er kommt in der nächsten Woche an einem Tag mehr zur Arbeit als geplant.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Frau Petersen', m1: 'Herr Roth' },
        audio: [
          ['f1', 'Guten Tag, Petersen. Meine Waschmaschine pumpt das Wasser nicht mehr ab, seit gestern steht es in der Trommel. Ich habe sie vor knapp zwei Jahren bei Ihnen gekauft.'],
          ['m1', 'Guten Tag, Frau Petersen. Wissen Sie noch, wann genau?'],
          ['f1', 'Auf der Rechnung steht der 20. November.'],
          ['m1', 'Dann haben Sie noch Garantie, die läuft zwei Jahre. Heute ist der 4. November, das reicht also knapp. Ein Techniker könnte am Donnerstag kommen.'],
          ['f1', 'Donnerstag arbeite ich bis 16 Uhr und bin frühestens um halb fünf zu Hause. Ginge es auch später?'],
          ['m1', 'Leider nicht, der letzte Termin wird für 15 Uhr vergeben. Sonst wäre erst am 25. wieder etwas frei.'],
          ['f1', 'Aber dann ist die Garantie doch abgelaufen!'],
          ['m1', 'Keine Sorge. Entscheidend ist der Tag, an dem der Schaden gemeldet wird, und das ist heute. Nur die Anfahrt, 35 Euro, würde Ihnen dann berechnet.'],
          ['f1', 'Das möchte ich mir sparen. Meine Nachbarin hat einen Schlüssel, sie könnte den Techniker am Donnerstag hereinlassen.'],
          ['m1', 'Das geht, wenn Sie uns ihren Namen vorher schriftlich mitteilen.'],
          ['f1', 'Ich schicke Ihnen gleich eine E-Mail.'],
          ['m1', 'Gut, dann trage ich Donnerstag zwischen 13 und 15 Uhr ein. Der Techniker ruft kurz vorher an.'],
        ],
        items: [
          { n: 16, q: 'Wenn der Techniker erst am 25. November käme, müsste Frau Petersen die ganze Reparatur bezahlen.', opts: RF, a: 1 },
          { n: 17, q: 'Wie wird das Problem gelöst?', opts: ['Jemand anderes öffnet dem Techniker noch in dieser Woche die Wohnung.', 'Frau Petersen nimmt sich am Donnerstag ab 15 Uhr frei.', 'Der Techniker kommt am 25., und Frau Petersen zahlt 35 Euro.'], a: 0 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 4,
        audio: [['f1', 'Viele denken ja, man fährt in der Stadt Rad, um Zeit oder Geld zu sparen. Bei mir stimmt beides nicht: Mit der Straßenbahn wäre ich fünf Minuten früher im Büro, und die Monatskarte würde sogar meine Firma bezahlen. Ich sitze aber den ganzen Tag am Schreibtisch, und abends fehlt mir die Energie fürs Fitnessstudio. Die zwanzig Minuten hin und die zwanzig zurück sind mein Training. Seit ich das mache, habe ich kaum noch Rückenschmerzen, und ich schlafe auch besser als früher.']],
        items: [],
      },
      {
        audio: [['m1', 'Früher hätte ich gesagt: Die Autofahrer sind das Problem. Ich fahre ja selbst jeden Tag mit dem Rad zur Arbeit. Inzwischen ärgere ich mich aber mehr über die eigenen Leute. Da wird bei Rot über die Kreuzung gefahren, abends ohne Licht, und auf dem Gehweg klingelt man Fußgänger zur Seite. Letzte Woche hätte mich einer auf dem Radweg fast umgefahren, weil er aufs Handy geschaut hat. Bessere Radwege würden daran nichts ändern. Es müsste einfach mehr kontrolliert werden, auch bei uns Radfahrern.']],
        items: [{ n: 18, q: '', opts: AF, a: 5 }],
      },
      {
        audio: [['f2', 'Meine Kollegen meinen, ich sei einfach zu bequem, weil ich mit dem Auto ins Büro komme. Das stimmt aber nicht, am Wochenende fahre ich oft 40 Kilometer am Fluss entlang. Nur endet auf meinem Arbeitsweg der Radweg plötzlich an einer großen Kreuzung, und danach fährt man zwischen Lastwagen und parkenden Autos. Das ist mir zu riskant, vor allem morgens im Berufsverkehr. Wenn die Stadt dort endlich eine eigene Spur bauen würde, bliebe mein Auto an den meisten Tagen in der Garage.']],
        items: [{ n: 19, q: '', opts: AF, a: 3 }],
      },
      {
        audio: [['m2', 'Man könnte denken, ich fahre aus Liebe zur Umwelt Rad oder weil ich fit bleiben will. Ehrlich gesagt ist mir beides nicht so wichtig. Ich arbeite als Pfleger bei einem ambulanten Dienst und habe zwölf Hausbesuche am Tag, alle in der Innenstadt. Mit dem Dienstwagen stand ich ständig im Stau und habe ewig einen Parkplatz gesucht. Mit dem Elektrorad schaffe ich dieselbe Tour eine Stunde früher. Teurer oder billiger ist das für mich nicht, das Rad gehört ja der Firma.']],
        items: [{ n: 20, q: '', opts: AF, a: 0 }],
      },
    ], {
      topic: 'Thema: Fahrrad in der Stadt',
      stmts: [
        'Mit dem Rad komme ich in der Stadt am schnellsten voran.',
        'Ich fahre Rad, weil mir Auto und Bus zu teuer geworden sind.',
        'Ich habe mein Fahrrad verkauft, weil mir das Radfahren zu gefährlich geworden ist.',
        'Ich würde öfter aufs Rad steigen, wenn es sicherere Radwege gäbe.',
        'Das Radfahren ersetzt für mich den Sport.',
        'Gefährlich wird es vor allem durch Radfahrer, die keine Rücksicht nehmen.',
      ],
    }),
  ],
};
