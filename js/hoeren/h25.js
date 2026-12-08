import { part, RF, AF } from './fmt.js';

export default {
  id: 'h25', title: 'Variante 5', about: 'Supermarktkasse, Besuchszeit, Autowerkstatt, Schwimmbad · Fitnessstudio, Sprachschule, Wochenendwetter, Flohmarkt, Stadtbibliothek · Bewerbung, Untermiete, Reklamation, Schichttausch · Gebraucht kaufen',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Liebe Kundinnen und Kunden, im Moment ist es bei uns leider sehr voll. Damit Sie nicht so lange warten müssen, öffnen wir in wenigen Minuten zusätzlich die Kasse 5 neben der Bäckerei. Bitte beachten Sie: Dort können Sie nur mit Karte bezahlen, Bargeld nehmen wir an dieser Kasse nicht an. Wer höchstens zehn Artikel hat, kann auch die Selbstbedienungskassen am Ausgang benutzen. Pfandbons lösen Sie bitte weiterhin nur an den Kassen 1 bis 3 ein. Und noch ein Hinweis: Die Kasse 2 schließt in einer Viertelstunde, bitte stellen Sie sich dort nicht mehr an. Vielen Dank für Ihre Geduld.']],
        items: [{ n: 1, q: 'Was gilt für die Kasse, die gleich aufgemacht wird?', opts: ['Man kann dort seine Pfandbons einlösen.', 'Man darf dort höchstens zehn Artikel haben.', 'Scheine und Münzen werden dort nicht akzeptiert.'], a: 2 }],
      },
      {
        audio: [['m1', 'Sehr geehrte Besucherinnen und Besucher, wir möchten Sie auf unsere neuen Regeln hinweisen. Die Besuchszeit beginnt ab sofort nicht mehr um 14 Uhr, sondern erst um 15 Uhr und dauert wie bisher bis 19 Uhr. Pro Patient sind höchstens zwei Besucher gleichzeitig erlaubt. Kinder unter zwölf Jahren dürfen nur in Begleitung eines Erwachsenen auf die Stationen. Auf der Intensivstation gelten andere Zeiten, fragen Sie dort bitte das Pflegepersonal. Blumen in Töpfen dürfen aus hygienischen Gründen nicht mitgebracht werden, Schnittblumen sind dagegen kein Problem. Das Parkhaus ist für Besucher in der ersten Stunde kostenlos.']],
        items: [{ n: 2, q: 'Was erfahren die Besucher?', opts: ['Man kann die Kranken jetzt erst eine Stunde später sehen als früher.', 'Kinder unter zwölf Jahren dürfen nicht auf die Stationen.', 'Schnittblumen dürfen aus hygienischen Gründen nicht mitgebracht werden.'], a: 0 }],
      },
      {
        audio: [['f1', 'Guten Tag, Herr Demir, hier ist Frau Lange vom Autohaus Brenner. Ihr Wagen ist leider noch nicht fertig. Wir hatten Ihnen ja Mittwoch versprochen, aber das Ersatzteil für die Bremse ist erst heute geliefert worden. Sie können das Auto deshalb erst am Freitag ab 12 Uhr abholen, nicht schon am Donnerstag, wie mein Kollege gestern gesagt hat. Die Reparatur kostet übrigens nicht 340 Euro, sondern 290 Euro, weil wir die Scheibenwischer doch nicht wechseln mussten. Falls Sie bis dahin einen Leihwagen brauchen, rufen Sie mich bitte heute noch zurück, morgen bin ich nicht im Haus. Auf Wiederhören.']],
        items: [{ n: 3, q: 'Was erfährt Herr Demir?', opts: ['Er kann sein Auto am Donnerstag abholen.', 'Er muss weniger bezahlen als zuerst geplant.', 'Das Ersatzteil für die Bremse wird erst am Freitag geliefert.'], a: 1 }],
      },
      {
        audio: [['m1', 'Liebe Badegäste, bitte beachten Sie: Das Außenbecken wird heute wegen des Gewitters schon um 17 Uhr geschlossen. Das Hallenbad bleibt wie gewohnt bis 21 Uhr geöffnet, die Sauna bis 22 Uhr. Der Schwimmkurs für Erwachsene findet trotzdem statt, allerdings nicht im großen Becken, sondern im Lehrbecken neben der Rutsche. Die Rutsche selbst ist deshalb von 18 bis 19 Uhr gesperrt. Wer eine Tageskarte nur für das Freibad gekauft hat, kann sie an der Kasse gegen einen Gutschein für einen späteren Besuch tauschen. Geld können wir Ihnen leider nicht zurückgeben. Wir wünschen Ihnen weiterhin einen schönen Aufenthalt.']],
        items: [{ n: 4, q: 'Was können Gäste mit einer Tageskarte für das Freibad tun?', opts: ['Sie dürfen dafür an einem anderen Tag noch einmal kommen.', 'Sie bekommen an der Kasse ihr Geld zurück.', 'Sie können bis 21 Uhr im Außenbecken bleiben.'], a: 0 }],
      },
    ]),
    part(2, [
      {
        audio: [['m1', 'Fit in den Herbst mit dem Studio Vitalpunkt am Marktplatz! Wer sich bis zum 31. Oktober anmeldet, zahlt im ersten Jahr nur 24 Euro im Monat statt 32 Euro. Die Anmeldegebühr von 40 Euro schenken wir Ihnen allerdings nur, wenn Sie einen Vertrag über zwei Jahre abschließen. Unsere Kurse wie Yoga oder Rückentraining sind im Preis enthalten, für die Sauna zahlen Sie 5 Euro pro Besuch extra. Geöffnet haben wir täglich von 6 bis 23 Uhr, am Sonntag erst ab 9 Uhr. Kommen Sie zu einem kostenlosen Probetraining vorbei, am besten mit Termin.']],
        items: [{ n: 5, q: 'Wann muss man keine Anmeldegebühr bezahlen?', opts: ['Wenn man sich bis zum 31. Oktober anmeldet.', 'Wenn man zu einem Probetraining mit Termin kommt.', 'Wenn man sich für längere Zeit an das Studio bindet.'], a: 2 }],
      },
      {
        audio: [['f1', 'Sie möchten endlich sicher Deutsch sprechen? Die Sprachschule Wortwerk in der Gartenstraße startet am 4. November neue Abendkurse. Der Unterricht findet zweimal pro Woche statt, montags und mittwochs von 18 Uhr 30 bis 20 Uhr. Ein Kurs über zwölf Wochen kostet 260 Euro, das Lehrbuch müssen Sie selbst kaufen. Neu ist unser Samstagskurs für Berufstätige, der allerdings erst im Januar beginnt. Vor der Anmeldung machen Sie bei uns einen Einstufungstest, damit Sie in die richtige Gruppe kommen. Der Test ist kostenlos, dauert eine halbe Stunde und ist jeden Dienstag ohne Termin möglich.']],
        items: [{ n: 6, q: 'Was erfährt man über die Sprachschule?', opts: ['Das Lehrbuch ist im Preis von 260 Euro enthalten.', 'Man prüft dort zuerst, wie gut die Teilnehmer die Sprache schon können.', 'Der Samstagskurs für Berufstätige startet am 4. November.'], a: 1 }],
      },
      {
        audio: [['m1', 'Das Wetter für das Wochenende. Am Samstag bleibt es zunächst noch freundlich, erst am späten Nachmittag ziehen von Westen Wolken auf, und in der Nacht beginnt es zu regnen. Der Sonntag wird dann nass und windig, die Temperaturen gehen von 16 auf nur noch 9 Grad zurück. In den Bergen oberhalb von 800 Metern fällt sogar der erste Schnee. Autofahrer sollten dort mit glatten Straßen rechnen. Am Montag lässt der Regen langsam nach, es bleibt aber kühl. Erst ab Mitte der Woche kommt die Sonne zurück, dann sind wieder 14 Grad möglich.']],
        items: [{ n: 7, q: 'Was sagt der Wetterbericht?', opts: ['Am Samstagvormittag kann man noch gut draußen etwas unternehmen.', 'Am Sonntag fällt in der ganzen Region der erste Schnee.', 'Am Montag kommt die Sonne zurück, und es werden 14 Grad.'], a: 0 }],
      },
      {
        audio: [['f1', 'Unser Tipp für Sonntag: Auf dem Rathausplatz in Neustetten findet der große Herbstflohmarkt statt. Von 9 bis 16 Uhr können Sie dort Kleidung, Bücher und Spielzeug kaufen. Wer selbst etwas verkaufen will, muss sich bis Donnerstag im Bürgerbüro anmelden, ein Stand kostet 12 Euro. Kinder dürfen auf ihrer eigenen Decke ohne Gebühr verkaufen, sie brauchen aber ebenfalls eine Anmeldung. Bei Regen fällt der Markt nicht aus, sondern zieht in die Stadthalle um. Parkplätze gibt es am Platz keine, nehmen Sie am besten die Buslinie 3 bis zur Haltestelle Rathaus.']],
        items: [{ n: 8, q: 'Was gilt für Kinder, die auf dem Flohmarkt etwas verkaufen möchten?', opts: ['Sie brauchen keine Anmeldung.', 'Sie müssen für ihren Platz nichts bezahlen.', 'Sie dürfen nur bei Regen in der Stadthalle verkaufen.'], a: 1 }],
      },
      {
        audio: [['m1', 'Aus der Region: Die Stadtbibliothek in Kaltenbrunn zieht um. Das alte Gebäude in der Schulstraße schließt am 20. November, die neuen Räume im früheren Postamt am Bahnhof öffnen aber erst am 8. Dezember. In der Zwischenzeit können keine Bücher ausgeliehen werden. Bereits ausgeliehene Medien werden automatisch verlängert, niemand muss also eine Gebühr bezahlen. Zurückgeben kann man sie in diesen Wochen nur am Bücherbus, der dienstags und freitags vor dem Rathaus steht. Am neuen Standort gibt es dann mehr Arbeitsplätze, ein Café und längere Öffnungszeiten, nämlich bis 19 Uhr statt wie bisher bis 18 Uhr.']],
        items: [{ n: 9, q: 'Was können Leser während des Umzugs tun?', opts: ['Im alten Gebäude in der Schulstraße Bücher zurückgeben.', 'Am Bücherbus neue Bücher ausleihen.', 'Ihre geliehenen Sachen länger behalten, ohne dafür zu zahlen.'], a: 2 }],
      },
    ]),
    part(3, [
      {
        who: { m1: 'Herr Lindner', f1: 'Frau Okafor' },
        audio: [
          ['m1', 'Möbelhaus Hagedorn, Lindner, guten Tag.'],
          ['f1', 'Guten Tag, Herr Lindner, hier ist Okafor. Sie haben mir geschrieben, dass ich zum Vorstellungsgespräch kommen soll. Es geht um die Stelle im Lager.'],
          ['m1', 'Ja, richtig, Frau Okafor. Wir hatten Ihnen Dienstag um 10 Uhr vorgeschlagen. Passt das bei Ihnen?'],
          ['f1', 'Leider nicht, dienstags habe ich bis mittags meinen Deutschkurs. Ginge es auch am Nachmittag?'],
          ['m1', 'Am Dienstagnachmittag bin ich in einer Besprechung. Wie wäre es am Donnerstag um 14 Uhr?'],
          ['f1', 'Donnerstag ist gut. Muss ich noch etwas mitbringen? Meine Zeugnisse habe ich ja schon geschickt.'],
          ['m1', 'Die Zeugnisse haben wir. Aber Ihr Führerschein fehlt uns noch, bringen Sie bitte eine Kopie mit. Für die Stelle müssen Sie nämlich auch den Lieferwagen fahren.'],
          ['f1', 'Das mache ich. In der Anzeige stand, dass die Stelle ab dem 1. Februar frei ist. Ich könnte aber erst ab dem 15. anfangen, weil ich bis dahin noch in der Bäckerei arbeite.'],
          ['m1', 'Das wäre kein Problem, zwei Wochen können wir warten.'],
          ['f1', 'Schön. Und kommt man mit dem Bus zu Ihnen?'],
          ['m1', 'Ja, die Linie 7 hält direkt vor dem Tor. Melden Sie sich bitte am Empfang, ich hole Sie dort ab.'],
          ['f1', 'Vielen Dank, dann bis Donnerstag.'],
        ],
        items: [
          { n: 10, q: 'Herr Lindner braucht jemanden, der genau am 1. Februar anfangen kann.', opts: RF, a: 1 },
          { n: 11, q: 'Was soll Frau Okafor zum Gespräch mitbringen?', opts: ['Einen Nachweis, dass sie Auto fahren darf.', 'Ihre Zeugnisse aus dem Deutschkurs.', 'Eine Kopie der Anzeige.'], a: 0 },
        ],
      },
      {
        who: { m1: 'Herr Vasquez', f1: 'Frau Reuter' },
        audio: [
          ['m1', 'Guten Tag, Frau Reuter. Danke, dass Sie Zeit haben. Ich wollte etwas wegen meiner Wohnung fragen.'],
          ['f1', 'Guten Tag, Herr Vasquez. Worum geht es denn?'],
          ['m1', 'Meine Firma schickt mich von März bis August nach Hamburg. Kündigen möchte ich nicht, deshalb würde ich die Wohnung in dieser Zeit gern untervermieten.'],
          ['f1', 'Die ganze Wohnung? Das erlaube ich eigentlich nicht gern. Wer soll denn einziehen?'],
          ['m1', 'Eine Kollegin, Frau Brandl. Sie ist neu in der Stadt und sucht für ein halbes Jahr etwas.'],
          ['f1', 'Hm. Wohnt sie allein? Und hat sie Haustiere?'],
          ['m1', 'Sie kommt allein, und Tiere hat sie keine.'],
          ['f1', 'Gut. Dann brauche ich von ihr eine Kopie des Ausweises und des Arbeitsvertrags. Und ich möchte sie vorher kennenlernen.'],
          ['m1', 'Natürlich. Sie könnte am Samstag vorbeikommen.'],
          ['f1', 'Samstag bin ich verreist. Sagen Sie ihr, sie soll mich nächste Woche anrufen, dann machen wir etwas aus.'],
          ['m1', 'Mache ich. Bleibt die Miete denn gleich?'],
          ['f1', 'Ja, und sie kommt weiter von Ihrem Konto. Was Frau Brandl Ihnen zahlt, regeln Sie beide selbst. Mehr als Ihre eigene Miete dürfen Sie aber nicht verlangen.'],
          ['m1', 'Das hatte ich auch nicht vor.'],
          ['f1', 'Dann schicke ich Ihnen die Erlaubnis schriftlich, sobald ich die Unterlagen habe.'],
        ],
        items: [
          { n: 12, q: 'Herr Vasquez will seine Wohnung behalten, obwohl er einige Monate woanders arbeitet.', opts: RF, a: 0 },
          { n: 13, q: 'Wie geht es jetzt weiter?', opts: ['Frau Brandl kommt am Samstag zu Frau Reuter.', 'Die Interessentin meldet sich telefonisch bei der Vermieterin.', 'Frau Brandl überweist die Miete direkt an Frau Reuter.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Kundin', m1: 'Verkäufer' },
        audio: [
          ['f1', 'Guten Tag. Ich habe vor drei Wochen bei Ihnen diese Kaffeemaschine gekauft, und jetzt läuft unten Wasser heraus.'],
          ['m1', 'Guten Tag. Das tut mir leid. Haben Sie den Kassenzettel dabei?'],
          ['f1', 'Ja, hier. 89 Euro habe ich bezahlt. Ich hätte am liebsten mein Geld zurück.'],
          ['m1', 'Das geht leider nur in den ersten 14 Tagen. Danach können wir das Gerät reparieren lassen oder umtauschen.'],
          ['f1', 'Wie lange würde denn eine Reparatur dauern?'],
          ['m1', 'Wir müssen die Maschine einschicken, mit etwa vier Wochen müssen Sie rechnen.'],
          ['f1', 'Vier Wochen ohne Kaffee, das ist mir zu lang. Dann tauschen Sie sie bitte um.'],
          ['m1', 'Gern. Allerdings haben wir dieses Modell im Moment nicht da. Es kommt erst nächsten Mittwoch wieder.'],
          ['f1', 'Und ein anderes Modell?'],
          ['m1', 'Dieses hier ist ganz ähnlich, kostet aber 109 Euro. Sie müssten also 20 Euro dazuzahlen.'],
          ['f1', 'Nein, das möchte ich nicht. Dann warte ich lieber bis Mittwoch.'],
          ['m1', 'In Ordnung. Lassen Sie die kaputte Maschine gleich hier, und ich rufe Sie an, sobald die Lieferung da ist.'],
          ['f1', 'Gut. Muss ich den Kassenzettel dann noch einmal mitbringen?'],
          ['m1', 'Nein, den behalte ich hier und lege ihn zu Ihrem Gerät. Ich brauche nur Ihre Telefonnummer.'],
          ['f1', 'Die schreibe ich Ihnen gleich auf.'],
        ],
        items: [
          { n: 14, q: 'Die Kundin bekommt ihr Geld nicht zurück, weil der Kauf zu lange her ist.', opts: RF, a: 0 },
          { n: 15, q: 'Wofür entscheidet sich die Kundin?', opts: ['Sie lässt die Maschine reparieren und wartet vier Wochen.', 'Sie nimmt in einigen Tagen das gleiche Gerät noch einmal.', 'Sie zahlt 20 Euro dazu und nimmt ein ähnliches Modell.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Dana', m1: 'Tobias' },
        audio: [
          ['f1', 'Tobias, kann ich dich was fragen? Du hast doch am Samstag frei, oder?'],
          ['m1', 'Ja, zum ersten Mal seit drei Wochen. Warum?'],
          ['f1', 'Meine Schwester heiratet am Samstag, und ich stehe im Plan für die Frühschicht. Könntest du vielleicht für mich einspringen?'],
          ['m1', 'Oh, am Samstag wollte ich eigentlich mit meinem Sohn zum Fußballturnier fahren. Das fängt um 11 Uhr an.'],
          ['f1', 'Schade. Die Frühschicht geht ja bis 14 Uhr, das wird dann nichts.'],
          ['m1', 'Warte mal. Und wenn du mit Karin tauschst? Sie hat Spätschicht.'],
          ['f1', 'Die habe ich schon gefragt, sie ist am Wochenende gar nicht in der Stadt.'],
          ['m1', 'Hm. Also gut, ich mache es. Meine Frau kann den Kleinen zum Turnier bringen, und ich komme nach der Arbeit nach. Das Finale ist sowieso erst am Nachmittag.'],
          ['f1', 'Wirklich? Das ist so nett von dir! Dafür übernehme ich deinen Dienst am Sonntag in zwei Wochen.'],
          ['m1', 'Sonntag brauchst du nicht, da arbeite ich gern, wegen des Zuschlags. Nimm mir lieber den Mittwochabend ab, da hat meine Tochter ein Konzert in der Musikschule.'],
          ['f1', 'Abgemacht. Müssen wir das noch der Chefin sagen?'],
          ['m1', 'Ja, sie muss den Tausch unterschreiben. Das Formular liegt im Büro, ich hole es gleich.'],
          ['f1', 'Danke, du rettest mich.'],
        ],
        items: [
          { n: 16, q: 'Tobias kann am Samstag nicht arbeiten, weil er sein Kind zum Fußball begleiten muss.', opts: RF, a: 1 },
          { n: 17, q: 'Was macht Dana dafür für Tobias?', opts: ['Sie übernimmt seinen Dienst am Sonntag in zwei Wochen.', 'Sie holt das Formular für den Tausch aus dem Büro.', 'Sie arbeitet an einem Abend unter der Woche für ihn.'], a: 2 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 1,
        audio: [['f1', 'Meine Zwillinge sind jetzt vier, und sie wachsen so schnell, dass eine Jacke oft nur einen Winter passt. Deshalb gehe ich zweimal im Jahr auf den Kinderbasar in unserer Gemeinde. Dort bekomme ich Hosen, Schuhe und sogar Fahrräder für wenig Geld. Für mich selbst kaufe ich allerdings lieber neu, da bin ich ehrlich. Aber bei den Kleinen wäre das einfach Verschwendung, nach ein paar Monaten ist ja alles schon wieder zu klein.']],
        items: [],
      },
      {
        audio: [['m1', 'Unseren Küchentisch habe ich vor fünf Jahren auf einem Flohmarkt gefunden, für 60 Euro. Er ist bestimmt fünfzig Jahre alt, aus richtigem Holz, und er steht noch immer wie am ersten Tag. Das neue Regal aus dem Möbelhaus dagegen war nach dem zweiten Umzug kaputt, obwohl es doppelt so viel gekostet hat. Ums Sparen geht es mir dabei gar nicht. Ich finde einfach, früher wurde solider gebaut, und das merkt man bis heute.']],
        items: [{ n: 18, q: '', opts: AF, a: 4 }],
      },
      {
        audio: [['f2', 'Letztes Jahr habe ich im Internet ein gebrauchtes Handy bestellt, 150 Euro, angeblich wie neu. Als es ankam, ging der Akku nach zwei Stunden aus, und der Verkäufer hat auf keine Nachricht mehr geantwortet. Das Geld war natürlich weg. Trotzdem kaufe ich weiter aus zweiter Hand, zum Beispiel neulich einen Kinderwagen von einer Nachbarin. Aber ich bezahle nichts mehr, was ich nicht selbst in der Hand gehabt und ausprobiert habe.']],
        items: [{ n: 19, q: '', opts: AF, a: 3 }],
      },
      {
        audio: [['m2', 'Viele meiner Freunde denken, ich kaufe gebraucht, weil ich als Student wenig Geld habe. Natürlich ist es billiger, aber das ist nicht der Grund. Für jedes neue T-Shirt werden riesige Mengen Wasser verbraucht, und am Ende landet die Kleidung nach kurzer Zeit im Müll. Da mache ich nicht mehr mit. Meine Hosen und Pullover hole ich im Secondhandladen um die Ecke, und mein Fahrrad habe ich von einem Nachbarn übernommen.']],
        items: [{ n: 20, q: '', opts: AF, a: 2 }],
      },
    ], {
      topic: 'Thema: Gebraucht kaufen',
      stmts: [
        'Gebrauchte Kleidung würde ich nie tragen, weil ich nicht weiß, wer sie vorher hatte.',
        'Für Kinder lohnt sich Neues nicht, weil sie alles nur kurz benutzen.',
        'Mir geht es beim Gebrauchtkauf vor allem um die Umwelt.',
        'Nach einer schlechten Erfahrung kaufe ich Gebrauchtes nur noch, wenn ich es vorher prüfen kann.',
        'Ältere Dinge halten oft länger als das, was man heute neu bekommt.',
        'Ich verkaufe selbst regelmäßig Sachen, die ich nicht mehr brauche.',
      ],
    }),
  ],
};
