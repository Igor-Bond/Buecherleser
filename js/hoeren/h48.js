import { part, RF, AF } from './fmt.js';

export default {
  id: 'h48', title: 'Variante 8', about: 'Physiotherapie, Schichttausch, Zugdurchsage, Hausverwaltung · Neue Buslinie, Baustelle Innenstadt, Hitze, Optiker, Stadtteilfest · Zuzahlung, Hund im Haus, Prüfungsanmeldung, Wohnungsübergabe · Fernsehen und Nachrichten',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Guten Tag, Frau Jansen, hier ist die Praxis für Physiotherapie Bergmann. Es geht um Ihr Rezept über sechs Behandlungen. Die ersten vier haben Sie ja schon hinter sich. Uns ist leider erst jetzt aufgefallen, dass auf dem Rezept die Unterschrift der Ärztin fehlt. Ohne sie wird von der Krankenkasse nichts bezahlt. Ihr Termin am Mittwoch um 16 Uhr kann deshalb nur stattfinden, wenn Sie das Rezept vorher bei uns abholen, es in der Arztpraxis unterschreiben lassen und wieder mitbringen. Wir sind am Montag bis 18 Uhr und am Dienstag bis 12 Uhr da. Sollte das nicht klappen, müsste der Mittwoch leider abgesagt werden.']],
        items: [{ n: 1, q: 'Was muss Frau Jansen tun, damit sie am Mittwoch behandelt wird?', opts: ['Sich von der Ärztin ein neues Rezept über sechs Behandlungen geben lassen.', 'Das Papier holen und es vollständig wieder in die Physiotherapie bringen.', 'Am Dienstag bis 12 Uhr die Krankenkasse um die Bezahlung bitten.'], a: 1 }],
      },
      {
        audio: [['f1', 'Hallo Tomasz, hier ist Renate aus der Frühschicht. Ich habe eine Bitte: Könntest du am Samstag meine Schicht übernehmen, von 6 bis 14 Uhr? Meine Mutter zieht um, und der Umzugswagen war nur an diesem Tag zu bekommen. Ich würde dafür am Sonntag deine Spätschicht machen, dann hättest du wenigstens einen Tag frei. Der Chef meinte, er sei einverstanden, solange keiner von uns mehr als sechs Tage hintereinander arbeitet, und das wäre bei dir ja nicht der Fall. Mit Karin habe ich übrigens auch gesprochen, die könnte aber nur bis 10 Uhr. Gib mir bitte bis Donnerstagabend Bescheid, danach wird der Plan ausgehängt.']],
        items: [{ n: 2, q: 'Was würde sich für Tomasz ändern, wenn er zustimmt?', opts: ['Er hätte den Sonntag frei, müsste dafür aber am Tag davor früh anfangen.', 'Er würde am Samstag nur bis 10 Uhr arbeiten.', 'Er müsste am Wochenende zwei Schichten übernehmen.'], a: 0 }],
      },
      {
        audio: [['m1', 'Sehr geehrte Fahrgäste, eine wichtige Information. Wegen einer Störung endet dieser Zug heute bereits in Tannrode, das in etwa zehn Minuten erreicht wird. Reisende nach Marwitz steigen dort bitte in die Regionalbahn auf Gleis 2 um, die auf uns wartet. Wer nach Felsberg möchte, wird mit einem Bus weiterbefördert; dieser fährt vor dem Bahnhof ab, allerdings erst um 17 Uhr 20. Reisende zum Flughafen nehmen ebenfalls die Regionalbahn und steigen in Marwitz in die Linie 8 um. Wäre Ihre Verspätung am Ziel größer als eine Stunde, könnte ein Teil des Fahrpreises erstattet werden. Die Formulare dafür werden gleich im Zug verteilt.']],
        items: [{ n: 3, q: 'Was gilt für Fahrgäste, die zum Flughafen wollen?', opts: ['Sie steigen in Tannrode vor dem Bahnhof in den Bus.', 'Sie bleiben im Zug sitzen, bis die Linie 8 kommt.', 'Sie müssen zweimal das Verkehrsmittel wechseln.'], a: 2 }],
      },
      {
        audio: [['m1', 'Guten Tag, Herr Ibrahim, Hausverwaltung Kessler, Vogt am Apparat. Sie hatten den Schimmel im Bad gemeldet. Der Gutachter könnte am Dienstag um 9 Uhr oder am Donnerstag um 15 Uhr kommen; den Mittwoch, den Sie vorgeschlagen hatten, schafft er nicht. Es muss jemand in der Wohnung sein, das kann aber auch ein Nachbar mit Schlüssel sein. Bitte rücken Sie vorher den Schrank von der Wand weg, damit überall gemessen werden kann. Erst wenn das Gutachten vorliegt, wird entschieden, wer die Arbeiten bezahlt. Bis dahin sollte nichts überstrichen werden, sonst wäre die Ursache später nicht mehr festzustellen. Rufen Sie mich bitte heute noch zurück.']],
        items: [{ n: 4, q: 'Warum soll Herr Ibrahim zurückrufen?', opts: ['Um den Mittwoch als Termin zu bestätigen.', 'Um zu sagen, welcher der zwei möglichen Tage ihm passt.', 'Um zu erfahren, wer die Arbeiten bezahlt.'], a: 1 }],
      },
    ]),
    part(2, [
      {
        audio: [['f1', 'Aus dem Rathaus: Ab dem 1. September fährt in Grünhagen eine neue Buslinie. Die Linie 16 verbindet das Neubaugebiet Am Mühlbach über das Klinikum mit dem Hauptbahnhof. Gefahren wird werktags von 5 bis 23 Uhr alle zwanzig Minuten, samstags alle halbe Stunde. An Sonntagen und Feiertagen fährt die Linie vorerst nicht; darüber soll nach einem Jahr neu entschieden werden. Im September kann die Linie 16 kostenlos getestet werden, danach gelten die üblichen Preise. Die Linie 12, die bisher am Klinikum hielt, wird dafür verkürzt und endet künftig schon am Rathausplatz. Ein Sprecher sagte, dass man so Kosten sparen wolle.']],
        items: [{ n: 5, q: 'Was bedeutet die Meldung für jemanden, der bisher mit der Linie 12 zum Klinikum gefahren ist?', opts: ['Mit seinem gewohnten Bus kommt er dort nicht mehr an.', 'Er fährt weiter mit der Linie 12, aber nur noch alle zwanzig Minuten.', 'Er kann mit der Linie 12 im September kostenlos fahren.'], a: 0 }],
      },
      {
        audio: [['m1', 'Verkehr in der Innenstadt: Ab Montag wird in der Kaiserstraße die Wasserleitung erneuert. Die Straße wird zwischen Theaterplatz und Markt für etwa sechs Wochen zur Einbahnstraße, gefahren werden darf nur noch in Richtung Markt. Wer mit dem Auto vom Markt zum Theater will, wird über den Nordring umgeleitet. Die Straßenbahnen der Linien 2 und 5 fahren weiter, die Haltestelle Kaiserstraße wird aber um hundert Meter verlegt. Das Parkhaus am Theater bleibt erreichbar, die Parkplätze am Straßenrand fallen dagegen weg. Lieferwagen dürfen zum Ausladen nur zwischen 6 und 10 Uhr halten. Für Radfahrer bleiben beide Richtungen frei.']],
        items: [{ n: 6, q: 'Was gilt während der Bauarbeiten?', opts: ['Autos dürfen in der Kaiserstraße nur noch in Richtung Theater fahren.', 'Die Straßenbahnen 2 und 5 werden über den Nordring umgeleitet.', 'Mit dem Rad kommt man weiterhin direkt vom Markt zum Theater.'], a: 2 }],
      },
      {
        audio: [['f1', 'Das Wetter: Die Hitze bleibt uns erhalten. Heute werden 33 Grad erreicht, morgen 35, und erst am Freitag kühlt es nach Gewittern auf 26 Grad ab. Die Stadt Wiesental hat deshalb beschlossen, dass die Freibäder bis Donnerstag zwei Stunden länger geöffnet bleiben, also bis 22 Uhr. Wegen der Trockenheit darf im Stadtwald nicht mehr gegrillt werden, auch nicht auf den offiziellen Grillplätzen. In den Parks am Fluss bleibt das Grillen dagegen erlaubt, sofern ein Eimer Wasser bereitsteht. Ältere Menschen sollten nach Angaben des Gesundheitsamtes die Mittagsstunden möglichst in der Wohnung verbringen und viel Wasser trinken.']],
        items: [{ n: 7, q: 'Was kann man aus der Meldung schließen?', opts: ['Am Freitag haben die Freibäder noch bis 22 Uhr geöffnet.', 'Normalerweise schließen die Freibäder um 20 Uhr.', 'Auf den Grillplätzen im Stadtwald ist Grillen mit einem Eimer Wasser erlaubt.'], a: 1 }],
      },
      {
        audio: [['m1', 'Sehen Sie noch gut? Bei Optik Sonnberg am Marktplatz gibt es im Oktober zu jeder neuen Brille eine zweite dazu, wenn Sie möchten, als Sonnenbrille. Bezahlt werden muss bei der zweiten nur das Gestell ab 29 Euro, die Gläser schenken wir Ihnen. Das Angebot gilt für Brillen ab einem Kaufpreis von 150 Euro. Der Sehtest ist bei uns immer kostenlos und dauert nur zehn Minuten, einen Termin brauchen Sie dafür nicht. Übrigens: Wer seine alte Brille mitbringt, bekommt 20 Euro Rabatt. Die alten Brillen werden gesammelt und an ein Hilfsprojekt weitergegeben. Optik Sonnberg, damit Sie den Durchblick behalten.']],
        items: [{ n: 8, q: 'Eine Kundin kauft im Oktober eine Brille für 120 Euro. Was gilt für sie?', opts: ['Sie kann ihre Augen gratis prüfen lassen, bekommt aber keine Gläser geschenkt.', 'Sie bekommt eine Sonnenbrille, bei der sie nur das Gestell bezahlt.', 'Sie bekommt eine zweite Brille für 20 Euro.'], a: 0 }],
      },
      {
        audio: [['f1', 'Unser Tipp fürs Wochenende: das Stadtteilfest in Ostenfeld. Los geht es am Samstag um 14 Uhr mit einem Flohmarkt auf dem Schulhof, ab 16 Uhr spielen Bands aus dem Viertel, und um 20 Uhr wird im Hof ein Film gezeigt. Bei Regen würde nur der Film stattfinden, und zwar in der Turnhalle. Wer beim Flohmarkt selbst verkaufen möchte, hätte sich eigentlich bis gestern anmelden müssen. Die Organisatoren sagten uns aber, dass noch drei Tische frei seien und man einfach um 13 Uhr vorbeikommen solle. Der Eintritt ist frei, über Kuchenspenden freut sich das Team natürlich immer.']],
        items: [{ n: 9, q: 'Was passiert, wenn es am Samstag regnet?', opts: ['Der Flohmarkt wird in die Turnhalle verlegt.', 'Das ganze Fest fällt aus.', 'Es gibt weder Musik noch Stände, nur das Abendprogramm.'], a: 2 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Mitarbeiterin', m1: 'Herr Kaya' },
        audio: [
          ['f1', 'Gesundheitskasse Mittelland, Seidel, guten Tag.'],
          ['m1', 'Guten Tag, Kaya. Ich habe eine Frage zu den Zuzahlungen. Meine Frau war im Frühjahr im Krankenhaus, dazu kommen ihre Medikamente. Wir haben dieses Jahr schon über 500 Euro bezahlt.'],
          ['f1', 'Da gibt es eine Grenze: Mehr als zwei Prozent vom Jahreseinkommen der Familie müssen Sie nicht zuzahlen. Bei chronisch Kranken ist es sogar nur ein Prozent.'],
          ['m1', 'Meine Frau hat seit Jahren Diabetes. Zählt das?'],
          ['f1', 'Ja, sofern der Arzt das bescheinigt. Wie hoch ist denn Ihr Einkommen zusammen, ungefähr?'],
          ['m1', 'Etwa zweiunddreißigtausend Euro im Jahr.'],
          ['f1', 'Dann läge Ihre Grenze bei rund 320 Euro. Alles, was darüber liegt, bekämen Sie zurück.'],
          ['m1', 'Oh, das wäre ja eine Menge! Was muss ich tun?'],
          ['f1', 'Sie stellen einen Antrag und legen die Quittungen und die Bescheinigung vom Arzt dazu. Das Formular schicke ich Ihnen heute zu.'],
          ['m1', 'Die Quittungen von der Apotheke habe ich aber nicht alle aufgehoben.'],
          ['f1', 'Die Apotheke kann Ihnen eine Liste für das ganze Jahr ausdrucken. Die vom Krankenhaus haben Sie?'],
          ['m1', 'Ja, die schon. Und wie geht es bis Dezember weiter?'],
          ['f1', 'Sobald der Antrag genehmigt ist, bekommt Ihre Frau eine Befreiungskarte und zahlt in diesem Jahr nichts mehr zu.'],
          ['m1', 'Gut, dann gehe ich morgen zuerst in die Apotheke.'],
        ],
        items: [
          { n: 10, q: 'Familie Kaya hat in diesem Jahr bisher weniger zugezahlt, als sie höchstens müsste.', opts: RF, a: 1 },
          { n: 11, q: 'Was will Herr Kaya als Nächstes besorgen?', opts: ['Die Quittungen vom Krankenhaus.', 'Die Befreiungskarte für seine Frau.', 'Eine Übersicht über die gekauften Medikamente.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Frau Brandt', m1: 'Herr Novak' },
        audio: [
          ['f1', 'Herr Novak, gut, dass ich Sie treffe. Ich wollte mit Ihnen über Ihren Hund sprechen.'],
          ['m1', 'Über Bruno? Hat er etwa wieder etwas im Garten angestellt?'],
          ['f1', 'Er bellt, sobald Sie morgens aus dem Haus sind, manchmal stundenlang. Ich arbeite seit März nachts im Krankenhaus und muss vormittags schlafen.'],
          ['m1', 'Oh, das wusste ich nicht. Wenn ich da bin, ist er ganz ruhig. Früher war meine Frau vormittags zu Hause, aber sie hat jetzt wieder eine volle Stelle.'],
          ['f1', 'Das dachte ich mir. Ich will mich ja nicht beim Vermieter beschweren, aber so geht es nicht weiter.'],
          ['m1', 'Verstehe. Ich könnte ihn mit ins Büro nehmen … nein, das hat der Chef schon einmal abgelehnt. Vielleicht eine Hundeschule?'],
          ['f1', 'Das dauert doch Monate. Meine Schwester meinte, ihr Hund sei viel ruhiger, seit vormittags jemand mit ihm spazieren geht.'],
          ['m1', 'Das würde aber jeden Tag Geld kosten. Hm, der Sohn von Familie Lang aus dem dritten Stock studiert doch und sucht einen Nebenjob.'],
          ['f1', 'Fragen Sie ihn doch! Und bis das geklappt hat?'],
          ['m1', 'Bis dahin bringe ich Bruno morgens zu meiner Mutter, sie wohnt nur zwei Straßen weiter.'],
          ['f1', 'Damit wäre mir schon sehr geholfen. Vielen Dank.'],
        ],
        items: [
          { n: 12, q: 'Der Hund ist vormittags allein, seit Herr Novak eine neue Arbeit hat.', opts: RF, a: 1 },
          { n: 13, q: 'Wie wird das Problem zunächst gelöst?', opts: ['Der Hund verbringt den Vormittag bei einer Verwandten von Herrn Novak.', 'Ein Student aus dem Haus geht vormittags mit dem Hund spazieren.', 'Herr Novak nimmt den Hund mit ins Büro.'], a: 0 },
        ],
      },
      {
        who: { m1: 'Herr Haddad', f1: 'Frau Wendt' },
        audio: [
          ['m1', 'Guten Tag, ich möchte mich für die B1-Prüfung anmelden. Mein Kurs endet am 12. Juni.'],
          ['f1', 'Guten Tag. Die nächsten Prüfungen sind am 21. Juni und am 19. Juli. Für den Juni ist die Anmeldefrist allerdings schon vorige Woche abgelaufen.'],
          ['m1', 'Schade. Mein Lehrer meinte, ich solle möglichst gleich nach dem Kurs gehen, solange alles frisch ist. Kann man da gar nichts machen?'],
          ['f1', 'Es gibt eine Warteliste. Falls jemand absagt, rufen wir Sie an. Das passiert aber selten.'],
          ['m1', 'Und wenn ich mich für den Juli anmelde und gleichzeitig auf die Warteliste komme?'],
          ['f1', 'Das geht. Die Gebühr von 150 Euro zahlen Sie nur einmal. Wenn Sie im Juni nachrücken, wird der Platz im Juli einfach gestrichen.'],
          ['m1', 'Gut, dann machen wir das so. Wie lange dauert es eigentlich bis zum Ergebnis? Für eine Bewerbung muss ich das Zertifikat bis zum 1. September vorlegen.'],
          ['f1', 'Das Zertifikat kommt etwa sechs Wochen nach der Prüfung. Nach dem Termin im Juli wäre es also in den letzten Augusttagen da.'],
          ['m1', 'Das wäre knapp, aber es würde reichen. Was brauchen Sie heute von mir?'],
          ['f1', 'Nur den Ausweis und das Geld. Zahlen Sie bar oder mit Karte?'],
          ['m1', 'Mit Karte, bitte.'],
        ],
        items: [
          { n: 14, q: 'Herr Haddad könnte die Prüfung doch noch im Juni machen, falls ein angemeldeter Teilnehmer auf seinen Platz verzichtet.', opts: RF, a: 0 },
          { n: 15, q: 'Was wäre, wenn Herr Haddad die Prüfung erst im Juli macht?', opts: ['Er müsste die Gebühr von 150 Euro zweimal bezahlen.', 'Er hätte das Zeugnis gerade noch früh genug für seine Bewerbung.', 'Er bekäme das Zertifikat erst nach dem 1. September.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Frau Thiel', m1: 'Herr Costa' },
        audio: [
          ['f1', 'So, Herr Costa, dann gehen wir die Wohnung einmal zusammen durch. Die Schlüssel haben Sie alle dabei?'],
          ['m1', 'Zwei habe ich hier. Den dritten hat noch meine Tochter, den bringe ich Ihnen am Samstag vorbei.'],
          ['f1', 'Gut, das schreibe ich ins Protokoll. Die Wände haben Sie gestrichen, sehe ich. Aber was ist mit den Löchern hier im Flur?'],
          ['m1', 'Da hing die Garderobe. Ich dachte, die paar Löcher wären nicht so schlimm.'],
          ['f1', 'Laut Vertrag müssen sie geschlossen werden. Ein Handwerker würde dafür etwa 80 Euro nehmen, die müsste ich von der Kaution abziehen.'],
          ['m1', '80 Euro für sechs Löcher? Dann mache ich das lieber selbst, ich komme ja am Samstag sowieso.'],
          ['f1', 'Einverstanden. Im Bad ist alles in Ordnung. Und die Küche, die Sie vom Vormieter übernommen haben?'],
          ['m1', 'Die würde ich gern drinlassen. Der neue Mieter sagte, er würde sie mir für 400 Euro abkaufen.'],
          ['f1', 'Das können Sie unter sich regeln. Die Kaution von 1200 Euro überweise ich, sobald die Nebenkosten abgerechnet sind, spätestens in drei Monaten.'],
          ['m1', 'So lange? Ich hatte gehofft, ich bekäme sie sofort.'],
          ['f1', 'Die Hälfte kann ich Ihnen schon nächste Woche überweisen, den Rest nach der Abrechnung.'],
          ['m1', 'Das hilft mir sehr, danke.'],
        ],
        items: [
          { n: 16, q: 'Am Samstag bringt Herr Costa nicht nur etwas vorbei, sondern arbeitet auch noch in der Wohnung.', opts: RF, a: 0 },
          { n: 17, q: 'Was geschieht mit der Kaution?', opts: ['Frau Thiel zieht 80 Euro für den Handwerker ab.', 'Herr Costa bekommt die 1200 Euro in drei Monaten auf einmal.', 'Herr Costa erhält zunächst 600 Euro.'], a: 2 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 5,
        audio: [['f1', 'Meine Kinder meinten früher, Nachrichten seien langweilig und nur etwas für Erwachsene, und ich habe sie lange damit in Ruhe gelassen. Inzwischen sind sie zwölf und vierzehn, und wir haben eine feste Regel: Um 20 Uhr sitzen alle vier vor dem Fernseher, eine Viertelstunde lang. Danach wird beim Abendessen diskutiert, manchmal ziemlich laut. Mein Sohn hat oft schon etwas im Internet gelesen und weiß mehr als ich. Aber genau diese Gespräche am Tisch würden mir heute sehr fehlen, das gebe ich zu.']],
        items: [],
      },
      {
        audio: [['m1', 'Mein Neffe sagt, Fernsehen sei von gestern, im Netz erfahre man alles schneller. Schneller vielleicht, das gebe ich zu. Aber letztes Jahr habe ich im Internet eine Meldung über unsere Stadt gesehen und sie gleich weitergeschickt, und am nächsten Tag stellte sich heraus, dass sie frei erfunden war. Das war mir vor meinen Freunden sehr peinlich. Seitdem warte ich lieber auf die Sendung um 19 Uhr. Dort arbeiten Journalisten, die prüfen, was sie berichten. Bei irgendwelchen Seiten weiß ich nie, wer dahintersteckt.']],
        items: [{ n: 18, q: '', opts: AF, a: 2 }],
      },
      {
        audio: [['f2', 'Mein Mann schaltet jeden Abend die Nachrichten ein und findet, das reiche völlig. Mir geht das alles zu schnell: zwei Minuten zu einem Thema, dramatische Bilder, und schon kommt das nächste. Am Ende weiß ich kaum noch, worum es ging. Ich nehme mir lieber morgens eine halbe Stunde für die Zeitung, und zwar die aus Papier, denn vom kleinen Bildschirm am Telefon bekomme ich Kopfschmerzen. So bestimme ich selbst, wie lange ich bei einem Artikel bleibe, und verstehe die Hintergründe besser.']],
        items: [{ n: 19, q: '', opts: AF, a: 0 }],
      },
      {
        audio: [['m2', 'Man sagt ja, ein guter Bürger müsse wissen, was in der Welt passiert. Früher habe ich das auch so gesehen und morgens, mittags und abends Nachrichten verfolgt. Aber Krieg, Unfälle, Krisen, irgendwann konnte ich nachts nicht mehr schlafen. Meine Ärztin meinte, ich solle eine Pause machen. Jetzt schaue ich höchstens einmal pro Woche eine Zusammenfassung an und lasse den Fernseher sonst aus. Wenn wirklich etwas Wichtiges passiert, erzählen es mir die Kollegen sowieso. Mir geht es damit deutlich besser als früher.']],
        items: [{ n: 20, q: '', opts: AF, a: 1 }],
      },
    ], {
      topic: 'Thema: Fernsehen und Nachrichten',
      stmts: [
        'Nachrichten lese ich lieber in Ruhe, als sie mir im Fernsehen anzusehen.',
        'Ich informiere mich nur noch selten, weil mich schlechte Nachrichten belasten.',
        'Den Nachrichten im Fernsehen vertraue ich mehr als dem Internet.',
        'Im Fernsehen sehe ich mir fast nur Filme und Sport an.',
        'Nachrichten bekomme ich vor allem über mein Handy.',
        'Wir sehen die Nachrichten gemeinsam und reden in der Familie darüber.',
      ],
    }),
  ],
};
