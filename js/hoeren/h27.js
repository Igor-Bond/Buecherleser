import { part, RF, AF } from './fmt.js';

export default {
  id: 'h27', title: 'Variante 7', about: 'Schlüsselübergabe, Tierarzt, Schwimmbad, Autowerkstatt · Ferienstau, Kinderfest, Möbelhaus, Wochenendwetter, Stadtbibliothek · Apotheke, Heizung, Computerkurs, Nachbarschaftshilfe · Einkaufen im Supermarkt oder auf dem Markt',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Guten Tag, Herr Demir, hier ist Frau Wenzel von der Hausverwaltung Kranich. Es geht um die Schlüsselübergabe für Ihre neue Wohnung in der Gartenstraße. Wir hatten ja Freitag um 16 Uhr ausgemacht, aber der Maler wird erst am Samstag fertig. Die Übergabe ist deshalb erst am Montag um 9 Uhr möglich, und zwar direkt in der Wohnung, nicht bei uns im Büro. Bringen Sie bitte Ihren Ausweis mit. Die Kaution haben wir schon bekommen, die erste Miete fehlt allerdings noch. Ohne diese Überweisung dürfen wir Ihnen die Schlüssel leider nicht geben. Rufen Sie mich bitte zurück, falls Ihnen der Montag nicht passt.']],
        items: [{ n: 1, q: 'Was muss Herr Demir noch erledigen, damit er die Schlüssel bekommt?', opts: ['Die Kaution an die Hausverwaltung überweisen.', 'Das Geld für den Einzugsmonat bezahlen.', 'Seinen Ausweis im Büro der Hausverwaltung abgeben.'], a: 1 }],
      },
      {
        audio: [['m1', 'Guten Tag, Frau Lindner, hier ist die Tierarztpraxis Doktor Baumann. Sie hatten für Ihren Hund Bruno einen Impftermin am Mittwoch um 17 Uhr. Leider ist der Impfstoff noch nicht geliefert worden, er kommt erst am Donnerstag. Wir können Ihnen deshalb Freitag um 8 Uhr 30 oder Samstag um 11 Uhr anbieten. Am Samstag ist allerdings nur unsere Kollegin da, Doktor Baumann hat dann frei. Denken Sie bitte an den Impfpass. Und noch etwas: Bruno sollte in den zwei Tagen nach der Impfung nicht zum Hundetraining gehen. Sagen Sie uns bitte bis morgen Mittag Bescheid, welcher Termin Ihnen besser passt.']],
        items: [{ n: 2, q: 'Warum wird der Termin verschoben?', opts: ['Das nötige Mittel ist in der Praxis noch nicht angekommen.', 'Doktor Baumann hat am Mittwoch frei.', 'Bruno muss vorher noch zum Hundetraining gehen.'], a: 0 }],
      },
      {
        audio: [['f1', 'Liebe Badegäste, bitte beachten Sie: Das große Schwimmerbecken wird heute schon um 18 Uhr geschlossen, weil dort ab 18 Uhr 30 der Schwimmverein trainiert. Das Nichtschwimmerbecken und die Sauna bleiben wie gewohnt bis 21 Uhr geöffnet. Die Rutsche ist wegen einer Reparatur den ganzen Tag gesperrt. Wer heute eine Tageskarte gekauft hat und nur schwimmen wollte, bekommt an der Kasse 2 Euro zurück, allerdings nur, wenn er den Kassenzettel vorzeigt. Für Zehnerkarten gilt das nicht. Das Restaurant schließt heute eine halbe Stunde vor dem Bad. Vielen Dank für Ihr Verständnis.']],
        items: [{ n: 3, q: 'Was erfahren die Badegäste?', opts: ['Die Sauna schließt heute schon um 18 Uhr.', 'Mit einer Zehnerkarte bekommt man 2 Euro zurück.', 'Wer den Beleg vom Eintritt noch hat, kann einen Teil des Preises wiederbekommen.'], a: 2 }],
      },
      {
        audio: [['m1', 'Hallo Frau Okafor, Autohaus Reimers, Stefan Voss am Apparat. Ihr Wagen ist leider noch nicht fertig. Die Bremsen haben wir wie besprochen erneuert, aber bei der Kontrolle haben wir gesehen, dass auch der Auspuff ein Loch hat. Das Ersatzteil würde 180 Euro kosten, dazu kämen ungefähr 60 Euro für die Arbeit. Ohne Ihre Zustimmung machen wir da natürlich nichts. Wenn Sie uns heute bis 16 Uhr anrufen, bekommen Sie das Auto morgen Mittag zurück, sonst erst am Donnerstag. Den Leihwagen können Sie in jedem Fall so lange behalten. Sie erreichen mich heute bis 18 Uhr in der Werkstatt.']],
        items: [{ n: 4, q: 'Warum soll Frau Okafor zurückrufen?', opts: ['Sie soll entscheiden, ob noch eine weitere Reparatur gemacht wird.', 'Sie soll sagen, ob sie den Leihwagen bis Donnerstag behalten will.', 'Sie soll neue Bremsen für 180 Euro bestellen.'], a: 0 }],
      },
    ]),
    part(2, [
      {
        audio: [['m1', 'Der Verkehr zum Ferienbeginn. Auf der Autobahn 7 in Richtung Süden stehen Sie zwischen Hohenkirch und Talheim im Moment auf 12 Kilometern im Stau, Sie brauchen dort etwa 50 Minuten länger. Grund ist nicht mehr der Unfall von heute Morgen, sondern einfach der starke Reiseverkehr. Die Polizei rät davon ab, die Autobahn zu verlassen, denn auch auf der Landstraße über Talheim geht es kaum voran. Wer noch nicht losgefahren ist, sollte bis zum Abend warten: Ab etwa 19 Uhr wird es deutlich ruhiger. In Richtung Norden rollt der Verkehr ohne Probleme.']],
        items: [{ n: 5, q: 'Was empfiehlt die Meldung Leuten, die noch zu Hause sind?', opts: ['Erst später am Tag aufzubrechen.', 'Die Landstraße über Talheim zu nehmen.', 'In Richtung Norden zu fahren, weil es dort ruhiger ist.'], a: 0 }],
      },
      {
        audio: [['f1', 'Und jetzt unser Tipp für Familien: Am Sonntag feiert der Stadtteil Neuwiese sein Kinderfest im Rosenpark. Los geht es um 11 Uhr mit einem Puppentheater, ab 13 Uhr können die Kleinen basteln, sich schminken lassen oder auf Ponys reiten. Der Eintritt ist frei, nur das Ponyreiten kostet 2 Euro. Essen und Getränke werden von den Eltern der Grundschule verkauft, das Geld ist für den neuen Spielplatz bestimmt. Bei Regen fällt das Fest nicht aus, sondern findet in der Turnhalle der Grundschule statt, dann allerdings ohne Ponys. Parkplätze gibt es am Park kaum, kommen Sie also am besten mit dem Bus.']],
        items: [{ n: 6, q: 'Was passiert bei schlechtem Wetter?', opts: ['Man feiert in einem Gebäude, aber ein Angebot fehlt dann.', 'Das Fest im Rosenpark fällt aus.', 'Das Puppentheater beginnt erst um 13 Uhr in der Turnhalle.'], a: 0 }],
      },
      {
        audio: [['m1', 'Sie ziehen um und brauchen neue Möbel? Dann kommen Sie zu Möbel Harting im Gewerbepark Ost! Nur diese Woche bekommen Sie auf alle Sofas und Sessel 20 Prozent Rabatt, auf Küchen 10 Prozent. Betten und Matratzen sind von der Aktion leider ausgenommen. Ab einem Einkauf von 500 Euro liefern wir kostenlos nach Hause, darunter kostet die Lieferung 39 Euro. Den Aufbau übernehmen unsere Monteure gern, den berechnen wir allerdings immer extra. Und am Samstag haben wir für Sie bis 20 Uhr geöffnet, an den anderen Tagen wie gewohnt bis 19 Uhr.']],
        items: [{ n: 7, q: 'Wofür muss man bei Möbel Harting unter Umständen nichts bezahlen?', opts: ['Für den Aufbau durch die Monteure.', 'Für den Transport in die Wohnung.', 'Für eine Matratze, wenn man diese Woche ein Bett kauft.'], a: 1 }],
      },
      {
        audio: [['f1', 'Das Wetter für das Wochenende. Der Samstag beginnt im ganzen Land noch sonnig, mit Temperaturen bis 24 Grad. Am Nachmittag ziehen von Westen Wolken auf, an der Küste kann es dann schon erste Schauer geben. Im Süden bleibt es dagegen bis zum Abend trocken. In der Nacht zum Sonntag regnet es überall, und es kühlt auf 11 Grad ab. Der Sonntag wird windig und wechselhaft, bei höchstens 17 Grad. Wer eine Wanderung in den Bergen plant, sollte sie also lieber auf den Samstag legen. Erst ab Mittwoch wird es wieder freundlicher.']],
        items: [{ n: 8, q: 'Was sagt die Vorhersage?', opts: ['Am Samstag gibt es an der Küste schon am Vormittag Schauer.', 'Am Sonntag wird es mit 24 Grad wieder freundlicher.', 'Für Ausflüge ins Gebirge ist der erste Tag des Wochenendes günstiger.'], a: 2 }],
      },
      {
        audio: [['m1', 'Aus der Region: Die Stadtbibliothek Marienfeld zieht um. Das alte Gebäude am Marktplatz ist ab dem 2. Mai geschlossen, am 20. Mai wird die Bibliothek dann in der früheren Post in der Bahnhofstraße wieder eröffnet. In der Zwischenzeit können keine Bücher ausgeliehen werden. Bücher, die Sie schon zu Hause haben, müssen Sie aber nicht vorher zurückbringen: Die Leihfrist wird automatisch bis Ende Mai verlängert. Nur der Bücherbus fährt weiter wie gewohnt in die Dörfer. Im neuen Haus gibt es mehr Arbeitsplätze und ein Lesecafé, die Jahreskarte kostet weiterhin 15 Euro.']],
        items: [{ n: 9, q: 'Was gilt für Leser, die gerade Bücher zu Hause haben?', opts: ['Sie müssen sie vor dem 2. Mai am Marktplatz zurückbringen.', 'Sie dürfen sie länger behalten, ohne etwas dafür zu tun.', 'Sie sollen sie im Bücherbus abgeben.'], a: 1 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Apothekerin', m1: 'Kunde' },
        audio: [
          ['f1', 'Guten Tag, was kann ich für Sie tun?'],
          ['m1', 'Guten Tag. Ich habe seit drei Tagen starken Husten und kann nachts kaum schlafen. Haben Sie etwas dagegen?'],
          ['f1', 'Haben Sie auch Fieber, oder nehmen Sie im Moment andere Medikamente?'],
          ['m1', 'Fieber habe ich nicht. Aber ich nehme jeden Morgen eine Tablette gegen hohen Blutdruck.'],
          ['f1', 'Gut, dass Sie das sagen. Dann würde ich Ihnen diesen Hustensaft hier nicht geben, der verträgt sich nicht mit solchen Tabletten. Nehmen Sie lieber die Tropfen aus Pflanzen.'],
          ['m1', 'Und wie oft muss ich die nehmen?'],
          ['f1', 'Dreimal täglich zwanzig Tropfen, am besten nach dem Essen. Abends können Sie zusätzlich einen Tee mit Honig trinken.'],
          ['m1', 'Mein Nachbar meinte, ich sollte mir gleich ein Antibiotikum holen.'],
          ['f1', 'Das bekommen Sie bei uns nur mit Rezept, und bei einem normalen Husten hilft es auch nicht. Wenn es aber bis Ende der Woche nicht besser ist, gehen Sie bitte zum Hausarzt.'],
          ['m1', 'In Ordnung. Was kosten die Tropfen?'],
          ['f1', '8 Euro 90. Es gibt auch eine kleine Flasche für 5 Euro 50, aber die würde Ihnen nicht reichen.'],
          ['m1', 'Dann nehme ich die große. Kann ich mit Karte bezahlen?'],
          ['f1', 'Ja, natürlich. Gute Besserung!'],
        ],
        items: [
          { n: 10, q: 'Die Apothekerin empfiehlt ein anderes Mittel, weil der Kunde regelmäßig ein Medikament einnimmt.', opts: RF, a: 0 },
          { n: 11, q: 'Was soll der Kunde tun, wenn der Husten bleibt?', opts: ['Abends ein Antibiotikum mit Tee nehmen.', 'Sich in einer Praxis untersuchen lassen.', 'Die Tropfen öfter als dreimal täglich nehmen.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Frau Jovic', m1: 'Herr Krause' },
        audio: [
          ['f1', 'Herr Krause, gut, dass ich Sie treffe. Bei mir wird die Heizung im Wohnzimmer seit Sonntag nicht mehr richtig warm.'],
          ['m1', 'Guten Tag, Frau Jovic. Nur im Wohnzimmer, oder auch in den anderen Zimmern?'],
          ['f1', 'Im Schlafzimmer und im Bad ist alles normal. Im Wohnzimmer ist der Heizkörper oben kalt, und er macht komische Geräusche.'],
          ['m1', 'Das klingt nach Luft in der Heizung, das ist nichts Schlimmes. Da muss man nur kurz entlüften. Haben Sie das schon mal selbst gemacht?'],
          ['f1', 'Nein, und ich möchte auch nichts kaputt machen. Könnten Sie nicht heute noch vorbeikommen?'],
          ['m1', 'Heute schaffe ich es nicht mehr, ich muss gleich zum Haus Nummer 14, da ist ein Wasserrohr undicht. Ginge es morgen früh um halb acht?'],
          ['f1', 'Da bin ich schon auf dem Weg zur Arbeit. Ich bin erst ab 17 Uhr wieder da.'],
          ['m1', 'Dann komme ich morgen um Viertel nach fünf. Es dauert höchstens zehn Minuten.'],
          ['f1', 'Prima. Muss ich dafür etwas bezahlen?'],
          ['m1', 'Nein, das gehört zu meinen Aufgaben. Nur wenn ein Teil ausgetauscht werden müsste, würde die Hausverwaltung eine Firma schicken.'],
          ['f1', 'Gut, dann bis morgen. Und vielen Dank!'],
        ],
        items: [
          { n: 12, q: 'Der Hausmeister meint, dass eine Firma die Heizung reparieren muss.', opts: RF, a: 1 },
          { n: 13, q: 'Wann kommt der Hausmeister zu Frau Jovic?', opts: ['Heute noch, nach dem Haus Nummer 14.', 'Morgen früh um halb acht.', 'Am folgenden Tag am späten Nachmittag.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Frau Scholz', m1: 'Herr Petrenko' },
        audio: [
          ['f1', 'Volkshochschule Seeburg, Scholz, guten Tag.'],
          ['m1', 'Guten Tag, Petrenko. Ich interessiere mich für den Computerkurs für Anfänger, der im Programm steht. Gibt es da noch freie Plätze?'],
          ['f1', 'Der Kurs am Dienstagabend ist leider schon voll. Wir haben aber noch einen am Samstagvormittag, von 9 bis 12 Uhr, der beginnt am 6. Oktober.'],
          ['m1', 'Samstags muss ich leider oft arbeiten. Gibt es keine Warteliste für den Dienstag?'],
          ['f1', 'Doch, ich kann Sie eintragen. Im Moment stehen da aber schon vier Personen. Ehrlich gesagt sind die Chancen nicht groß.'],
          ['m1', 'Hm. Und wenn ich am Samstag ein- oder zweimal fehle?'],
          ['f1', 'Das ist kein Problem, die Unterlagen bekommen Sie dann per E-Mail. Der Kurs hat acht Termine.'],
          ['m1', 'Na gut, dann melden Sie mich bitte für den Samstag an. Was kostet das?'],
          ['f1', '96 Euro. Wenn Sie Arbeitslosengeld bekommen oder Student sind, zahlen Sie die Hälfte.'],
          ['m1', 'Nein, ich bin berufstätig. Brauche ich einen eigenen Laptop?'],
          ['f1', 'Nein, die Geräte stehen im Kursraum. Bringen Sie nur etwas zum Schreiben mit. Die Rechnung schicke ich Ihnen mit der Post, bezahlen Sie bitte vor dem ersten Termin.'],
          ['m1', 'Mache ich, vielen Dank.'],
        ],
        items: [
          { n: 14, q: 'Herr Petrenko entscheidet sich für einen Kurs, obwohl der Wochentag für ihn nicht ideal ist.', opts: RF, a: 0 },
          { n: 15, q: 'Was muss Herr Petrenko zum Kurs mitbringen?', opts: ['Einen eigenen Laptop.', 'Die Unterlagen aus der E-Mail.', 'Stift und Papier.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Frau Albrecht', m1: 'Herr Yilmaz' },
        audio: [
          ['f1', 'Hallo Herr Yilmaz, darf ich Sie kurz etwas fragen? Ich fahre nächste Woche zu meiner Schwester und suche jemanden, der sich um meine Wohnung kümmert.'],
          ['m1', 'Hallo Frau Albrecht. Klar, worum geht es denn? Um Ihre Katze?'],
          ['f1', 'Nein, die nehme ich diesmal mit. Es geht um die Blumen auf dem Balkon und um den Briefkasten.'],
          ['m1', 'Wie lange sind Sie denn weg?'],
          ['f1', 'Von Montag bis Sonntag. Eigentlich wollte ich zwei Wochen bleiben, aber ich bekomme nicht so lange frei.'],
          ['m1', 'Das mache ich gern. Allerdings bin ich am Mittwoch und Donnerstag selbst nicht da, ich bin auf einer Schulung.'],
          ['f1', 'Das macht nichts. Wenn Sie am Dienstag und am Freitag gießen, reicht das völlig. Die Post können Sie einfach auf den Küchentisch legen.'],
          ['m1', 'Gut. Und wie komme ich in die Wohnung?'],
          ['f1', 'Ich werfe Ihnen den Schlüssel am Sonntagabend in den Briefkasten. Oder nein, ich bringe ihn lieber persönlich vorbei, sicher ist sicher.'],
          ['m1', 'Am Sonntag bin ich ab 18 Uhr zu Hause.'],
          ['f1', 'Dann klingle ich gegen sieben. Und als Dankeschön bringe ich Ihnen etwas Leckeres mit.'],
          ['m1', 'Das ist doch nicht nötig! Gute Reise.'],
        ],
        items: [
          { n: 16, q: 'Frau Albrecht bleibt so lange bei ihrer Schwester, wie sie es zuerst geplant hatte.', opts: RF, a: 1 },
          { n: 17, q: 'Wie bekommt Herr Yilmaz den Schlüssel?', opts: ['Frau Albrecht gibt ihn ihm am Abend vor der Abreise selbst.', 'Er findet ihn am Sonntagabend in seinem Briefkasten.', 'Er holt ihn am Dienstag vom Küchentisch.'], a: 0 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 2,
        audio: [['f1', 'Ich arbeite Vollzeit und habe zwei Kinder, da muss der Einkauf schnell gehen. Natürlich sieht das Gemüse auf dem Wochenmarkt schöner aus, und die Leute dort sind nett. Aber der Markt ist nur am Mittwoch- und Samstagvormittag, und danach müsste ich für Waschmittel und Windeln trotzdem noch woandershin. Im Supermarkt um die Ecke finde ich alles unter einem Dach, auch abends um acht noch. In zwanzig Minuten bin ich fertig, und das ist mir im Moment am wichtigsten.']],
        items: [],
      },
      {
        audio: [['m1', 'Früher habe ich alles im Supermarkt geholt, das war bequem und oft auch billiger. Seit ich selbst koche, gehe ich aber samstags zum Markt. Der Mann am Fischstand erklärt mir, wie ich den Fisch zubereiten soll, und die Gemüsefrau sagt mir ehrlich, welche Tomaten sich für eine Soße eignen. Im Supermarkt finde ich niemanden, den ich so etwas fragen könnte, die Leute dort räumen ja nur die Regale ein. Dafür zahle ich gern ein bisschen mehr.']],
        items: [{ n: 18, q: '', opts: AF, a: 0 }],
      },
      {
        audio: [['f2', 'Ich wohne auf dem Land, und bei uns ist jeden Freitag Markt. Die Bauern, die dort verkaufen, kommen aus den Dörfern in der Nähe. Die Erdbeeren wurden am Morgen gepflückt, die Eier sind vom Vortag. Im Supermarkt liegt das Obst oft schon tagelang und ist um die halbe Welt gereist. Viel reden muss ich mit den Verkäufern gar nicht, ich weiß ja, was ich will. Mir kommt es nur darauf an, woher die Sachen stammen und wie sie schmecken.']],
        items: [{ n: 19, q: '', opts: AF, a: 3 }],
      },
      {
        audio: [['m2', 'Ehrlich gesagt kaufe ich auf dem Markt gar nicht viel, ein Brot vielleicht und ein Stück Käse. Den großen Einkauf macht meine Frau im Supermarkt, weil sie dort mit dem Auto parken kann. Ich gehe trotzdem jeden Samstag hin. Da treffe ich die alten Kollegen und die Nachbarn, wir trinken am Stand einen Kaffee und reden über Fußball. Seit ich in Rente bin, ist das für mich der schönste Termin der Woche.']],
        items: [{ n: 20, q: '', opts: AF, a: 5 }],
      },
    ], {
      topic: 'Thema: Einkaufen im Supermarkt oder auf dem Markt',
      stmts: [
        'Auf dem Markt bekomme ich gute Ratschläge von den Händlern.',
        'Auf dem Markt ist mir das meiste zu teuer.',
        'Im Supermarkt erledige ich den ganzen Einkauf auf einmal und spare Zeit.',
        'Mir ist wichtig, dass die Lebensmittel frisch sind und aus der Umgebung kommen.',
        'Ich lasse mir meine Einkäufe inzwischen nach Hause liefern.',
        'Ich gehe vor allem auf den Markt, um Bekannte zu sehen.',
      ],
    }),
  ],
};
