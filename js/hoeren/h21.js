import { part, RF, AF } from './fmt.js';

export default {
  id: 'h21', title: 'Variante 1', about: 'Schienenersatzverkehr, Berufsschule, Autowerkstatt, Möbelhaus · Hallenbad, Wasserrohrbruch, Optiker, Flohmarkt, Wetter · Krankheitsvertretung, Handyvertrag, Umzug, Computerkurs · Berufswechsel mit vierzig',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Achtung an Gleis 3, eine Durchsage für Reisende in Richtung Falkenried. Wegen Arbeiten an den Gleisen fährt die Regionalbahn heute nur bis Mühlbach. Zwischen Mühlbach und Falkenried sind Busse für Sie im Einsatz. Diese fahren nicht am Bahnhofsvorplatz ab, wie auf den Plakaten steht, sondern an der Haltestelle hinter dem Parkhaus. Ihre Fahrkarten gelten in den Bussen ohne Aufpreis, Fahrräder können dort allerdings nicht mitgenommen werden. Rechnen Sie bitte mit einer etwa 25 Minuten längeren Fahrzeit. Reisende nach Sonnental sind nicht betroffen, sie steigen wie gewohnt in Mühlbach an Gleis 1 um. Wir bitten um Entschuldigung.']],
        items: [{ n: 1, q: 'Was erfahren Reisende, die nach Falkenried wollen?', opts: ['Sie kommen später als sonst ans Ziel.', 'Die Busse fahren am Bahnhofsvorplatz ab.', 'Sie brauchen für den Bus eine Fahrkarte mit Aufpreis.'], a: 0 }],
      },
      {
        audio: [['m1', 'Eine Durchsage für alle Klassen. Wegen einer Lehrerkonferenz endet der Unterricht heute bereits nach der vierten Stunde, also um 11 Uhr 20. Die Prüfungsvorbereitung für die Abschlussklassen findet trotzdem statt, allerdings nicht in Raum 204, sondern in der Bibliothek. Die Mensa schließt heute schon um 12 Uhr statt um 14 Uhr. Wer am Nachmittag einen Termin bei der Berufsberatung hat, kommt bitte wie vereinbart, denn Frau Lindner ist bis 16 Uhr im Haus. Und noch etwas: Die Anmeldung für den Erste-Hilfe-Kurs geben Sie nicht mehr im Sekretariat ab, sondern bei Ihrer Klassenlehrerin oder Ihrem Klassenlehrer, und zwar bis Freitag.']],
        items: [{ n: 2, q: 'Was gilt heute für die Abschlussklassen?', opts: ['Ihre Prüfungsvorbereitung fällt wegen der Konferenz aus.', 'Sie lernen an einem anderen Ort als sonst.', 'Sie geben ihre Anmeldung im Sekretariat ab.'], a: 1 }],
      },
      {
        audio: [['f1', 'Guten Tag, Herr Demir, Autohaus Brenner, Weiß am Apparat. Ihr Wagen ist leider noch nicht fertig. Die Bremsen haben wir wie besprochen erneuert, aber bei der Kontrolle ist uns aufgefallen, dass auch der Auspuff ein Loch hat. Das Ersatzteil käme morgen Vormittag, dann könnten Sie das Auto nicht heute um 17 Uhr, sondern erst morgen ab 15 Uhr abholen. Die Reparatur würde ungefähr 180 Euro zusätzlich kosten. Ohne Ihre Zustimmung fangen wir damit natürlich nicht an. Rufen Sie mich deshalb bitte heute noch zurück, wir sind bis 18 Uhr 30 erreichbar. Einen Ersatzwagen könnten wir Ihnen für morgen kostenlos geben.']],
        items: [{ n: 3, q: 'Warum soll Herr Demir zurückrufen?', opts: ['Er soll entscheiden, ob noch eine weitere Arbeit gemacht wird.', 'Er soll sagen, ob er das Auto heute um 17 Uhr abholt.', 'Er soll einen Ersatzwagen für 180 Euro bestellen.'], a: 0 }],
      },
      {
        audio: [['m1', 'Liebe Kundinnen und Kunden, willkommen im Möbelhaus Hartwig. Heute bekommen Sie auf alle Gartenmöbel zwanzig Prozent Rabatt, auf Lampen sogar dreißig Prozent. Das Angebot gilt allerdings nur für Ware, die Sie gleich mitnehmen, nicht für Bestellungen. Unser Lieferservice bringt Ihnen große Möbel für 39 Euro nach Hause, ab einem Einkauf von 500 Euro ist die Lieferung gratis. Kleine Gäste sind im Kinderparadies im ersten Stock gut betreut, heute aber nur bis 17 Uhr. Und im Restaurant im dritten Stock bekommen Sie bis 15 Uhr zu jedem Mittagessen einen Kaffee geschenkt. Wir schließen um 20 Uhr.']],
        items: [{ n: 4, q: 'Was erfahren die Kunden?', opts: ['Bestellte Gartenmöbel sind heute zwanzig Prozent billiger.', 'Das Kinderparadies ist heute bis 20 Uhr geöffnet.', 'Wer für viel Geld einkauft, zahlt nichts für den Transport.'], a: 2 }],
      },
    ]),
    part(2, [
      {
        audio: [['f1', 'Aus der Region: Das Hallenbad am Stadtpark in Neuweiler bleibt länger geschlossen als geplant. Eigentlich sollte es nach der Reparatur des Daches am 1. Oktober wieder öffnen. Wie die Stadt mitteilt, wurden nun aber auch Schäden an der Heizung entdeckt, deshalb wird frühestens Mitte November wieder geöffnet. Der Schwimmunterricht der Schulen findet solange im Bad in Kirchheim statt. Die Schwimmkurse für Erwachsene fallen dagegen aus, die Gebühren werden zurückgezahlt. Jahreskarten werden automatisch um drei Monate verlängert. Das Freibad nebenan ist übrigens nicht betroffen, dort endet die Saison aber wie immer Ende September.']],
        items: [{ n: 5, q: 'Was bedeutet die Meldung für Erwachsene, die einen Schwimmkurs gebucht haben?', opts: ['Ihr Kurs findet solange im Bad in Kirchheim statt.', 'Ihr Kurs wird um drei Monate verlängert.', 'Sie bekommen ihr Geld wieder.'], a: 2 }],
      },
      {
        audio: [['m1', 'Und jetzt der Verkehr in der Stadt. In der Bahnhofstraße ist heute früh ein Wasserrohr gebrochen, die Fahrbahn steht zwischen Marktplatz und Postamt unter Wasser. Die Straße ist dort für Autos in beide Richtungen gesperrt, voraussichtlich bis morgen Mittag. Fußgänger und Radfahrer kommen auf der Seite der Apotheke noch durch. Die Buslinien 4 und 7 fahren eine Umleitung über die Gartenstraße, die Haltestelle Marktplatz wird nicht bedient. Steigen Sie bitte am Theater ein. Die Straßenbahn fährt normal. In den Häusern rund um den Marktplatz gibt es außerdem bis etwa 16 Uhr kein Wasser.']],
        items: [{ n: 6, q: 'Was erfahren die Hörer?', opts: ['Die Straßenbahn fährt eine Umleitung über die Gartenstraße.', 'Zu Fuß ist der Weg an der Stelle noch frei.', 'Die Bahnhofstraße ist bis etwa 16 Uhr gesperrt.'], a: 1 }],
      },
      {
        audio: [['f1', 'Sehen Sie noch scharf? Bei Optik Sander am Rathausplatz ist der Sehtest immer kostenlos, und das ohne Termin. In unseren Aktionswochen bis zum 31. Mai bekommen Sie außerdem beim Kauf einer Brille die zweite für die Hälfte des Preises. Das Angebot gilt für alle Gestelle ab 80 Euro, Sonnenbrillen sind allerdings ausgeschlossen. Kontaktlinsen können Sie bei uns zwei Wochen lang testen, dafür bezahlen Sie nur 10 Euro, die wir Ihnen beim Kauf wieder abziehen. Und falls Ihre Brille einmal kaputtgeht: Kleine Reparaturen erledigen wir sofort, während Sie warten. Optik Sander, montags bis samstags ab 9 Uhr.']],
        items: [{ n: 7, q: 'Was bietet Optik Sander nur in den Aktionswochen an?', opts: ['Einen Sehtest für 10 Euro.', 'Wer zwei Stück nimmt, zahlt für eins davon nur 50 Prozent.', 'Sonnenbrillen für die Hälfte des Preises.'], a: 1 }],
      },
      {
        audio: [['m1', 'Unser Tipp fürs Wochenende: Am Sonntag findet auf dem Gelände der alten Brauerei in Ellerbach wieder der große Flohmarkt statt, von 9 bis 16 Uhr. Besucher zahlen keinen Eintritt. Wer selbst etwas verkaufen möchte, braucht einen Stand, der kostet 15 Euro und muss bis Freitag im Bürgerbüro reserviert werden. Neue Ware und Lebensmittel dürfen nicht verkauft werden. Kinder können ihre Spielsachen auf einer Decke anbieten, dafür brauchen sie keine Reservierung und zahlen nichts. Parkplätze gibt es an der Brauerei kaum, vom Bahnhof fährt aber alle zwanzig Minuten ein Bus dorthin. Bei Regen wird der Markt in die Halle verlegt.']],
        items: [{ n: 8, q: 'Was gilt für Erwachsene, die auf dem Flohmarkt verkaufen wollen?', opts: ['Sie müssen sich einige Tage vorher einen Platz sichern.', 'Sie dürfen auf einer Decke verkaufen und zahlen nichts.', 'Sie dürfen auch Lebensmittel anbieten.'], a: 0 }],
      },
      {
        audio: [['f1', 'Und nun das Wetter. Heute Vormittag ist es im ganzen Sendegebiet noch freundlich, bei bis zu 14 Grad. Am Nachmittag ziehen von Westen dichte Wolken auf, und gegen Abend beginnt es zu regnen, zuerst im Bergland, später auch am Fluss. In der Nacht kühlt es auf 3 Grad ab, in den höheren Lagen kann der Regen in Schnee übergehen. Autofahrer sollten dort morgen früh mit glatten Straßen rechnen. Morgen bleibt es tagsüber meist trocken, aber mit höchstens 7 Grad wird es deutlich kälter. Erst am Donnerstag zeigt sich die Sonne wieder länger, wärmer wird es dann allerdings nicht.']],
        items: [{ n: 9, q: 'Wie wird das Wetter morgen?', opts: ['Am Tag fällt kaum Niederschlag, aber die Temperaturen sinken.', 'Es regnet den ganzen Tag, zuerst im Bergland.', 'Die Sonne zeigt sich länger, bei bis zu 14 Grad.'], a: 0 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Frau Baumann', m1: 'Herr Okafor' },
        audio: [
          ['f1', 'Herr Okafor, gut, dass ich Sie noch erwische. Herr Simon hat sich gerade krankgemeldet, er fällt die ganze Woche aus.'],
          ['m1', 'Oh je. Und jetzt brauchen Sie jemanden für seine Spätschicht, oder?'],
          ['f1', 'Genau. Könnten Sie morgen und am Donnerstag von 14 bis 22 Uhr übernehmen?'],
          ['m1', 'Morgen geht, das ist kein Problem. Aber am Donnerstag habe ich um 18 Uhr Elternabend in der Schule meiner Tochter, den kann ich nicht absagen.'],
          ['f1', 'Hm. Und wenn Sie am Donnerstag nur bis 17 Uhr bleiben? Für den Abend frage ich dann Frau Jansen.'],
          ['m1', 'Das würde gehen. Aber dann müsste ich meine Frühschicht am Donnerstag abgeben, sonst arbeite ich ja von 6 bis 17 Uhr.'],
          ['f1', 'Natürlich, die streiche ich. Die Frühschicht macht dann der neue Kollege, der ist inzwischen eingearbeitet.'],
          ['m1', 'Gut. Und wie ist das mit den Stunden? Ich habe diesen Monat schon zwölf Überstunden.'],
          ['f1', 'Auszahlen können wir die leider nicht mehr, das hat die Geschäftsleitung so entschieden. Sie bekommen dafür freie Tage, am besten gleich nächste Woche.'],
          ['m1', 'Dann nehme ich den Freitag nächste Woche, da habe ich sowieso einen Termin beim Amt.'],
          ['f1', 'Abgemacht, ich trage es gleich in den Plan ein.'],
        ],
        items: [
          { n: 10, q: 'Am Donnerstag arbeitet Herr Okafor nicht am Morgen, sondern einige Stunden am Nachmittag.', opts: RF, a: 0 },
          { n: 11, q: 'Was bekommt Herr Okafor für seine Überstunden?', opts: ['Die Geschäftsleitung zahlt ihm zwölf Stunden aus.', 'Er hat schon diese Woche am Freitag frei.', 'Er muss dafür an einem anderen Tag nicht zur Arbeit kommen.'], a: 2 },
        ],
      },
      {
        who: { m1: 'Herr Marić', f1: 'Verkäuferin' },
        audio: [
          ['m1', 'Guten Tag. Mein Handyvertrag läuft Ende August aus, und ich überlege, ob ich bei Ihnen bleibe. Im Moment zahle ich 35 Euro im Monat, das ist mir zu viel.'],
          ['f1', 'Guten Tag. Dann schauen wir mal. Sie haben zurzeit zwanzig Gigabyte. Brauchen Sie die überhaupt?'],
          ['m1', 'Eigentlich nicht. Zu Hause und in der Firma habe ich ja WLAN. Mehr als fünf verbrauche ich selten.'],
          ['f1', 'Dann wäre unser Tarif für 15 Euro etwas für Sie, mit zehn Gigabyte. Oder der für 22 Euro, da ist ein neues Handy dabei.'],
          ['m1', 'Ein neues Gerät brauche ich nicht, meins ist erst ein Jahr alt. Aber wie lange bin ich bei dem günstigen Tarif gebunden?'],
          ['f1', 'Normalerweise zwei Jahre. Es gibt ihn auch monatlich kündbar, dann kostet er allerdings 18 Euro.'],
          ['m1', 'Drei Euro mehr, dafür bin ich frei. Das nehme ich. Kann ich meine Nummer behalten?'],
          ['f1', 'Selbstverständlich. Den Wechsel können wir aber erst zum 1. September machen, bis dahin läuft der alte Vertrag weiter.'],
          ['m1', 'Schade. Muss ich dafür noch einmal herkommen?'],
          ['f1', 'Nein, Sie unterschreiben heute, und alles andere geht automatisch. Ich brauche nur Ihren Ausweis.'],
          ['m1', 'Den habe ich dabei.'],
        ],
        items: [
          { n: 12, q: 'Herr Marić sucht einen Vertrag, mit dem er mehr im Internet surfen kann als bisher.', opts: RF, a: 1 },
          { n: 13, q: 'Wofür entscheidet sich Herr Marić?', opts: ['Für den Tarif für 15 Euro mit zwei Jahren Laufzeit.', 'Für ein Angebot, das er jederzeit schnell beenden kann.', 'Für den Tarif für 22 Euro mit einem neuen Handy.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Katja', m1: 'Tomasz' },
        audio: [
          ['f1', 'Hallo Tomasz, hier ist Katja. Du, ich ziehe doch am Samstag um. Könntest du mir vielleicht helfen?'],
          ['m1', 'Hallo Katja. Am Samstag? Vormittags muss ich arbeiten, bis 13 Uhr. Danach könnte ich kommen.'],
          ['f1', 'Das wäre super. Den Transporter habe ich sowieso erst ab 12 Uhr, vorher war keiner mehr frei.'],
          ['m1', 'Wer fährt den denn? Du hast doch gar keinen Führerschein.'],
          ['f1', 'Eben. Mein Bruder wollte fahren, aber der hat gestern abgesagt. Deshalb wollte ich dich fragen.'],
          ['m1', 'Ach so, darum geht es. Na gut, das mache ich. Aber so ein großes Auto bin ich noch nie gefahren.'],
          ['f1', 'Der ist nicht viel größer als ein normales Auto, das schaffst du. Wir müssten ihn nur bis 19 Uhr zurückbringen, sonst kostet es einen Tag extra.'],
          ['m1', 'Dann wird es knapp. Sind die Kartons schon gepackt?'],
          ['f1', 'Fast alle. Nur die Küche fehlt noch, die mache ich am Freitagabend. Und zwei Kollegen tragen die Möbel, du musst also nichts Schweres heben.'],
          ['m1', 'Sehr gut, mein Rücken ist nämlich nicht in Ordnung. Soll ich direkt zur Autovermietung kommen?'],
          ['f1', 'Nein, komm bitte zu mir, die bringen den Wagen her. Ich koche auch für alle.'],
        ],
        items: [
          { n: 14, q: 'Tomasz soll beim Umzug den Wagen fahren, Möbel tragen muss er nicht.', opts: RF, a: 0 },
          { n: 15, q: 'Was macht Katja vor dem Samstag noch?', opts: ['Sie holt den Transporter bei der Autovermietung ab.', 'Sie packt zusammen mit zwei Kollegen die Möbel ein.', 'Sie räumt die letzten Sachen in Kisten.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Frau Haddad', m1: 'Mitarbeiter' },
        audio: [
          ['f1', 'Guten Tag, Haddad. Ich interessiere mich für den Computerkurs für Anfänger, der im Programm steht. Gibt es da noch Plätze?'],
          ['m1', 'Guten Tag. Der Kurs am Dienstagabend ist leider voll, da kann ich Sie nur auf die Warteliste setzen. Am Samstagvormittag hätten wir aber noch drei Plätze.'],
          ['f1', 'Samstags arbeite ich leider, alle zwei Wochen. Wie viele Termine sind es denn?'],
          ['m1', 'Acht, jeweils von 9 bis 12 Uhr. Wenn Sie mehr als zweimal fehlen, bekommen Sie allerdings keine Teilnahmebescheinigung.'],
          ['f1', 'Die brauche ich aber für das Jobcenter. Dann ist das nichts für mich. Gibt es nichts anderes?'],
          ['m1', 'Doch, ab November bieten wir denselben Kurs am Donnerstagvormittag an. Der ist gerade erst geplant, deshalb steht er noch nicht im Heft.'],
          ['f1', 'Vormittags unter der Woche, das passt gut, da sind die Kinder in der Schule. Was kostet er?'],
          ['m1', '96 Euro. Wenn das Jobcenter die Kosten übernimmt, zahlen Sie nichts, dann brauche ich aber vor Kursbeginn eine schriftliche Bestätigung.'],
          ['f1', 'Die besorge ich. Muss ich einen eigenen Laptop mitbringen?'],
          ['m1', 'Nein, die Geräte stehen im Raum. Ich schicke Ihnen das Anmeldeformular heute mit der Post zu.'],
          ['f1', 'Vielen Dank.'],
        ],
        items: [
          { n: 16, q: 'Im Samstagskurs würde Frau Haddad die Bescheinigung bekommen, die sie braucht.', opts: RF, a: 1 },
          { n: 17, q: 'Was muss Frau Haddad tun, damit sie den Kurs nicht selbst bezahlen muss?', opts: ['Einen eigenen Laptop in den Kurs mitbringen.', 'Das Anmeldeformular beim Jobcenter abgeben.', 'Rechtzeitig ein Schreiben vom Amt vorlegen.'], a: 2 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 1,
        audio: [['f1', 'Ich war fast zwanzig Jahre Friseurin und habe den Beruf geliebt. Aber irgendwann bekam ich eine Allergie gegen die Farben und Pflegemittel, meine Hände waren ständig entzündet. Der Arzt hat mir klar gesagt: So geht es nicht weiter. Also habe ich mit einundvierzig noch einmal die Schulbank gedrückt und bin jetzt Kauffrau im Büro einer Krankenkasse. Freiwillig hätte ich das nie gemacht, und meine Kundinnen fehlen mir bis heute. Aber die Hände sind wieder in Ordnung, und das ist das Wichtigste.']],
        items: [],
      },
      {
        audio: [['m1', 'Ich bin seit achtzehn Jahren Lagerarbeiter, und ehrlich gesagt langweilt mich die Arbeit. Am liebsten würde ich eine Ausbildung zum Erzieher machen, mit Kindern kann ich gut umgehen. Aber während der Ausbildung bekommt man nur wenig Geld, und wir zahlen noch den Kredit für das Haus ab. Was ist, wenn ich danach keine Stelle finde? Meine Frau meint, ich soll es einfach versuchen. Ich traue mich trotzdem nicht. Mit zwei Kindern kann man nicht einfach von vorn anfangen.']],
        items: [{ n: 18, q: '', opts: AF, a: 2 }],
      },
      {
        audio: [['f2', 'Fünfzehn Jahre lang habe ich in einer Bank gearbeitet, mit gutem Gehalt und sicherem Arbeitsplatz. Trotzdem bin ich jeden Morgen ungern hingegangen. Vor drei Jahren habe ich gekündigt und eine Ausbildung als Gärtnerin gemacht. Jetzt habe ich am Monatsende einige hundert Euro weniger, und den Urlaub im Ausland können wir uns nicht mehr leisten. Aber ich bin den ganzen Tag draußen, sehe, was ich geschafft habe, und komme abends gut gelaunt nach Hause. Zurück an den Schreibtisch möchte ich auf keinen Fall.']],
        items: [{ n: 19, q: '', opts: AF, a: 0 }],
      },
      {
        audio: [['m2', 'Ich war Koch, und die Arbeitszeiten am Abend und am Wochenende haben nicht mehr zu meiner Familie gepasst. Dass ich heute Busfahrer bin, habe ich aber nicht allein geschafft. Die Arbeitsagentur hat den Führerschein bezahlt, der kostet ja mehrere tausend Euro. Meine Frau hat in der Zeit mehr gearbeitet, und meine Schwiegereltern haben oft auf die Kinder aufgepasst. Sogar mein alter Chef hat mir ein gutes Zeugnis geschrieben. Dafür bin ich allen sehr dankbar.']],
        items: [{ n: 20, q: '', opts: AF, a: 3 }],
      },
    ], {
      topic: 'Thema: Berufswechsel mit vierzig',
      stmts: [
        'Im neuen Beruf verdiene ich schlechter, bin aber glücklicher.',
        'Aus gesundheitlichen Gründen musste ich etwas Neues lernen.',
        'Ich würde gern wechseln, aber das Risiko ist mir zu groß.',
        'Für den Wechsel habe ich von vielen Seiten Hilfe bekommen.',
        'Mit vierzig ist man zu alt, um noch einmal eine Ausbildung zu machen.',
        'Ich habe den Wechsel bereut und arbeite wieder in meinem alten Beruf.',
      ],
    }),
  ],
};
