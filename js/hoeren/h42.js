import { part, RF, AF } from './fmt.js';

export default {
  id: 'h42', title: 'Variante 2', about: 'Stadion, Schwimmbad, Möbellieferung, Flughafen · Temperatursturz, Baumarkt, Straßenbahn, Museumsnacht, Müllabfuhr · Bürgeramt, Umzugshilfe, Urlaubsplanung, Wohnungsbesichtigung · Selbstständig oder angestellt',
  parts: [
    part(1, [
      {
        audio: [['m1', 'Liebe Zuschauerinnen und Zuschauer, eine wichtige Durchsage. Wegen des Gewitters wird das Spiel für mindestens 30 Minuten unterbrochen. Bitte verlassen Sie die Stehplätze in den Blöcken A und B und gehen Sie unter das Dach der Haupttribüne. Wer in Block C sitzt, kann auf seinem Platz bleiben, da dieser Bereich überdacht ist. Um 16 Uhr 15 wird entschieden, ob weitergespielt wird. Sollte das Spiel abgesagt werden, behalten Ihre Eintrittskarten ihre Gültigkeit für den neuen Termin. Geld würde nur zurückgezahlt, wenn Sie nachweisen, dass Sie an diesem Tag nicht kommen können. Die Kioske bleiben während der Pause geöffnet.']],
        items: [{ n: 1, q: 'Was folgt aus der Durchsage für einen Zuschauer mit einer Karte für Block A?', opts: ['Er bleibt auf seinem Platz, weil dieser Bereich überdacht ist.', 'Er bekommt sein Geld zurück, sobald das Spiel abgesagt wird.', 'Er muss sich jetzt an einer anderen Stelle im Stadion unterstellen.'], a: 2 }],
      },
      {
        audio: [['f1', 'Liebe Badegäste, bitte beachten Sie: Das Sportbecken wird heute ab 17 Uhr für das Training des Schwimmvereins gebraucht. Von den sechs Bahnen bleiben dann nur zwei für die Öffentlichkeit frei. Das Sprungbecken wird um 18 Uhr geschlossen, weil dort ein Tauchkurs stattfindet. Das Nichtschwimmerbecken und die Rutsche können wie gewohnt bis 20 Uhr benutzt werden. Kinder unter sieben Jahren dürfen allerdings nur in Begleitung eines Erwachsenen rutschen. Außerdem wurde an der Kasse eine Kinderbrille abgegeben. Sie kann dort abgeholt werden. Und denken Sie bitte daran: Eine halbe Stunde vor Schluss wird niemand mehr ins Bad gelassen.']],
        items: [{ n: 2, q: 'Es ist 18 Uhr 30. Was können Badegäste jetzt nicht mehr tun?', opts: ['Im Sportbecken schwimmen.', 'Vom Brett ins Wasser springen.', 'Die Rutsche benutzen.'], a: 1 }],
      },
      {
        audio: [['m1', 'Guten Tag, Frau Yilmaz, Möbelhaus Hartwig, Krüger spricht. Es geht um Ihren Kleiderschrank. Die Lieferung war für Donnerstag geplant, aber eine der drei Türen ist beim Transport beschädigt worden. Wir könnten den Schrank trotzdem am Donnerstag bringen und aufbauen, die fehlende Tür würde dann in etwa zwei Wochen nachgeliefert. Oder wir warten, bis alles vollständig ist, dann kämen wir am Freitag, dem 20. Für den Aufbau müsste in beiden Fällen jemand von 8 bis 12 Uhr zu Hause sein. Wenn wir bis Dienstagabend nichts von Ihnen hören, bleibt es beim Donnerstag. Als Entschuldigung werden Ihnen die Lieferkosten von 45 Euro erlassen.']],
        items: [{ n: 3, q: 'Frau Yilmaz möchte den Schrank erst haben, wenn nichts mehr fehlt. Was muss sie tun?', opts: ['Sich vor Mittwoch beim Möbelhaus melden.', 'Nichts, denn ohne Anruf kommt die Firma erst am Freitag, dem 20.', 'Für die zweite Lieferung 45 Euro bezahlen.'], a: 0 }],
      },
      {
        audio: [['f1', 'Achtung, eine Information für die Passagiere des Fluges nach Lissabon um 13 Uhr 20. Wegen eines technischen Problems wird statt der geplanten Maschine ein kleineres Flugzeug eingesetzt. Der Abflug verzögert sich dadurch auf 14 Uhr 50, und das Gate wurde von B 12 auf B 27 geändert. Da nicht alle Plätze zur Verfügung stehen, werden Freiwillige gesucht, die erst mit der Abendmaschine um 19 Uhr 05 fliegen. Sie erhalten dafür einen Gutschein über 150 Euro und ein Essen im Flughafenrestaurant. Wer Interesse hat, meldet sich bitte am Schalter neben Gate B 12. Alle anderen Fluggäste werden gebeten, direkt zum neuen Gate zu gehen.']],
        items: [{ n: 4, q: 'Herr Pires hat es nicht eilig und möchte den Gutschein haben. Wohin soll er jetzt gehen?', opts: ['Zum Gate B 27.', 'Zu dem Schalter an dem Gate, das zuerst geplant war.', 'Ins Flughafenrestaurant.'], a: 1 }],
      },
    ]),
    part(2, [
      {
        audio: [['f1', 'Das Wetter: Genießen Sie den heutigen Montag, denn mit 24 Grad ist er vorerst der letzte warme Tag. In der Nacht erreicht uns eine Kaltfront aus Norden. Morgen, am Dienstag, werden an der Küste nur noch 11 Grad gemessen, im Binnenland 14. Dazu kommt kräftiger Wind, der sich am Mittwoch wieder legt. Wärmer wird es dadurch aber nicht: Am Mittwoch gehen die Werte überall sogar noch um weitere 3 Grad zurück, und in den Nächten ist Bodenfrost möglich. Gartenbesitzern wird geraten, empfindliche Pflanzen ins Haus zu holen. Erst zum Wochenende hin könnte es wieder etwas milder werden, sicher ist das jedoch nicht.']],
        items: [{ n: 5, q: 'Wie warm wird es am Mittwoch an der Küste?', opts: ['8 Grad.', '11 Grad.', '14 Grad.'], a: 0 }],
      },
      {
        audio: [['m1', 'Jetzt renovieren und sparen! Im Baumarkt Holzinger in Westhofen läuft bis Samstag die große Farbenwoche. Auf alle Wandfarben bekommen Sie 20 Prozent Rabatt, auf Pinsel und Rollen 10 Prozent. Tapeten sind von der Aktion ausgenommen. Wer für mehr als 100 Euro einkauft, dem wird die Ware kostenlos nach Hause gebracht. Das gilt allerdings nur innerhalb von Westhofen. Sonst würde die Lieferung 15 Euro kosten. Und am Freitag zeigt unser Malermeister um 16 Uhr, wie man eine Decke streicht, ohne dass es tropft. Die Teilnahme ist frei, eine Anmeldung an der Information wird aber empfohlen, weil nur zwölf Personen mitmachen können.']],
        items: [{ n: 6, q: 'Frau Engel kauft nur Tapeten für 80 Euro und lässt sie nach Hause bringen. Was gilt für sie?', opts: ['Sie bekommt 20 Prozent Rabatt, und die Lieferung ist kostenlos.', 'Sie bekommt keinen Preisnachlass und muss auch den Transport bezahlen.', 'Sie bekommt 10 Prozent Rabatt, zahlt aber 15 Euro für die Lieferung.'], a: 1 }],
      },
      {
        audio: [['f1', 'Hinweise für Fahrgäste der Verkehrsbetriebe: Wegen Gleisarbeiten fährt die Straßenbahnlinie 4 von Montag bis Mittwoch nicht zwischen Hauptbahnhof und Klinikum. Auf diesem Abschnitt werden Ersatzbusse eingesetzt, die alle zehn Minuten am Bahnhofsvorplatz abfahren. Die Haltestelle Marktplatz kann von den Bussen nicht bedient werden. Fahrgäste dorthin steigen bitte am Theater aus und gehen etwa fünf Minuten zu Fuß. Die Linien 2 und 7 sind von den Arbeiten nicht betroffen. Die Linie 7 fährt das Klinikum allerdings nur bis 20 Uhr an, danach endet sie schon am Theater. Fahrräder werden in den Ersatzbussen nicht mitgenommen. Bitte planen Sie für Ihre Fahrt mehr Zeit ein.']],
        items: [{ n: 7, q: 'Herr Lenz will am Dienstag um 21 Uhr vom Hauptbahnhof zum Klinikum. Wie kommt er hin?', opts: ['Mit der Linie 7, die direkt am Klinikum hält.', 'Mit einem Bus, der vor dem Bahnhof abfährt.', 'Mit der Linie 4 und fünf Minuten Fußweg.'], a: 1 }],
      },
      {
        audio: [['m1', 'Unser Veranstaltungstipp: Am Samstag findet in Lindenberg die Lange Nacht der Museen statt. Von 18 Uhr bis Mitternacht sind elf Häuser geöffnet. Eine Karte für alle Museen kostet 12 Euro, mit Ermäßigung 8 Euro. Familienkarten werden für 25 Euro angeboten. Im Preis ist auch der Museumsbus enthalten, der alle Häuser verbindet. Besonders beliebt ist die Führung durch das Technikmuseum um 19 Uhr und um 21 Uhr. Dafür werden Platzkarten gebraucht. Die gibt es nicht im Internet, sondern nur am Abend selbst an der Kasse des Technikmuseums, und zwar ab 18 Uhr. Im letzten Jahr waren sie nach einer halben Stunde vergeben.']],
        items: [{ n: 8, q: 'Familie Simon möchte um 19 Uhr an der Führung teilnehmen. Was sollte sie tun?', opts: ['Die Platzkarten vorher im Internet bestellen.', 'Gleich zu Beginn des Abends zum Technikmuseum gehen.', 'Im Museumsbus eine Familienkarte für 25 Euro kaufen.'], a: 1 }],
      },
      {
        audio: [['f1', 'Aus dem Rathaus: Ab dem 1. April ändert sich in Grünwalde die Müllabfuhr. Die Biotonne wird dann nicht mehr alle zwei Wochen, sondern jede Woche geleert, und zwar immer mittwochs. Der Restmüll wird dafür nur noch alle vier Wochen abgeholt statt wie bisher alle zwei. Wem das nicht reicht, der kann bis zum 15. März eine größere Tonne beantragen. Dafür würden pro Jahr 36 Euro mehr berechnet. Für Papier und Glas bleibt alles beim Alten. Die Stadt begründete die Entscheidung damit, dass im Restmüll zu viele Küchenabfälle gefunden worden seien. Der neue Abfallkalender wird im März an alle Haushalte verteilt.']],
        items: [{ n: 9, q: 'Was möchte die Stadt mit der Änderung erreichen?', opts: ['Dass alle Haushalte 36 Euro mehr für den Restmüll bezahlen.', 'Dass Papier und Glas öfter abgeholt werden.', 'Dass Essensreste häufiger in der richtigen Tonne landen.'], a: 2 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Mitarbeiterin', m1: 'Herr Petrov' },
        audio: [
          ['f1', 'Bürgeramt Steinbach, Lohmann, guten Tag.'],
          ['m1', 'Guten Tag, Petrov. Mein Personalausweis läuft am 30. Juni ab, und ich brauche einen neuen. Wann könnte ich vorbeikommen?'],
          ['f1', 'Der nächste freie Termin wäre am 4. Juni um 8 Uhr 40.'],
          ['m1', 'Erst im Juni? Wir fliegen am 20. Juni in den Urlaub. Wie lange dauert es denn, bis der Ausweis fertig ist?'],
          ['f1', 'Im Moment etwa vier Wochen.'],
          ['m1', 'Dann käme er ja erst Anfang Juli. Ist das ein Problem?'],
          ['f1', 'Wohin reisen Sie denn, und wie lange?'],
          ['m1', 'Nach Spanien, für zwei Wochen.'],
          ['f1', 'Dann würde ich das nicht riskieren, denken Sie an den Rückflug. Sie könnten aber zusätzlich einen vorläufigen Ausweis beantragen. Der wird sofort ausgestellt und gilt drei Monate.'],
          ['m1', 'Kostet der extra?'],
          ['f1', 'Ja, 10 Euro, zusätzlich zu den 37 Euro für den normalen.'],
          ['m1', 'Na gut, dann machen wir das so. Was muss ich mitbringen?'],
          ['f1', 'Den alten Ausweis und ein aktuelles Passbild. Fotos können übrigens auch bei uns am Automaten gemacht werden.'],
          ['m1', 'Gut zu wissen. Meine Frau meinte, dass man auch eine Geburtsurkunde braucht.'],
          ['f1', 'Nein, die wird nur verlangt, wenn der alte Ausweis verloren gegangen ist.'],
          ['m1', 'Dann nehme ich den Termin am 4. Juni. Vielen Dank.'],
        ],
        items: [
          { n: 10, q: 'Der alte Ausweis von Herrn Petrov wäre am Ende seiner Reise nicht mehr gültig.', opts: RF, a: 0 },
          { n: 11, q: 'Wie viel bezahlt Herr Petrov für die Ausweise insgesamt?', opts: ['47 Euro.', '37 Euro.', '10 Euro.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Frau Albrecht', m1: 'Herr Costa' },
        audio: [
          ['f1', 'Hallo Herr Costa, gut, dass ich Sie treffe. Ich ziehe ja am Samstag aus, und nun hat mir mein Bruder abgesagt. Könnten Sie mir vielleicht helfen?'],
          ['m1', 'Am Samstag? Vormittags muss ich arbeiten, bis eins. Danach hätte ich Zeit.'],
          ['f1', 'Der Transporter ist leider nur von 8 bis 13 Uhr gemietet. Länger hätte er das Doppelte gekostet.'],
          ['m1', 'Hm. Was müsste denn getragen werden?'],
          ['f1', 'Die Kartons schaffe ich mit meiner Freundin allein. Es geht um die Waschmaschine und das Sofa, die bekommen wir zu zweit nicht die Treppe hinunter.'],
          ['m1', 'Und wenn wir die schweren Sachen schon am Freitagabend nach unten bringen? In den Keller zum Beispiel.'],
          ['f1', 'Der Keller ist schon leer und abgegeben. Aber Frau Winter im Erdgeschoss hat gesagt, dass ich Sachen über Nacht in ihrem Flur abstellen darf.'],
          ['m1', 'Na, dann machen wir es so. Ich komme am Freitag gegen sieben, vorher bin ich mit meinem Sohn beim Training.'],
          ['f1', 'Wunderbar! Am Samstag müssten die Sachen dann nur noch vom Flur in den Wagen.'],
          ['m1', 'Das schaffen Sie zu zweit, da sind ja keine Stufen mehr.'],
          ['f1', 'Bestimmt. Vielen Dank, dafür lade ich Sie in der neuen Wohnung zum Essen ein.'],
          ['m1', 'Da sage ich nicht Nein.'],
        ],
        items: [
          { n: 12, q: 'Herr Costa hilft am Samstag beim Einladen, sobald er von der Arbeit kommt.', opts: RF, a: 1 },
          { n: 13, q: 'Wo stehen die Waschmaschine und das Sofa in der Nacht zum Samstag?', opts: ['Unten im Keller.', 'Schon im Transporter.', 'Bei einer anderen Hausbewohnerin.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Frau Dogan', m1: 'Herr Brenner' },
        audio: [
          ['f1', 'Herr Brenner, haben Sie meinen Urlaubsantrag schon gesehen? Es geht um die ersten drei Augustwochen.'],
          ['m1', 'Ja, und da gibt es leider ein Problem. Herr Wolf hat für die ersten beiden Augustwochen schon im Januar eingereicht, und Frau Simic ist bis Ende August krankgeschrieben. Zu dritt können Sie nicht fehlen.'],
          ['f1', 'Aber meine Kinder haben nur im Sommer Ferien. Letztes Jahr habe ich schon verzichtet und bin erst im Oktober gefahren.'],
          ['m1', 'Das weiß ich. Wie wäre es mit den ersten drei Ferienwochen im Juli?'],
          ['f1', 'Da hat mein Mann noch keinen Urlaub, er bekommt erst ab der letzten Juliwoche frei.'],
          ['m1', 'Und wenn Sie in der letzten Juliwoche anfangen und drei Wochen bleiben?'],
          ['f1', 'Dann wären Herr Wolf und ich aber doch zwei Wochen gleichzeitig weg.'],
          ['m1', 'Stimmt. Ich habe allerdings schon mit ihm gesprochen. Er wäre bereit, erst Mitte August zu fahren, wenn er dafür den Brückentag im Oktober bekommt.'],
          ['f1', 'Den wollte eigentlich ich nehmen. Na gut, den kann er haben. Der Sommer ist mir wichtiger.'],
          ['m1', 'Dann trage ich es so ein: Sie ab der letzten Juliwoche, Herr Wolf danach.'],
          ['f1', 'Danke. Und sagen Sie ihm bitte auch von mir Danke.'],
          ['m1', 'Das mache ich gern.'],
        ],
        items: [
          { n: 14, q: 'Frau Dogan bekommt ihren Urlaub genau in den Wochen, die sie beantragt hat.', opts: RF, a: 1 },
          { n: 15, q: 'Was bekommt Herr Wolf dafür, dass er seinen Urlaub verschiebt?', opts: ['Einen freien Tag im Herbst, den auch Frau Dogan haben wollte.', 'Eine zusätzliche Urlaubswoche im August.', 'Drei Wochen Urlaub im Juli.'], a: 0 },
        ],
      },
      {
        who: { m1: 'Herr Falk', f1: 'Frau Moreno' },
        audio: [
          ['m1', 'So, Frau Moreno, das wäre die Wohnung. Drei Zimmer, 74 Quadratmeter, und die Küche ist schon eingebaut.'],
          ['f1', 'Schön hell. In der Anzeige standen 780 Euro. Ist das mit Nebenkosten?'],
          ['m1', 'Nein, das ist die Kaltmiete. Dazu kommen 190 Euro Nebenkosten, zusammen also 970.'],
          ['f1', 'Mehr als 1000 im Monat können wir uns nicht leisten. Und der Stellplatz im Hof?'],
          ['m1', 'Der würde 40 Euro im Monat kosten, er muss aber nicht gemietet werden.'],
          ['f1', 'Mein Mann braucht das Auto für die Arbeit. Auf der Straße findet man hier abends wohl nichts?'],
          ['m1', 'Schwierig. Aber Frau Seidel aus dem zweiten Stock hat mir gesagt, dass sie ihren Platz hinter dem Haus abgeben möchte, weil sie kein Auto mehr hat. Der kostet nur 25.'],
          ['f1', 'Das ginge gerade noch. Ab wann wäre die Wohnung frei?'],
          ['m1', 'Ab dem 1. Mai. Der Mieter vor Ihnen streicht noch die Wände.'],
          ['f1', 'Wir müssen aus unserer Wohnung erst Ende Mai raus. Könnten wir auch am 1. Juni anfangen?'],
          ['m1', 'Einen Monat leer stehen lassen möchte ich sie nicht. Wie wäre es mit Mitte Mai? Dann hätten Sie zwei Wochen für den Umzug.'],
          ['f1', 'Einverstanden. Ich bespreche es heute Abend mit meinem Mann und rufe Sie morgen an.'],
        ],
        items: [
          { n: 16, q: 'Mit dem Stellplatz im Hof wäre die Wohnung für Familie Moreno zu teuer.', opts: RF, a: 0 },
          { n: 17, q: 'Wie endet das Gespräch?', opts: ['Frau Moreno mietet die Wohnung ab dem 1. Juni.', 'Frau Moreno zieht schon am 1. Mai ein.', 'Die Miete könnte mitten im Monat beginnen, falls auch ihr Mann zustimmt.'], a: 2 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 2,
        audio: [['f1', 'Viele denken, als Selbstständige hat man ein bequemes Leben: ausschlafen, freinehmen, wann man will. Ich habe das früher auch geglaubt. Seit vier Jahren habe ich nun meinen eigenen Friseursalon, und die Wahrheit ist: Ich stehe sechs Tage in der Woche im Laden, und abends mache ich noch die Abrechnung. Als Angestellte war ich um fünf zu Hause. Trotzdem würde ich nicht zurückwollen. Wenn eine Kundin zufrieden hinausgeht, weiß ich, dass das mein Erfolg ist, und dieses Gefühl hatte ich vorher nie.']],
        items: [],
      },
      {
        audio: [['m1', 'Man sagt ja immer, wer sich selbstständig macht, hat einen großen Traum. Bei mir war das überhaupt nicht so. Ich war zwanzig Jahre Lagerarbeiter, dann wurde die Firma geschlossen. Mit 52 habe ich über sechzig Bewerbungen geschrieben und nur Absagen bekommen. Da habe ich mir gesagt: Dann fährst du eben selbst. Jetzt habe ich einen kleinen Kurierdienst. Reich werde ich damit nicht, und freie Zeit habe ich auch kaum. Aber ich habe wieder Arbeit, und das war für mich das Einzige, was zählte.']],
        items: [{ n: 18, q: '', opts: AF, a: 5 }],
      },
      {
        audio: [['f2', 'Meine Schwester hat ein eigenes Café und sagt immer, ich sollte das auch versuchen, ich wäre doch eine gute Köchin. Ehrlich gesagt hat mich die Idee eine Zeit lang gereizt. Aber dann sehe ich, wie sie im Winter nachts wach liegt, weil die Gäste wegbleiben und die Miete trotzdem bezahlt werden muss. Ich arbeite in der Küche einer Klinik. Das ist vielleicht nicht aufregend, und manches würde ich anders machen als mein Chef. Aber am Monatsende ist mein Geld auf dem Konto, und darauf möchte ich nicht verzichten.']],
        items: [{ n: 19, q: '', opts: AF, a: 0 }],
      },
      {
        audio: [['m2', 'Früher hätte ich gesagt, dass eine feste Stelle das Beste ist, was einem passieren kann. Ich war Elektriker in einer großen Firma, gutes Gehalt, sichere Sache. Aber die Schichten wurden mir vorgeschrieben, und meine Tochter habe ich oft tagelang kaum gesehen. Heute bin ich mein eigener Chef. Ich verdiene eher etwas weniger als damals, das gebe ich zu. Dafür nehme ich freitags keine Aufträge mehr an und hole die Kleine von der Schule ab. Genau dafür habe ich diesen Schritt gemacht.']],
        items: [{ n: 20, q: '', opts: AF, a: 1 }],
      },
    ], {
      topic: 'Thema: Selbstständig oder angestellt',
      stmts: [
        'Ein sicheres Einkommen ist mir wichtiger, als alles selbst zu entscheiden.',
        'Ich bin selbstständig geworden, um meine Arbeitszeit selbst zu bestimmen.',
        'Seit ich selbstständig bin, arbeite ich mehr als früher, bereue es aber nicht.',
        'Ich habe mich selbstständig gemacht, um endlich besser zu verdienen.',
        'Ohne Unterstützung vom Staat hätte ich meine Firma nicht gründen können.',
        'Ich habe mich selbstständig gemacht, weil mich niemand mehr einstellen wollte.',
      ],
    }),
  ],
};
