import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v53', title: 'Variante 3', about: 'Baumarkt · Haustier-Anzeigen · Prüfungsanmeldung, Kleingartenverein, Bürgeramt · Kindergeld beantragen · Schadensmeldung an die Versicherung',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>Baumarkt Hollerbeck – Wegweiser</h3>
<p><b>Serviceschalter (am Eingang)</b> Umtausch und Reklamation (nur mit Kassenbon) · Schlüsseldienst · Lieferservice · Geräteverleih: Bohrhammer, Teppichreiniger, Leitern (außer Anhänger – diese erhalten Sie in der Baustoffhalle)</p>
<p><b>Halle A</b> Handwerkzeuge · Elektrowerkzeuge · Schrauben und Eisenwaren · Farben, Lacke, Tapeten · Farbmischservice</p>
<p><b>Halle B</b> Lampen und Leuchtmittel · Kabel, Schalter, Steckdosen · Bodenbeläge (Laminat, Teppichboden) · Türen und Fenster</p>
<p><b>Obergeschoss</b> Bad und Sanitär · Fliesen · Küchenstudio (Beratung nur mit Termin) · Kundentoiletten</p>
<p><b>Gartencenter</b> Pflanzen · Erde und Dünger · Gartengeräte · Gartenmöbel und Grills (von November bis Februar nur Zimmerpflanzen)</p>
<p><b>Baustoffhalle (Außengelände)</b> Zement, Sand, Steine · Bretter und Balken · Holzzuschnitt (nur für hier gekauftes Holz) · Dämmstoffe · Anhängerverleih</p></div>`,
      items: [
        { n: 1, q: 'Sie wollen im Wohnzimmer eine Deckenlampe aufhängen. Die Lampe haben Sie schon, aber zum Bohren fehlt Ihnen noch eine eigene Maschine, die Sie jetzt kaufen möchten.', opts: ['Halle A', 'Halle B', 'anderer Bereich'], a: 0 },
        { n: 2, q: 'Sie wollen in Ihrem Garten ein Hochbeet für Gemüse selbst bauen. Dafür brauchen Sie Bretter, die Sie sich gleich im Markt auf die richtige Länge schneiden lassen.', opts: ['Gartencenter', 'Halle A', 'anderer Bereich'], a: 2 },
        { n: 3, q: 'Der Teppichboden in Ihrem Flur ist sehr schmutzig. Sie wollen ihn am Samstag gründlich säubern und das Gerät dafür nur für einen Tag ausleihen.', opts: ['Serviceschalter', 'Halle B', 'anderer Bereich'], a: 0 },
        { n: 4, q: 'Sie haben vor zwei Wochen eine Stehlampe gekauft, die schon nicht mehr funktioniert. Den Kassenbon haben Sie noch und möchten Ihr Geld zurück.', opts: ['Halle B', 'Obergeschoss', 'anderer Bereich'], a: 2 },
        { n: 5, q: 'Sie haben Sand und Steine für Ihre Terrasse gekauft. Um alles nach Hause zu bringen, möchten Sie für zwei Stunden einen Anhänger für Ihr Auto mieten.', opts: ['Serviceschalter', 'Baustoffhalle', 'anderer Bereich'], a: 1 },
      ],
    }]),
    part(2, [{
      html: [
        ad('a', 'Hundeschule Pfotenweg', 'Welpengruppe (bis 6 Monate) samstags 10 Uhr, 8 Termine 120 €. Einzeltraining für erwachsene Hunde nur Mo–Fr zwischen 9 und 15 Uhr, 45 € pro Stunde. Tel. 0151 555 02 11'),
        ad('b', 'Hundetraining Albrecht', 'Erziehungskurs in der Gruppe für Hunde ab 1 Jahr, auch für Tiere aus dem Tierheim. Di und Do 18.30 Uhr, 10 Termine 150 €. Kein Einzelunterricht. Tel. 0151 555 02 24'),
        ad('c', 'Tierpension Waldrand', 'Urlaubsbetreuung mit Übernachtung bei uns auf dem Hof. Hunde 28 € pro Tag, Katzen 12 €. Mindestaufenthalt 3 Tage, nur geimpfte Tiere. Tel. 0151 555 02 37'),
        ad('d', 'Tiersitterin kommt zu Ihnen', 'Ich versorge Katzen und Kleintiere in Ihrer Wohnung, auf Wunsch zweimal täglich, auch am Wochenende. 10 € pro Besuch. Keine Hunde. Tel. 0151 555 02 43'),
        ad('e', 'Tierschutzverein Nordheim', 'Wir vermitteln Katzen, auch ältere, ruhige Wohnungskatzen, sowie Meerschweinchen (Schutzgebühr 35 €, ohne Käfig). Besuchszeit Mi 15–18 und Sa 11–15 Uhr. Tel. 0151 555 02 56'),
        ad('f', 'Junge Kater abzugeben', 'Zwei verspielte Kater, 12 Wochen alt, suchen ein Zuhause. Nicht für reine Wohnungshaltung, sie brauchen später Freigang. Besichtigung täglich möglich. Tel. 0151 555 02 68'),
        ad('g', 'Hundetagesstätte Vierbeiner', 'Wir betreuen Ihren Hund tagsüber in kleiner Gruppe. Mo–Fr 7–18 Uhr, 20 € pro Tag, keine Übernachtung. Nur Hunde ab 1 Jahr. Tel. 0151 555 02 79'),
        ad('h', 'Kaninchen in gute Hände', 'Zwei zahme Kaninchen wegen Umzug abzugeben, nur zusammen, gern an Familie mit Kindern. Stall und Zubehör inklusive. Schutzgebühr 20 €. Tel. 0151 555 02 85'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie müssen für fünf Tage ins Krankenhaus. Ihr alter Hund soll in dieser Zeit in Ihrer Wohnung bleiben. Sie suchen jemanden, der morgens und abends vorbeikommt, ihn füttert und mit ihm hinausgeht.', opts: AX, a: 8 },
        { n: 7, q: 'Sie haben vor einem Monat einen dreijährigen Hund aus dem Tierheim geholt, der noch nicht gelernt hat, ruhig an der Leine zu gehen. Sie arbeiten täglich bis 17 Uhr und möchten gemeinsam mit anderen Hundebesitzern üben.', opts: AX, a: 1 },
        { n: 8, q: 'Ab nächstem Monat arbeiten Sie von Montag bis Freitag von 8 bis 16.30 Uhr. Ihr zweijähriger Hund kann nicht so lange allein sein. Für seine Betreuung können Sie höchstens 25 Euro am Tag ausgeben; abends holen Sie ihn wieder ab.', opts: AX, a: 6 },
        { n: 9, q: 'Ihre Kinder (8 und 10 Jahre) wünschen sich ein oder zwei kleine Tiere, die im Käfig oder Stall leben. Sie besitzen noch kein Zubehör und möchten für alles zusammen nicht mehr als 30 Euro bezahlen.', opts: AX, a: 7 },
        { n: 10, q: 'Sie leben in einer Wohnung im dritten Stock ohne Balkon und möchten eine erwachsene Katze aufnehmen, die nicht nach draußen muss. Ansehen können Sie die Tiere nur am Wochenende.', opts: AX, a: 4 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Sprachschule Lernpunkt – Mitteilung an alle Teilnehmenden der B1-Kurse</h4><p>Die nächste Prüfung „Deutsch-Test für Zuwanderer“ findet am Samstag, dem 14. Juni, statt. Die Anmeldung ist ab sofort im Sekretariat möglich und muss spätestens am Freitag, dem 16. Mai, erfolgt sein; spätere Anmeldungen können nicht mehr berücksichtigt werden. Bitte bringen Sie dazu einen gültigen Ausweis oder Pass mit. Eine Anmeldung per Telefon oder E-Mail ist nicht möglich.</p><p>Für Teilnehmende, die den Integrationskurs mit einer Berechtigung des Bundesamtes besuchen, ist die erste Prüfung kostenlos. Alle anderen zahlen eine Gebühr von 140 Euro, die bei der Anmeldung bar oder mit Karte zu entrichten ist. Wer sich nach dem Anmeldeschluss wieder abmeldet, erhält die Gebühr nur noch zurück, wenn ein ärztliches Attest vorgelegt wird.</p><p>Die Prüfungen werden nicht von uns, sondern von einem Prüfungsinstitut ausgewertet. Die Zertifikate werden daher erst etwa sechs Wochen nach der Prüfung per Post zugeschickt.</p>`,
        items: [
          { n: 11, q: 'Die Prüfungsgebühr von 140 Euro ist von allen Kursteilnehmenden bei der Anmeldung zu bezahlen.', opts: RF, a: 1 },
          { n: 12, q: 'Wer nach dem 16. Mai von der Prüfung zurücktritt, …', opts: ['bekommt sein Geld nur wieder, wenn er eine Krankheit nachweisen kann.', 'kann sich telefonisch im Sekretariat abmelden und erhält die Gebühr zurück.', 'muss zusätzlich zur Gebühr noch 140 Euro bezahlen.'], a: 0 },
        ],
      },
      {
        html: `<h4>Kleingartenverein „Am Mühlbach“ e. V. – Mitteilung des Vorstands</h4><p>Liebe Gartenfreundinnen und Gartenfreunde,</p><p>das Wasser in der Anlage wird am Samstag, dem 5. April, wieder angestellt. Bitte schließen Sie vorher alle Wasserhähne in Ihren Gärten, damit keine Schäden entstehen.</p><p>Wir erinnern außerdem an die Gemeinschaftsarbeit: Jedes Mitglied ist verpflichtet, im Jahr sechs Stunden für die Anlage zu leisten, zum Beispiel beim Heckenschnitt oder bei der Reinigung der Wege. Für jede nicht geleistete Stunde werden 15 Euro berechnet. Mitglieder über 75 Jahre sind von dieser Pflicht befreit. Die Termine hängen im Schaukasten am Vereinsheim aus.</p><p>Aus gegebenem Anlass weisen wir darauf hin, dass Gartenabfälle in der Anlage nicht mehr verbrannt werden dürfen. Sie sind im eigenen Garten zu kompostieren oder zur städtischen Sammelstelle zu bringen. Die Mittagsruhe von 13 bis 15 Uhr gilt weiterhin: In dieser Zeit dürfen Rasenmäher und andere laute Geräte nicht benutzt werden, sonntags den ganzen Tag nicht.</p><p>Mit freundlichen Grüßen<br>Der Vorstand</p>`,
        items: [
          { n: 13, q: 'Ein 60-jähriges Mitglied, das im Jahr nur vier Stunden mitgeholfen hat, muss dem Verein 30 Euro zahlen.', opts: RF, a: 0 },
          { n: 14, q: 'Gartenabfälle …', opts: ['dürfen nur noch außerhalb der Mittagsruhe verbrannt werden.', 'können die Mitglieder bei einer Sammelstelle der Stadt abgeben.', 'werden bei der Gemeinschaftsarbeit vom Verein abgeholt.'], a: 1 },
        ],
      },
      {
        html: `<h4>Bürgeramt Nordheim: Ausweise künftig nur noch mit Termin</h4><p>Nordheim. Wer einen Personalausweis oder Reisepass beantragen will, braucht im Bürgeramt ab dem 1. September einen Termin. Die offene Sprechstunde, zu der man bisher ohne Anmeldung kommen konnte, wird abgeschafft, weil Wartezeiten von über zwei Stunden zuletzt keine Seltenheit waren. Termine können online oder telefonisch gebucht werden. Ohne Termin werden nur noch fertige Dokumente ausgegeben und Meldebescheinigungen ausgestellt; dafür wird im Erdgeschoss ein eigener Schalter eingerichtet.</p><p>Neu ist auch, dass das Bürgeramt donnerstags bis 19 Uhr geöffnet bleibt, dafür aber freitags bereits um 12 Uhr statt wie bisher um 14 Uhr schließt. „Damit kommen wir vor allem Berufstätigen entgegen“, erklärte Amtsleiterin Dorothea Wieland. Die Stadt rät, neue Ausweise rechtzeitig zu beantragen, denn die Herstellung dauert derzeit etwa vier Wochen, bei Reisepässen vor den Sommerferien häufig noch länger.</p>`,
        items: [
          { n: 15, q: 'Wer seinen fertigen Ausweis abholen möchte, muss dafür ab September ebenfalls einen Termin buchen.', opts: RF, a: 1 },
          { n: 16, q: 'Durch die neuen Öffnungszeiten …', opts: ['ist das Bürgeramt freitags länger geöffnet als bisher.', 'entfällt der Schalter im Erdgeschoss.', 'kann man an einem Tag in der Woche auch nach Feierabend kommen.'], a: 2 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Kindergeld beantragen – das sollten Eltern wissen</h4>
<p>Kindergeld wird nicht automatisch gezahlt, sondern muss bei der Familienkasse beantragt werden. Der Antrag kann online ausgefüllt oder in Papierform eingereicht werden; ein Anruf genügt nicht. Benötigt werden unter anderem die steuerlichen Identifikationsnummern des Kindes und des Elternteils, der den Antrag stellt. Leben die Eltern getrennt, erhält nur derjenige das Geld, in dessen Haushalt das Kind lebt – eine Aufteilung auf beide Elternteile ist nicht vorgesehen.</p>
<p>Stellen Sie den Antrag möglichst bald nach der Geburt. Zwar wird Kindergeld auch rückwirkend gezahlt, jedoch höchstens für die letzten sechs Monate vor dem Monat, in dem der Antrag bei der Familienkasse eingegangen ist. Wer länger wartet, verliert also Geld.</p>
<p>Grundsätzlich besteht der Anspruch bis zum 18. Geburtstag. Danach wird nur noch weitergezahlt, wenn das Kind zum Beispiel eine Schule besucht, eine Ausbildung macht oder studiert, längstens jedoch bis zum 25. Geburtstag. Dafür müssen rechtzeitig Nachweise vorgelegt werden, etwa eine Schul- oder Ausbildungsbescheinigung.</p>
<p>Wichtig: Änderungen, die für den Anspruch von Bedeutung sind, müssen der Familienkasse unverzüglich mitgeteilt werden – etwa wenn das Kind die Ausbildung abbricht oder aus dem Haushalt auszieht. Zu viel gezahltes Kindergeld wird zurückgefordert.</p>`,
      items: [
        { n: 17, q: 'Eltern, die den Antrag erst ein Jahr nach der Geburt stellen, bekommen das Kindergeld trotzdem für die gesamte Zeit nachgezahlt.', opts: RF, a: 1 },
        { n: 18, q: 'Für eine 20-jährige Tochter, die noch in der Ausbildung ist, kann weiter Kindergeld gezahlt werden, sofern die Eltern dies belegen.', opts: RF, a: 0 },
        { n: 19, q: 'Getrennt lebende Eltern können sich das Kindergeld von der Familienkasse je zur Hälfte auszahlen lassen.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p><b>Schadensmeldung zur Haftpflichtversicherung Nr. HP-482 615</b></p>
<p>Sehr geehrte Damen und Herren,</p>
<p>hiermit melde ich Ihnen einen Schaden, der am 3. März entstanden ist. An diesem Tag habe ich meiner Nachbarin, Frau Okafor, beim Umzug geholfen. Als ich ihren Fernseher die Treppe hinuntertrug, bin ich gestolpert, ${gap(20)} das Gerät auf den Boden fiel. Dabei wurde ${gap(21)} der Bildschirm als auch das Gehäuse beschädigt. Der Fernseher, ${gap(22)} Frau Okafor erst vor einem halben Jahr 649 Euro bezahlt hat, lässt sich nach Auskunft eines Fachgeschäfts nicht mehr reparieren.</p>
<p>Die Rechnung für das Gerät sowie drei Fotos des Schadens lege ich diesem Schreiben bei. Die schriftliche Bestätigung des Fachgeschäfts ${gap(23)} mir leider erst nächste Woche zugeschickt; ich reiche sie dann sofort nach.</p>
<p>Ich bitte Sie, den Schaden zu prüfen und Frau Okafor den entsprechenden Betrag zu erstatten. Es ${gap(24)} sehr hilfreich, wenn Sie mir kurz mitteilen könnten, ob Sie noch weitere Unterlagen benötigen. ${gap(25)} Rückfragen erreichen Sie mich tagsüber unter der Nummer 0170 555 01 29.</p>
<p>Mit freundlichen Grüßen<br>Tomasz Wieczorek</p>`,
      items: [
        { n: 20, q: '', opts: ['damit', 'sodass', 'obwohl'], a: 1 },
        { n: 21, q: '', opts: ['entweder', 'weder', 'sowohl'], a: 2 },
        { n: 22, q: '', opts: ['für den', 'mit dem', 'den'], a: 0 },
        { n: 23, q: '', opts: ['hat', 'ist', 'wird'], a: 2 },
        { n: 24, q: '', opts: ['würde', 'wäre', 'hätte'], a: 1 },
        { n: 25, q: '', opts: ['Für', 'Zu', 'An'], a: 0 },
      ],
    }], { gaps: true }),
  ],
};
