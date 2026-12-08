import { part, RF, AF } from './fmt.js';

export default {
  id: 'h32', title: 'Variante 2', about: 'Pflegedienst, Kaufhaus, Sprachschule, Schwimmbad · Blutspende, Konzert im Park, Lieferdienst, Stadtlauf, Sturm · neue Software, Sportverein, Arztpraxis, Geburtstagsfeier · Ganztagsschule',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Guten Tag, Herr Brandl, hier ist Schwester Olga vom Pflegedienst Lindenhof. Es geht um die Besuche bei Ihrer Mutter in der nächsten Woche. Am Montag und Dienstag kommen wir wie gewohnt um 8 Uhr. Am Mittwoch schaffen wir es wegen einer Fortbildung allerdings erst gegen 11 Uhr. Die Tabletten für den Morgen kann Ihre Mutter ja selbst nehmen, nur mit dem Duschen sollte sie bitte auf uns warten. Ab Donnerstag ist dann alles wieder normal. Falls Ihnen 11 Uhr zu spät ist, melden Sie sich bitte bis Freitag. Dann würde eine Kollegin am Mittwoch schon um 7 Uhr vorbeikommen. Auf Wiederhören.']],
        items: [{ n: 1, q: 'Was passiert, wenn Herr Brandl sich nicht meldet?', opts: ['Seine Mutter wird am Mittwoch später als üblich besucht.', 'Eine Kollegin kommt am Mittwoch schon um 7 Uhr.', 'Seine Mutter bekommt ihre Tabletten am Mittwoch erst um 11 Uhr.'], a: 0 }],
      },
      {
        audio: [['m1', 'Sehr geehrte Kundinnen und Kunden, bitte bleiben Sie ruhig und hören Sie genau zu. Wegen eines technischen Defekts muss unser Haus sofort geräumt werden. Verlassen Sie das Gebäude bitte über die Treppenhäuser. Die Aufzüge dürfen nicht benutzt werden, und auch die Rolltreppen werden in wenigen Augenblicken abgeschaltet. Lassen Sie Ihre Einkaufswagen stehen. Waren, die noch nicht bezahlt sind, legen Sie bitte an den Kassen ab. Wer mit dem Auto gekommen ist: Das Parkhaus ist nicht betroffen. Es ist im Moment aber nur von außen über den Eingang in der Gartenstraße zu erreichen, nicht durch das Kaufhaus. Unser Personal hilft Ihnen gern.']],
        items: [{ n: 2, q: 'Was sollen Kunden tun, deren Auto im Parkhaus steht?', opts: ['Durch das Kaufhaus zum Parkhaus gehen.', 'Mit dem Aufzug direkt zu den Parkplätzen fahren.', 'Erst hinausgehen und dann von der Straße aus zu ihrem Wagen gehen.'], a: 2 }],
      },
      {
        audio: [['m1', 'Guten Tag, Frau Haddad, hier ist die Sprachschule Lingua, mein Name ist Meier. Ich rufe wegen Ihrer Anmeldung zur Prüfung an. Der Termin am 14. Juni ist leider schon voll. Ich kann Ihnen aber den 28. Juni anbieten, da sind noch drei Plätze frei. Die Gebühr von 150 Euro müssten Sie dann bis spätestens eine Woche vor der Prüfung überweisen, bar nehmen wir sie nicht mehr an. Reservieren kann ich Ihren Platz allerdings nur bis morgen Mittag. Rufen Sie mich also bitte vorher an, sonst geht er an den Nächsten auf der Warteliste. Zur Prüfung selbst bringen Sie nur Ihren Ausweis mit.']],
        items: [{ n: 3, q: 'Was soll Frau Haddad bis morgen Mittag machen?', opts: ['Die Gebühr von 150 Euro überweisen.', 'Der Schule mitteilen, ob sie den späteren Termin nimmt.', 'Ihren Ausweis in der Sprachschule zeigen.'], a: 1 }],
      },
      {
        audio: [['f1', 'Liebe Badegäste, eine Durchsage der Badeleitung. Wegen eines Schwimmwettkampfs der Schulen ist das große Becken heute von 14 bis 17 Uhr für alle anderen Gäste gesperrt. Das Nichtschwimmerbecken und die Rutsche bleiben geöffnet, die Rutsche allerdings nur für Kinder ab acht Jahren. Die Sauna schließt heute schon um 18 Uhr statt um 21 Uhr, weil dort ein Ofen repariert wird. Wer deshalb früher gehen muss, bekommt an der Kasse einen Gutschein für einen weiteren Saunabesuch. Für das gesperrte Schwimmbecken können wir leider keinen Ersatz anbieten. Ab 17 Uhr steht es Ihnen aber wieder zur Verfügung.']],
        items: [{ n: 4, q: 'Wer bekommt heute einen Gutschein?', opts: ['Badegäste, die zwischen 14 und 17 Uhr nicht ins große Becken können.', 'Kinder unter acht Jahren, die nicht auf die Rutsche dürfen.', 'Saunagäste, die wegen der kürzeren Öffnungszeit eher aufhören müssen.'], a: 2 }],
      },
    ]),
    part(2, [
      {
        audio: [['f1', 'Der Blutspendedienst Bergfelden meldet: Die Blutkonserven werden knapp, denn in den Ferien spenden zu wenige Menschen. Deshalb gibt es diese Woche zwei zusätzliche Termine: am Mittwoch von 15 bis 20 Uhr im Gemeindehaus und am Freitag von 10 bis 14 Uhr in der Feuerwache. Spenden darf jeder gesunde Erwachsene ab 18 Jahren. Wer zum ersten Mal kommt, sollte allerdings nicht älter als 60 sein. Bitte bringen Sie Ihren Ausweis mit und essen Sie vorher etwas. Einen Termin müssen Sie nur für Freitag reservieren, am Mittwoch können Sie einfach vorbeikommen. Nach der Spende gibt es für alle einen Imbiss.']],
        items: [{ n: 5, q: 'Was gilt für die Blutspende am Mittwoch?', opts: ['Sie findet am Vormittag in der Feuerwache statt.', 'Menschen über 60 dürfen dort nicht mehr spenden.', 'Man kann ohne Anmeldung hingehen.'], a: 2 }],
      },
      {
        audio: [['m1', 'Und hier unser Tipp für Samstagabend: Im Stadtpark Wiesental spielt um 19 Uhr das Jugendorchester Melodien aus bekannten Filmen. Der Eintritt ist frei, die Musiker freuen sich aber über eine Spende. Stühle gibt es nur für etwa hundert Personen, bringen Sie also am besten eine Decke mit. Essen und Getränke dürfen Sie mitbringen, Glasflaschen sind im Park allerdings verboten. Und falls es regnet? Dann fällt das Konzert nicht aus, sondern es wird in die Turnhalle der Goetheschule verlegt und beginnt eine halbe Stunde später. Wo gespielt wird, erfahren Sie am Samstag ab 16 Uhr auf der Internetseite der Stadt.']],
        items: [{ n: 6, q: 'Was passiert bei schlechtem Wetter?', opts: ['Das Konzert fällt aus, und man erfährt es auf der Internetseite.', 'Es wird ab halb acht in einem Gebäude gespielt.', 'Das Orchester spielt ab 19 Uhr in der Turnhalle.'], a: 1 }],
      },
      {
        audio: [['f1', 'Keine Lust auf schwere Taschen? Der Frischemarkt Krone bringt Ihren Einkauf jetzt direkt an die Wohnungstür. Bestellen Sie bis 12 Uhr am Telefon oder im Internet, und wir liefern noch am selben Tag zwischen 17 und 20 Uhr. Die Lieferung kostet 4 Euro 90. Ab einem Einkauf von 50 Euro liefern wir gratis, Getränkekisten zählen dabei allerdings nicht mit. Für Kundinnen und Kunden über 70 ist die Lieferung immer kostenlos, egal, wie viel sie bestellen. Bezahlen können Sie beim Fahrer, aber bitte nur mit Karte, Bargeld nimmt er nicht an. Frischemarkt Krone, frisch bis vor die Tür.']],
        items: [{ n: 7, q: 'Wer muss für die Lieferung nichts bezahlen?', opts: ['Eine 75-jährige Kundin, die nur wenig bestellt.', 'Ein junger Kunde, der nur Getränkekisten für 50 Euro bestellt.', 'Ein junger Kunde, der vor 12 Uhr für 30 Euro im Internet bestellt.'], a: 0 }],
      },
      {
        audio: [['m1', 'Verkehrshinweise für Bus und Bahn in Hohenau. Wegen des Stadtlaufs ist die Innenstadt morgen von 9 bis 15 Uhr für den Verkehr gesperrt. Die Straßenbahnlinien 2 und 5 fahren in dieser Zeit nur bis zum Hauptbahnhof und wenden dort. Die Linie 7 ist nicht betroffen. Die Buslinie 31 wird über die Ringstraße umgeleitet, die Haltestellen Rathaus und Marktplatz werden deshalb nicht bedient. Fahrgäste zum Marktplatz steigen bitte an der Haltestelle Theater aus, von dort sind es fünf Minuten zu Fuß. Ab 15 Uhr fahren die Straßenbahnen wieder normal, bei den Bussen kann es noch bis zum Abend Verspätungen geben.']],
        items: [{ n: 8, q: 'Wie kommt man morgen Mittag mit dem Bus 31 zum Marktplatz?', opts: ['Man fährt wie immer bis zur Haltestelle Marktplatz.', 'Man steigt woanders aus und läuft das letzte Stück.', 'Man steigt am Hauptbahnhof in die Linie 7 um.'], a: 1 }],
      },
      {
        audio: [['f1', 'Und nun das Wetter. Heute Abend bleibt es zunächst noch mild und trocken. In der Nacht erreicht uns dann von Norden her ein Sturmtief. An der Küste muss schon ab Mitternacht mit schweren Sturmböen gerechnet werden, im Binnenland erst morgen Vormittag. Dazu regnet es morgen kräftig, und die Temperaturen gehen von 16 auf 9 Grad zurück. Die Fähren zu den Inseln fahren morgen früh voraussichtlich nicht. Am Nachmittag soll der Betrieb aber wieder aufgenommen werden, sobald der Wind nachlässt. Am Donnerstag beruhigt sich das Wetter, es bleibt allerdings kühl, und die Sonne zeigt sich nur im Süden.']],
        items: [{ n: 9, q: 'Was sagt der Wetterbericht für morgen?', opts: ['Im Binnenland beginnt der Sturm schon um Mitternacht.', 'Den ganzen Tag fahren keine Fähren zu den Inseln.', 'Es wird deutlich kälter als heute.'], a: 2 }],
      },
    ]),
    part(3, [
      {
        who: { m1: 'Tobias', f1: 'Selin' },
        audio: [
          ['m1', 'Selin, kommst du mit dem neuen Programm für die Lagerverwaltung schon klar? Ab dem Ersten sollen wir ja alle damit arbeiten.'],
          ['f1', 'Ehrlich gesagt, nicht so richtig. Ich war letzte Woche krank und habe die Einführung verpasst.'],
          ['m1', 'Ach so. Es gibt aber noch eine zweite Schulung, am Donnerstag um …'],
          ['f1', 'Am Donnerstag habe ich Spätschicht, das wird nichts. Gibt es denn keine Anleitung zum Lesen?'],
          ['m1', 'Doch, im Intranet, aber die hat achtzig Seiten, und die versteht kein Mensch. Ich könnte dir das Wichtigste zeigen. Morgen in der Mittagspause?'],
          ['f1', 'Morgen … da habe ich einen Termin beim Betriebsarzt. Aber warte, der ist ja erst um eins. Nein, das wird mir doch zu knapp.'],
          ['m1', 'Dann heute nach Feierabend? Eine halbe Stunde reicht, glaube ich.'],
          ['f1', 'Heute muss ich pünktlich los, meine Tochter abholen. Und wenn wir es am Mittwoch vor der Arbeit machen? Ich könnte schon um sieben da sein.'],
          ['m1', 'Um sieben, puh. Na gut, für dich stehe ich früher auf. Aber bring bitte Kaffee mit.'],
          ['f1', 'Abgemacht. Brauche ich für das Programm eigentlich ein eigenes Passwort?'],
          ['m1', 'Ja, und das bekommst du nur von Frau Brehm aus der Technik. Schreib ihr am besten gleich heute, sonst können wir am Mittwoch gar nicht anfangen.'],
          ['f1', 'Mache ich sofort.'],
        ],
        items: [
          { n: 10, q: 'Selin nimmt an keiner der beiden Schulungen zu dem Programm teil.', opts: RF, a: 0 },
          { n: 11, q: 'Was muss Selin noch heute erledigen?', opts: ['Sich bei einer Kollegin um ihre Zugangsdaten kümmern.', 'Die Anleitung im Intranet lesen.', 'Nach Feierabend mit Tobias das Programm üben.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Frau Reuter', m1: 'Herr Kovac' },
        audio: [
          ['f1', 'Herr Kovac, haben Sie eine Minute? Es geht um Jonas.'],
          ['m1', 'Natürlich, Frau Reuter. Er hat am Freitag wieder gut trainiert.'],
          ['f1', 'Das freut mich. Aber er war sehr enttäuscht, dass er am Sonntag nur zehn Minuten spielen durfte.'],
          ['m1', 'Das verstehe ich. Nur, wissen Sie, bei mir spielt von Anfang an, wer regelmäßig zum Training kommt. Und Jonas hat im letzten Monat dreimal gefehlt.'],
          ['f1', 'Ja, aber das lag nicht an ihm. Dienstags hat er jetzt bis fünf Nachhilfe, und das Training beginnt ja schon …'],
          ['m1', 'Um halb fünf, ich weiß. Könnte er die Nachhilfe nicht verlegen?'],
          ['f1', 'Leider nicht, die Lehrerin hat nur dienstags Zeit. Vielleicht kann er einfach später dazukommen?'],
          ['m1', 'Hm, mitten ins Training hinein … Das wäre möglich, obwohl, nein, das stört die Gruppe zu sehr. Aber die ältere Mannschaft trainiert donnerstags um sechs. Da könnte er mitmachen, solange er die Nachhilfe hat.'],
          ['f1', 'Bei den Älteren? Ist das nicht zu schwer für ihn?'],
          ['m1', 'Das glaube ich nicht, er ist ja schnell. Und freitags kommt er weiter zu uns, wie bisher.'],
          ['f1', 'Gut, dann probieren wir das. Und am nächsten Sonntag?'],
          ['m1', 'Wenn er diese Woche zweimal da ist, steht er von Beginn an auf dem Platz. Versprochen.'],
        ],
        items: [
          { n: 12, q: 'Jonas durfte nur kurz spielen, weil er mehrmals nicht beim Training war.', opts: RF, a: 0 },
          { n: 13, q: 'Welche Lösung finden die beiden?', opts: ['Jonas kommt dienstags eine halbe Stunde später zum Training.', 'Jonas trainiert vorläufig an einem Tag mit einer anderen Gruppe.', 'Jonas verlegt seine Nachhilfe auf den Donnerstag.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Frau Schubert', m1: 'Herr Popov' },
        audio: [
          ['f1', 'Praxis Doktor Engel, Schubert, guten Tag.'],
          ['m1', 'Guten Tag, Popov hier. Ich brauche ein neues Rezept für meine Blutdrucktabletten, die reichen nur noch bis Freitag. Kann ich das heute abholen?'],
          ['f1', 'Einen Moment, Herr Popov. Sie waren zuletzt im Januar hier. Das ist mehr als ein halbes Jahr her, da möchte der Doktor Sie erst sehen, bevor er wieder etwas verschreibt.'],
          ['m1', 'Oh. Und wann hätten Sie …'],
          ['f1', 'Der nächste freie Termin wäre am Dienstag in zwei Wochen.'],
          ['m1', 'In zwei Wochen? Aber dann habe ich ja tagelang keine Tabletten!'],
          ['f1', 'Stimmt, das geht natürlich nicht. Dann kommen Sie morgen früh in die offene Sprechstunde, von 8 bis 10 Uhr. Da müssen Sie allerdings mit Wartezeit rechnen.'],
          ['m1', 'Morgen arbeite ich bis 14 Uhr. Gibt es die nicht auch nachmittags?'],
          ['f1', 'Nachmittags nur am Donnerstag, von 16 bis 18 Uhr.'],
          ['m1', 'Donnerstag, ja, das passt. Nein, Moment, da habe ich Elternabend. Ach, der fängt ja erst um halb acht an, das schaffe ich vorher.'],
          ['f1', 'Gut. Bringen Sie bitte Ihre Versichertenkarte mit und, falls Sie zu Hause messen, die Werte der letzten Wochen.'],
          ['m1', 'Die habe ich aufgeschrieben. Muss ich nüchtern kommen?'],
          ['f1', 'Nein, Blut wird diesmal nicht abgenommen.'],
        ],
        items: [
          { n: 14, q: 'Herr Popov kann sein Rezept bekommen, ohne vorher mit dem Arzt zu sprechen.', opts: RF, a: 1 },
          { n: 15, q: 'Wann geht Herr Popov in die Praxis?', opts: ['Morgen zwischen 8 und 10 Uhr.', 'Am Donnerstag vor seinem Elternabend.', 'Am Dienstag in zwei Wochen.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Irina', m1: 'Stefan' },
        audio: [
          ['f1', 'Stefan, wir müssen endlich Mamas siebzigsten Geburtstag planen. Der ist schon am 12. Oktober.'],
          ['m1', 'Stimmt. Ich dachte, wir reservieren einen Tisch im Gasthaus „Zur Post“, da hat es ihr doch immer geschmeckt.'],
          ['f1', 'Im Gasthaus? Mit zwanzig Leuten wird das ziemlich teuer. Und Mama hört doch so schlecht, wenn es laut ist.'],
          ['m1', 'Hm, da hast du recht. Dann feiern wir eben bei uns zu Hause.'],
          ['f1', 'Bei uns … ich weiß nicht. Zwanzig Personen im Wohnzimmer? Und ich stehe dann den ganzen Tag in der Küche und …'],
          ['m1', 'Nein, nein, kochen sollst du nicht. Und was ist mit dem Raum im Gemeindehaus? Den kann man mieten, ich glaube, für 80 Euro.'],
          ['f1', 'Ja, das machen wir, wenn er an dem Tag noch frei ist.'],
          ['m1', 'Das frage ich morgen. Und das Essen könnten wir bestellen.'],
          ['f1', 'Bestellen … oder nein: Jeder bringt etwas mit, einen Salat oder einen Kuchen. Das fände Mama sowieso schöner, und es kostet fast nichts.'],
          ['m1', 'Auch gut, so machen wir es. Nur die Getränke besorgen wir dann, einverstanden?'],
          ['f1', 'Ja. Und die Einladungen?'],
          ['m1', 'Schreibst du die? Du hast die schönere Schrift.'],
          ['f1', 'Na gut, aber du rufst Tante Helga an. Die macht ihre Post ja nie auf.'],
        ],
        items: [
          { n: 16, q: 'Die Familie will den Geburtstag zu Hause feiern, weil das Gasthaus zu teuer wäre.', opts: RF, a: 1 },
          { n: 17, q: 'Wer kümmert sich um das Essen?', opts: ['Die Gäste sorgen selbst dafür.', 'Irina kocht für alle zwanzig Personen.', 'Stefan bestellt es für das Gemeindehaus.'], a: 0 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 3,
        audio: [['f1', 'Ich weiß, manche finden, Kinder gehören nachmittags nach Hause. Das klingt schön, aber ich bin alleinerziehend und arbeite als Verkäuferin, oft bis 17 Uhr. Früher hat meine Nachbarin auf Emil aufgepasst, doch die ist weggezogen. Jetzt bleibt er bis 16 Uhr in der Schule, isst dort warm und spielt danach Fußball. Wäre die Schule schon mittags aus, müsste ich meine Stunden reduzieren, und dann würde das Geld nicht reichen. So kann ich meine volle Stelle behalten.']],
        items: [],
      },
      {
        audio: [['m1', 'Ehrlich gesagt war ich zuerst dagegen. Ein Kind, das bis vier in der Schule sitzt, das fand ich zu viel. Und ja, mein Sohn ist abends manchmal müde. Aber eines hat sich wirklich verbessert: Früher haben wir jeden Nachmittag über Mathe und Diktate gestritten, oft mit Tränen. Jetzt erledigt er die Aufgaben in der Lernzeit, und eine Lehrerin erklärt ihm, was er nicht versteht. Wenn er heimkommt, bleibt die Schultasche zu, und wir können einfach zusammen essen und reden.']],
        items: [{ n: 18, q: '', opts: AF, a: 4 }],
      },
      {
        audio: [['f2', 'Meine beiden Töchter gehen auf verschiedene Ganztagsschulen, und der Unterschied ist riesig. Bei der Großen leiten ausgebildete Erzieher die Nachmittage, es gibt Theater, Werken und Sport, und sie geht gern hin. Bei der Kleinen wechseln die Betreuer ständig, oft sind es Aushilfen, und die Kinder sitzen dann eben vor einem Film. Dabei sind Gebäude und Stundenplan fast gleich. Deshalb sage ich: Die Ganztagsschule ist nicht automatisch gut oder schlecht, es kommt auf die Menschen an, die dort arbeiten.']],
        items: [{ n: 19, q: '', opts: AF, a: 5 }],
      },
      {
        audio: [['m2', 'Für berufstätige Eltern ist die Ganztagsschule praktisch, das bestreite ich nicht, und die Betreuer bei uns sind auch in Ordnung. Trotzdem bin ich nicht glücklich damit. Meine Tochter hat früher Geige gespielt und war zweimal pro Woche im Schwimmverein. Jetzt kommt sie um halb fünf nach Hause, und das Schwimmtraining beginnt um vier. Mit der Geige hat sie auch aufgehört, weil sie abends zu müde zum Üben ist. Die Angebote in der Schule sind ja nett, aber sie ersetzen das nicht.']],
        items: [{ n: 20, q: '', opts: AF, a: 0 }],
      },
    ], {
      topic: 'Thema: Ganztagsschule',
      stmts: [
        'Durch die langen Schultage bleibt meinem Kind zu wenig Zeit für eigene Hobbys.',
        'Trotz Ganztagsschule kann ich nur in Teilzeit arbeiten.',
        'Bei den Hausaufgaben bekommen die Kinder in der Schule zu wenig Hilfe.',
        'Ohne die Ganztagsschule könnte ich nicht den ganzen Tag arbeiten.',
        'Seit die Hausaufgaben in der Schule gemacht werden, ist es zu Hause entspannter.',
        'Wie gut der Nachmittag ist, hängt davon ab, wer die Kinder betreut.',
      ],
    }),
  ],
};
