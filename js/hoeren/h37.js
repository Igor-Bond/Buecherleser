import { part, RF, AF } from './fmt.js';

export default {
  id: 'h37', title: 'Variante 7', about: 'Kino, Apotheke, Sprachschule, Schwimmbad · Wochenendwetter, Straßenbahn, Gartencenter, Stadtfest, Bürgerbüro · Wohnungsbesichtigung, Urlaubsplanung, Schichttausch, Reklamation · Sport im Verein oder allein',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Liebe Gäste, eine Durchsage für die Besucher des Films „Der letzte Sommer“. Wegen eines technischen Problems in Saal 3 kann die Vorstellung um 20 Uhr 15 dort nicht stattfinden. Der Film wird stattdessen in Saal 5 gezeigt und beginnt erst um 20 Uhr 40. Ihre Karten bleiben gültig, die Platznummern gelten allerdings nicht mehr, in Saal 5 ist freie Platzwahl. Wer nicht so lange warten möchte, bekommt an der Kasse sein Geld zurück, aber nur bis zum Beginn der Vorstellung. Als kleine Entschuldigung erhält jeder Gast an der Theke ein Getränk gratis. Popcorn ist davon leider ausgenommen. Wir danken für Ihr Verständnis.']],
        items: [{ n: 1, q: 'Was gilt für die Besucher dieses Films?', opts: ['Sie bekommen ihr Geld auch nach Beginn der Vorstellung zurück.', 'Sie sitzen in Saal 5 auf den Plätzen, die auf ihrer Karte stehen.', 'Sie dürfen sich im anderen Raum selbst aussuchen, wo sie sitzen.'], a: 2 }],
      },
      {
        audio: [['m1', 'Guten Tag, Sie sind mit der Linden-Apotheke in Marbeck verbunden. Leider rufen Sie außerhalb unserer Öffnungszeiten an. Wir sind montags bis freitags von 8 Uhr 30 bis 18 Uhr 30 für Sie da, samstags bis 13 Uhr. Den Notdienst hat heute Nacht nicht, wie im Aushang angegeben, die Rathaus-Apotheke, sondern die Sonnen-Apotheke in der Bahnhofstraße 12. Bestellte Medikamente können Sie rund um die Uhr an unserem Abholautomaten neben dem Eingang abholen. Das gilt allerdings nur, wenn Sie von uns einen Abholcode bekommen haben. Rezepte nehmen wir am Telefon nicht an. Vielen Dank für Ihren Anruf.']],
        items: [{ n: 2, q: 'Was erfährt man in der Ansage?', opts: ['Nachts hilft heute ein anderes Geschäft als auf dem Zettel an der Tür.', 'Am Abholautomaten bekommt man bestellte Medikamente auch ohne Abholcode.', 'Die Rathaus-Apotheke hat heute Nacht Notdienst.'], a: 0 }],
      },
      {
        audio: [['f1', 'Guten Tag, Herr Demir, hier ist Julia Brandner von der Sprachschule Lingua am Markt. Sie wollten ja vom Vormittagskurs in den Abendkurs wechseln. Im Abendkurs am Montag und Mittwoch ist leider doch kein Platz mehr frei, da habe ich mich gestern geirrt. Ich könnte Ihnen aber den Kurs am Dienstag und Donnerstag anbieten, jeweils von 18 Uhr bis 20 Uhr 30. Der beginnt allerdings erst am 4. November, bis dahin müssten Sie weiter vormittags kommen. Die Kursgebühr bleibt gleich, nur das Buch ist ein anderes, das brauchen Sie neu. Rufen Sie mich bitte bis Freitag zurück, sonst gebe ich den Platz weiter.']],
        items: [{ n: 3, q: 'Was bedeutet das Angebot für Herrn Demir?', opts: ['Er bleibt zunächst noch in seiner bisherigen Gruppe.', 'Er kann ab sofort montags und mittwochs abends lernen.', 'Er muss für den Abendkurs eine höhere Kursgebühr bezahlen.'], a: 0 }],
      },
      {
        audio: [['m1', 'Liebe Badegäste, bitte beachten Sie: Wegen einer Reparatur an der Technik wird das große Sportbecken heute schon um 17 Uhr geschlossen. Das Lehrbecken und das Kinderbecken bleiben wie gewohnt bis 20 Uhr geöffnet. Der Aquafitnesskurs um 18 Uhr fällt deshalb nicht aus, er findet ausnahmsweise im Lehrbecken statt. Die Sauna können Sie heute bis 21 Uhr benutzen, Einlass ist allerdings nur bis 19 Uhr 30. Wer eine Tageskarte gekauft hat und wegen der Schließung früher geht, bekommt an der Kasse leider kein Geld zurück, aber einen Gutschein für einen Besuch an einem anderen Tag. Vielen Dank für Ihr Verständnis.']],
        items: [{ n: 4, q: 'Was erfahren die Badegäste?', opts: ['Der Aquafitnesskurs um 18 Uhr fällt heute aus.', 'Ab halb acht wird niemand mehr in den Saunabereich gelassen.', 'Für die Tageskarte bekommt man an der Kasse Geld zurück.'], a: 1 }],
      },
    ]),
    part(2, [
      {
        audio: [['f1', 'Das Wetter für das Wochenende. Am Samstag ziehen von Westen dichte Wolken heran, und es regnet zeitweise, vor allem am Vormittag. Am Nachmittag lockert es auf, trocken bleibt es dann aber nur im Flachland, in den Bergen sind weitere Schauer möglich. Die Temperaturen erreichen 14 Grad. Der Sonntag beginnt vielerorts mit Nebel, der sich erst gegen Mittag auflöst. Danach scheint überall die Sonne, und es wird mit 19 Grad spürbar milder. Wer wandern möchte, sollte also besser den Sonntagnachmittag wählen. Zu Wochenbeginn wird es wieder wechselhaft und windig, die Temperaturen gehen auf 12 Grad zurück.']],
        items: [{ n: 5, q: 'Was sagt der Wetterbericht über den Samstagnachmittag?', opts: ['Es bleibt überall trocken.', 'Es wird mit 19 Grad spürbar milder.', 'In höheren Lagen kann es noch nass werden.'], a: 2 }],
      },
      {
        audio: [['m1', 'Und nun Hinweise zum Nahverkehr. Wegen Gleisarbeiten fährt die Straßenbahnlinie 4 von heute bis einschließlich Sonntag nicht zwischen Hauptbahnhof und Stadion. Auf diesem Abschnitt sind Ersatzbusse im Einsatz, die alle zehn Minuten fahren. Sie halten allerdings nicht an der Haltestelle Marktplatz, weil die Straße dort zu eng ist. Fahrgäste zum Marktplatz steigen bitte am Theater aus und gehen etwa fünf Minuten zu Fuß. Die Linie 7 ist von den Arbeiten nicht betroffen, sie ist aber wegen der vielen Umsteiger voller als sonst. Fahrräder werden in den Ersatzbussen nicht mitgenommen, Kinderwagen und Rollstühle dagegen schon.']],
        items: [{ n: 6, q: 'Was sollen Fahrgäste tun, die zum Marktplatz wollen?', opts: ['Woanders den Bus verlassen und den Rest laufen.', 'Mit der Linie 7 bis zum Marktplatz fahren.', 'Im Ersatzbus bis zur Haltestelle Marktplatz bleiben.'], a: 0 }],
      },
      {
        audio: [['f1', 'Der Garten ruft! Im Gartencenter Grünwelt in Oberhain beginnt am Montag die große Frühlingswoche. Auf alle Balkonpflanzen bekommen Sie zwanzig Prozent Rabatt, auf Blumenerde sogar dreißig Prozent. Gartenmöbel sind von der Aktion allerdings ausgenommen. Ab einem Einkauf von 50 Euro liefern wir im Umkreis von zehn Kilometern kostenlos zu Ihnen nach Hause, bei kleineren Einkäufen kostet die Lieferung 9 Euro 90. Und am Samstag zeigt Ihnen unser Gärtner um 11 Uhr und um 15 Uhr, wie man Tomaten richtig pflanzt. Die Teilnahme ist gratis, eine Anmeldung brauchen Sie nur für den Termin am Vormittag. Grünwelt, geöffnet von 9 bis 19 Uhr.']],
        items: [{ n: 7, q: 'Was erfährt man über die Frühlingswoche?', opts: ['Gartenmöbel gibt es in dieser Woche dreißig Prozent billiger.', 'Für beide Termine mit dem Gärtner braucht man eine Anmeldung.', 'Wer nur wenig Geld ausgibt, muss fürs Bringen bezahlen.'], a: 2 }],
      },
      {
        audio: [['m1', 'Unser Tipp fürs Wochenende: das Stadtfest in Lauterbrunn. Los geht es am Freitag um 17 Uhr mit der Eröffnung durch die Bürgermeisterin auf dem Rathausplatz. Am Samstag spielen ab 19 Uhr drei Bands auf der großen Bühne am Fluss, der Eintritt ist frei. Nur für das Konzert am Sonntagabend in der Stadthalle braucht man eine Karte, die kostet 8 Euro. Für Familien gibt es am Samstag und Sonntag ein Kinderprogramm im Stadtpark, allerdings nur bis 16 Uhr. Die Innenstadt ist an allen drei Tagen für Autos gesperrt. Parken können Sie am Messegelände, von dort fährt alle fünfzehn Minuten ein kostenloser Bus ins Zentrum.']],
        items: [{ n: 8, q: 'Wofür muss man beim Stadtfest bezahlen?', opts: ['Für die Musikveranstaltung am letzten Tag des Festes.', 'Für die Bands auf der Bühne am Fluss.', 'Für den Bus vom Messegelände ins Zentrum.'], a: 0 }],
      },
      {
        audio: [['f1', 'Aus der Region: Das Bürgerbüro in Kaltenbach zieht um. Von Montag bis Mittwoch nächster Woche bleibt es deshalb geschlossen. Ab Donnerstag finden Sie es im neuen Verwaltungsgebäude am Schillerplatz. Die Öffnungszeiten bleiben gleich, neu ist aber, dass man ohne Termin nur noch vormittags kommen kann. Nachmittags werden ausschließlich Bürger bedient, die vorher online oder telefonisch einen Termin gebucht haben. Wer in den drei Tagen dringend einen Ausweis beantragen muss, kann sich an das Bürgerbüro im Nachbarort Steinau wenden. Fertige Ausweise, die schon bestellt sind, können dort allerdings nicht abgeholt werden, sie liegen erst ab Donnerstag am Schillerplatz bereit.']],
        items: [{ n: 9, q: 'Was ändert sich im Bürgerbüro Kaltenbach?', opts: ['Es hat ab Donnerstag andere Öffnungszeiten.', 'In der zweiten Tageshälfte kommt man dort spontan nicht mehr dran.', 'Bestellte Ausweise holt man künftig in Steinau ab.'], a: 1 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Frau Reuter', m1: 'Herr Okafor' },
        audio: [
          ['f1', 'Guten Tag, Herr Okafor, kommen Sie herein. Drei Zimmer, 74 Quadratmeter, und die Küche ist neu.'],
          ['m1', 'Guten Tag. Schön hell ist es ja. In der Anzeige stand 780 Euro warm, stimmt das?'],
          ['f1', 'Nicht ganz. 780 Euro ist die Kaltmiete, dazu kommen noch 190 Euro Nebenkosten. Das war in der Anzeige leider …'],
          ['m1', 'Moment, das sind ja fast tausend Euro! Hm. Und der Stellplatz im Hof, ist der wenigstens dabei?'],
          ['f1', 'Der kostet 40 Euro extra, Sie müssen ihn aber nicht nehmen. Ein Kellerraum gehört dagegen zur Wohnung.'],
          ['m1', 'Ein Auto habe ich sowieso nicht. Wann wäre die Wohnung frei? Ich wollte eigentlich zum ersten Mai umziehen.'],
          ['f1', 'Die Mieter ziehen erst Mitte Mai aus, danach wird noch gestrichen. Ich könnte Ihnen den ersten Juli anbieten.'],
          ['m1', 'Juli ist mir zu spät. Meine jetzige Wohnung habe ich nur noch bis … warten Sie, bis Mitte Juni kann ich dort bleiben.'],
          ['f1', 'Wenn Sie selbst streichen, könnten Sie schon am fünfzehnten Juni einziehen. Für den halben Monat zahlen Sie dann natürlich nur die halbe Miete.'],
          ['m1', 'Das klingt gut, so machen wir es. Was brauchen Sie von mir?'],
          ['f1', 'Die letzten drei Gehaltsabrechnungen und eine Kopie Ihres Ausweises, am besten bis Freitag per E-Mail.'],
          ['m1', 'Schicke ich heute Abend.'],
        ],
        items: [
          { n: 10, q: 'Die Wohnung kostet im Monat mehr, als Herr Okafor nach der Anzeige erwartet hat.', opts: RF, a: 0 },
          { n: 11, q: 'Unter welcher Bedingung kann Herr Okafor früher als im Juli einziehen?', opts: ['Er übernimmt die Malerarbeiten.', 'Er mietet auch den Stellplatz im Hof.', 'Er zahlt für den Juni die ganze Miete.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Carla', m1: 'Timo' },
        audio: [
          ['f1', 'Timo, wir müssen endlich den Urlaub buchen. Ich habe ein Hotel an der Ostsee gefunden, eine Woche für 890 Euro mit Frühstück.'],
          ['m1', '890? Carla, wir haben doch gesagt, höchstens 600 Euro für alles. Die Waschmaschine war teuer genug.'],
          ['f1', 'Ja, ich weiß, aber … na gut. Und wenn wir nur vier Tage fahren?'],
          ['m1', 'Dann lohnt sich die lange Fahrt kaum. Ich dachte eher an Camping, mein Bruder leiht uns sein Zelt.'],
          ['f1', 'Zelten? Im September? Wenn es regnet, sitzen wir die ganze Woche im Nassen. Nein, also ehrlich, das möchte ich nicht.'],
          ['m1', 'Hm, stimmt, das Wetter ist dann unsicher. Warte mal, meine Kollegin vermietet doch eine kleine Ferienwohnung im Harz. Sie meinte, außerhalb der Schulferien kostet die nur 45 Euro pro Nacht.'],
          ['f1', 'Das wären für sieben Nächte 315 Euro. Und kochen könnten wir dort selbst, das spart auch noch.'],
          ['m1', 'Genau. Nur fahren müssten wir mit dem Zug, das Auto braucht ja meine Schwester in der Zeit.'],
          ['f1', 'Das ist mir sogar lieber. Fragst du deine Kollegin morgen, ob die zweite Septemberwoche noch frei ist?'],
          ['m1', 'Mache ich gleich in der Frühstückspause. Und du schaust nach günstigen Zugtickets.'],
          ['f1', 'Abgemacht. Wenn das klappt, bleibt sogar noch etwas Geld für Ausflüge übrig.'],
        ],
        items: [
          { n: 12, q: 'Carla und Timo einigen sich darauf, kürzer zu verreisen, damit der Urlaub billiger wird.', opts: RF, a: 1 },
          { n: 13, q: 'Was muss Timo noch klären?', opts: ['Ob sein Bruder ihnen das Zelt leiht.', 'Ob seine Schwester ihnen das Auto gibt.', 'Ob die Unterkunft zum gewünschten Zeitpunkt zu haben ist.'], a: 2 },
        ],
      },
      {
        who: { m1: 'Goran', f1: 'Nadine' },
        audio: [
          ['m1', 'Nadine, hast du kurz Zeit? Ich habe ein Problem mit dem Dienstplan für nächste Woche.'],
          ['f1', 'Klar, worum geht es denn?'],
          ['m1', 'Ich habe am Donnerstag Spätschicht, aber um 17 Uhr ist das Elterngespräch in der Schule meiner Tochter. Könntest du mit mir tauschen? Du hast doch Frühschicht.'],
          ['f1', 'Am Donnerstag? Hm, eigentlich gern, aber nachmittags habe ich meinen Fahrkurs, den kann ich nicht …'],
          ['m1', 'Ach so, stimmt, du machst ja den Führerschein. Und wenn ich dafür am Samstag für dich arbeite?'],
          ['f1', 'Samstag habe ich sowieso frei, das hilft mir nicht. Aber warte mal: Der Fahrkurs geht nur bis 16 Uhr. Wenn ich erst um halb fünf anfangen könnte, ginge es doch.'],
          ['m1', 'Dann mache ich meine Schicht bis halb fünf, und du übernimmst den Rest bis 22 Uhr?'],
          ['f1', 'Genau. Und du machst dafür am Freitag meine letzten Stunden, ab 11 Uhr. Dann komme ich früher ins Wochenende.'],
          ['m1', 'Einverstanden. Müssen wir das Frau Albrecht melden?'],
          ['f1', 'Ja, ohne ihre Zustimmung gilt kein Tausch. Sie ist aber erst am Montag wieder im Haus.'],
          ['m1', 'Dann schreibe ich ihr heute noch eine E-Mail, damit sie es gleich am Montag sieht.'],
          ['f1', 'Gut, setz mich bitte in Kopie.'],
        ],
        items: [
          { n: 14, q: 'Nadine übernimmt am Donnerstag nur einen Teil von Gorans Schicht.', opts: RF, a: 0 },
          { n: 15, q: 'Was bekommt Nadine für ihre Hilfe?', opts: ['Goran arbeitet am Samstag für sie.', 'Sie kann am Freitag eher Feierabend machen.', 'Sie hat am Montag frei.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Frau Yilmaz', m1: 'Verkäufer' },
        audio: [
          ['f1', 'Guten Tag. Ich habe vor drei Wochen bei Ihnen diesen Staubsauger gekauft, und jetzt geht er nicht mehr an.'],
          ['m1', 'Guten Tag. Das tut mir leid. Haben Sie den Kassenzettel dabei?'],
          ['f1', 'Den Zettel finde ich nicht mehr, aber ich habe mit Karte bezahlt. Hier ist der Kontoauszug.'],
          ['m1', 'Das reicht uns auch. Also, wir können das Gerät einschicken, die Reparatur dauert etwa …'],
          ['f1', 'Einschicken? Nein, das dauert mir zu lange. Ich möchte lieber mein Geld zurück.'],
          ['m1', 'Das geht leider nur in den ersten vierzehn Tagen nach dem Kauf. Danach reparieren wir oder tauschen um.'],
          ['f1', 'Hm. Dann eben ein neues Gerät, das gleiche bitte.'],
          ['m1', 'Moment, ich schaue nach. Das Modell ist im Moment nicht am Lager, es käme frühestens in zehn Tagen. Ich könnte Ihnen sofort das Nachfolgemodell mitgeben, das kostet allerdings 30 Euro mehr.'],
          ['f1', 'Dreißig Euro mehr zahlen, obwohl es Ihr Fehler ist? Das sehe ich nicht ein.'],
          ['m1', 'Verstehe. Wissen Sie was, ich frage kurz meinen Chef. So, er ist einverstanden: Sie bekommen das Nachfolgemodell ohne Aufpreis.'],
          ['f1', 'Na also, das nehme ich. Gilt dann wieder die volle Garantie?'],
          ['m1', 'Ja, zwei Jahre ab heute. Ich schreibe Ihnen gleich einen neuen Beleg.'],
        ],
        items: [
          { n: 16, q: 'Frau Yilmaz kann den Staubsauger nicht umtauschen, weil sie den Kassenzettel verloren hat.', opts: RF, a: 1 },
          { n: 17, q: 'Wie wird das Problem gelöst?', opts: ['Frau Yilmaz wartet zehn Tage auf das gleiche Modell.', 'Frau Yilmaz nimmt ein neueres Gerät mit und zahlt nichts dazu.', 'Frau Yilmaz bekommt ihr Geld zurück.'], a: 1 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 3,
        audio: [['f1', 'Ich bin drei Jahre lang in einer Laufgruppe mitgelaufen. Die Leute waren nett, das muss ich sagen, und man hatte immer jemanden zum Reden. Aber die meisten waren schneller als ich. Ich bin ständig hinterhergerannt und war danach völlig fertig, und manchmal mussten die anderen auf mich warten. Das war mir unangenehm. Jetzt laufe ich allein durch den Park, mal langsam, mal etwas schneller, so wie ich mich gerade fühle. Seitdem macht mir das Laufen wieder richtig Spaß.']],
        items: [],
      },
      {
        audio: [['m1', 'Ich spiele seit acht Jahren Tischtennis im Verein. Ehrlich gesagt bin ich kein besonders guter Spieler, und der Beitrag ist auch nicht gerade niedrig. Aber als ich damals neu in die Stadt gezogen bin, kannte ich hier niemanden. Durch den Verein hat sich das schnell geändert: Mit zwei Mannschaftskollegen fahre ich inzwischen sogar in den Urlaub, und unsere Familien feiern zusammen Geburtstag. Sport könnte ich auch allein machen, joggen gehe ich ja ohnehin regelmäßig. Aber diese Menschen möchte ich nicht mehr missen.']],
        items: [{ n: 18, q: '', opts: AF, a: 2 }],
      },
      {
        audio: [['f2', 'Ein Verein hat sicher Vorteile, das will ich gar nicht bestreiten: Man lernt Leute kennen, und ein Trainer zeigt einem die Übungen. Aber ich arbeite im Krankenhaus im Schichtdienst, mal früh, mal spät, mal nachts. Als ich noch im Volleyballverein war, habe ich jedes zweite Training verpasst, weil es immer dienstags um 19 Uhr war. Irgendwann habe ich aufgehört. Jetzt mache ich Gymnastik zu Hause mit Videos, wann immer ich frei habe. Das klappt für mich viel besser.']],
        items: [{ n: 19, q: '', opts: AF, a: 0 }],
      },
      {
        audio: [['m2', 'Viele sagen, für Sport braucht man keinen Verein: Schuhe an und los. Das stimmt schon, und billiger ist es auch. Nur funktioniert das bei mir nicht. Ich habe es oft versucht, aber nach der Arbeit bin ich müde, und dann bleibe ich doch auf dem Sofa. Seit ich im Schwimmverein bin, ist das anders: Die anderen warten donnerstags auf mich, und wenn ich fehle, fragen sie nach. Deshalb gehe ich hin, auch wenn ich eigentlich keine Lust habe.']],
        items: [{ n: 20, q: '', opts: AF, a: 1 }],
      },
    ], {
      topic: 'Thema: Sport im Verein oder allein',
      stmts: [
        'Feste Trainingszeiten passen nicht zu meinem Alltag.',
        'Ohne die Gruppe würde ich mich nicht zum Sport aufraffen.',
        'Im Verein habe ich vor allem Freunde gefunden.',
        'Allein kann ich so schnell oder langsam sein, wie ich möchte.',
        'Der Mitgliedsbeitrag im Verein ist mir zu hoch.',
        'Ohne Trainer macht man beim Sport zu viele Fehler.',
      ],
    }),
  ],
};
