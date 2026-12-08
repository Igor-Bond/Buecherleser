import { part, RF, AF } from './fmt.js';

export default {
  id: 'h22', title: 'Variante 2', about: 'Fernbusbahnhof, Probearbeit, Fahrschule, Bürgeramt · Wetter, Müllabfuhr, Feuerwehr, Stau, Fitnessstudio · Rezept, Dauerauftrag, Lieferung, Abschiedsgeschenk · Pendeln zur Arbeit',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Sehr geehrte Fahrgäste am Busbahnhof Tannenberg, bitte beachten Sie: Der Fernbus nach Grünwalde, planmäßige Abfahrt 13 Uhr 15, hat etwa vierzig Minuten Verspätung. Er fährt außerdem nicht von Bussteig 6 ab, sondern von Bussteig 9 gegenüber dem Wartesaal. Fahrgäste mit großem Gepäck geben ihre Koffer bitte direkt beim Fahrer ab, pro Person ist ein Koffer frei, jeder weitere kostet 5 Euro. Wer durch die Verspätung den Anschluss nach Seehausen verpasst, kann sein Ticket kostenlos umbuchen lassen, am Schalter hier im Bahnhof oder über unseren Telefonservice. Der Schalter ist allerdings nur bis 14 Uhr besetzt. Vielen Dank für Ihre Geduld.']],
        items: [{ n: 1, q: 'Was sollen die Fahrgäste nach Grünwalde tun?', opts: ['An einer anderen Stelle einsteigen als geplant.', 'Für jeden Koffer 5 Euro beim Fahrer bezahlen.', 'Ihr Ticket am Schalter für 5 Euro umbuchen lassen.'], a: 0 }],
      },
      {
        audio: [['m1', 'Guten Tag, Frau Kaya, hier ist Bergmann von der Bäckerei Kornfeld. Ihr Vorstellungsgespräch hat uns gut gefallen, und wir möchten Sie zu einem Probearbeitstag einladen. Am besten wäre der Mittwoch, Beginn ist um 5 Uhr 30 in unserer Filiale am Markt, nicht in der Zentrale, wo Sie letzte Woche waren. Gegen 11 Uhr sind Sie fertig. Arbeitskleidung bekommen Sie von uns, Sie brauchen nur feste, geschlossene Schuhe. Bezahlt wird der Tag leider nicht, aber das Frühstück geht auf uns. Falls Mittwoch nicht passt, wäre auch Freitag möglich. Geben Sie mir bitte bis morgen Abend Bescheid, meine Nummer haben Sie.']],
        items: [{ n: 2, q: 'Was erfährt Frau Kaya über den Probearbeitstag?', opts: ['Er findet in der Zentrale statt, wo sie letzte Woche war.', 'Sie bekommt dafür Geld und ein Frühstück.', 'Sie hat zwei Termine zur Auswahl.'], a: 2 }],
      },
      {
        audio: [['f1', 'Hallo Herr Petrenko, hier ist die Fahrschule Lang, Anja Lang am Apparat. Es geht um Ihre praktische Prüfung. Der Termin am Montag um 8 Uhr kann leider nicht stattfinden, weil der Prüfer abgesagt hat. Ich kann Ihnen stattdessen Donnerstag um 10 Uhr 30 anbieten. Eine weitere Prüfungsgebühr zahlen Sie natürlich nicht. Ich würde Ihnen aber raten, vorher noch eine Fahrstunde zu nehmen, weil Ihre letzte dann schon drei Wochen zurückliegt. Am Mittwochnachmittag hätte ich um 16 Uhr noch etwas frei. Denken Sie bei der Prüfung bitte an Ihren Ausweis und an Ihre Brille. Melden Sie sich bitte, ob beides passt.']],
        items: [{ n: 3, q: 'Was empfiehlt Frau Lang Herrn Petrenko?', opts: ['Am Montag um 8 Uhr mit dem Prüfer zu sprechen.', 'Die Prüfungsgebühr noch einmal zu bezahlen.', 'Vor dem neuen Termin noch einmal zu üben.'], a: 2 }],
      },
      {
        audio: [['m1', 'Sehr geehrte Besucherinnen und Besucher des Bürgeramts, wegen einer technischen Störung können heute an den Schaltern 1 bis 4 keine Ausweise und Reisepässe beantragt werden. Fertige Dokumente geben wir aber wie gewohnt an Schalter 5 aus. Wenn Sie heute einen Termin für einen neuen Ausweis hatten, gehen Sie bitte zur Information im Erdgeschoss, dort bekommen Sie einen Ersatztermin noch in dieser Woche. Anmeldungen einer neuen Wohnung und Fragen zum Führerschein sind von der Störung nicht betroffen, Ihre Wartenummer behält dafür ihre Gültigkeit. Bitte haben Sie Verständnis, dass es heute zu längeren Wartezeiten kommt.']],
        items: [{ n: 4, q: 'Was soll jemand tun, der für heute einen Termin für einen neuen Ausweis hatte?', opts: ['An Schalter 5 warten, bis die Störung vorbei ist.', 'Sich unten einen anderen Tag geben lassen.', 'Mit seiner Wartenummer zu den Schaltern 1 bis 4 gehen.'], a: 1 }],
      },
    ]),
    part(2, [
      {
        audio: [['f1', 'Das Wetter für das Wochenende. Der Samstag beginnt vielerorts mit Nebel, der sich bis zum Mittag auflöst. Danach scheint überall die Sonne, und die Temperaturen steigen auf 22 Grad im Norden und bis zu 26 Grad im Süden. Wer grillen möchte, sollte das am Samstagabend tun, denn in der Nacht zum Sonntag ziehen Wolken auf. Am Sonntag regnet es zunächst nur an der Küste, am Nachmittag sind dann im ganzen Land Schauer und einzelne Gewitter möglich. Mit 18 Grad wird es spürbar kühler. Die neue Woche startet wechselhaft, erst ab Mittwoch wird es wieder sommerlich.']],
        items: [{ n: 5, q: 'Was sagt der Wetterbericht über den Samstag?', opts: ['Am Abend ziehen Wolken auf, und es gibt Gewitter.', 'Der Morgen ist trüb, später wird es schön.', 'Im Norden wird es mit 26 Grad am wärmsten.'], a: 1 }],
      },
      {
        audio: [['m1', 'Aus dem Rathaus von Altenbrück: Ab dem 1. April ändert sich die Müllabfuhr. Der Biomüll wird dann nicht mehr alle zwei Wochen, sondern von April bis Oktober jede Woche abgeholt, und zwar immer dienstags. Für Papier bleibt es beim Mittwoch, die gelbe Tonne wird künftig freitags statt donnerstags geleert. Die Gebühren steigen dadurch nicht. Neu ist auch: Alte Möbel und andere große Gegenstände holt die Stadt nur noch nach Anmeldung ab, feste Termine gibt es dafür nicht mehr. Den neuen Kalender finden Sie ab Montag in Ihrem Briefkasten und auf der Internetseite der Stadt.']],
        items: [{ n: 6, q: 'Was ändert sich ab April?', opts: ['Für Küchen- und Gartenabfälle kommt das Müllauto im Sommer öfter.', 'Das Papier wird freitags statt mittwochs abgeholt.', 'Die Gebühren für die Müllabfuhr steigen.'], a: 0 }],
      },
      {
        audio: [['f1', 'Unser Tipp für Sonntag: Die Feuerwehr Rosenau feiert ihr hundertjähriges Bestehen mit einem Tag der offenen Tür. Von 11 bis 17 Uhr können Sie die Fahrzeughalle besichtigen und um 12 Uhr und um 15 Uhr bei einer Löschübung zuschauen. Kinder ab sechs Jahren dürfen im Feuerwehrauto eine Runde mitfahren, kleinere allerdings nur zusammen mit einem Erwachsenen. Der Eintritt ist frei, Essen und Getränke werden verkauft, und das Geld geht an die Jugendfeuerwehr. Wer Lust hat, selbst mitzumachen: Um 14 Uhr gibt es eine Information für alle, die sich für die freiwillige Feuerwehr interessieren.']],
        items: [{ n: 7, q: 'Was erfährt man über die Fahrt im Feuerwehrauto?', opts: ['Sie findet um 12 Uhr und um 15 Uhr statt.', 'Wer noch nicht sechs ist, braucht dabei eine Begleitung.', 'Das Geld dafür geht an die Jugendfeuerwehr.'], a: 1 }],
      },
      {
        audio: [['m1', 'Die Verkehrsmeldungen. Auf der Autobahn 61 zwischen Hochfeld und Kreuz Birkenau hat sich nach einem Unfall mit einem Lastwagen ein Stau von acht Kilometern gebildet. In Richtung Norden ist nur der linke Fahrstreifen frei, Sie brauchen dort im Moment etwa vierzig Minuten länger. Die Polizei empfiehlt, schon in Hochfeld abzufahren und der Umleitung über die Bundesstraße 9 zu folgen. In Richtung Süden gibt es keine Sperrung, dort stockt der Verkehr aber durch Schaulustige. Und auf der Landstraße bei Weidenau liegen nach dem Sturm Äste auf der Fahrbahn, fahren Sie dort bitte besonders vorsichtig.']],
        items: [{ n: 8, q: 'Was rät die Polizei Autofahrern in Richtung Norden?', opts: ['Die Autobahn früh zu verlassen.', 'Auf dem linken Fahrstreifen vierzig Minuten zu warten.', 'Bei Weidenau über die Landstraße zu fahren.'], a: 0 }],
      },
      {
        audio: [['f1', 'Neu in der Schillerstraße: das Fitnessstudio Vitalis. Zur Eröffnung am Samstag können Sie von 10 bis 18 Uhr alle Geräte und Kurse kostenlos ausprobieren. Wer sich bis Ende des Monats anmeldet, zahlt im ersten Jahr nur 25 Euro statt 35 Euro monatlich und spart die Aufnahmegebühr von 50 Euro. Studenten und Auszubildende trainieren sogar für 19 Euro. Im Preis sind Kurse und Duschen enthalten, nur die Sauna kostet 3 Euro pro Besuch extra. Geöffnet ist täglich von 6 bis 23 Uhr. Vitalis, das ist Ihr Studio gleich neben dem Hauptbahnhof. Wir freuen uns auf Sie.']],
        items: [{ n: 9, q: 'Was bekommt man, wenn man sich noch in diesem Monat anmeldet?', opts: ['Kostenlose Besuche in der Sauna.', 'Einen Monatspreis von 19 Euro für alle.', 'Zwölf Monate lang einen niedrigeren Beitrag.'], a: 2 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Arzthelferin', m1: 'Herr Brandl' },
        audio: [
          ['f1', 'Praxis Doktor Engel, Sie sprechen mit Frau Roth. Guten Morgen.'],
          ['m1', 'Guten Morgen, Brandl hier. Ich brauche ein neues Rezept für meine Blutdrucktabletten, die Packung reicht nur noch bis Freitag.'],
          ['f1', 'Einen Moment, Herr Brandl. Sie waren zuletzt im Januar bei uns. Das ist mehr als drei Monate her, da möchte der Doktor Sie erst sehen, bevor er wieder etwas verschreibt.'],
          ['m1', 'Oh. Ich dachte, ich hole das Rezept einfach ab wie sonst. Wann hätten Sie denn einen Termin?'],
          ['f1', 'Diese Woche ist alles voll. Der nächste wäre am Dienstag um 9 Uhr 15.'],
          ['m1', 'Dann habe ich ja ein paar Tage keine Tabletten. Das geht doch nicht.'],
          ['f1', 'Nein, keine Sorge. Ich lege Ihnen ein Rezept für eine kleine Packung an die Anmeldung, das unterschreibt der Doktor heute Mittag. Am Dienstag wird dann der Blutdruck gemessen, und Sie bekommen die große Packung.'],
          ['m1', 'Gut. Kann meine Frau das Rezept abholen? Ich arbeite bis 18 Uhr.'],
          ['f1', 'Ja, aber sie soll bitte Ihre Versichertenkarte mitbringen, die haben wir in diesem Quartal noch nicht eingelesen. Wir sind heute bis 17 Uhr da, morgen nur bis 12 Uhr.'],
          ['m1', 'Dann kommt sie heute Nachmittag vorbei. Vielen Dank.'],
        ],
        items: [
          { n: 10, q: 'Herr Brandl muss bis zu seinem Termin ohne sein Medikament auskommen.', opts: RF, a: 1 },
          { n: 11, q: 'Was passiert am Dienstag?', opts: ['Herr Brandl wird in der Praxis untersucht.', 'Der Doktor unterschreibt das Rezept für die kleine Packung.', 'Frau Brandl holt mit der Versichertenkarte das Rezept ab.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Frau Novak', m1: 'Bankangestellter' },
        audio: [
          ['f1', 'Guten Tag. Ich möchte meinen Dauerauftrag für die Miete ändern. Mein Vermieter hat die Miete erhöht, von 640 auf 690 Euro.'],
          ['m1', 'Guten Tag, Frau Novak. Das machen wir gleich. Ab wann gilt die neue Miete?'],
          ['f1', 'Ab dem 1. Juli. Aber der Dauerauftrag wird doch immer schon am 28. ausgeführt, oder?'],
          ['m1', 'Richtig, damit das Geld pünktlich ankommt. Dann ändere ich den Betrag ab der Zahlung am 28. Juni.'],
          ['f1', 'Gut. Und noch etwas: Der Vermieter hat auch eine neue Bankverbindung, sie steht hier in dem Brief.'],
          ['m1', 'Danke. Hm, die ändere ich lieber nicht einfach so. Haben Sie bei ihm nachgefragt, ob der Brief wirklich von ihm kommt? Es gibt im Moment viele Betrüger.'],
          ['f1', 'Nein, daran habe ich gar nicht gedacht. Er sieht aber ganz normal aus.'],
          ['m1', 'Das glaube ich Ihnen. Rufen Sie ihn trotzdem kurz an, unter der Nummer, die Sie schon lange haben, nicht unter der aus dem Brief.'],
          ['f1', 'Und was machen wir heute?'],
          ['m1', 'Den Betrag ändere ich jetzt. Das Konto können Sie später selbst im Onlinebanking ändern, oder Sie kommen noch einmal vorbei.'],
          ['f1', 'Dann mache ich das online, sobald ich ihn erreicht habe.'],
        ],
        items: [
          { n: 12, q: 'Die höhere Miete wird schon einige Tage vor dem 1. Juli überwiesen.', opts: RF, a: 0 },
          { n: 13, q: 'Warum ändert der Bankangestellte die Bankverbindung heute nicht?', opts: ['Weil das nur im Onlinebanking möglich ist.', 'Weil erst sicher sein soll, dass die Angabe echt ist.', 'Weil der Brief des Vermieters nicht normal aussieht.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Frau Schuster', m1: 'Mitarbeiter' },
        audio: [
          ['f1', 'Guten Tag, Schuster. Ich habe bei Ihnen eine Waschmaschine bestellt, die sollte heute zwischen 8 und 12 Uhr geliefert werden. Jetzt ist es halb zwei, und niemand ist gekommen.'],
          ['m1', 'Das tut mir leid, Frau Schuster. Ich sehe gerade nach. Der Lieferwagen hatte heute Morgen eine Panne, alle Touren verschieben sich.'],
          ['f1', 'Ich habe mir extra einen Tag freigenommen. Kommt die Maschine denn heute noch?'],
          ['m1', 'Heute leider nicht mehr. Ich könnte Ihnen morgen zwischen 14 und 18 Uhr anbieten.'],
          ['f1', 'Morgen arbeite ich bis 16 Uhr, vor halb fünf bin ich nicht zu Hause.'],
          ['m1', 'Dann notiere ich: nicht vor 16 Uhr 30. Der Fahrer ruft Sie eine halbe Stunde vorher an.'],
          ['f1', 'In Ordnung. Und die alte Maschine nehmen Sie mit, das habe ich ja bezahlt.'],
          ['m1', 'Ja, die 20 Euro für die Entsorgung stehen auf der Rechnung. Die Liefergebühr von 30 Euro erlassen wir Ihnen wegen des Ärgers.'],
          ['f1', 'Immerhin. Schließt der Fahrer die neue Maschine auch an?'],
          ['m1', 'Das haben Sie nicht bestellt, das würde 25 Euro kosten.'],
          ['f1', 'Nein danke, das macht mein Nachbar.'],
          ['m1', 'Gut. Dann bis morgen, und entschuldigen Sie nochmals.'],
        ],
        items: [
          { n: 14, q: 'Frau Schuster muss morgen noch einmal freinehmen, damit sie die Lieferung annehmen kann.', opts: RF, a: 1 },
          { n: 15, q: 'Was bietet die Firma Frau Schuster als Entschuldigung an?', opts: ['Die alte Maschine wird ohne Kosten entsorgt.', 'Der Fahrer schließt das neue Gerät gratis an.', 'Sie muss für den Transport nichts bezahlen.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Sabine', m1: 'Murat' },
        audio: [
          ['f1', 'Murat, hast du kurz Zeit? Frau Albrecht geht doch Ende des Monats in Rente, und wir sollten langsam das Geschenk besorgen.'],
          ['m1', 'Stimmt. Wie viel Geld ist denn zusammengekommen?'],
          ['f1', '140 Euro, es haben fast alle aus der Abteilung etwas gegeben. Ich dachte an einen Gutschein für ein Restaurant.'],
          ['m1', 'Hm, einen Gutschein finde ich ein bisschen unpersönlich. Sie fährt doch so gern Rad. Wie wäre es mit einer Fahrradtasche?'],
          ['f1', 'Die hat sie sich gerade erst selbst gekauft, das hat sie mir letzte Woche erzählt.'],
          ['m1', 'Ach so. Und ein Wochenende in einem Hotel an der See?'],
          ['f1', 'Dafür reicht das Geld nicht. Aber weißt du was? Sie will im Sommer mit ihrem Mann den Fluss entlang radeln. Wir könnten ihr Landkarten und einen Reiseführer für die Strecke schenken und dazu einen Gutschein für eine Übernachtung unterwegs.'],
          ['m1', 'Das klingt gut, das ist persönlich und nützlich. Kümmerst du dich darum?'],
          ['f1', 'Die Bücher bestelle ich. Könntest du die Glückwunschkarte besorgen, auf der alle unterschreiben? Die Feier ist am Freitag in zwei Wochen.'],
          ['m1', 'Mache ich. Ich lasse sie ab Montag in der Abteilung herumgehen.'],
          ['f1', 'Aber bitte so, dass sie nichts merkt!'],
        ],
        items: [
          { n: 16, q: 'Murats erster Vorschlag passt nicht, weil Frau Albrecht so etwas schon hat.', opts: RF, a: 0 },
          { n: 17, q: 'Was bekommt Frau Albrecht von den Kollegen?', opts: ['Einen Gutschein für ein Restaurant.', 'Ein Wochenende in einem Hotel an der See.', 'Verschiedenes für die Tour, die sie im Sommer vorhat.'], a: 2 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 0,
        audio: [['f1', 'Ich fahre jeden Tag fünfzig Minuten mit dem Zug in die Stadt und abends wieder zurück. Viele Kolleginnen bedauern mich deswegen, aber das ist gar nicht nötig. Morgens lese ich die Zeitung oder ein Buch, und auf der Rückfahrt höre ich Musik und denke nicht mehr an die Arbeit. Zu Hause warten ja gleich der Haushalt und die Kinder. Im Zug habe ich endlich einmal Ruhe, und niemand will etwas von mir. Diese Zeit gehört nur mir, und ich möchte sie nicht hergeben.']],
        items: [],
      },
      {
        audio: [['m1', 'Ich arbeite auf einer Baustelle, die neunzig Kilometer entfernt ist. Um halb sechs gehe ich aus dem Haus, da schlafen alle noch. Abends bin ich selten vor sieben zurück, und um acht müssen mein Sohn und meine Tochter schon ins Bett. Wir essen gerade noch zusammen. Bei den Hausaufgaben helfen oder zum Fußballtraining mitgehen, das schafft nur meine Frau. Das Geld stimmt, und die Fahrt selbst macht mir nichts aus. Aber die beiden werden schnell groß, und ich bekomme es nur am Wochenende mit.']],
        items: [{ n: 18, q: '', opts: AF, a: 4 }],
      },
      {
        audio: [['f2', 'Meine Kollegen fragen oft, warum ich mir nicht eine Wohnung in der Nähe der Firma suche. Siebzig Kilometer mit dem Auto, das ist natürlich anstrengend, besonders im Winter. Aber ich bin in unserem Dorf aufgewachsen, meine Eltern wohnen nebenan, und wir haben ein Haus mit Garten. In der Stadt hätten wir für dasselbe Geld drei Zimmer ohne Balkon. Und meine Freundinnen kenne ich seit der Schulzeit. Das alles gebe ich nicht auf, nur um morgens eine Stunde länger zu schlafen.']],
        items: [{ n: 19, q: '', opts: AF, a: 5 }],
      },
      {
        audio: [['m2', 'Früher bin ich mit der Bahn gefahren, aber seit der Fahrplan geändert wurde, komme ich damit nicht mehr pünktlich zur Frühschicht. Also nehme ich das Auto. Nur: Das Benzin wird ständig teurer, der Parkplatz am Werk kostet 60 Euro im Monat, und letzte Woche war schon wieder eine Reparatur fällig. Mein Chef gibt nichts dazu. Wenn ich alles zusammenrechne, arbeite ich jeden Monat ein paar Tage nur für den Weg zur Arbeit. Lange mache ich das nicht mehr mit.']],
        items: [{ n: 20, q: '', opts: AF, a: 3 }],
      },
    ], {
      topic: 'Thema: Pendeln zur Arbeit',
      stmts: [
        'Unterwegs kann ich mich gut erholen, deshalb stört mich der Weg nicht.',
        'Seit meinem Umzug gehe ich zu Fuß zur Arbeit.',
        'Die Firma übernimmt einen Teil meiner Fahrtkosten.',
        'Für den Arbeitsweg gebe ich viel zu viel aus.',
        'Durch das Pendeln sehe ich meine Kinder unter der Woche viel zu wenig.',
        'Ich fahre lieber weit, als von zu Hause wegzuziehen.',
      ],
    }),
  ],
};
