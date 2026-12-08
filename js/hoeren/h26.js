import { part, RF, AF } from './fmt.js';

export default {
  id: 'h26', title: 'Variante 6', about: 'Arbeitsvertrag, Flugumbuchung, Zahnarztpraxis, Küchenlieferung · Demonstration, S-Bahn-Ausfall, Optiker, Sommerkino, Hitze und Gewitter · Geburtstagsfeier, Kinderarzt, Volkshochschule, Badrenovierung · Leben in der Großstadt',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Guten Tag, Herr Hadzic, hier spricht Frau Wendt aus der Personalabteilung der Firma Kessler. Ihr Arbeitsvertrag ist fertig und geht heute mit der Post an Sie raus. Bitte unterschreiben Sie beide Exemplare, eines behalten Sie, das andere schicken Sie uns bis zum 20. April zurück. Uns fehlt außerdem noch Ihre Steuer-Identifikationsnummer, die können Sie mir einfach per E-Mail mitteilen. Ihre Bankverbindung haben wir schon. Die Bescheinigung von der Krankenkasse brauchen wir dagegen im Original, bringen Sie sie bitte an Ihrem ersten Arbeitstag mit, also am 2. Mai. Bei Fragen erreichen Sie mich vormittags. Auf Wiederhören.']],
        items: [{ n: 1, q: 'Was soll Herr Hadzic am ersten Arbeitstag dabeihaben?', opts: ['Den unterschriebenen Arbeitsvertrag.', 'Seine Steuer-Identifikationsnummer und seine Bankverbindung.', 'Ein Papier von seiner Versicherung.'], a: 2 }],
      },
      {
        audio: [['m1', 'Hallo Frau Marini, hier ist Jonas Pohl vom Reisebüro Fernblick. Es geht um Ihren Flug nach Lissabon am 14. Juni. Die Fluggesellschaft hat den Abflug von 9 Uhr 40 auf 6 Uhr 15 vorverlegt. Weil das für Sie sicher sehr früh ist, habe ich nachgeschaut: Am selben Tag gibt es noch einen Flug um 13 Uhr 20, der allerdings 45 Euro mehr kostet. Die Umbuchung selbst wäre kostenlos. Das Hotel und der Mietwagen bleiben, wie sie sind. Sagen Sie mir bitte bis morgen Abend, welchen Flug Sie nehmen möchten, sonst lasse ich Sie auf der frühen Maschine.']],
        items: [{ n: 2, q: 'Was passiert, wenn Frau Marini sich nicht meldet?', opts: ['Sie fliegt um 13 Uhr 20 und zahlt 45 Euro mehr.', 'Sie fliegt wie zuerst geplant um 9 Uhr 40.', 'Sie muss viel zeitiger los als ursprünglich gedacht.'], a: 2 }],
      },
      {
        audio: [['f1', 'Guten Tag, Sie sind mit der Zahnarztpraxis Doktor Yildiz verbunden. Unsere Praxis ist vom 5. bis zum 16. August wegen Urlaub geschlossen. Ab Montag, dem 19. August, sind wir wieder für Sie da, montags bis donnerstags von 8 bis 17 Uhr, freitags nur bis 12 Uhr. Wenn Sie starke Schmerzen haben, wenden Sie sich bitte an unsere Vertretung, die Praxis Doktor Baumann in der Kirchgasse 12. Dort brauchen Sie keinen Termin, Sie sollten aber vor 10 Uhr kommen. Termine für die Zeit nach dem Urlaub können Sie jederzeit über unsere Internetseite buchen. Vielen Dank für Ihren Anruf.']],
        items: [{ n: 3, q: 'Was sollen Patienten mit starken Schmerzen tun?', opts: ['Über die Internetseite einen Termin bei Doktor Baumann buchen.', 'Am Morgen ohne Anmeldung zu einem anderen Zahnarzt gehen.', 'Am 19. August vor 10 Uhr zu Doktor Yildiz kommen.'], a: 1 }],
      },
      {
        audio: [['m1', 'Guten Tag, Frau Sobotka, hier ist Meier von der Firma Küchen Albrecht. Ihre neue Küche wird wie besprochen am Donnerstag geliefert, allerdings nicht am Vormittag, sondern zwischen 13 und 16 Uhr. Der Aufbau dauert etwa zwei Tage, unsere Monteure kommen also auch am Freitag noch einmal. Den Herd dürfen wir leider nicht selbst anschließen, dafür kommt am Montag ein Elektriker, den wir für Sie bestellt haben. Bis dahin können Sie also noch nicht kochen. Bitte räumen Sie die alte Küche bis Mittwochabend aus, den Abbau übernehmen dann wir. Falls der Termin nicht passt, rufen Sie mich bitte zurück.']],
        items: [{ n: 4, q: 'Was erfährt Frau Sobotka?', opts: ['Sie muss die alte Küche selbst abbauen.', 'Warmes Essen kann sie erst nach dem Wochenende zubereiten.', 'Die Monteure schließen am Freitag den Herd an.'], a: 1 }],
      },
    ]),
    part(2, [
      {
        audio: [['f1', 'Und jetzt ein Hinweis für alle, die morgen in die Innenstadt wollen. Wegen einer Demonstration für bezahlbare Mieten ist die Ringstraße zwischen Theater und Hauptbahnhof von 13 bis etwa 17 Uhr für Autos gesperrt. Die Polizei rechnet mit rund 3000 Teilnehmern. Die Straßenbahnlinien 2 und 6 fahren in dieser Zeit nur bis zum Theater. Die U-Bahn ist nicht betroffen und fährt sogar öfter als sonst. Die Parkhäuser am Marktplatz bleiben geöffnet, sind aber nur über die Nordbrücke zu erreichen. Die Geschäfte in der Fußgängerzone haben wie gewohnt bis 20 Uhr auf.']],
        items: [{ n: 5, q: 'Was gilt morgen Nachmittag in der Innenstadt?', opts: ['Ein öffentliches Verkehrsmittel ist häufiger unterwegs als an normalen Tagen.', 'Die Parkhäuser am Marktplatz sind bis 17 Uhr gesperrt.', 'Die Straßenbahnlinien 2 und 6 fahren gar nicht.'], a: 0 }],
      },
      {
        audio: [['m1', 'Achtung, Pendler: Die S-Bahn-Linie 4 zwischen Hafenstadt und Tannenberg fällt heute bis zum Betriebsschluss aus. Grund ist ein Baum, der bei Königsfeld auf die Gleise gestürzt ist. Zwischen Hafenstadt und Königsfeld fahren Ersatzbusse im Abstand von zwanzig Minuten, sie halten jeweils vor den Bahnhöfen. Von Königsfeld weiter nach Tannenberg gibt es dagegen keinen Ersatzverkehr, dort können Sie aber mit Ihrer Fahrkarte den Regionalzug benutzen, der einmal pro Stunde fährt. Fahrräder werden in den Bussen nicht mitgenommen. Ab morgen früh soll die S-Bahn wieder normal fahren.']],
        items: [{ n: 6, q: 'Was können Fahrgäste tun, die von Königsfeld nach Tannenberg wollen?', opts: ['Ohne Aufpreis auf eine andere Bahn ausweichen.', 'Alle zwanzig Minuten einen Ersatzbus nehmen.', 'Ihr Fahrrad im Ersatzbus mitnehmen.'], a: 0 }],
      },
      {
        audio: [['f1', 'Sehen Sie noch gut? Bei Brillen Sander in der Bahnhofstraße bekommen Sie im November jede zweite Brille zum halben Preis, zum Beispiel eine Sonnenbrille oder eine Lesebrille. Das Angebot gilt allerdings nur, wenn beide Brillen für dieselbe Person sind. Der Sehtest ist bei uns immer kostenlos und dauert nur zehn Minuten, einen Termin brauchen Sie dafür nicht. Kontaktlinsen können Sie eine Woche lang testen, bevor Sie sich entscheiden. Und für Kinder bis 14 Jahre reparieren wir die Brille ein Jahr lang gratis, egal, was passiert ist. Brillen Sander, montags bis samstags von 9 bis 18 Uhr 30.']],
        items: [{ n: 7, q: 'Für wen gilt das Angebot mit dem halben Preis?', opts: ['Für Kinder bis 14 Jahre.', 'Für Kunden, die vorher einen Sehtest gemacht haben.', 'Für jemanden, der zwei Stück für sich selbst kauft.'], a: 2 }],
      },
      {
        audio: [['m1', 'Unser Ausgehtipp: Am Freitag beginnt im Stadtpark von Grünwerder das Sommerkino. Bis zum 25. August wird jeden Abend ein Film unter freiem Himmel gezeigt, Beginn ist jeweils bei Dunkelheit, also gegen 21 Uhr 30. Der Eintritt kostet 8 Euro, donnerstags nur 5 Euro. Karten gibt es an der Abendkasse ab 20 Uhr, im Internet sind sie nicht billiger, aber Sie haben Ihren Platz sicher. Stühle stehen bereit, Decken sollten Sie selbst mitbringen, denn abends wird es kühl. Getränke von zu Hause sind nicht erlaubt. Bei Regen wird der Film nicht verschoben, sondern im Kino am Wall gezeigt.']],
        items: [{ n: 8, q: 'Welchen Vorteil hat es, die Karte im Internet zu kaufen?', opts: ['Man bezahlt nur 5 Euro.', 'Man darf Getränke von zu Hause mitbringen.', 'Man muss keine Angst haben, dass alles ausverkauft ist.'], a: 2 }],
      },
      {
        audio: [['f1', 'Das Wetter: Heute bleibt es im ganzen Land heiß mit bis zu 34 Grad. Am Nachmittag bilden sich im Süden erste Gewitter, im Norden bleibt es dagegen bis zum Abend sonnig und trocken. Morgen kühlt es deutlich ab, die Temperaturen erreichen nur noch 23 Grad, und es regnet immer wieder. Wer im Garten grillen möchte, sollte das also besser heute tun, im Süden allerdings möglichst vor 15 Uhr. Am Wochenende wird es wieder freundlicher, am Sonntag sind bei viel Sonne 27 Grad zu erwarten. Wegen der Trockenheit ist das Grillen in Wäldern und Parks weiterhin verboten.']],
        items: [{ n: 9, q: 'Was empfiehlt die Sprecherin Leuten im Süden, die grillen wollen?', opts: ['Bis zum Sonntag damit zu warten.', 'Es heute zu tun, aber nicht erst am späten Nachmittag.', 'In einen Park zu gehen, weil es dort trocken ist.'], a: 1 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Selin', m1: 'Marek' },
        audio: [
          ['f1', 'Marek, wir müssen noch über Olgas Geburtstag reden. Sie wird am Samstag vierzig, und sie weiß von nichts.'],
          ['m1', 'Stimmt. Ich dachte, wir feiern bei mir im Garten.'],
          ['f1', 'Im Garten? Für Samstag ist Regen angesagt. Und du hast doch kein Zelt.'],
          ['m1', 'Das ist wahr. Dann vielleicht im Restaurant, im „Olivenbaum“? Da isst Olga so gern.'],
          ['f1', 'Da habe ich schon angerufen, die sind am Samstag ausgebucht. Aber im Vereinsheim vom Sportclub ist der Saal frei, der kostet 80 Euro.'],
          ['m1', 'Achtzig Euro, das geht ja, wenn wir es durch alle teilen. Und das Essen?'],
          ['f1', 'Jeder bringt etwas mit, einen Salat oder einen Kuchen. Ich schreibe heute Abend allen eine Nachricht.'],
          ['m1', 'Gut. Dann kümmere ich mich um die Getränke und um die Musik.'],
          ['f1', 'Musik brauchst du nicht, im Saal gibt es eine Anlage. Aber Getränke wären super.'],
          ['m1', 'Und wie kommt Olga dorthin, ohne dass sie etwas merkt?'],
          ['f1', 'Ihr Mann sagt ihr, dass sie zusammen zu einem Konzert gehen. Um 19 Uhr sind sie da, wir anderen treffen uns schon um halb sieben.'],
          ['m1', 'Perfekt. Ein Geschenk haben wir aber noch nicht.'],
          ['f1', 'Doch, ich habe einen Gutschein für ein Wellness-Wochenende besorgt. Du gibst mir einfach 15 Euro.'],
        ],
        items: [
          { n: 10, q: 'Die Feier findet weder bei Marek zu Hause noch im Restaurant statt.', opts: RF, a: 0 },
          { n: 11, q: 'Was übernimmt Marek?', opts: ['Er sorgt dafür, dass es etwas zu trinken gibt.', 'Er bringt die Musikanlage in den Saal.', 'Er besorgt den Gutschein für das Geschenk.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Ärztin', m1: 'Herr Kaya' },
        audio: [
          ['f1', 'Guten Tag, Herr Kaya. Na, was fehlt denn dem Emil?'],
          ['m1', 'Guten Tag, Frau Doktor. Er hustet seit fünf Tagen, vor allem nachts. Und seit gestern hat er auch Fieber, heute Morgen waren es fast 39 Grad.'],
          ['f1', 'Dann höre ich ihn mal ab. Tief einatmen, Emil. So. Die Lunge ist frei, das ist gut. Aber der Hals ist ziemlich rot.'],
          ['m1', 'Braucht er ein Antibiotikum? Bei seiner Schwester hat das letzten Monat schnell geholfen.'],
          ['f1', 'Nein, das ist bei ihm nicht nötig, es ist eine Erkältung durch ein Virus. Ich schreibe Ihnen einen Hustensaft auf, den geben Sie ihm dreimal am Tag.'],
          ['m1', 'Und gegen das Fieber?'],
          ['f1', 'Einen Fiebersaft nur, wenn es über 39 Grad steigt. Wichtiger ist, dass er viel trinkt.'],
          ['m1', 'Wann darf er wieder in den Kindergarten? Ich muss am Donnerstag wieder arbeiten.'],
          ['f1', 'Erst wenn er einen ganzen Tag ohne Fieber war. Donnerstag wird vermutlich zu früh sein, rechnen Sie eher mit Montag.'],
          ['m1', 'Oh. Dann brauche ich wohl eine Bescheinigung für meinen Arbeitgeber.'],
          ['f1', 'Die bekommen Sie gleich vorne an der Anmeldung. Und falls das Fieber bis Freitag nicht weg ist, kommen Sie bitte noch einmal vorbei, dann auch ohne Termin.'],
          ['m1', 'Mache ich. Vielen Dank.'],
        ],
        items: [
          { n: 12, q: 'Emil bekommt das gleiche Medikament, das seiner Schwester im letzten Monat geholfen hat.', opts: RF, a: 1 },
          { n: 13, q: 'Wann soll Herr Kaya mit Emil wiederkommen?', opts: ['Wenn Emil Ende der Woche noch immer erhöhte Temperatur hat.', 'Am Montag, bevor Emil in den Kindergarten geht.', 'Sobald das Fieber über 39 Grad steigt.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Frau Hansen', m1: 'Herr Petrov' },
        audio: [
          ['f1', 'Volkshochschule Marbeck, Hansen, guten Tag.'],
          ['m1', 'Guten Tag, Petrov hier. Ich interessiere mich für den Computerkurs für Anfänger, der im Programm steht. Gibt es da noch Plätze?'],
          ['f1', 'Im Kurs am Dienstagvormittag leider nicht mehr, der ist seit letzter Woche voll. Aber es gibt denselben Kurs auch am Donnerstagabend, von 18 bis 20 Uhr.'],
          ['m1', 'Abends wäre mir sogar lieber, ich arbeite ja tagsüber. Was kostet das?'],
          ['f1', '96 Euro für acht Abende. Wenn Sie Arbeitslosengeld bekommen oder Rentner sind, zahlen Sie die Hälfte.'],
          ['m1', 'Nein, das trifft bei mir nicht zu. Muss ich einen eigenen Laptop mitbringen?'],
          ['f1', 'Das brauchen Sie nicht, im Kursraum stehen Geräte. Viele bringen aber ihren eigenen mit, weil sie dann zu Hause leichter üben können.'],
          ['m1', 'Verstehe. Und wie melde ich mich an? Am Telefon?'],
          ['f1', 'Telefonisch geht es leider nicht. Entweder über unsere Internetseite oder persönlich hier im Büro, wir haben bis 16 Uhr geöffnet.'],
          ['m1', 'Mit dem Internet tue ich mich ja gerade schwer, deshalb will ich den Kurs machen. Ich komme lieber morgen in der Mittagspause vorbei.'],
          ['f1', 'Gern. Bringen Sie bitte Ihre Bankkarte mit, bar können Sie bei uns nicht bezahlen.'],
          ['m1', 'In Ordnung. Bis morgen.'],
        ],
        items: [
          { n: 14, q: 'Herr Petrov muss für den Kurs den vollen Preis bezahlen.', opts: RF, a: 0 },
          { n: 15, q: 'Wie meldet sich Herr Petrov an?', opts: ['Er füllt das Formular auf der Internetseite aus.', 'Er geht selbst in die Volkshochschule.', 'Er gibt seine Daten gleich am Telefon durch.'], a: 1 },
        ],
      },
      {
        who: { m1: 'Herr Costa', f1: 'Frau Engel' },
        audio: [
          ['m1', 'Guten Abend, Frau Engel. Entschuldigen Sie die Störung. Ich wollte Ihnen nur sagen, dass wir ab Montag unser Bad renovieren lassen.'],
          ['f1', 'Guten Abend, Herr Costa. Oh je, das wird sicher laut, oder?'],
          ['m1', 'Die ersten zwei Tage schon, da werden die alten Fliesen entfernt. Danach wird es ruhiger. Insgesamt dauert es ungefähr zwei Wochen.'],
          ['f1', 'Wissen Sie, ich arbeite im Krankenhaus und habe nächste Woche Nachtdienst. Vormittags muss ich schlafen.'],
          ['m1', 'Das wusste ich nicht. Die Handwerker wollten eigentlich schon um 7 Uhr anfangen.'],
          ['f1', 'Um sieben komme ich gerade erst nach Hause. Könnten sie mit den lauten Arbeiten nicht am Nachmittag beginnen?'],
          ['m1', 'Ich frage den Chef der Firma. Vielleicht können sie vormittags das Material hochtragen und erst nach dem Mittag die Fliesen abschlagen.'],
          ['f1', 'Ab 13 Uhr wäre das für mich in Ordnung, dann bin ich wieder wach.'],
          ['m1', 'Gut, ich rufe ihn morgen früh an und sage Ihnen dann Bescheid. Noch etwas: Am Mittwoch wird im ganzen Haus für etwa zwei Stunden das Wasser abgestellt.'],
          ['f1', 'Mittwoch ist kein Problem, wenn ich es vorher weiß. Hängen Sie doch einen Zettel unten in den Flur, damit auch die anderen Nachbarn informiert sind.'],
          ['m1', 'Gute Idee, das erledige ich heute noch.'],
        ],
        items: [
          { n: 16, q: 'Frau Engel stört der Lärm am Vormittag nicht, weil sie nächste Woche tagsüber bei der Arbeit ist.', opts: RF, a: 1 },
          { n: 17, q: 'Was will Herr Costa morgen tun?', opts: ['Einen Zettel für die Nachbarn in den Flur hängen.', 'Die Firma bitten, den Krach auf später am Tag zu verlegen.', 'Den Handwerkern sagen, dass sie um 7 Uhr anfangen können.'], a: 1 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 2,
        audio: [['f1', 'Ich bin in einem Dorf aufgewachsen, da fuhr der Bus zweimal am Tag, und ohne Führerschein kam man nirgendwohin. Jetzt wohne ich seit sechs Jahren mitten in der Stadt. Zur Arbeit nehme ich die Straßenbahn, zum Einkaufen gehe ich zu Fuß, und abends bringt mich die U-Bahn noch um Mitternacht nach Hause. Meinen Wagen habe ich längst verkauft. Klar, es ist laut und manchmal schmutzig, aber diese Freiheit gebe ich nicht mehr her.']],
        items: [],
      },
      {
        audio: [['m1', 'Meine Frau würde gern aufs Land ziehen, wegen der Ruhe und der frischen Luft. Ich verstehe das, aber ich kann es mir nicht vorstellen. Hier gehe ich am Dienstag ins Theater, am Wochenende in eine Ausstellung, und im Sommer gibt es fast jeden Abend irgendwo ein Konzert, oft sogar umsonst. In einem Dorf gäbe es vielleicht einmal im Jahr ein Fest. Mir würde das alles sehr fehlen, auch wenn wir hier weniger Platz haben.']],
        items: [{ n: 18, q: '', opts: AF, a: 3 }],
      },
      {
        audio: [['f2', 'Eigentlich lebe ich gern hier, die Wege sind kurz, und meine Freunde wohnen in der Nähe. Aber für unsere drei Zimmer zahlen wir inzwischen 1400 Euro, und im Januar wird es schon wieder teurer. Fast die Hälfte von meinem Gehalt geht dafür weg. Eine größere Wohnung können wir uns hier nicht leisten, obwohl wir beide voll arbeiten. Wenn das so weitergeht, müssen wir in einen Vorort ziehen, und das möchte ich wirklich nicht.']],
        items: [{ n: 19, q: '', opts: AF, a: 1 }],
      },
      {
        audio: [['m2', 'Vor zwei Jahren bin ich wegen einer neuen Stelle hierhergezogen. Die Arbeit macht Spaß, und die Stadt hat wirklich viel zu bieten. Trotzdem sitze ich abends meistens allein zu Hause. In meinem Haus wohnen vierzig Parteien, aber ich kenne keinen einzigen Nachbarn mit Namen. In meiner Heimatstadt hat man sich auf der Straße gegrüßt und kurz geredet. Hier laufen Tausende an einem vorbei, und niemand schaut einen an. Daran habe ich mich bis heute nicht gewöhnt.']],
        items: [{ n: 20, q: '', opts: AF, a: 0 }],
      },
    ], {
      topic: 'Thema: Leben in der Großstadt',
      stmts: [
        'Unter so vielen Menschen fühle ich mich oft einsam.',
        'Das Wohnen kostet in der Stadt so viel, dass es für mich zum Problem wird.',
        'An der Stadt schätze ich, dass ich ohne Auto überall hinkomme.',
        'Wegen der vielen kulturellen Angebote möchte ich nicht woanders leben.',
        'Für Kinder ist mir die Großstadt zu gefährlich.',
        'Seit ich in der Stadt wohne, verdiene ich deutlich mehr als früher.',
      ],
    }),
  ],
};
