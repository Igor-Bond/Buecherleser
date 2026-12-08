import { part, RF, AF } from './fmt.js';

export default {
  id: 'h23', title: 'Variante 3', about: 'Wasserschaden, Ausflugsschiff, Autowerkstatt, Hallenbad · Supermarkt, Parkgebühren, Wochenendwetter, Flohmarkt, Straßenbahn · Reisebüro, Stromrechnung, Blutabnahme, Klassenfahrt · Lernen mit Apps',
  parts: [
    part(1, [
      {
        audio: [['m1', 'Guten Tag, Frau Demir, hier ist Ihr Nachbar Krause aus dem zweiten Stock, direkt unter Ihnen. Bei mir tropft seit heute Morgen Wasser von der Decke im Bad, und ich vermute, dass es von Ihrer Waschmaschine kommt. Den Hausmeister habe ich schon angerufen, der kann aber erst morgen früh kommen. Den Haupthahn im Keller wollte ich nicht zudrehen, sonst hätte ja das ganze Haus kein Wasser. Könnten Sie bitte, sobald Sie zu Hause sind, den Hahn an Ihrer Maschine schließen und kurz bei mir klingeln? Ich bin bis 18 Uhr da, danach erreichen Sie mich auf dem Handy.']],
        items: [{ n: 1, q: 'Worum bittet Herr Krause seine Nachbarin?', opts: ['Bei ihrem Gerät den Zulauf abzustellen und sich bei ihm zu melden.', 'Den Haupthahn im Keller zuzudrehen, bis der Hausmeister kommt.', 'Morgen früh den Hausmeister anzurufen.'], a: 0 }],
      },
      {
        audio: [['f1', 'Liebe Gäste, willkommen an Bord der „Seeschwalbe“. Wegen des niedrigen Wasserstands können wir heute leider nicht an der Insel Lindenwerder anlegen. Stattdessen halten wir 40 Minuten in Altenhafen, wo Sie die Burg besichtigen können. Wir legen dort um 14 Uhr 20 an und fahren pünktlich um 15 Uhr weiter, bitte seien Sie rechtzeitig zurück. Kaffee und Kuchen bekommen Sie auf dem unteren Deck, das Restaurant auf dem Oberdeck öffnet erst auf der Rückfahrt. Wer die Insel gebucht hatte, bekommt nach der Fahrt an unserer Kasse am Anleger in Seedorf 5 Euro zurück, allerdings nur gegen Vorlage der Fahrkarte.']],
        items: [{ n: 2, q: 'Was sollen Gäste tun, die Geld zurückbekommen möchten?', opts: ['Ihr Ticket aufheben und es am Ende des Ausflugs vorzeigen.', 'Sich auf dem unteren Deck an der Kasse melden.', 'In Altenhafen bis 15 Uhr zur Kasse gehen.'], a: 0 }],
      },
      {
        audio: [['m1', 'Guten Tag, Herr Okafor, Autohaus Brenner, Lehmann am Apparat. Ihr Wagen ist leider noch nicht fertig. Die Inspektion ist zwar gemacht, aber wir haben festgestellt, dass die Bremsen vorne erneuert werden müssen. Das würde 240 Euro zusätzlich kosten, und ohne Ihre Zustimmung machen wir natürlich nichts. Das Ersatzteil wäre morgen Mittag da, sodass Sie das Auto nicht wie geplant heute um 17 Uhr, sondern erst morgen gegen 16 Uhr abholen könnten. Bitte rufen Sie mich bis heute 15 Uhr zurück, sonst kann ich das Teil nicht mehr bestellen. Einen Leihwagen haben wir im Moment leider nicht frei.']],
        items: [{ n: 3, q: 'Warum soll Herr Okafor heute zurückrufen?', opts: ['Weil er noch einen Leihwagen bestellen kann.', 'Weil die Werkstatt sein Einverständnis für eine weitere Reparatur braucht.', 'Weil er sein Auto schon um 15 Uhr abholen soll.'], a: 1 }],
      },
      {
        audio: [['f1', 'Liebe Badegäste, bitte beachten Sie: Wegen eines Schwimmkurses für Kinder sind heute von 16 bis 17 Uhr 30 zwei Bahnen im großen Becken gesperrt. Das Nichtschwimmerbecken können Sie in dieser Zeit wie gewohnt benutzen. Die Sauna schließt heute ausnahmsweise schon um 19 Uhr, das Bad selbst bleibt bis 21 Uhr geöffnet. Außerdem erinnern wir daran, dass die Rutsche nur von Kindern ab sechs Jahren benutzt werden darf, jüngere Kinder nur zusammen mit einem Erwachsenen. Fundsachen vom Wochenende können Sie bis Freitag an der Kasse abholen, danach werden sie ans Fundbüro der Stadt gegeben.']],
        items: [{ n: 4, q: 'Was erfahren die Badegäste?', opts: ['Das große Becken ist von 16 bis 17 Uhr 30 gesperrt.', 'In einem Bereich des Hauses muss man heute früher gehen als sonst.', 'Kinder unter sechs Jahren dürfen die Rutsche nicht benutzen.'], a: 1 }],
      },
    ]),
    part(2, [
      {
        audio: [['m1', 'Diese Woche bei Frischmarkt Hallmann: Zum zehnten Geburtstag unserer Filiale am Rosenplatz feiern wir mit Ihnen. Von Donnerstag bis Samstag bekommen Sie auf Obst und Gemüse 20 Prozent Rabatt, auf Käse aus der Frischetheke sogar 30 Prozent. Abgepackter Käse aus dem Kühlregal ist von der Aktion leider ausgenommen. Am Samstag backt unser Bäcker ab 9 Uhr vor dem Eingang frische Waffeln, für Kinder kostenlos, Erwachsene zahlen einen Euro. Und wer für mehr als 50 Euro einkauft, bekommt an der Kasse eine Einkaufstasche geschenkt. Die Angebote gelten nur am Rosenplatz, nicht in unseren anderen Filialen.']],
        items: [{ n: 5, q: 'Was erfährt man über die Aktion?', opts: ['Die Preisvorteile kann man nur in einem einzigen Geschäft nutzen.', 'Auf jeden Käse gibt es 30 Prozent Rabatt.', 'Am Samstag bekommen alle Kunden kostenlos Waffeln.'], a: 0 }],
      },
      {
        audio: [['f1', 'Aus dem Stadtrat: Ab dem 1. September kostet das Parken auf dem Marktplatz 3 Euro pro Stunde, bisher waren es 2 Euro. Die erste halbe Stunde bleibt aber weiterhin kostenlos, damit man kurz zur Apotheke oder zur Post gehen kann. Neu ist, dass man höchstens zwei Stunden stehen bleiben darf. Wer länger in der Innenstadt bleiben will, soll das Parkhaus am Stadtgraben nutzen: Dort zahlt man für den ganzen Tag 6 Euro. Bezahlen kann man auf dem Marktplatz künftig übrigens nur noch mit Karte oder per Handy, Münzen werden von den neuen Automaten nicht mehr angenommen.']],
        items: [{ n: 6, q: 'Was ändert sich am 1. September auf dem Marktplatz?', opts: ['Auch die erste halbe Stunde ist nicht mehr kostenlos.', 'Man zahlt dort für den ganzen Tag 6 Euro.', 'Mit Bargeld kann man die Gebühr dort nicht mehr begleichen.'], a: 2 }],
      },
      {
        audio: [['m1', 'Das Wetter für das Wochenende: Am Samstag bleibt es zunächst noch freundlich, bei Temperaturen bis 24 Grad. Erst am späten Nachmittag ziehen von Westen Wolken auf, und in der Nacht zum Sonntag regnet es überall kräftig. Der Sonntag selbst beginnt nass und windig, ab dem Mittag lässt der Regen aber nach, und an der Küste zeigt sich sogar wieder die Sonne. Im Landesinneren bleibt es dagegen den ganzen Tag bewölkt. Mit höchstens 17 Grad wird es deutlich kühler. Wer grillen möchte, sollte das also lieber am Samstagmittag tun als am Sonntag.']],
        items: [{ n: 7, q: 'Wie wird das Wetter am Sonntag?', opts: ['An der Küste regnet es den ganzen Tag kräftig.', 'Im Lauf des Tages wird es trockener, aber nicht überall hell.', 'Mit 24 Grad wird es wärmer als am Samstag.'], a: 1 }],
      },
      {
        audio: [['f1', 'Unser Tipp für Samstag: der Flohmarkt im Bürgerpark von Neustadt. Von 8 bis 16 Uhr finden Sie dort Kleidung, Bücher, Spielzeug und Möbel. Wer selbst etwas verkaufen möchte, braucht einen Stand, der 12 Euro kostet und bis Donnerstag im Bürgerbüro reserviert werden muss. Kinder dürfen auf einer Decke ohne Anmeldung und ohne Gebühr verkaufen, aber nur Spielsachen. Neue Waren und Lebensmittel sind verboten. Bei Regen wird der Markt nicht abgesagt, sondern in die Sporthalle nebenan verlegt. Parkplätze gibt es am Park kaum, kommen Sie am besten mit dem Bus, die Linie 4 hält direkt am Eingang.']],
        items: [{ n: 8, q: 'Was erfährt man über den Flohmarkt?', opts: ['Einen Stand kann man noch am Samstag ab 8 Uhr reservieren.', 'Jeder, der dort etwas verkauft, muss 12 Euro bezahlen.', 'Bei schlechtem Wetter findet er in einem Gebäude statt.'], a: 2 }],
      },
      {
        audio: [['m1', 'Und jetzt die Hinweise für den Nahverkehr. Wegen Gleisarbeiten fährt die Straßenbahnlinie 3 von heute Abend 21 Uhr bis Sonntagabend nicht zwischen Hauptbahnhof und Messeplatz. Auf diesem Abschnitt fahren Ersatzbusse, die allerdings nicht am Theater halten können. Fahrgäste zum Theater steigen bitte am Rathaus aus und gehen etwa fünf Minuten zu Fuß. Die Linie 5 ist von den Arbeiten nicht betroffen, sie fährt am Wochenende sogar alle zehn statt alle zwanzig Minuten. Rechnen Sie mit den Bussen mit einer Viertelstunde mehr Fahrzeit. Ab Montag früh läuft dann alles wieder normal.']],
        items: [{ n: 9, q: 'Was sollen Fahrgäste tun, die am Wochenende zum Theater wollen?', opts: ['Den Ersatzverkehr woanders verlassen und das letzte Stück laufen.', 'Die Linie 5 nehmen, die alle zehn Minuten zum Theater fährt.', 'Mit dem Ersatzbus bis zum Theater fahren.'], a: 0 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Frau Wagner', m1: 'Herr Lindner' },
        audio: [
          ['f1', 'Guten Tag, Herr Lindner. Ich habe bei Ihnen für den 12. Oktober eine Woche in der Türkei gebucht, und die muss ich leider absagen.'],
          ['m1', 'Das tut mir leid, Frau Wagner. Darf ich fragen, was passiert ist?'],
          ['f1', 'Mein Mann wird am 10. Oktober am Knie operiert. Der Termin kam ganz plötzlich, eigentlich war die Operation erst für Dezember geplant.'],
          ['m1', 'Verstehe. Wenn Sie jetzt stornieren, zahlen Sie laut Vertrag 30 Prozent des Reisepreises. Ab nächster Woche wären es schon 50 Prozent.'],
          ['f1', 'So viel? Wir haben doch extra eine Versicherung abgeschlossen.'],
          ['m1', 'Richtig, und die übernimmt diese Kosten auch, wenn Sie ein Attest vom Krankenhaus einreichen. Ganz umsonst ist es trotzdem nicht: 40 Euro pro Person müssen Sie selbst tragen.'],
          ['f1', 'Na gut, das geht ja noch. Könnten wir die Reise nicht einfach auf das Frühjahr verschieben?'],
          ['m1', 'Das wäre möglich, aber dasselbe Hotel kostet im April 200 Euro mehr, und die Versicherung müssten Sie neu abschließen.'],
          ['f1', 'Dann lieber nicht. Wir stornieren, und ich buche neu, wenn mein Mann wieder gesund ist.'],
          ['m1', 'Gut. Das Formular fülle ich gleich mit Ihnen aus, und das Attest bringen Sie mir bitte bis Freitag vorbei.'],
          ['f1', 'Das mache ich, vielen Dank.'],
        ],
        items: [
          { n: 10, q: 'Weil Frau Wagner versichert ist, kostet sie die Absage der Reise nichts.', opts: RF, a: 1 },
          { n: 11, q: 'Wie entscheidet sich Frau Wagner?', opts: ['Sie verschiebt die Reise auf April.', 'Sie wartet mit der Stornierung bis nächste Woche.', 'Sie gibt den Urlaub jetzt auf und kümmert sich später um einen anderen.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Lena', m1: 'Tarik' },
        audio: [
          ['f1', 'Tarik, die Stromrechnung ist da. Wir sollen 180 Euro nachzahlen, und der Abschlag steigt von 90 auf 110 Euro im Monat.'],
          ['m1', 'Was, so viel? Letztes Jahr haben wir doch noch 40 Euro zurückbekommen.'],
          ['f1', 'Ja, aber da hast du auch noch nicht zu Hause gearbeitet. Dein Computer und die zwei Bildschirme laufen jetzt den ganzen Tag.'],
          ['m1', 'Das stimmt schon. Aber du hast im Winter den elektrischen Heizofen in deinem Zimmer benutzt, der verbraucht bestimmt auch viel.'],
          ['f1', 'Nur im Januar, als die Heizung kaputt war. Egal, ich will nicht streiten. Wie teilen wir die Nachzahlung?'],
          ['m1', 'Bisher haben wir immer alles halbe-halbe gemacht. Ich finde aber, ich sollte diesmal mehr übernehmen, sagen wir 120 Euro, und du 60.'],
          ['f1', 'Das ist fair, danke. Und der neue Abschlag?'],
          ['m1', 'Den teilen wir wieder durch zwei, also 55 Euro für jeden. Dafür frage ich meinen Chef, ob die Firma etwas zum Strom dazugibt.'],
          ['f1', 'Gute Idee. Sollen wir auch den Anbieter wechseln? Meine Schwester zahlt bei Grünstrom Nord viel weniger.'],
          ['m1', 'Lass uns erst vergleichen. Unser Vertrag läuft sowieso noch bis März, vorher kommen wir nicht raus.'],
          ['f1', 'Stimmt. Dann überweise ich heute erst mal die 180 Euro, und du gibst mir deinen Teil.'],
        ],
        items: [
          { n: 12, q: 'Tarik trägt den größeren Teil der Nachzahlung, obwohl die beiden ihre Kosten sonst gleich aufteilen.', opts: RF, a: 0 },
          { n: 13, q: 'Was machen die beiden mit ihrem Stromvertrag?', opts: ['Sie wechseln sofort zu Grünstrom Nord.', 'Sie bleiben vorerst dabei und sehen sich andere Angebote an.', 'Sie kündigen ihn, weil Tariks Firma den Strom bezahlt.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Frau Roth', m1: 'Herr Petrow' },
        audio: [
          ['f1', 'Praxis Doktor Engel, Roth am Apparat, guten Morgen.'],
          ['m1', 'Guten Morgen, Petrow hier. Ich habe am Donnerstag um 8 Uhr einen Termin zur Blutabnahme. Den schaffe ich nicht, weil ich diese Woche Frühschicht habe.'],
          ['f1', 'Hm, Blut nehmen wir nur morgens bis 9 Uhr ab. Wie wäre es am Freitag um 7 Uhr 30?'],
          ['m1', 'Da bin ich auch schon in der Firma. Nächste Woche habe ich Spätschicht, da hätte ich vormittags immer Zeit.'],
          ['f1', 'Dann am Montag um 8 Uhr 15. Bitte kommen Sie nüchtern, also ohne Frühstück. Wasser dürfen Sie trinken, Kaffee nicht.'],
          ['m1', 'Gut. Aber am Montagnachmittag wollte der Doktor doch schon die Ergebnisse mit mir besprechen.'],
          ['f1', 'Das geht dann natürlich nicht mehr, das Labor braucht zwei Tage. Frühestens am Mittwoch wissen wir etwas.'],
          ['m1', 'Mittwochnachmittag arbeite ich ja. Muss ich für das Gespräch überhaupt in die Praxis kommen?'],
          ['f1', 'Nicht unbedingt. Wenn die Werte in Ordnung sind, ruft der Doktor Sie an, sagen wir am Mittwoch gegen 11 Uhr. Nur falls etwas auffällig ist, bitten wir Sie herzukommen.'],
          ['m1', 'Einverstanden. Meine Handynummer haben Sie ja.'],
          ['f1', 'Ja, die steht hier. Dann bis Montag, Herr Petrow.'],
        ],
        items: [
          { n: 14, q: 'Herr Petrow erfährt seine Ergebnisse noch an dem Tag, an dem ihm Blut abgenommen wird.', opts: RF, a: 1 },
          { n: 15, q: 'Was passiert, wenn mit dem Blut von Herrn Petrow alles normal ist?', opts: ['Er wird vom Arzt telefonisch informiert.', 'Er kommt am Mittwochnachmittag in die Praxis.', 'Er bespricht die Ergebnisse am Montagnachmittag mit dem Doktor.'], a: 0 },
        ],
      },
      {
        who: { m1: 'Herr Rahimi', f1: 'Frau Seidel' },
        audio: [
          ['m1', 'Guten Tag, Frau Seidel, Rahimi hier, der Vater von Samir. Ich rufe wegen der Klassenfahrt im Mai an.'],
          ['f1', 'Guten Tag, Herr Rahimi. Fehlt noch die Anmeldung? Die sollte eigentlich bis letzten Freitag da sein.'],
          ['m1', 'Ja, ich weiß. Ehrlich gesagt sind 260 Euro für uns im Moment zu viel, wir haben drei Kinder.'],
          ['f1', 'Das verstehe ich gut. Dafür gibt es aber Hilfe: Familien mit wenig Einkommen können beim Jobcenter einen Antrag stellen, dann werden die Kosten übernommen.'],
          ['m1', 'Mit dem Jobcenter haben wir nichts zu tun, ich arbeite ja Vollzeit.'],
          ['f1', 'Dann bleibt der Förderverein unserer Schule. Der zahlt bis zur Hälfte, und den Rest könnten Sie in drei Raten überweisen.'],
          ['m1', 'Das wäre machbar. Was muss ich dafür tun?'],
          ['f1', 'Nur ein kurzes Formular ausfüllen, das gebe ich Samir morgen mit. Einen Nachweis über Ihr Gehalt brauchen wir nicht.'],
          ['m1', 'Gut. Und bis wann muss ich die Anmeldung abgeben?'],
          ['f1', 'Für Sie verlängere ich die Frist bis Mittwoch. Länger geht es leider nicht, weil ich am Donnerstag die Zimmer in der Jugendherberge fest buchen muss.'],
          ['m1', 'Mittwoch schaffe ich. Samir wird sich freuen, er dachte schon, er muss zu Hause bleiben.'],
        ],
        items: [
          { n: 16, q: 'Familie Rahimi bekommt Unterstützung, obwohl das Jobcenter für sie nicht zuständig ist.', opts: RF, a: 0 },
          { n: 17, q: 'Was soll Herr Rahimi bis Mittwoch tun?', opts: ['Einen Nachweis über sein Gehalt schicken.', 'Die Hälfte der 260 Euro überweisen.', 'Der Schule fest zusagen, dass sein Sohn mitkommt.'], a: 2 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 0,
        audio: [['f1', 'Ich arbeite als Altenpflegerin im Schichtdienst und habe zwei Kinder, für einen Kurs am Abend fehlt mir einfach die Kraft. Aber ich fahre jeden Tag vierzig Minuten mit der Straßenbahn zur Arbeit, und beim Arzt oder an der Kasse steht man ja auch ständig herum. Früher habe ich in dieser Zeit nur Nachrichten gelesen. Jetzt mache ich mit dem Handy Übungen für meine Englischprüfung. Zehn Minuten hier, eine Viertelstunde dort, am Ende der Woche sind das mehrere Stunden.']],
        items: [],
      },
      {
        audio: [['m1', 'Ich habe mir im Januar eine App für Spanisch heruntergeladen, sogar die bezahlte Version, die war gar nicht teuer. Die Übungen sind gut gemacht, daran liegt es nicht. In den ersten zwei Wochen habe ich täglich gelernt, dann immer seltener, und seit März gar nicht mehr. Im Kurs an der Volkshochschule war das anders: Da wartete donnerstags die Lehrerin, und die anderen hätten gemerkt, wenn ich die Hausaufgaben nicht gemacht hätte. So etwas brauche ich offenbar.']],
        items: [{ n: 18, q: '', opts: AF, a: 1 }],
      },
      {
        audio: [['f2', 'Vokabeln und Grammatik übe ich fast nur noch mit dem Handy, das klappt wunderbar, und was ich falsch mache, kommt automatisch noch einmal. Aber neulich im Urlaub in Italien wollte ich im Restaurant etwas bestellen und habe kaum einen Satz herausgebracht. Auf dem Bildschirm tippe ich ja nur Antworten an, da fragt niemand nach. Deshalb treffe ich mich jetzt einmal pro Woche mit einer Italienerin aus der Nachbarschaft zum Reden. Die App behalte ich trotzdem.']],
        items: [{ n: 19, q: '', opts: AF, a: 2 }],
      },
      {
        audio: [['m2', 'Bücher und Kurse habe ich schon oft angefangen und nach kurzer Zeit wieder aufgehört, ich bin da leider ziemlich faul. Mit dem Programm auf meinem Handy ist das zum ersten Mal anders. Jeden Abend um acht bekomme ich eine Nachricht, und wenn ich einen Tag auslasse, verliere ich meine Punkte. Das klingt vielleicht kindisch, aber es wirkt: Ich lerne seit über 200 Tagen ohne Pause Deutsch für die Arbeit, und es gehört inzwischen einfach zu meinem Abend.']],
        items: [{ n: 20, q: '', opts: AF, a: 5 }],
      },
    ], {
      topic: 'Thema: Lernen mit Apps',
      stmts: [
        'Mit einer App nutze ich Wartezeiten, die sonst verloren wären.',
        'Ohne Lehrer und Gruppe fehlt mir der Druck, wirklich dranzubleiben.',
        'Zum Wiederholen sind Apps gut, aber frei sprechen lernt man damit nicht.',
        'Gute Lern-Apps kosten mir zu viel Geld.',
        'Ich lerne lieber aus Büchern, weil mich das Handy zu sehr ablenkt.',
        'Die App sorgt dafür, dass ich endlich regelmäßig lerne.',
      ],
    }),
  ],
};
