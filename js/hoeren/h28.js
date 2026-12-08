import { part, RF, AF } from './fmt.js';

export default {
  id: 'h28', title: 'Variante 8', about: 'Arztpraxis im Urlaub, Museum, Kita-Ausflug, Bewerbung · Impfaktion, Bahnstrecke, Sportstudio, Flohmarkt, Nebel und Frost · Betriebsfeier, Hotelrezeption, Waschmaschine, Mathematiknote · Urlaub zu Hause oder im Ausland',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Guten Tag, Sie sind mit der Praxis von Doktor Elke Marquardt verbunden. Unsere Praxis ist vom 5. bis zum 16. August wegen Urlaub geschlossen. In dringenden Fällen wenden Sie sich bitte an die Praxis Doktor Yildiz in der Kirchgasse 3. Sie ist vormittags von 8 bis 12 Uhr geöffnet, mittwochs allerdings nicht. Rezepte für Medikamente, die Sie regelmäßig nehmen, bekommen Sie dort nicht. Die können Sie ab dem 19. August wieder bei uns bestellen, am einfachsten über unsere Internetseite. Außerhalb der Sprechzeiten erreichen Sie den ärztlichen Notdienst unter der Nummer 1 1 6, 1 1 7. Nachrichten auf diesem Band werden nicht abgehört.']],
        items: [{ n: 1, q: 'Was sollen Patienten tun, die ein neues Rezept für ihre üblichen Tabletten brauchen?', opts: ['Vormittags in die Praxis in der Kirchgasse gehen.', 'Eine Nachricht auf dem Band hinterlassen.', 'Sich gedulden, bis ihre Hausärztin aus den Ferien zurück ist.'], a: 2 }],
      },
      {
        audio: [['m1', 'Liebe Besucherinnen und Besucher, herzlich willkommen im Stadtmuseum. Die nächste Führung durch die Ausstellung „Leben am Fluss“ beginnt nicht wie angekündigt um 14 Uhr, sondern erst um 14 Uhr 30. Treffpunkt ist nicht an der Kasse, sondern vor dem Museumsshop im ersten Stock. Die Führung ist im Eintrittspreis enthalten, die Zahl der Plätze ist aber auf 20 begrenzt. Holen Sie sich deshalb bitte vorher eine Teilnahmekarte an der Kasse. Große Taschen und Rucksäcke müssen in den Schließfächern im Untergeschoss bleiben. Bitte beachten Sie auch, dass in den Ausstellungsräumen nur ohne Blitz fotografiert werden darf.']],
        items: [{ n: 2, q: 'Was müssen Besucher tun, die bei der Führung mitgehen wollen?', opts: ['Um 14 Uhr an der Kasse warten.', 'Sich vorher einen Schein dafür geben lassen.', 'Im Museumsshop extra dafür bezahlen.'], a: 1 }],
      },
      {
        audio: [['f1', 'Hallo Herr Rahimi, hier ist Jana Vogt aus der Kita Sonnenhof. Keine Sorge, mit Elias ist alles in Ordnung. Ich rufe wegen des Ausflugs zum Bauernhof an. Der sollte ja am Donnerstag stattfinden, aber der Bus ist an dem Tag nicht frei, deshalb fahren wir schon am Mittwoch. Abfahrt ist um 8 Uhr 15, seien Sie also bitte spätestens um 8 Uhr da. Elias braucht Gummistiefel und eine Regenjacke, Essen bekommen die Kinder auf dem Hof. Die 6 Euro für die Fahrt haben Sie schon bezahlt. Was noch fehlt, ist Ihre Unterschrift auf dem Zettel. Geben Sie ihn bitte spätestens am Dienstag ab.']],
        items: [{ n: 3, q: 'Was soll Herr Rahimi bis Dienstag machen?', opts: ['6 Euro für die Fahrt bezahlen.', 'Schriftlich erlauben, dass sein Sohn mitfährt.', 'Essen für den Ausflug zum Bauernhof abgeben.'], a: 1 }],
      },
      {
        audio: [['m1', 'Guten Tag, Frau Castillo, Bäckerei Hansen, mein Name ist Thomas Riedel. Vielen Dank für Ihre Bewerbung als Verkäuferin. Wir würden Sie gern kennenlernen. Ein Gespräch wäre am Dienstag um 15 Uhr in unserer Zentrale in der Mühlenstraße möglich, also nicht in der Filiale am Bahnhof, wo Sie später arbeiten würden. Es dauert etwa eine halbe Stunde. Ihre Zeugnisse haben wir schon, bringen Sie aber bitte noch Ihre Arbeitserlaubnis mit. Und falls es mit der Stelle klappt, bräuchten wir vor dem ersten Arbeitstag ein Gesundheitszeugnis. Bitte bestätigen Sie mir den Termin bis Freitag per E-Mail.']],
        items: [{ n: 4, q: 'Was soll Frau Castillo zum Gespräch mitbringen?', opts: ['Den Nachweis, dass sie in Deutschland einen Job annehmen darf.', 'Ihre Zeugnisse und das Gesundheitszeugnis.', 'Eine Bestätigung der Filiale am Bahnhof.'], a: 0 }],
      },
    ]),
    part(2, [
      {
        audio: [['f1', 'Aus dem Gesundheitsamt: Am kommenden Samstag können sich Erwachsene im Rathaus von Altenbruck gegen Grippe impfen lassen, und zwar von 10 bis 16 Uhr. Einen Termin braucht man dafür nicht. Mitbringen müssen Sie nur Ihre Versichertenkarte und, wenn vorhanden, den Impfpass. Wer keinen Impfpass mehr hat, bekommt vor Ort einen neuen. Für Versicherte ist die Impfung kostenlos. Kinder unter zwölf Jahren werden bei dieser Aktion nicht geimpft, für sie ist weiterhin der Kinderarzt zuständig. Das Amt empfiehlt die Impfung vor allem Menschen über 60 und allen, die in der Pflege arbeiten.']],
        items: [{ n: 5, q: 'Was erfährt man über die Aktion?', opts: ['Ohne Impfpass kann man sich im Rathaus nicht impfen lassen.', 'Kinder unter zwölf Jahren werden dort vom Kinderarzt geimpft.', 'Man kann einfach hingehen, ohne sich anzumelden.'], a: 2 }],
      },
      {
        audio: [['m1', 'Ein Hinweis für Bahnreisende: Wegen eines umgestürzten Baumes ist die Strecke zwischen Falkenau und Steinbach seit 6 Uhr gesperrt. Die Regionalzüge aus Richtung Norden enden in Falkenau, von dort fahren Busse nach Steinbach. Die Busse halten allerdings nicht in Weidenhof. Wer dorthin möchte, nimmt in Steinbach den Stadtbus der Linie 4. Rechnen Sie insgesamt mit etwa 40 Minuten mehr Fahrzeit. Fernzüge werden über Ostheim umgeleitet und halten heute nicht in Steinbach. Die Bahn hofft, dass die Strecke gegen 15 Uhr wieder frei ist. Fahrkarten bleiben gültig und können auch morgen noch benutzt werden.']],
        items: [{ n: 6, q: 'Wie kommen Reisende aus dem Norden heute Vormittag nach Steinbach?', opts: ['Sie müssen unterwegs das Verkehrsmittel wechseln.', 'Sie fahren mit dem Fernzug über Ostheim.', 'Sie nehmen ab Falkenau den Stadtbus der Linie 4.'], a: 0 }],
      },
      {
        audio: [['f1', 'Sie wollten schon lange etwas für Ihre Gesundheit tun? Im Sportstudio Vitalis am Stadtpark können Sie jetzt einen ganzen Monat lang für nur 19 Euro trainieren. Danach entscheiden Sie in Ruhe: Der normale Vertrag kostet 35 Euro im Monat, wer nur vormittags bis 12 Uhr kommt, zahlt 25 Euro. Kurse wie Yoga oder Rückentraining sind im Preis enthalten, nur die Sauna kostet 4 Euro pro Besuch. Eine Aufnahmegebühr gibt es bei uns nicht. Das Angebot gilt für alle, die sich bis zum 30. September anmelden. Und keine Angst: Der Probemonat endet automatisch, Sie müssen nicht kündigen.']],
        items: [{ n: 7, q: 'Was muss man tun, wenn man nach dem ersten Monat nicht weitermachen möchte?', opts: ['Nichts, denn die Mitgliedschaft läuft von selbst aus.', 'Bis zum 30. September kündigen.', 'Eine Gebühr von 19 Euro bezahlen.'], a: 0 }],
      },
      {
        audio: [['m1', 'Unser Tipp zum Wochenende: Am Samstag findet auf dem Schulhof der Lessingschule der große Nachbarschaftsflohmarkt statt. Von 9 bis 15 Uhr können Sie dort stöbern, der Eintritt ist frei. Wer selbst etwas verkaufen möchte, muss sich bis Donnerstag beim Bürgerverein anmelden, ein Stand kostet 8 Euro. Tische werden nicht gestellt, die bringt jeder selbst mit. Verkauft werden dürfen nur gebrauchte Sachen, Händler mit neuer Ware sind nicht erlaubt. Kinder brauchen für ihren Platz nichts zu bezahlen, wenn sie ihre Spielsachen auf einer Decke anbieten. Am Nachmittag spielt die Schulband, und für Kaffee und Kuchen sorgt der Elternverein.']],
        items: [{ n: 8, q: 'Was gilt für Erwachsene, die auf dem Flohmarkt verkaufen wollen?', opts: ['Sie bekommen für 8 Euro einen Tisch gestellt.', 'Sie müssen vorher mitteilen, dass sie dabei sind.', 'Sie dürfen als Händler auch neue Ware anbieten.'], a: 1 }],
      },
      {
        audio: [['f1', 'Und nun das Wetter. Heute Vormittag liegt über den Tälern noch dichter Nebel, die Sicht beträgt dort teilweise unter 50 Meter. Fahren Sie also vorsichtig. Gegen Mittag löst sich der Nebel auf, und am Nachmittag scheint fast überall die Sonne, bei 8 bis 10 Grad. In der Nacht wird es klar und kalt, die Temperaturen sinken auf minus 3 Grad, auf Brücken kann es glatt werden. Morgen bleibt es zunächst freundlich, erst am Abend kommt von Westen Regen, der in den Bergen als Schnee fällt. Am Wochenende wird es dann deutlich milder.']],
        items: [{ n: 9, q: 'Worauf sollten Autofahrer in der kommenden Nacht achten?', opts: ['Auf rutschige Straßen an manchen Stellen.', 'Auf dichten Nebel in den Tälern.', 'Auf Schnee in den Bergen.'], a: 0 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Carla', m1: 'Timo' },
        audio: [
          ['f1', 'Timo, wir müssen noch das Sommerfest für die Abteilung planen. Der Chef will bis Freitag einen Vorschlag haben.'],
          ['m1', 'Stimmt. Letztes Jahr waren wir im Restaurant am Hafen, das fand ich eigentlich ganz schön.'],
          ['f1', 'Schön schon, aber es hat 45 Euro pro Person gekostet, und diesmal haben wir nur 30 Euro. Ich dachte an ein Grillfest im Hof der Firma.'],
          ['m1', 'Im Hof? Und wenn es regnet? Dann stehen wir mit vierzig Leuten in der Kantine.'],
          ['f1', 'Die Kantine wäre gar nicht so schlecht, da gibt es wenigstens eine Küche. Aber du hast recht, gemütlich ist es dort nicht.'],
          ['m1', 'Was ist mit dem Vereinsheim vom Ruderclub? Mein Bruder ist da Mitglied. Die haben eine Terrasse mit Dach und einen Grill, und der Raum kostet nur 150 Euro.'],
          ['f1', 'Das klingt gut. Dann bliebe genug Geld für Essen und Getränke übrig. Ist das Heim am 12. Juli überhaupt frei?'],
          ['m1', 'Das weiß ich nicht, ich rufe meinen Bruder heute Abend an. Kümmerst du dich um das Essen?'],
          ['f1', 'Ja, ich frage beim Metzger Lohmann nach einem Angebot. Und Salate könnten die Kollegen ja selbst mitbringen.'],
          ['m1', 'Gute Idee. Dann schreibe ich morgen eine E-Mail an alle, sobald ich den Termin habe.'],
        ],
        items: [
          { n: 10, q: 'Die Feier kann nicht wieder im selben Lokal wie im Vorjahr stattfinden, weil das Geld dafür nicht reicht.', opts: RF, a: 0 },
          { n: 11, q: 'Was will Timo als Nächstes tun?', opts: ['Beim Metzger ein Angebot für das Essen holen.', 'Klären, ob der Raum am gewünschten Tag zu haben ist.', 'Dem Chef eine E-Mail mit dem Vorschlag schreiben.'], a: 1 },
        ],
      },
      {
        who: { m1: 'Rezeptionist', f1: 'Frau Engel' },
        audio: [
          ['m1', 'Guten Abend, willkommen im Hotel Lindenhof. Was kann ich für Sie tun?'],
          ['f1', 'Guten Abend, mein Name ist Engel. Ich habe ein Einzelzimmer für drei Nächte reserviert.'],
          ['m1', 'Einen Moment bitte. Ja, hier: Frau Engel, bis Freitag. Leider ist uns ein Fehler passiert, Ihr Zimmer zum Garten ist heute Nacht noch belegt.'],
          ['f1', 'Oh nein. Ich habe extra ein ruhiges Zimmer bestellt, weil ich morgen früh eine wichtige Prüfung habe.'],
          ['m1', 'Das tut mir wirklich leid. Ich kann Ihnen für heute ein Doppelzimmer zur Straße geben, ohne Aufpreis. Morgen ziehen Sie dann in das Gartenzimmer um.'],
          ['f1', 'Zur Straße? Da kann ich doch nicht schlafen.'],
          ['m1', 'Die Fenster sind neu, man hört fast nichts. Und das Frühstück wäre für Sie an allen drei Tagen kostenlos, als Entschuldigung.'],
          ['f1', 'Na gut, dann machen wir es so. Ab wann gibt es denn Frühstück? Ich muss um 7 Uhr aus dem Haus.'],
          ['m1', 'Normalerweise erst ab 7 Uhr. Aber ich sage in der Küche Bescheid, dann steht für Sie schon um halb sieben etwas bereit.'],
          ['f1', 'Das wäre nett. Und was ist morgen mit meinem Gepäck?'],
          ['m1', 'Das bringen wir für Sie ins neue Zimmer, Sie müssen nur den Koffer gepackt lassen. Hier ist Ihre Karte.'],
          ['f1', 'Danke schön.'],
        ],
        items: [
          { n: 12, q: 'Frau Engel schläft in der ersten Nacht nicht in dem Zimmer, das sie gebucht hat.', opts: RF, a: 0 },
          { n: 13, q: 'Was bekommt Frau Engel vom Hotel als Entschuldigung?', opts: ['Ein Doppelzimmer zum Garten für alle drei Nächte.', 'Sie muss morgens für das Essen nichts bezahlen.', 'Ein Frühstück auf dem Zimmer ab 7 Uhr.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Frau Haas', m1: 'Herr Baran' },
        audio: [
          ['f1', 'Elektro Steiner, Kundendienst, Sie sprechen mit Frau Haas.'],
          ['m1', 'Guten Tag, Baran hier. Ich habe vor drei Wochen bei Ihnen eine Waschmaschine gekauft, und jetzt läuft unten Wasser heraus.'],
          ['f1', 'Das tut mir leid. Passiert das bei jedem Waschen?'],
          ['m1', 'Seit vorgestern ja. Am Anfang war alles in Ordnung. Ich möchte die Maschine eigentlich zurückgeben und mein Geld wiederhaben.'],
          ['f1', 'Das geht leider nur in den ersten vierzehn Tagen. Aber Sie haben natürlich zwei Jahre Garantie, wir reparieren das Gerät kostenlos.'],
          ['m1', 'Und wie lange dauert das? Wir sind fünf Personen, ich kann nicht wochenlang ohne Maschine sein.'],
          ['f1', 'Unser Techniker könnte am Donnerstag zwischen 12 und 16 Uhr zu Ihnen kommen. Meistens ist es nur ein Schlauch, das wird gleich vor Ort erledigt.'],
          ['m1', 'Donnerstag bin ich bis 15 Uhr in der Arbeit. Geht es auch am Freitag?'],
          ['f1', 'Am Freitag ist schon alles voll. Könnte am Donnerstag vielleicht jemand anderes zu Hause sein?'],
          ['m1', 'Meine Mutter ist da, aber sie spricht nicht so gut Deutsch.'],
          ['f1', 'Das macht nichts, der Techniker ruft Sie vorher auf dem Handy an. Dann trage ich den Donnerstag ein. Sagen Sie mir bitte noch Ihre Rechnungsnummer.'],
          ['m1', 'In Ordnung. Moment, die Rechnung muss ich erst suchen.'],
        ],
        items: [
          { n: 14, q: 'Herr Baran bekommt sein Geld zurück, weil die Maschine erst drei Wochen alt ist.', opts: RF, a: 1 },
          { n: 15, q: 'Wie geht es weiter?', opts: ['Herr Baran nimmt sich am Donnerstag frei.', 'Der Techniker kommt am Freitag vorbei.', 'Ein Fachmann der Firma kommt, wenn jemand aus der Familie da ist.'], a: 2 },
        ],
      },
      {
        who: { m1: 'Herr Lenz', f1: 'Frau Tomic' },
        audio: [
          ['m1', 'Lenz, guten Tag.'],
          ['f1', 'Guten Tag, Herr Lenz, hier ist Tomic, die Mutter von Luka aus der 7b. Sie hatten um einen Rückruf gebeten.'],
          ['m1', 'Ja, danke, Frau Tomic. Es geht um Lukas Leistungen in Mathematik. Die letzte Arbeit war leider wieder eine Fünf.'],
          ['f1', 'Ich weiß, er hat sie mir gezeigt. Dabei sitzt er jeden Nachmittag an den Hausaufgaben.'],
          ['m1', 'Fleißig ist er, das sehe ich auch. Ihm fehlen aber Grundlagen aus der sechsten Klasse, vor allem das Rechnen mit Brüchen.'],
          ['f1', 'Sollen wir einen privaten Nachhilfelehrer suchen? Das ist für uns allerdings ziemlich teuer.'],
          ['m1', 'Das müssen Sie nicht. An der Schule gibt es dienstags und donnerstags nach der sechsten Stunde eine Lerngruppe, die ältere Schüler leiten. Die kostet nichts.'],
          ['f1', 'Dienstags hat er Fußballtraining, das möchte ich ihm nicht wegnehmen.'],
          ['m1', 'Dann eben nur donnerstags, das ist schon ein guter Anfang. Ich gebe ihm morgen das Anmeldeformular mit, das müssten Sie unterschreiben.'],
          ['f1', 'Mache ich. Und könnte er die Arbeit vielleicht noch einmal schreiben?'],
          ['m1', 'Das geht leider nicht. Aber im Dezember kommt noch eine Arbeit, damit kann er seine Note verbessern.'],
          ['f1', 'Gut, dann versuchen wir es so. Vielen Dank, Herr Lenz.'],
        ],
        items: [
          { n: 16, q: 'Der Lehrer findet, dass Luka zu Hause zu wenig für das Fach arbeitet.', opts: RF, a: 1 },
          { n: 17, q: 'Was wird Luka in Zukunft tun?', opts: ['Zweimal pro Woche in die Lerngruppe gehen.', 'Die letzte Arbeit im Dezember noch einmal schreiben.', 'Einmal wöchentlich mit Jugendlichen aus höheren Klassen üben.'], a: 2 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 0,
        audio: [['f1', 'Mit drei kleinen Kindern ist jede lange Reise anstrengend. Vor zwei Jahren sind wir nach Spanien geflogen: vier Stunden am Flughafen, dann der Flug, und am Ende waren alle müde und schlecht gelaunt. Seitdem fahren wir an die Nordsee. Nach drei Stunden im Auto sind wir da, und wir können so viel Gepäck mitnehmen, wie wir wollen. Natürlich ist das Wasser dort kälter, und es regnet auch mal. Aber so beginnt die Erholung schon am ersten Tag.']],
        items: [],
      },
      {
        audio: [['m1', 'Ich arbeite das ganze Jahr auf dem Bau, bei Regen und Kälte. Im Urlaub will ich deshalb nur eins: Sonne. Früher sind wir oft in den Schwarzwald gefahren, das war schön und nicht weit. Aber einmal hat es zwei Wochen lang fast jeden Tag geregnet, und wir saßen nur im Ferienhaus. Seitdem buchen wir immer Griechenland oder die Türkei. Das kostet zwar mehr, aber dort weiß ich wenigstens, dass ich jeden Tag am Strand liegen kann.']],
        items: [{ n: 18, q: '', opts: AF, a: 3 }],
      },
      {
        audio: [['f2', 'Viele meiner Kolleginnen erzählen nach dem Sommer von Italien oder Thailand, und ein bisschen neidisch bin ich dann schon. Aber ich bin alleinerziehend und arbeite Teilzeit. Nach Miete, Strom und den Sachen für die Schule bleibt am Monatsende kaum etwas übrig. Also verbringen wir die Ferien hier: Wir gehen ins Freibad, machen Radtouren und besuchen meine Eltern. Meine Tochter beschwert sich nicht. Trotzdem würde ich ihr gern einmal das Meer zeigen.']],
        items: [{ n: 19, q: '', opts: AF, a: 2 }],
      },
      {
        audio: [['m2', 'Deutschland ist ein schönes Land, das will ich gar nicht bestreiten, und meine Eltern haben ihr ganzes Leben nur am Bodensee Urlaub gemacht. Für mich wäre das nichts. Ich möchte auf dem Markt Dinge probieren, die ich nicht kenne, eine fremde Sprache hören und sehen, wie die Menschen woanders leben. Letztes Jahr war ich in Portugal, diesmal geht es nach Georgien. Ob dort die Sonne scheint, ist mir ziemlich egal. Wenn ich zurückkomme, habe ich immer viel zu erzählen.']],
        items: [{ n: 20, q: '', opts: AF, a: 1 }],
      },
    ], {
      topic: 'Thema: Urlaub zu Hause oder im Ausland',
      stmts: [
        'Mit Kindern ist ein Ziel, das man schnell erreicht, am bequemsten.',
        'Im Urlaub will ich andere Länder und ihre Kultur entdecken.',
        'Verreisen ist für mich zu teuer, deshalb bleibe ich daheim.',
        'Nur im Süden kann ich mich auf gutes Wetter verlassen.',
        'Wegen der Umwelt steige ich für den Urlaub in kein Flugzeug mehr.',
        'Im Ausland fühle ich mich unsicher, weil ich die Sprache nicht verstehe.',
      ],
    }),
  ],
};
