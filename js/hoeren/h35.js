import { part, RF, AF } from './fmt.js';

export default {
  id: 'h35', title: 'Variante 5', about: 'Straßenbahn, Optiker, Fahrschule, Bürgeramt · Brückensperrung, Müllabfuhr, Sportstudio, Flohmarkt, Nebel · Eingewöhnung, Zahnschmerzen, Schichttausch, Computerkurs · Ehrenamt',
  parts: [
    part(1, [
      {
        audio: [['m1', 'Sehr geehrte Fahrgäste, bitte beachten Sie: Wegen eines Unfalls am Marktplatz kann die Linie 6 heute nicht wie gewohnt bis zur Endhaltestelle Waldfriedhof fahren. Diese Bahn endet schon am Theater. Von dort bringt Sie ein Ersatzbus weiter, allerdings nur bis zum Krankenhaus. Fahrgäste zum Waldfriedhof steigen bitte nicht in den Bus, sondern nehmen am Theater die Bahn der Linie 9. Die fährt über die Nordbrücke und hält ebenfalls am Waldfriedhof. Der Ersatzbus fährt alle zehn Minuten, die Linie 9 nur alle zwanzig. Ihre Fahrkarten gelten selbstverständlich auch in den Bussen. Wir bitten um Entschuldigung.']],
        items: [{ n: 1, q: 'Was sollen Fahrgäste tun, die zum Waldfriedhof möchten?', opts: ['Am Theater in den Ersatzbus steigen.', 'Unterwegs in eine andere Straßenbahn wechseln.', 'Mit der Linie 6 bis zum Krankenhaus fahren.'], a: 1 }],
      },
      {
        audio: [['f1', 'Guten Tag, Herr Demir, hier ist Optik Lindner, Frau Brandes am Apparat. Ihre neue Brille ist fertig, also eigentlich. Beim Einsetzen haben wir gemerkt, dass das linke Glas einen kleinen Kratzer hat. Das haben wir natürlich sofort neu bestellt, es kommt voraussichtlich am Donnerstag. Abholen können Sie die Brille dann ab Freitag und nicht schon am Mittwoch, wie besprochen. Die Sonnenbrille, die Sie dazu bestellt haben, liegt dagegen schon bereit, die könnten Sie jederzeit mitnehmen. Bezahlen müssen Sie erst, wenn alles komplett ist. Wir haben bis 18 Uhr 30 geöffnet, samstags allerdings nur bis 13 Uhr. Auf Wiederhören.']],
        items: [{ n: 2, q: 'Was ist für Herrn Demir schon jetzt möglich?', opts: ['Die neue Brille am Mittwoch abholen.', 'Die Brille mit dem neuen Glas am Donnerstag abholen.', 'Einen Teil seiner Bestellung im Geschäft holen.'], a: 2 }],
      },
      {
        audio: [['m1', 'Hallo Frau Okafor, hier ist Thomas Reuter von der Fahrschule Reuter. Es geht um Ihre theoretische Prüfung. Der Termin am 12. Mai bleibt, die Uhrzeit hat sich aber geändert: nicht um 10 Uhr, sondern schon um 8 Uhr 15. Bitte seien Sie eine Viertelstunde vorher da. Mitbringen müssen Sie nur Ihren Ausweis, die Gebühr haben Sie ja schon überwiesen. Den Sehtest brauchen Sie nicht mehr dabeizuhaben, der liegt uns vor. Und noch etwas: Die Fahrstunde am Nachmittag findet trotzdem statt, außer Sie sagen bis morgen Abend ab. Danach müsste ich sie Ihnen leider berechnen. Tschüs!']],
        items: [{ n: 3, q: 'Was soll Frau Okafor tun, wenn sie die Fahrstunde nach der Prüfung nicht nehmen möchte?', opts: ['Herrn Reuter spätestens am nächsten Abend informieren.', 'Die Gebühr für die Fahrstunde vorher überweisen.', 'Ihren Sehtest und den Ausweis zur Prüfung mitbringen.'], a: 0 }],
      },
      {
        audio: [['f1', 'Liebe Besucherinnen und Besucher, eine Information zu den Wartezeiten. Wegen einer Störung im Computersystem können heute keine Reisepässe und Personalausweise beantragt werden. Fertige Ausweise können Sie dagegen wie gewohnt an Schalter 3 abholen, dafür brauchen Sie keine Wartenummer. Ummeldungen nach einem Umzug werden weiter bearbeitet, allerdings nur für Besucher, die einen Termin gebucht haben. Alle anderen bitten wir, morgen wiederzukommen oder die Ummeldung online zu erledigen. Wer heute vergeblich gekommen ist, bekommt an der Information einen neuen Termin noch in dieser Woche. Wir bitten um Ihr Verständnis und entschuldigen uns für die Umstände.']],
        items: [{ n: 4, q: 'Wer wird heute im Bürgeramt noch bedient?', opts: ['Wer ohne Termin seine neue Adresse anmelden will.', 'Wer ein fertiges Dokument mitnehmen möchte.', 'Wer einen Reisepass beantragen möchte.'], a: 1 }],
      },
    ]),
    part(2, [
      {
        audio: [['m1', 'Und jetzt der Verkehr in der Region. Die Kanalbrücke in Hafenstadt wird ab Montag saniert und ist für Autos drei Wochen lang in beiden Richtungen gesperrt. Die Umleitung führt über die Ringstraße; rechnen Sie dort vor allem morgens mit längeren Wartezeiten. Die Buslinien 14 und 22 fahren ebenfalls die Umleitung, die Haltestelle Kanalufer entfällt in dieser Zeit. Fußgänger und Radfahrer können die Brücke weiter benutzen, allerdings nur auf der östlichen Seite, und Radfahrer müssen absteigen und schieben. In der letzten Woche, wenn der neue Asphalt kommt, ist die Brücke dann für alle gesperrt, auch nachts.']],
        items: [{ n: 5, q: 'Was gilt für Radfahrer in den ersten beiden Wochen?', opts: ['Sie müssen die Umleitung über die Ringstraße nehmen.', 'Sie kommen hinüber, dürfen dabei aber nicht fahren.', 'Sie können die Brücke nur nachts benutzen.'], a: 1 }],
      },
      {
        audio: [['f1', 'Aus der Region: Wegen des Feiertags am Donnerstag verschiebt sich in Neustadt die Müllabfuhr. Die Restmülltonnen werden in dieser Woche nicht am Donnerstag, sondern erst am Freitag geleert, die Biotonnen statt am Freitag am Samstag. Das gilt allerdings nicht für die Altstadt: Dort werden beide Tonnen wegen des Stadtfestes schon am Mittwoch geleert, und zwar ab 6 Uhr früh. Die Papiertonnen sind von der Änderung nicht betroffen. Bitte stellen Sie Ihre Tonnen am Abend vorher an die Straße. Sperrmüll wird in dieser Woche gar nicht abgeholt; bereits vereinbarte Termine werden auf die nächste Woche verschoben.']],
        items: [{ n: 6, q: 'Was erfahren die Bewohner der Altstadt?', opts: ['Ihr Restmüll wird erst am Freitag abgeholt.', 'Bei ihnen kommt die Müllabfuhr diesmal früher als sonst.', 'Ihr Sperrmüll wird diese Woche am Mittwoch abgeholt.'], a: 1 }],
      },
      {
        audio: [['m1', 'Fit in den Herbst mit dem Sportstudio Vital am Stadtpark! Wer sich bis zum 31. Oktober anmeldet, trainiert die ersten zwei Monate für 15 Euro statt 29 Euro im Monat. Die Anmeldegebühr von 40 Euro schenken wir Ihnen, allerdings nur, wenn Sie einen Vertrag über mindestens zwölf Monate abschließen. Alle Kurse, von Rückentraining bis Yoga, sind im Preis enthalten, nur für die Sauna zahlen Sie 5 Euro extra pro Besuch. Sie möchten uns erst kennenlernen? Dann kommen Sie zum Probetraining, jeden Samstag ab 10 Uhr, ohne Anmeldung und kostenlos. Sportstudio Vital – wir bewegen Sie.']],
        items: [{ n: 7, q: 'Wann muss man die Anmeldegebühr nicht bezahlen?', opts: ['Wenn man sich für ein Jahr oder länger bindet.', 'Wenn man samstags zum Probetraining kommt.', 'Wenn man nur die Kurse und nicht die Sauna benutzt.'], a: 0 }],
      },
      {
        audio: [['f1', 'Unser Tipp fürs Wochenende: Im Bürgerpark Lindenau findet am Sonntag der große Familienflohmarkt statt. Von 9 bis 16 Uhr können Sie Kinderkleidung, Spielzeug und Bücher kaufen. Wer selbst verkaufen möchte, braucht einen Standplatz. Die sind im Internet leider schon ausgebucht, aber am Sonntagmorgen werden ab 7 Uhr noch einige Restplätze direkt am Eingang vergeben, für 8 Euro. Tische bringen Sie bitte selbst mit. Der Eintritt für Besucher ist frei. Bei Regen fällt der Flohmarkt nicht aus, sondern zieht in die Sporthalle nebenan um. Dort ist dann allerdings nur Platz für die Verkäufer, die online gebucht haben.']],
        items: [{ n: 8, q: 'Was erfährt man über Verkäufer, die nicht im Internet gebucht haben?', opts: ['Sie können sich jetzt noch online anmelden.', 'Sie bekommen am Eingang für 8 Euro einen Platz mit Tisch.', 'Bei schlechtem Wetter können sie nicht mitmachen.'], a: 2 }],
      },
      {
        audio: [['m1', 'Das Wetter für unser Sendegebiet. Heute Vormittag hält sich in den Tälern noch dichter Nebel, mit Sichtweiten unter 50 Metern. Gegen Mittag löst er sich auf, und es wird freundlich bei bis zu 14 Grad. Die Sonne zeigt sich allerdings nur im Flachland; im Bergland bleibt es den ganzen Tag grau und mit 8 Grad deutlich kühler. In der Nacht sinken die Temperaturen auf 2 Grad, auf Brücken kann es glatt werden. Morgen ziehen von Westen Wolken auf, es bleibt aber bis zum Abend trocken. Erst am Donnerstag müssen Sie mit Regen rechnen, dann wird es mit 16 Grad auch wieder milder.']],
        items: [{ n: 9, q: 'Was sagt der Wetterbericht über morgen?', opts: ['Tagsüber braucht man keinen Schirm.', 'Es gibt Regen, und es wird milder.', 'Im Bergland zeigt sich die Sonne.'], a: 0 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Frau Yilmaz', m1: 'Herr Kramer' },
        audio: [
          ['f1', 'Guten Morgen, Herr Kramer. Wie geht es denn jetzt mit Emils Eingewöhnung weiter?'],
          ['m1', 'Guten Morgen, Frau Yilmaz. Die ersten drei Tage waren Sie ja immer mit im Raum. Ich würde vorschlagen, dass Sie morgen einmal für eine halbe Stunde rausgehen.'],
          ['f1', 'Schon morgen? Ich weiß nicht … Er hängt noch so an mir. Könnten wir nicht bis Montag warten?'],
          ['m1', 'Aber übers Wochenende vergessen die Kleinen oft wieder viel. Und Emil spielt doch schon ganz –'],
          ['f1', 'Ja, schon. Aber eine halbe Stunde, das ist lang.'],
          ['m1', 'Hm. Na gut, dann machen wir es anders: Morgen gehen Sie nur zehn Minuten raus, und zwar erst nach dem Frühstück, wenn er beschäftigt ist.'],
          ['f1', 'Zehn Minuten, das schaffe ich. Soll ich mich leise rausschleichen, damit er nicht weint?'],
          ['m1', 'Nein, bitte nicht. Verabschieden Sie sich kurz und gehen Sie dann wirklich. Sonst lässt er Sie später gar nicht mehr aus den Augen.'],
          ['f1', 'Gut. Und wo warte ich? Im Flur?'],
          ['m1', 'Lieber oben im Elternzimmer, da sieht er Sie nicht durch die Glastür. Ich hole Sie, falls er sich nicht beruhigt.'],
          ['f1', 'In Ordnung. Ach so, am Freitag kann ich übrigens nicht, da bringt ihn sein Vater.'],
          ['m1', 'Kein Problem. Dann bleibt der Papa am Freitag aber bitte die ganze Zeit dabei.'],
        ],
        items: [
          { n: 10, q: 'Morgen bleibt Emil zum ersten Mal eine halbe Stunde ohne seine Mutter in der Gruppe.', opts: RF, a: 1 },
          { n: 11, q: 'Wo soll Frau Yilmaz morgen warten?', opts: ['Im Flur vor der Glastür.', 'Im Gruppenraum beim Frühstück.', 'In einem Zimmer weiter oben im Haus.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Frau Lang', m1: 'Herr Popescu' },
        audio: [
          ['f1', 'Zahnarztpraxis Doktor Wiegand, Lang, guten Morgen.'],
          ['m1', 'Guten Morgen, Popescu hier. Ich habe seit gestern Abend starke Zahnschmerzen, hinten rechts. Kann ich heute noch kommen?'],
          ['f1', 'Oh je. Heute ist es leider sehr voll … Moment. Ich könnte Ihnen morgen um 8 Uhr etwas anbieten.'],
          ['m1', 'Morgen erst? Ich habe die ganze Nacht nicht geschlafen, und die Tabletten helfen kaum noch.'],
          ['f1', 'Verstehe. Ist die Wange denn geschwollen?'],
          ['m1', 'Ja, ein bisschen, seit heute früh.'],
          ['f1', 'Dann sollten Sie wirklich nicht warten. Kommen Sie um 11 Uhr 30 in die Schmerzsprechstunde – ach nein, Entschuldigung, die fällt heute aus, der Doktor ist ab elf auf einer Fortbildung.'],
          ['m1', 'Und jetzt?'],
          ['f1', 'Warten Sie … Um 10 Uhr 15 hat gerade jemand abgesagt. Schaffen Sie das?'],
          ['m1', 'Das ist in vierzig Minuten. Ja, ich nehme ein Taxi, selbst fahren möchte ich so nicht.'],
          ['f1', 'Gut. Bringen Sie bitte Ihre Versichertenkarte mit. Und nehmen Sie bis dahin keine Tablette mehr, außer es geht gar nicht anders. Dann sagen Sie dem Doktor bitte genau, was Sie genommen haben.'],
          ['m1', 'Mache ich. Muss ich lange warten?'],
          ['f1', 'Mit Termin kaum. Röntgen müssen wir aber wahrscheinlich, planen Sie also ungefähr eine Stunde ein.'],
          ['m1', 'In Ordnung, vielen Dank. Bis gleich.'],
        ],
        items: [
          { n: 12, q: 'Herr Popescu wird heute in der Schmerzsprechstunde behandelt.', opts: RF, a: 1 },
          { n: 13, q: 'Was soll Herr Popescu bis zu seinem Termin beachten?', opts: ['Er soll noch eine Tablette nehmen, bevor er ins Taxi steigt.', 'Er soll möglichst auf weitere Medikamente verzichten.', 'Er soll eine Stunde vor dem Termin in der Praxis sein.'], a: 1 },
        ],
      },
      {
        who: { m1: 'Oleg', f1: 'Dana' },
        audio: [
          ['m1', 'Dana, hast du kurz Zeit? Ich brauche deine Hilfe. Kannst du am Samstag meine Frühschicht übernehmen? Meine Schwester zieht um.'],
          ['f1', 'Samstag … eigentlich wollte ich da – nein, warte, das Konzert ist ja erst am Abend. Frühschicht ginge. Aber was bekomme ich dafür?'],
          ['m1', 'Ich könnte deine Spätschicht am Dienstag nehmen.'],
          ['f1', 'Dienstag hilft mir nicht, da habe ich sowieso nichts vor. Aber am Donnerstag habe ich um vier einen Termin bei der Bank, da müsste ich früher gehen.'],
          ['m1', 'Donnerstagnachmittag bin ich selbst eingeteilt, also … das geht nicht, ich kann ja nicht für zwei arbeiten.'],
          ['f1', 'Stimmt. Hm. Dann nimm meine Frühschicht am Montag danach. So habe ich nach dem Samstag wenigstens zwei Tage frei.'],
          ['m1', 'Montag früh, einverstanden. Soll ich das Frau Berger sagen?'],
          ['f1', 'Das müssen wir zusammen machen. Sie will, dass jeder Tausch von beiden unterschrieben wird, und zwar bis Mittwoch. Sonst gilt der alte Plan.'],
          ['m1', 'Dann gehen wir gleich nach der Pause zu ihr.'],
          ['f1', 'Nach der Pause kann ich nicht, da kommt ein Kunde. Um zwei?'],
          ['m1', 'Um zwei ist sie in der Besprechung, glaube ich. Aber danach, so gegen drei, müsste sie im Büro sein.'],
          ['f1', 'Gut, um drei vor ihrem Büro.'],
        ],
        items: [
          { n: 14, q: 'Der Tausch wird nur gültig, wenn Oleg und Dana ihn beide rechtzeitig bei Frau Berger unterschreiben.', opts: RF, a: 0 },
          { n: 15, q: 'Welche Schicht übernimmt Oleg für Dana?', opts: ['Die am Morgen zu Beginn der folgenden Woche.', 'Die Spätschicht am Dienstag.', 'Die Schicht am Donnerstagnachmittag.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Frau Seidel', m1: 'Herr Haddad' },
        audio: [
          ['f1', 'Volkshochschule Bergheim, Seidel, guten Tag.'],
          ['m1', 'Guten Tag, Haddad. Ich möchte mich für den Computerkurs für Anfänger anmelden, den am Dienstagabend.'],
          ['f1', 'Der Dienstagskurs ist leider voll, da gibt es nur noch die Warteliste. Aber der gleiche Kurs läuft auch am Samstagvormittag, von 9 bis 12 Uhr.'],
          ['m1', 'Samstags arbeite ich, jede zweite Woche jedenfalls. Hm … Gibt es sonst nichts?'],
          ['f1', 'Doch, donnerstags von 18 Uhr bis 20 Uhr 30. Der fängt aber erst am 6. November an, also drei Wochen später.'],
          ['m1', 'Das macht nichts. Was kostet der?'],
          ['f1', '96 Euro für acht Abende. Mit dem Stadtpass zahlen Sie die Hälfte.'],
          ['m1', 'Den habe ich, ja. Dann nehme ich – nein, warten Sie. Könnten Sie mich zusätzlich auf die Warteliste setzen? Der Dienstagskurs ist näher an meiner Wohnung.'],
          ['f1', 'Beides geht nicht, Herr Haddad. Wenn Sie den Donnerstag fest buchen, kann ich Sie nicht gleichzeitig auf die Warteliste setzen.'],
          ['m1', 'Dann fest den Donnerstag. Sicher ist sicher.'],
          ['f1', 'Gut. Die Anmeldung schicke ich Ihnen mit der Post. Eine Kopie vom Stadtpass müssen Sie mir aber zurückschicken, sonst wird der volle Preis abgebucht.'],
          ['m1', 'Kann ich die Kopie auch vorbeibringen?'],
          ['f1', 'Natürlich, wir sind täglich bis 17 Uhr da.'],
        ],
        items: [
          { n: 16, q: 'Herr Haddad bezahlt für den Kurs 48 Euro, wenn die Volkshochschule eine Kopie seines Stadtpasses bekommt.', opts: RF, a: 0 },
          { n: 17, q: 'Wofür entscheidet sich Herr Haddad am Ende?', opts: ['Für einen Platz auf der Warteliste am Dienstag.', 'Für den Kurs am Samstagvormittag.', 'Für den Kurs, der später im Herbst beginnt.'], a: 2 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 5,
        audio: [['f1', 'Als ich vor vier Jahren hierhergezogen bin, kannte ich niemanden. Eine Nachbarin hat mich dann zur Tafel mitgenommen, wo Lebensmittel verteilt werden. Klar, die Arbeit ist anstrengend, wir schleppen Kisten, und samstags um sieben aufzustehen macht keinen Spaß. Aber dort arbeiten eine pensionierte Richterin, ein Student aus Ghana und ein Busfahrer nebeneinander. Solche Leute wären mir in meinem Büro nie begegnet. Zwei von ihnen sind heute enge Freunde von mir. Schon deshalb bleibe ich dabei.']],
        items: [],
      },
      {
        audio: [['m1', 'Ich trainiere seit sechs Jahren eine Jugendmannschaft im Fußballverein. Ja, es kostet viele Abende, und Geld gibt es dafür keins, aber das stört mich nicht. Was ich dort gelernt habe, ist viel mehr wert: vor einer Gruppe sprechen, Streit schlichten, mit schwierigen Eltern reden. Als ich mich letztes Jahr in meiner Firma als Teamleiter beworben habe, konnte ich genau das zeigen. Mein Chef meinte später, das habe den Ausschlag gegeben. Ohne den Verein hätte ich die Stelle heute nicht.']],
        items: [{ n: 18, q: '', opts: AF, a: 4 }],
      },
      {
        audio: [['f2', 'Ich lese zweimal pro Woche in einer Grundschule mit Kindern, die zu Hause wenig Deutsch sprechen. Das mache ich wirklich gern, und die Kinder freuen sich. Aber ehrlich gesagt ärgert es mich auch. Eigentlich bräuchte die Schule dafür zwei Lehrerinnen mehr. Stattdessen verlässt man sich darauf, dass Rentnerinnen wie ich das umsonst machen. Wenn wir alle aufhören würden, gäbe es diese Förderung einfach nicht mehr. So etwas ist doch Aufgabe der Stadt, dafür zahlen wir schließlich Steuern.']],
        items: [{ n: 19, q: '', opts: AF, a: 0 }],
      },
      {
        audio: [['m2', 'Bei der Freiwilligen Feuerwehr bin ich seit meiner Jugend, und ich will da auch nicht weg. Aber früher habe ich zu allem Ja gesagt: Einsätze, Feste, Vorstand, Jugendarbeit. Irgendwann war ich kaum noch zu Hause, und meine Frau hat zu Recht geschimpft. Heute mache ich es anders. Zu den Einsätzen komme ich natürlich, außerdem gibt es einen Übungsabend pro Woche, mehr nicht. Den Posten im Vorstand habe ich abgegeben. Seitdem macht es mir wieder richtig Freude.']],
        items: [{ n: 20, q: '', opts: AF, a: 2 }],
      },
    ], {
      topic: 'Thema: Ehrenamt',
      stmts: [
        'Ehrenamtliche übernehmen oft Aufgaben, für die eigentlich bezahlte Fachleute da sein müssten.',
        'Ich würde mich nur engagieren, wenn ich dafür etwas Geld bekäme.',
        'Ich engagiere mich weiter, habe aber klar festgelegt, wie viel ich mache.',
        'Neben Beruf und Familie bleibt mir für ein Ehrenamt keine Zeit.',
        'Was ich im Ehrenamt gelernt habe, hat mir im Beruf weitergeholfen.',
        'Durch das Ehrenamt habe ich Menschen kennengelernt, die ich sonst nie getroffen hätte.',
      ],
    }),
  ],
};
