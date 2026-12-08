import { part, RF, AF } from './fmt.js';

export default {
  id: 'h33', title: 'Variante 3', about: 'Paketdienst, Sprachschule, Arztpraxis, Bahnsteig · Museumsnacht, Pollenflug, Unfall auf der Bundesstraße, Möbelhaus, Hallenbad · Überstunden, Krankmeldung in der Schule, Umzug, Reklamation · Arbeiten bis zur Rente',
  parts: [
    part(1, [
      {
        audio: [['m1', 'Guten Tag, Frau Demir, hier ist der Paketdienst Blitzboten, mein Name ist Krause. Wir haben heute versucht, Ihnen ein Paket zuzustellen, aber leider war niemand da. Normalerweise geben wir Sendungen dann bei einem Nachbarn ab. Das geht bei diesem Paket allerdings nicht, weil der Absender eine Unterschrift von Ihnen persönlich verlangt. Wir kommen deshalb morgen noch einmal, und zwar zwischen 14 und 17 Uhr. Sollten Sie dann wieder nicht zu Hause sein, liegt das Paket ab Donnerstag in unserer Filiale in der Bahnhofstraße, außer am Samstag, da ist geschlossen. Bitte bringen Sie dorthin Ihren Ausweis mit. Auf Wiederhören.']],
        items: [{ n: 1, q: 'Was gilt für dieses Paket?', opts: ['Nur Frau Demir selbst darf es annehmen.', 'Es wird morgen bei einem Nachbarn abgegeben.', 'Es kann ab Donnerstag an jedem Tag in der Filiale abgeholt werden.'], a: 0 }],
      },
      {
        audio: [['f1', 'Hallo Herr Okafor, hier ist Meinert von der Sprachschule Lingua Nord. Sie wollten ja vom Vormittagskurs in den Abendkurs wechseln. Im Abendkurs am Montag und Mittwoch ist leider kein Platz mehr frei. Ich könnte Ihnen aber den Kurs am Dienstag und Donnerstag anbieten, der beginnt um 18 Uhr 30. Der Wechsel selbst kostet nichts. Allerdings arbeitet dieser Kurs mit einem anderen Buch, das müssten Sie sich für 24 Euro noch kaufen. Der Platz ist nur bis Freitag für Sie reserviert. Rufen Sie mich bitte bis dahin zurück, sonst geht er an jemanden von der Warteliste. Danke und tschüs.']],
        items: [{ n: 2, q: 'Was muss Herr Okafor bezahlen, wenn er den Kurs wechselt?', opts: ['Nur neues Lehrmaterial.', 'Eine Gebühr für den Wechsel.', '24 Euro für die Reservierung auf der Warteliste.'], a: 0 }],
      },
      {
        audio: [['m1', 'Guten Tag, Sie sind mit der Hausarztpraxis Doktor Lehnhardt verbunden. Vom 4. bis zum 15. August machen wir Urlaub. Die Vertretung übernimmt in dieser Zeit Frau Doktor Abel in der Gartenstraße 12, allerdings nur vormittags von 8 bis 12 Uhr. Rezepte für Medikamente, die Sie regelmäßig nehmen, können Sie dort ohne Termin abholen. Für alles andere vereinbaren Sie bitte vorher telefonisch einen Termin, und zwar unter der Nummer 4 4 7 1 9. Krankmeldungen werden von der Vertretung nicht verlängert, wenn Sie nicht persönlich in die Praxis kommen. In dringenden Fällen am Nachmittag wählen Sie bitte den ärztlichen Bereitschaftsdienst.']],
        items: [{ n: 3, q: 'Was bekommt man bei Frau Doktor Abel, ohne vorher anzurufen?', opts: ['Eine Verlängerung der Krankmeldung.', 'Ein Rezept für Tabletten, die man dauerhaft braucht.', 'Hilfe in dringenden Fällen am Nachmittag.'], a: 1 }],
      },
      {
        audio: [['f1', 'Verehrte Fahrgäste auf Gleis 3, bitte beachten Sie: Der Regionalexpress nach Felsbrück, planmäßige Abfahrt 16 Uhr 42, fährt heute wegen einer technischen Störung nicht von Gleis 3, sondern von Gleis 7 ab. Die Abfahrt verzögert sich um ungefähr 15 Minuten. Der Zug hält heute außerdem nicht in Mühlbach und Tannenried. Reisende zu diesen beiden Orten nehmen bitte die S-Bahn um 17 Uhr 10 von Gleis 2, in der Ihre Fahrkarten ebenfalls gelten. Der Aufzug zu Gleis 7 ist zurzeit leider defekt. Fahrgäste mit Kinderwagen oder Rollstuhl wenden sich bitte an das Personal am Informationsschalter.']],
        items: [{ n: 4, q: 'Was sollen Reisende tun, die nach Mühlbach möchten?', opts: ['An Gleis 7 in den Regionalexpress einsteigen.', 'Am Informationsschalter eine neue Fahrkarte kaufen.', 'Mit einem anderen Zug fahren, ohne zusätzlich zu bezahlen.'], a: 2 }],
      },
    ]),
    part(2, [
      {
        audio: [['m1', 'Unser Tipp fürs Wochenende: Am Samstag findet in Hallstedt wieder die Lange Nacht der Museen statt. Von 18 Uhr bis 1 Uhr nachts haben vierzehn Häuser geöffnet. Das Ticket kostet 12 Euro und gilt für alle Museen, Kinder unter 14 Jahren kommen umsonst hinein. Mit dem Ticket fahren Sie auch kostenlos mit den Sonderbussen zwischen den Museen, in den normalen Linienbussen gilt es allerdings nicht. Führungen gibt es zu jeder vollen Stunde. Nur für die Führung durch den Keller des Stadtmuseums muss man sich anmelden, weil dort höchstens zwanzig Personen mitgehen dürfen. Tickets bekommen Sie in allen Museen, aber nicht online.']],
        items: [{ n: 5, q: 'Was erfahren die Hörer über das Ticket?', opts: ['Man kann es nur vor Ort kaufen.', 'Es gilt in allen Bussen der Stadt.', 'Damit darf man ohne Anmeldung an der Führung durch den Keller teilnehmen.'], a: 0 }],
      },
      {
        audio: [['f1', 'Das Wetter mit dem Pollenflug. Heute bleibt es sonnig und trocken bei 22 Grad, dazu weht ein leichter Wind aus Osten. Für Allergiker ist das keine gute Nachricht: Birkenpollen fliegen heute sehr stark, vor allem auf dem Land. In der Stadt ist die Belastung morgens noch gering und steigt erst gegen Abend. Lüften Sie in der Stadt also am besten morgens, auf dem Land dagegen abends. Gräserpollen spielen noch keine Rolle, damit ist erst ab Mitte Mai zu rechnen. Morgen Nachmittag zieht Regen auf, dann wird die Luft sauberer. Am Donnerstag ist es allerdings schon wieder trocken, und die Pollen kommen zurück.']],
        items: [{ n: 6, q: 'Was wird Menschen mit Allergie geraten, die in der Stadt wohnen?', opts: ['Die Fenster in den frühen Stunden des Tages zu öffnen.', 'Erst gegen Abend zu lüften.', 'Bis Mitte Mai nicht aufs Land zu fahren.'], a: 0 }],
      },
      {
        audio: [['m1', 'Und jetzt der Verkehr. Auf der Bundesstraße 27 hat es zwischen Kirchheim und Waldau einen Unfall mit einem Lastwagen gegeben. In Richtung Waldau ist die Straße noch mindestens bis 9 Uhr gesperrt. Die Gegenrichtung ist seit ein paar Minuten wieder frei, dort stehen Sie aber noch auf etwa vier Kilometern im Stau. Wer nach Waldau muss, fährt am besten schon in Kirchheim ab und dann über Neuendorf. Das gilt allerdings nicht für Fahrzeuge, die höher als drei Meter sind, denn in Neuendorf gibt es eine niedrige Brücke. Deren Fahrer warten bitte auf dem Parkplatz Kirchheim, bis die Strecke freigegeben wird.']],
        items: [{ n: 7, q: 'Was sollen Fahrer von sehr hohen Fahrzeugen tun, die nach Waldau wollen?', opts: ['Die Umleitung über Neuendorf nehmen.', 'Auf der Bundesstraße weiterfahren, weil diese Richtung wieder frei ist.', 'Stehen bleiben, bis die Sperrung zu Ende ist.'], a: 2 }],
      },
      {
        audio: [['f1', 'Neu in der Marktstraße: das Möbelhaus Wohnglück! Zur Eröffnung bekommen Sie bis zum 30. September zwanzig Prozent Rabatt auf alle Sofas und Betten. Küchen sind von der Aktion ausgenommen, dafür planen wir Ihre Küche kostenlos bei Ihnen zu Hause. Ab einem Einkauf von 500 Euro liefern wir im Stadtgebiet gratis, sonst kostet die Lieferung 39 Euro. Den Aufbau berechnen wir immer extra. Und während Sie in Ruhe aussuchen, spielen Ihre Kinder in unserer betreuten Kinderecke, die ist allerdings nur freitags und samstags geöffnet. Wohnglück – montags bis samstags von 10 bis 19 Uhr.']],
        items: [{ n: 8, q: 'Was bietet das Möbelhaus an?', opts: ['Küchen sind bis Ende September zwanzig Prozent billiger.', 'Bei größeren Einkäufen werden die Möbel in der Stadt ohne Kosten gebracht.', 'Die Möbel werden bei jeder Lieferung gratis aufgebaut.'], a: 1 }],
      },
      {
        audio: [['m1', 'Aus der Region: Das Hallenbad in Sonnfeld öffnet nach der Renovierung nicht wie geplant am 1. Oktober, sondern erst am 15. Oktober wieder. Grund sind Probleme mit der neuen Heizung. Die Eintrittspreise bleiben für Erwachsene gleich, Kinder und Jugendliche zahlen künftig 2 Euro 50 statt 3 Euro. Neu ist auch, dass das Bad dienstags schon um 6 Uhr 30 aufmacht, an den anderen Tagen bleibt es bei 8 Uhr. Die Sauna ist allerdings noch nicht fertig, sie wird voraussichtlich erst im Dezember eröffnet. Schwimmkurse für Kinder können ab sofort im Rathaus gebucht werden, nicht mehr an der Kasse des Bades.']],
        items: [{ n: 9, q: 'Was ändert sich im Hallenbad?', opts: ['Erwachsene zahlen künftig weniger Eintritt.', 'Es öffnet an jedem Tag schon um 6 Uhr 30.', 'Für junge Besucher wird der Besuch günstiger.'], a: 2 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Katrin', m1: 'Tobias' },
        audio: [
          ['f1', 'Tobias, hast du kurz Zeit? Der Chef hat gefragt, wer diese Woche länger bleiben kann. Die Lieferung für die Firma Hartwig muss bis Freitag raus.'],
          ['m1', 'Schon wieder? Ich habe diesen Monat doch schon zwölf Überstunden. Na ja … wann denn?'],
          ['f1', 'Er hat Mittwoch und Donnerstag vorgeschlagen, jeweils zwei Stunden.'],
          ['m1', 'Mittwoch geht bei mir gar nicht, da ist Elternabend in der Schule meiner Tochter. Ich könnte dafür am Donnerstag drei Stunden …'],
          ['f1', 'Warte mal, am Donnerstag ist das Lager doch nur bis 18 Uhr offen. Mehr als zwei Stunden gehen da nicht.'],
          ['m1', 'Stimmt. Hm, dann komme ich lieber am Freitag schon um sechs statt um acht, bevor der Lastwagen kommt.'],
          ['f1', 'Am Freitagmorgen? Das wäre sogar besser, da bin ich auch da. Dann machen wir am Donnerstag gar nichts?'],
          ['m1', 'Doch, am Donnerstag bleibe ich eine Stunde, mehr schaffe ich nicht. Und am Freitag früh dann die zwei.'],
          ['f1', 'Gut, das sage ich ihm so. Willst du die Stunden eigentlich ausbezahlt bekommen?'],
          ['m1', 'Nein. Einen Zuschlag gibt es ja erst ab der zwanzigsten Stunde, das lohnt sich für mich nicht. Ich nehme mir lieber im Juli einen Tag frei.'],
          ['f1', 'Verstehe. Ich lasse mir meine diesmal auszahlen, wir wollen ja im Sommer verreisen.'],
        ],
        items: [
          { n: 10, q: 'Tobias arbeitet in dieser Woche an zwei Tagen länger als normal.', opts: RF, a: 0 },
          { n: 11, q: 'Was möchte Tobias für seine Überstunden haben?', opts: ['Geld mit Zuschlag ab der zwanzigsten Stunde.', 'Dass sie ihm wie bei Katrin ausbezahlt werden.', 'Dafür später einmal nicht arbeiten müssen.'], a: 2 },
        ],
      },
      {
        who: { m1: 'Herr Yilmaz', f1: 'Sekretärin' },
        audio: [
          ['m1', 'Guten Morgen, Yilmaz hier. Ich möchte meinen Sohn Emre aus der 6 b krankmelden. Er hat seit gestern Abend Fieber.'],
          ['f1', 'Guten Morgen, Herr Yilmaz. Wissen Sie schon, wie lange er …'],
          ['m1', 'Na ja, heute und morgen bestimmt. Am Donnerstag schreibt er eigentlich Mathe, da wollte er unbedingt wieder hin.'],
          ['f1', 'Mit Fieber sollte er lieber noch zu Hause bleiben. Die Arbeit kann er nachschreiben.'],
          ['m1', 'Na gut, dann bleibt er bis Donnerstag daheim. Braucht er dafür ein Attest vom Arzt?'],
          ['f1', 'Normalerweise reicht bis zu drei Tagen eine Entschuldigung von den Eltern. Das gilt allerdings nicht, wenn an einem der Tage eine Klassenarbeit geschrieben wird. Dann brauchen wir ein Attest.'],
          ['m1', 'Ach so. Dann gehe ich heute Nachmittag mit ihm zum Arzt. Soll ich Ihnen das Attest mailen?'],
          ['f1', 'Ein Foto per E-Mail genügt. Das Original gibt er aber bitte bei seiner Klassenlehrerin ab, sobald er wieder da ist.'],
          ['m1', 'Gut. Und die Hausaufgaben? Könnte die Lehrerin die schicken?'],
          ['f1', 'Die stehen auf der Lernplattform … ach nein, die 6 b benutzt die ja noch nicht. Fragen Sie am besten einen Mitschüler.'],
          ['m1', 'Dann soll Emre seinem Freund Jonas schreiben.'],
          ['f1', 'Prima. Ich trage Emre bis Donnerstag ein. Falls er länger fehlt, melden Sie sich bitte noch einmal.'],
        ],
        items: [
          { n: 12, q: 'Für Emres Fehlen genügt der Schule diesmal ein Schreiben der Eltern.', opts: RF, a: 1 },
          { n: 13, q: 'Wie erfährt Emre, welche Hausaufgaben er machen muss?', opts: ['Über die Lernplattform der Schule.', 'Die Klassenlehrerin schickt sie per E-Mail.', 'Von einem Kind aus seiner Klasse.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Lena', m1: 'Karim' },
        audio: [
          ['f1', 'Karim, ich ziehe ja Ende des Monats um. Könntest du mir am Samstag, dem 28. Juni, helfen?'],
          ['m1', 'Samstag … hm, da arbeite ich bis 14 Uhr. Danach könnte ich kommen.'],
          ['f1', 'Das ist ein bisschen spät. Den Transporter habe ich nämlich nur von 8 bis 16 Uhr gemietet.'],
          ['m1', 'Kannst du den nicht einfach länger …'],
          ['f1', 'Habe ich schon gefragt. Ab 16 Uhr ist er vergeben, und sonntags vermieten die gar nicht.'],
          ['m1', 'Und wenn wir schon am Freitagabend die Kartons rüberfahren, mit meinem Auto? Dann bleiben für Samstag nur die Möbel.'],
          ['f1', 'Gute Idee! Obwohl … am Freitag bekomme ich den Schlüssel erst um 19 Uhr vom Vermieter.'],
          ['m1', 'Macht nichts, ich habe sowieso erst ab halb acht Zeit.'],
          ['f1', 'Super. Und die Möbel am Samstag? Mein Bruder kommt morgens, aber den Schrank schaffen wir zu zweit nicht in den dritten Stock.'],
          ['m1', 'Dann lasst den Schrank bis zum Schluss im Transporter. Ich komme direkt von der Arbeit, gegen halb drei bin ich da.'],
          ['f1', 'Dann haben wir noch anderthalb Stunden, das reicht. Soll ich für alle etwas kochen?'],
          ['m1', 'Nein, nein. Lade mich lieber mal zum Essen ein, wenn alles fertig eingerichtet ist.'],
          ['f1', 'Versprochen!'],
        ],
        items: [
          { n: 14, q: 'Der Schrank wird erst am Samstagnachmittag in die neue Wohnung getragen.', opts: RF, a: 0 },
          { n: 15, q: 'Was passiert am Freitagabend?', opts: ['Lena holt den Transporter ab.', 'Die beiden bringen Kisten in die neue Wohnung.', 'Lena kocht zum Dank für Karim.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Frau Novak', m1: 'Verkäufer' },
        audio: [
          ['f1', 'Guten Tag. Ich habe vor drei Wochen bei Ihnen diesen Staubsauger gekauft, und jetzt geht er nicht mehr an.'],
          ['m1', 'Das tut mir leid. Haben Sie den Kassenbon dabei?'],
          ['f1', 'Ja, hier. Ich hätte am liebsten mein Geld zurück.'],
          ['m1', 'Hm, Geld zurück gibt es bei uns nur in den ersten vierzehn Tagen. Danach können wir das Gerät reparieren lassen oder …'],
          ['f1', 'Reparieren? Wie lange dauert das denn?'],
          ['m1', 'Ungefähr zwei Wochen, wir müssen es einschicken.'],
          ['f1', 'Zwei Wochen ohne Staubsauger, mit zwei Katzen – das geht nicht. Bekomme ich so lange ein Leihgerät?'],
          ['m1', 'Leider nein, Leihgeräte haben wir nur für Waschmaschinen. Aber warten Sie … ich sehe gerade, das gleiche Modell ist noch im Lager. Ich könnte es Ihnen sofort umtauschen.'],
          ['f1', 'Ach, das wäre gut. Obwohl – wenn das Modell so schnell kaputtgeht … Gibt es ein besseres?'],
          ['m1', 'Den Silento 5 hier. Der kostet allerdings 40 Euro mehr, den Unterschied müssten Sie bezahlen.'],
          ['f1', 'Hm. Nein, eigentlich war ich bis jetzt ja zufrieden. Ich nehme doch wieder den gleichen.'],
          ['m1', 'Gern. Die Garantie von zwei Jahren beginnt dann aber nicht neu, sie läuft ab dem ersten Kaufdatum weiter.'],
          ['f1', 'In Ordnung. Muss ich den Karton vom alten noch bringen?'],
          ['m1', 'Nein, das ist nicht nötig.'],
        ],
        items: [
          { n: 16, q: 'Frau Novak könnte nach den Regeln des Geschäfts ihr Geld zurückbekommen.', opts: RF, a: 1 },
          { n: 17, q: 'Wie wird das Problem gelöst?', opts: ['Das Gerät wird eingeschickt und repariert.', 'Frau Novak geht mit einem neuen Gerät derselben Art nach Hause.', 'Frau Novak zahlt 40 Euro dazu und nimmt ein besseres Modell.'], a: 1 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 5,
        audio: [['f1', 'Ich bin 61 und arbeite als Erzieherin. Viele Kolleginnen sagen: Hauptsache, bald ist Schluss. Ich sehe das anders. Natürlich merke ich, dass mir der Lärm und das viele Heben schwerer fallen als früher. Aber ganz zu Hause bleiben möchte ich auch noch nicht. Ich fände es gut, wenn man ab sechzig einfach auf drei Tage pro Woche gehen könnte, ohne große Nachteile bei der Rente. So etwas gibt es bei uns leider nicht, da heißt es: entweder ganz oder gar nicht.']],
        items: [],
      },
      {
        audio: [['m1', 'Ich bin Schreiner und habe eine kleine Werkstatt. Mit 66 könnte ich eigentlich aufhören, meine Frau wünscht sich das auch. Ja, der Rücken tut manchmal weh, und Geld hätten wir genug. Aber was soll ich den ganzen Tag zu Hause? Wenn ich einen Tisch baue und der Kunde sich freut, bin ich glücklich. Solange ich gesund bleibe, mache ich weiter. Einen Platz nehme ich damit niemandem weg, im Gegenteil: Ich finde ja nicht einmal einen Lehrling.']],
        items: [{ n: 18, q: '', opts: AF, a: 1 }],
      },
      {
        audio: [['f2', 'Ich habe lange nur halbtags gearbeitet, wegen der Kinder, und später habe ich meine Mutter gepflegt. Jetzt bin ich 63 und sitze im Supermarkt an der Kasse. Die Arbeit ist in Ordnung, die Kolleginnen sind nett, aber ehrlich gesagt würde ich lieber heute als morgen aufhören. Nur habe ich mir ausrechnen lassen, was ich später bekomme: knapp 800 Euro. Davon kann ich nicht einmal Miete und Essen bezahlen. Also bleibe ich, solange es geht, mindestens bis 67.']],
        items: [{ n: 19, q: '', opts: AF, a: 2 }],
      },
      {
        audio: [['m2', 'Ich arbeite seit dreißig Jahren im Schichtdienst in einer Fabrik. Mein Chef sagt, erfahrene Leute wie mich braucht er noch lange, und das freut mich natürlich. Aber ich habe gesehen, wie Kollegen kurz nach dem letzten Arbeitstag krank geworden sind. Das will ich nicht. Mit 63 ist für mich Schluss, das steht fest. Ich weiß, dass mir dann jeden Monat etwa 150 Euro fehlen. Aber meine Frau und ich brauchen nicht viel, und die Zeit mit den Enkeln ist mir wichtiger.']],
        items: [{ n: 20, q: '', opts: AF, a: 4 }],
      },
    ], {
      topic: 'Thema: Arbeiten bis zur Rente',
      stmts: [
        'Wer körperlich schwer arbeitet, sollte früher in Rente gehen dürfen als andere.',
        'Ich arbeite über das Rentenalter hinaus, weil mir mein Beruf Freude macht.',
        'Ich muss länger arbeiten, weil meine Rente sonst nicht zum Leben reicht.',
        'Ältere sollten rechtzeitig aufhören, damit junge Leute eine Stelle finden.',
        'Ich höre früher auf, auch wenn ich dann weniger Geld bekomme.',
        'Im Alter sollte man weniger Stunden arbeiten können, statt ganz aufzuhören.',
      ],
    }),
  ],
};
