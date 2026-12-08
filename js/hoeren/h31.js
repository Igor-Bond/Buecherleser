import { part, RF, AF } from './fmt.js';

export default {
  id: 'h31', title: 'Variante 1', about: 'Bürgeramt, Kita, Autowerkstatt, Bahnsteig · Autobahnsperrung, Ausbildungsmesse, Sportstudio, Wetter, Müllabfuhr · Teilzeit, Rentenberatung, Reklamation, Umzugshilfe · Schichtarbeit und Familie',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Guten Tag, Sie sind mit dem Bürgeramt der Stadt Lindhausen verbunden. Zurzeit sind leider alle Leitungen besetzt. Bitte beachten Sie: Seit dem 1. April ist das Bürgeramt montags bis freitags von 8 bis 12 Uhr geöffnet, donnerstags zusätzlich von 14 bis 18 Uhr. Ohne Termin können Sie allerdings nur noch fertige Ausweise abholen und Formulare abgeben. Für alles andere, zum Beispiel wenn Sie einen Pass beantragen oder sich ummelden möchten, buchen Sie bitte einen Termin über unsere Internetseite. Telefonisch vergeben wir Termine nur an Personen über 70 Jahre. Wenn Sie dazugehören, bleiben Sie bitte in der Leitung.']],
        items: [{ n: 1, q: 'Was kann man im Bürgeramt ohne Termin erledigen?', opts: ['Am Donnerstagnachmittag einen Pass beantragen.', 'Sich nach einem Umzug ummelden.', 'Ein bereits ausgestelltes Dokument mitnehmen.'], a: 2 }],
      },
      {
        audio: [['f1', 'Guten Tag, Frau Demir, hier ist Anja Vogt von der Kita Sonnenhof. Ich rufe an, weil in der Igelgruppe leider Kopfläuse aufgetreten sind. Bei Elif haben wir heute nichts gefunden, sie kann also wie immer bis 16 Uhr bleiben. Bitte schauen Sie aber heute Abend zu Hause noch einmal gründlich nach. Morgen darf Elif nur kommen, wenn Sie uns schriftlich bestätigen, dass Sie ihre Haare kontrolliert haben. Den Zettel dafür haben wir ihr in den Rucksack gesteckt. Ein Attest vom Kinderarzt brauchen wir nicht, das wäre erst nötig, wenn sie tatsächlich Läuse hätte. Danke und auf Wiederhören.']],
        items: [{ n: 2, q: 'Was muss Frau Demir tun, damit Elif morgen in die Kita darf?', opts: ['Ein Formular der Kita unterschreiben und abgeben.', 'Ein Attest vom Kinderarzt mitbringen.', 'Elif heute schon vor 16 Uhr abholen.'], a: 0 }],
      },
      {
        audio: [['m1', 'Guten Tag, Herr Ilic, hier ist das Autohaus Brenner, mein Name ist Kessler. Ihr Wagen ist leider noch nicht fertig. Bei der Inspektion haben wir gesehen, dass vorne die Bremsen erneuert werden müssen, und das war ja nicht abgesprochen. Mit den Bremsen würde die Rechnung nicht bei 240 Euro bleiben, sondern auf etwa 410 Euro steigen. Ohne Ihre Zustimmung machen wir da natürlich nichts. Wenn Sie uns heute bis 16 Uhr zurückrufen, ist das Auto morgen ab 10 Uhr fertig, sonst erst am Freitag. Den Leihwagen dürfen Sie so lange behalten, er kostet Sie nichts extra. Vielen Dank und bis später.']],
        items: [{ n: 3, q: 'Warum soll Herr Ilic die Werkstatt zurückrufen?', opts: ['Weil er den Leihwagen bis 16 Uhr zurückbringen muss.', 'Weil die Inspektion schon 410 Euro gekostet hat.', 'Weil eine zusätzliche Reparatur nur mit seinem Einverständnis gemacht wird.'], a: 2 }],
      },
      {
        audio: [['m1', 'Achtung an Gleis 3, eine Information zum Regionalexpress nach Hagenfeld, planmäßige Abfahrt 16 Uhr 42. Dieser Zug fährt heute wegen einer Störung nicht von Gleis 3, sondern von Gleis 7 ab, und zwar etwa fünfzehn Minuten später. Außerdem endet er heute bereits in Moorbach. Reisende nach Hagenfeld steigen dort bitte in den Ersatzbus um, der vor dem Bahnhof wartet. Fahrräder können im Bus allerdings nicht mitgenommen werden. Reisende mit Fahrrad nehmen deshalb bitte den nächsten Regionalexpress um 17 Uhr 42, der wieder ohne Umsteigen bis Hagenfeld fährt. Wir bitten um Entschuldigung.']],
        items: [{ n: 4, q: 'Was sollen Reisende tun, die mit dem Fahrrad nach Hagenfeld wollen?', opts: ['Auf eine spätere Verbindung warten.', 'In Moorbach mit dem Fahrrad in den Ersatzbus umsteigen.', 'Um 16 Uhr 42 von Gleis 7 abfahren.'], a: 0 }],
      },
    ]),
    part(2, [
      {
        audio: [['m1', 'Und jetzt der Verkehr. Die Autobahn 27 ist zwischen dem Kreuz Tannenberg und Seedorf nach einem Unfall mit einem Lastwagen in beiden Richtungen voll gesperrt. In Richtung Norden wird die Sperrung voraussichtlich gegen 15 Uhr aufgehoben. In Richtung Süden dauert es länger, weil dort die Fahrbahn gereinigt werden muss, vor 18 Uhr geht da nichts. Wer nach Süden unterwegs ist, sollte schon in Altkirchen abfahren und der Umleitung über die Bundesstraße 51 folgen. Für Fahrer in Richtung Norden lohnt sich diese Umleitung dagegen nicht, sie wären über die Bundesstraße nicht schneller. Bitte denken Sie im Stau an die Rettungsgasse.']],
        items: [{ n: 5, q: 'Was erfahren Autofahrer, die in Richtung Süden fahren?', opts: ['Sie sollten die Autobahn vor der gesperrten Stelle verlassen.', 'Ihre Strecke wird gegen 15 Uhr wieder freigegeben.', 'Über die Bundesstraße 51 kommen sie nicht schneller voran.'], a: 0 }],
      },
      {
        audio: [['f1', 'Unser Tipp für alle, die einen Ausbildungsplatz suchen: Am Samstag findet in der Stadthalle Werdau die Ausbildungsmesse „Start frei“ statt. Von 9 bis 16 Uhr stellen sich über sechzig Betriebe aus der Region vor, vom Handwerk bis zur Pflege. Der Eintritt ist frei, und anmelden muss man sich auch nicht. Eine Ausnahme gibt es allerdings: Wer seine Bewerbungsmappe prüfen lassen will, braucht einen Termin, und die werden nur bis Donnerstag online vergeben. Neu in diesem Jahr: Dolmetscher für Arabisch, Ukrainisch und Türkisch helfen bei den Gesprächen an den Ständen. Sie sind aber erst ab 13 Uhr da, vormittags leider noch nicht.']],
        items: [{ n: 6, q: 'Was sollte man tun, wenn man an den Ständen eine Übersetzung braucht?', opts: ['Bis Donnerstag online einen Termin buchen.', 'Gleich um 9 Uhr in die Stadthalle kommen.', 'Die Messe erst am Nachmittag besuchen.'], a: 2 }],
      },
      {
        audio: [['m1', 'Fit in den Herbst mit dem Sportstudio Vitalis am Marktplatz! Wer sich bis zum 30. September anmeldet, zahlt keine Aufnahmegebühr und spart damit 49 Euro. Der Monatsbeitrag liegt bei 29 Euro 90, wenn Sie einen Vertrag über zwei Jahre abschließen. Möchten Sie jeden Monat kündigen können, kostet es 39 Euro 90. Alle Kurse von Rückentraining bis Yoga sind im Preis enthalten, nur für die Sauna zahlen Sie 5 Euro pro Besuch dazu. Und ein Probetraining ist bei uns immer kostenlos, allerdings bitte mit Termin. Sportstudio Vitalis, täglich geöffnet von 6 bis 23 Uhr.']],
        items: [{ n: 7, q: 'Was gilt für Kunden, die sich nicht für lange Zeit binden wollen?', opts: ['Sie müssen die Aufnahmegebühr von 49 Euro bezahlen.', 'Sie bezahlen einen höheren Beitrag.', 'Sie dürfen die Kurse nur gegen 5 Euro besuchen.'], a: 1 }],
      },
      {
        audio: [['f1', 'Das Wetter für das Wochenende. Der Samstag beginnt im ganzen Land mit Nebel, der sich nur langsam auflöst. Danach scheint im Westen bei bis zu 14 Grad die Sonne. Im Osten bleibt es dagegen den ganzen Tag grau, und es kann leicht regnen. Am Sonntag ist es umgekehrt: Dann zieht von Westen her Regen auf, während es im Osten bis zum Abend trocken und freundlich bleibt. In der Nacht zum Montag kühlt es deutlich ab, im Bergland ist erster Frost möglich. Autofahrer sollten dort am Montagmorgen mit glatten Straßen rechnen, außerhalb der Berge besteht diese Gefahr noch nicht.']],
        items: [{ n: 8, q: 'Was sagt die Vorhersage für den Osten?', opts: ['Am Samstag scheint dort nach dem Nebel die Sonne.', 'Am Sonntag kann man dort tagsüber ohne Schirm unterwegs sein.', 'Am Montagmorgen sind dort überall die Straßen glatt.'], a: 1 }],
      },
      {
        audio: [['m1', 'Aus dem Rathaus Neustetten: Wegen des Feiertags am Donnerstag verschiebt sich in dieser Woche die Müllabfuhr. Die graue Restmülltonne wird nicht am Donnerstag, sondern erst am Freitag geleert, die Papiertonne statt am Freitag am Samstag. Die Biotonne ist nicht betroffen, sie wird wie gewohnt am Dienstag abgeholt. Bitte stellen Sie die Tonnen bis 6 Uhr morgens an die Straße. Der Wertstoffhof bleibt am Feiertag geschlossen und öffnet am Samstag ausnahmsweise schon um 8 Uhr statt um 9 Uhr. Alte Möbel werden dort allerdings nur angenommen, wenn man sie vorher telefonisch angemeldet hat.']],
        items: [{ n: 9, q: 'Was ist in dieser Woche anders als sonst?', opts: ['Die Biotonne wird einen Tag später geleert.', 'Das Altpapier wird am Wochenende abgeholt.', 'Der Wertstoffhof öffnet am Samstag eine Stunde später.'], a: 1 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Frau Marković', m1: 'Herr Lenz' },
        audio: [
          ['f1', 'Herr Lenz, haben Sie kurz Zeit? Mein Sohn kommt nach den Sommerferien in die Schule, und ich würde dann gern weniger arbeiten.'],
          ['m1', 'Hm, weniger arbeiten … Grundsätzlich bin ich nicht dagegen, Frau Marković. Wie haben Sie sich das denn vorgestellt?'],
          ['f1', 'Am liebsten wäre mir, wenn ich jeden Tag nur bis 14 Uhr …'],
          ['m1', 'Jeden Tag bis 14 Uhr, das wird schwierig. Nachmittags kommen die meisten Lieferungen, da brauche ich Sie im Lager. Wie wäre es, wenn Sie stattdessen den Freitag ganz freinehmen?'],
          ['f1', 'Ein freier Freitag hilft mir leider nicht, die Schule ist ja an allen Tagen schon um halb zwei aus. Aber Moment, meine Mutter könnte ihn zweimal pro Woche abholen.'],
          ['m1', 'Dann machen wir es so: Montags und mittwochs bleiben Sie bis 16 Uhr 30 wie bisher, und an den anderen drei Tagen gehen Sie um 13 Uhr.'],
          ['f1', 'Das würde passen. Ab wann ginge das denn?'],
          ['m1', 'Ich wollte erst sagen, ab August. Aber nein, im August sind zwei Kollegen im Urlaub. Also ab dem 1. September.'],
          ['f1', 'Die Schule fängt erst am 4. September an, das reicht mir. Muss ich einen Antrag stellen?'],
          ['m1', 'Ja, bitte schriftlich an die Personalabteilung, und zwar noch in dieser Woche. Ich unterschreibe ihn dann.'],
        ],
        items: [
          { n: 10, q: 'Ein freier Freitag würde Frau Marković nicht helfen, weil ihr Sohn jeden Tag früh aus der Schule kommt.', opts: RF, a: 0 },
          { n: 11, q: 'Worauf einigen sich die beiden?', opts: ['Frau Marković arbeitet jeden Tag nur bis 14 Uhr.', 'Frau Marković hat freitags frei und arbeitet sonst wie bisher.', 'Frau Marković geht an drei Tagen pro Woche früher nach Hause.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Frau Nowicka', m1: 'Berater' },
        audio: [
          ['f1', 'Guten Tag, Nowicka. Ich habe einen Termin zur Rentenberatung. Ich bin jetzt 61 und überlege, ob ich früher aufhören kann.'],
          ['m1', 'Guten Tag, nehmen Sie Platz. Regulär können Sie mit 67 in Rente gehen.'],
          ['f1', 'Mit 67 … so lange halte ich in der Pflege nicht durch. Eine Kollegin meinte, mit 63 geht es auch, wenn man …'],
          ['m1', 'Wenn man 35 Versicherungsjahre hat, ja. In Ihrem Konto stehen allerdings erst 31. Außerdem wäre Ihre Rente dann dauerhaft niedriger, bei Ihnen um etwa 14 Prozent.'],
          ['f1', 'Oh, das ist viel. Zählen denn die Jahre in Polen gar nicht mit? Dort habe ich sechs Jahre gearbeitet.'],
          ['m1', 'Doch, die zählen mit, sie sind nur noch nicht eingetragen. Dafür brauchen wir die Nachweise aus Polen.'],
          ['f1', 'Die Papiere habe ich zu Hause. Soll ich sie Ihnen mit der Post schicken?'],
          ['m1', 'Ja, das können Sie … nein, warten Sie, Originale gehen besser nicht mit der Post. Kommen Sie damit einfach vorbei, wir machen hier Kopien, und Sie nehmen alles wieder mit.'],
          ['f1', 'Gut. Und dann entscheide ich, ob ich mit 63 gehe?'],
          ['m1', 'Genau. Sie könnten auch bis 65 arbeiten, dann wäre der Abzug nur halb so groß. Aber das besprechen wir in Ruhe, wenn alles neu berechnet ist.'],
          ['f1', 'Einverstanden, vielen Dank.'],
        ],
        items: [
          { n: 12, q: 'Die Jahre, die Frau Nowicka im Ausland gearbeitet hat, werden für ihre Rente nicht berücksichtigt.', opts: RF, a: 1 },
          { n: 13, q: 'Was soll Frau Nowicka als Nächstes tun?', opts: ['Ihre Unterlagen persönlich ins Büro bringen.', 'Die Nachweise aus Polen mit der Post schicken.', 'Zu Hause Kopien von ihren Papieren machen.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Kundin', m1: 'Verkäufer' },
        audio: [
          ['f1', 'Guten Tag. Ich habe vor zehn Tagen bei Ihnen diesen Staubsauger gekauft, und jetzt geht er immer nach fünf Minuten aus.'],
          ['m1', 'Guten Tag. Das tut mir leid. Haben Sie den Kassenzettel dabei?'],
          ['f1', 'Ja, hier. Am liebsten hätte ich einfach mein Geld zurück.'],
          ['m1', 'Hm, Geld zurück … Das geht bei uns zwar innerhalb von vierzehn Tagen, aber nur, wenn das Gerät unbenutzt ist. Bei einem Defekt schicken wir es normalerweise zur Reparatur ein.'],
          ['f1', 'Und wie lange …'],
          ['m1', 'Ungefähr drei Wochen.'],
          ['f1', 'Drei Wochen ohne Staubsauger, mit zwei Kindern und einem Hund? Das geht wirklich nicht. Können Sie mir nicht ein neues Gerät geben?'],
          ['m1', 'Das gleiche Modell haben wir leider nicht mehr da, das kommt erst nächsten Monat wieder. Aber warten Sie mal, ich könnte Ihnen das Nachfolgemodell geben. Das kostet eigentlich 30 Euro mehr.'],
          ['f1', 'Zuzahlen möchte ich aber nicht.'],
          ['m1', 'Müssen Sie auch nicht. Den Unterschied übernehmen wir, weil das Gerät ja so schnell kaputtgegangen ist.'],
          ['f1', 'Dann nehme ich das. Habe ich darauf wieder zwei Jahre Garantie?'],
          ['m1', 'Nein, die Garantie läuft ab dem ersten Kauf weiter, also ab dem Datum auf Ihrem Kassenzettel.'],
          ['f1', 'Na gut, damit kann ich leben.'],
        ],
        items: [
          { n: 14, q: 'Die Kundin bekommt ihr Geld nicht zurück, obwohl der Kauf weniger als zwei Wochen her ist.', opts: RF, a: 0 },
          { n: 15, q: 'Wie wird das Problem gelöst?', opts: ['Der Staubsauger wird zur Reparatur eingeschickt.', 'Die Kundin nimmt ein neueres Gerät mit und bezahlt nichts dafür.', 'Die Kundin holt nächsten Monat das gleiche Modell ab.'], a: 1 },
        ],
      },
      {
        who: { m1: 'Deniz', f1: 'Katja' },
        audio: [
          ['m1', 'Katja, du weißt ja, ich ziehe Ende des Monats um. Könntest du mir vielleicht helfen?'],
          ['f1', 'Klar, Deniz. Wann genau?'],
          ['m1', 'Am Samstag, dem 28. Für den Tag habe ich den Transporter schon reserviert.'],
          ['f1', 'Am 28.? Oh nein, da bin ich auf der Hochzeit meiner Cousine. Geht es nicht am Sonntag?'],
          ['m1', 'Sonntag … eher nicht. Da darf man im neuen Haus keinen Lärm machen, und der Transporter wäre auch teurer.'],
          ['f1', 'Und am Freitag davor? Ich könnte ab …'],
          ['m1', 'Am Freitag muss ich bis 18 Uhr arbeiten. Obwohl, ich könnte fragen, ob ich früher gehen darf. Nein, warte, das klappt nicht, wir haben Inventur.'],
          ['f1', 'Dann machen wir es doch so: Ich komme am Freitagabend nach deiner Arbeit, und wir packen zusammen die Kartons. Das Tragen am Samstag müssen dann die anderen übernehmen.'],
          ['m1', 'Das wäre super, mit dem Packen bin ich nämlich noch gar nicht weit. Mein Bruder und zwei Kollegen kommen am Samstag sowieso.'],
          ['f1', 'Hast du denn genug Kartons?'],
          ['m1', 'Zwanzig habe ich, aber das reicht wohl nicht.'],
          ['f1', 'Ich habe noch ungefähr fünfzehn im Keller, die bringe ich mit. Kaufen musst du also keine.'],
          ['m1', 'Perfekt. Dann bestelle ich für Freitag Pizza.'],
        ],
        items: [
          { n: 16, q: 'Deniz verschiebt seinen Umzug, damit Katja beim Tragen helfen kann.', opts: RF, a: 1 },
          { n: 17, q: 'Was vereinbaren Katja und Deniz?', opts: ['Deniz geht am Freitag früher von der Arbeit weg.', 'Katja kauft noch fünfzehn Kartons für den Umzug.', 'Katja kommt am Abend vor dem Umzug zum Einpacken.'], a: 2 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 3,
        audio: [['f1', 'Viele bedauern mich, weil ich als Krankenschwester im Schichtdienst arbeite. Natürlich ist die Nachtschicht anstrengend, das will ich gar nicht schönreden. Aber wenn ich Frühschicht habe, bin ich um halb drei zu Hause und hole meine Töchter selbst von der Schule ab. Wir machen zusammen Hausaufgaben und gehen auf den Spielplatz. Meine Schwester arbeitet im Büro und kommt erst gegen sechs nach Hause. Sie erlebt von ihren Kindern unter der Woche viel weniger als ich.']],
        items: [],
      },
      {
        audio: [['m1', 'Ich bin Busfahrer und fahre seit zwölf Jahren in Schichten. An das frühe Aufstehen habe ich mich gewöhnt, und krank bin ich auch fast nie, das ist nicht das Problem. Unter der Woche klappt es mit der Familie sogar ganz gut. Aber mein Dienstplan nimmt keine Rücksicht auf Geburtstage oder Feiertage. Letztes Jahr habe ich an Weihnachten gearbeitet, und beim Fußballturnier meines Sohnes am Samstag war ich schon wieder nicht dabei. Das tut mir jedes Mal weh.']],
        items: [{ n: 18, q: '', opts: AF, a: 5 }],
      },
      {
        audio: [['f2', 'Mein Mann arbeitet nachts in der Fabrik, ich tagsüber im Supermarkt. Für die Kinder ist das gut, das gebe ich zu: Es ist immer jemand von uns zu Hause, und wir kommen ohne fremde Hilfe aus, obwohl die Großeltern weit weg wohnen. Aber wenn ich abends heimkomme, geht er gerade aus der Tür. Wir schreiben uns Zettel und reden fast nur noch am Telefon. Trennen wollen wir uns natürlich nicht, doch einen gemeinsamen Abend hatten wir zuletzt im Urlaub.']],
        items: [{ n: 19, q: '', opts: AF, a: 4 }],
      },
      {
        audio: [['m2', 'Bei uns in der Familie funktioniert der Schichtdienst erstaunlich gut. Meine Frau und ich planen jede Woche genau, und die Kinder kennen es nicht anders. Ja, manchmal verpasse ich ein Fest, aber das holen wir dann nach. Was mir wirklich Sorgen macht, ist mein Körper: Nach drei Nachtschichten kann ich tagelang nicht richtig schlafen, und mein Arzt sagt, mein Blutdruck ist zu hoch. Aufhören kommt trotzdem nicht in Frage, die Arbeit selbst mag ich nämlich, und eine andere Stelle suche ich nicht.']],
        items: [{ n: 20, q: '', opts: AF, a: 2 }],
      },
    ], {
      topic: 'Thema: Schichtarbeit und Familie',
      stmts: [
        'Unsere Beziehung ist an der Schichtarbeit kaputtgegangen.',
        'Ohne die Großeltern könnten wir Schichtarbeit und Kinder nicht verbinden.',
        'Die Schichten schaden weniger meiner Familie als meiner Gesundheit.',
        'Durch die Schichten erlebe ich mehr von meinen Kindern als andere Eltern.',
        'Wegen der Schichten haben wir als Paar kaum noch Zeit füreinander.',
        'Am meisten stört mich, dass ich an besonderen Tagen oft fehle.',
      ],
    }),
  ],
};
