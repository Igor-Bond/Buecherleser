import { part, RF, AF } from './fmt.js';

export default {
  id: 'h36', title: 'Variante 6', about: 'Baumarkt, Stromausfall, Fensterreparatur, Schwimmbad · Dauerregen, Küchenstudio, Gleisarbeiten, Sommerkino, Bibliothek · Autowerkstatt, Fundbüro, Transporter, Urlaubsantrag · Bargeld oder Karte',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Liebe Kundinnen und Kunden, willkommen im Baumarkt Hellweger. Heute erhalten Sie zwanzig Prozent Rabatt auf alle Wandfarben, außer auf bereits reduzierte Ware. Der Rabatt wird an der Kasse abgezogen, allerdings nur, wenn Sie Ihre Kundenkarte vorzeigen. Sie haben noch keine? Die bekommen Sie kostenlos an der Information, gleich neben dem Eingang. Außerdem ein Hinweis: Unser Leihanhänger für große Einkäufe ist heute bis 16 Uhr vergeben, danach können Sie ihn wieder für zwei Stunden kostenlos nutzen. Und in der Gartenabteilung berät Sie bis 14 Uhr eine Fachfrau zum Thema Rasenpflege. Wir wünschen einen angenehmen Einkauf.']],
        items: [{ n: 1, q: 'Was muss man tun, um Wandfarbe heute billiger zu bekommen?', opts: ['Bereits reduzierte Farbe aussuchen.', 'Vor 16 Uhr an der Kasse bezahlen.', 'Beim Bezahlen seine Karte vom Baumarkt zeigen.'], a: 2 }],
      },
      {
        audio: [['m1', 'Willkommen bei den Energiewerken Talheim. Zurzeit gibt es eine Störung der Stromversorgung in den Stadtteilen Oberdorf und Mühlenfeld. Unsere Techniker arbeiten bereits daran. In Oberdorf fließt der Strom voraussichtlich ab 15 Uhr wieder, in Mühlenfeld erst gegen 18 Uhr, weil dort ein Kabel ausgetauscht werden muss. Diese Störung müssen Sie nicht noch einmal melden. Bleiben Sie nur dann in der Leitung, wenn bei Ihnen in einem anderen Stadtteil der Strom ausgefallen ist oder wenn Sie ein beschädigtes Kabel gesehen haben. Schalten Sie Herd und Bügeleisen bitte aus, damit nichts passiert, wenn der Strom zurückkommt. Aktuelle Informationen finden Sie auch auf unserer Internetseite.']],
        items: [{ n: 2, q: 'Wer soll am Telefon warten?', opts: ['Kunden aus Mühlenfeld, die um 18 Uhr noch keinen Strom haben.', 'Kunden ohne Strom, die weder in Oberdorf noch in Mühlenfeld wohnen.', 'Kunden, die die Störung in Oberdorf melden möchten.'], a: 1 }],
      },
      {
        audio: [['f1', 'Guten Tag, Herr Markovic, hier ist Frau Engel von der Hausverwaltung Engel und Roth. Es geht um Ihr undichtes Küchenfenster. Der Handwerker, Herr Tiede, kommt am Dienstag, und zwar nicht nachmittags, wie ich zuerst geschrieben habe, sondern zwischen 8 und 10 Uhr. Falls Sie da nicht zu Hause sein können, geben Sie den Schlüssel bitte bei Frau Lutz im zweiten Stock ab, sie ist einverstanden. Bei uns im Büro können Sie ihn leider nicht abgeben, wir sind am Dienstag nicht besetzt. Und räumen Sie bitte vorher die Fensterbank frei. Die Kosten übernimmt natürlich der Eigentümer. Auf Wiederhören.']],
        items: [{ n: 3, q: 'Was soll Herr Markovic tun, wenn er am Dienstagmorgen arbeiten muss?', opts: ['Den Schlüssel ins Büro der Hausverwaltung bringen.', 'Mit Herrn Tiede einen Termin am Nachmittag ausmachen.', 'Seinen Schlüssel bei einer Nachbarin lassen.'], a: 2 }],
      },
      {
        audio: [['m1', 'Liebe Badegäste, bitte beachten Sie: Wegen eines Schwimmwettkampfs der Schulen ist das große Becken heute von 14 bis 17 Uhr für den normalen Badebetrieb gesperrt. Das Nichtschwimmerbecken und das Kinderbecken bleiben geöffnet. Die Rutsche wird allerdings schon um 13 Uhr 30 geschlossen, weil dort die Zuschauerplätze aufgebaut werden. Die Sauna ist von der Sperrung nicht betroffen. Wer nur schwimmen wollte und das Bad deshalb vor 14 Uhr verlässt, bekommt an der Kasse einen Gutschein für einen kostenlosen Besuch. Bewahren Sie dafür bitte Ihre Eintrittskarte auf. Ab 17 Uhr 15 steht das große Becken wieder allen zur Verfügung.']],
        items: [{ n: 4, q: 'Was gilt für Gäste, die wegen der Sperrung früher gehen?', opts: ['Sie dürfen an einem anderen Tag gratis wiederkommen.', 'Sie bekommen an der Kasse ihr Eintrittsgeld zurück.', 'Sie bekommen einen Gutschein für die Sauna.'], a: 0 }],
      },
    ]),
    part(2, [
      {
        audio: [['f1', 'Das Wetter: Der Dauerregen hält an. Bis morgen Mittag fallen noch einmal bis zu 40 Liter pro Quadratmeter, besonders im Osten des Sendegebiets. Die Pegel der kleineren Flüsse steigen weiter; an der Sülme ist die Uferstraße in Brückstedt bereits gesperrt. Für die Lahne dagegen gibt es bisher keine Warnung. Keller in Flussnähe sollten Sie vorsichtshalber ausräumen. Morgen Nachmittag lässt der Regen nach. Trocken bleibt es aber erst am Freitag, und das auch nur im Westen, im Osten fallen noch einzelne Schauer. Die Temperaturen ändern sich kaum: tagsüber um 11 Grad, nachts 7 Grad.']],
        items: [{ n: 5, q: 'Was sagt der Wetterbericht über den Freitag?', opts: ['Dann bleibt es im ganzen Sendegebiet trocken.', 'Dann wird es deutlich wärmer als heute.', 'Dann muss man in einem Teil der Region noch mit Regen rechnen.'], a: 2 }],
      },
      {
        audio: [['m1', 'Träumen Sie von einer neuen Küche? Das Küchenstudio Brenner in der Gerberstraße feiert zehnjähriges Jubiläum. Bis zum 30. April planen wir Ihre Küche kostenlos, bei Ihnen zu Hause oder bei uns im Studio. Und wenn Sie sich für eine Küche ab 5000 Euro entscheiden, schenken wir Ihnen den Geschirrspüler dazu. Lieferung und Aufbau sind im Umkreis von 30 Kilometern im Preis enthalten; nur für den Anschluss von Wasser und Herd berechnen wir pauschal 150 Euro. Ihre alte Küche bauen wir auf Wunsch ohne Aufpreis ab, entsorgen müssen Sie sie allerdings selbst. Küchenstudio Brenner – montags bis samstags ab 10 Uhr.']],
        items: [{ n: 6, q: 'Wofür muss man beim Küchenstudio Brenner extra bezahlen?', opts: ['Für die Arbeiten an Wasserleitung und Herd.', 'Für die Planung bei sich zu Hause.', 'Für den Abbau der alten Küche.'], a: 0 }],
      },
      {
        audio: [['f1', 'Ein Hinweis für Bahnreisende: Zwischen Altenberg und Seefeld werden an diesem Wochenende die Gleise erneuert. Von Samstag 6 Uhr bis Sonntag 22 Uhr fahren auf diesem Abschnitt keine Regionalzüge. Stattdessen fahren Busse, die an allen Bahnhöfen halten; sie brauchen aber etwa 25 Minuten länger. Fahrräder können in den Bussen nicht mitgenommen werden, Kinderwagen und Rollstühle dagegen schon. Die Schnellzüge nach Nordhafen fallen nicht aus, sie werden umgeleitet und halten nur nicht in Seefeld. Wer dorthin möchte, steigt in Altenberg in den Bus um. Am Montag fahren alle Züge wieder nach Plan.']],
        items: [{ n: 7, q: 'Was erfahren Reisende, die am Wochenende mit dem Schnellzug nach Seefeld wollen?', opts: ['Sie kommen nur mit Umsteigen ans Ziel.', 'Ihr Zug hält 25 Minuten später in Seefeld.', 'Ihr Zug fällt am Wochenende ganz aus.'], a: 0 }],
      },
      {
        audio: [['m1', 'Unser Kulturtipp: Am Freitag beginnt im Stadtgarten von Rosenau das Sommerkino unter freiem Himmel. Gezeigt werden bis Ende August jeden Freitag und Samstag Filme für die ganze Familie. Einlass ist um 20 Uhr, der Film beginnt aber erst, wenn es dunkel ist, also gegen 21 Uhr 30. Karten kosten 7 Euro, Kinder bis zwölf Jahre zahlen nichts, allerdings nur in Begleitung eines Erwachsenen. Stühle gibt es nicht, bringen Sie also Decken oder Kissen mit. Eigenes Essen ist erlaubt, Glasflaschen sind dagegen verboten. Bei Regen wird die Vorstellung auf den Sonntag verschoben, die Karten bleiben gültig.']],
        items: [{ n: 8, q: 'Was erfährt man über das Sommerkino?', opts: ['Bei Regen bekommt man das Geld für die Karten zurück.', 'Ein zehnjähriges Kind zahlt nichts, wenn ein Erwachsener mitkommt.', 'Der Film fängt um 20 Uhr an.'], a: 1 }],
      },
      {
        audio: [['f1', 'Aus dem Rathaus von Grünstadt: Die Stadtbibliothek zieht um. Das alte Gebäude am Markt schließt am 14. Juni endgültig, die neue Bibliothek im ehemaligen Postamt öffnet am 1. Juli. In den Wochen dazwischen können keine Bücher ausgeliehen werden. Wer noch Bücher zu Hause hat, muss sich keine Sorgen machen: Die Leihfrist wird automatisch bis zum 15. Juli verlängert, Mahngebühren fallen in dieser Zeit nicht an. Zurückgeben kann man Bücher während des Umzugs allerdings nur am Bücherbus, der dienstags auf dem Marktplatz steht. Am neuen Standort gibt es dann längere Öffnungszeiten und erstmals auch ein Lesecafé.']],
        items: [{ n: 9, q: 'Was können Leser während des Umzugs tun?', opts: ['Am Bücherbus neue Bücher ausleihen.', 'Bücher im alten Gebäude am Markt abgeben.', 'Ihre Bücher später als geplant zurückbringen, ohne dass es etwas kostet.'], a: 2 }],
      },
    ]),
    part(3, [
      {
        who: { m1: 'Herr Brandl', f1: 'Frau Nowicka' },
        audio: [
          ['m1', 'Autohaus Brandl, Werkstatt, guten Tag.'],
          ['f1', 'Guten Tag, Nowicka. Bei meinem Wagen leuchtet seit gestern eine gelbe Lampe, und der Motor ruckelt beim Anfahren. Kann ich heute noch vorbeikommen?'],
          ['m1', 'Heute ist schlecht, wir sind … also, anschauen könnte ich ihn frühestens am Donnerstag.'],
          ['f1', 'Donnerstag? Ich brauche das Auto doch für die Arbeit.'],
          ['m1', 'Mit der gelben Lampe können Sie noch fahren, nur bei Rot müssten Sie sofort stehen bleiben. Aber wenn der Motor ruckelt … Wissen Sie was, bringen Sie ihn morgen früh um sieben, dann schaue ich vor dem ersten Kunden kurz rein.'],
          ['f1', 'Morgen um sieben, hm, da bringe ich meinen Sohn zur – nein, warten Sie, das kann mein Mann machen. Gut, sieben Uhr.'],
          ['m1', 'Reparieren kann ich morgen aber nur, wenn es eine Kleinigkeit ist. Falls ein Teil bestellt werden muss, bleibt der Wagen bis Freitag hier.'],
          ['f1', 'Und wie komme ich dann zur Arbeit? Haben Sie einen Leihwagen?'],
          ['m1', 'Schon, für 25 Euro am Tag. Der ist allerdings erst ab Mittwoch frei.'],
          ['f1', 'Morgen ist Dienstag … Dann nehme ich morgen eben die Bahn und hole den Leihwagen am Mittwoch, falls nötig.'],
          ['m1', 'So machen wir es. Ich rufe Sie morgen bis neun an und sage Ihnen, was es kostet.'],
          ['f1', 'Danke, bis morgen.'],
        ],
        items: [
          { n: 10, q: 'Frau Nowicka bekommt ihr Auto morgen auf jeden Fall repariert zurück.', opts: RF, a: 1 },
          { n: 11, q: 'Wie kommt Frau Nowicka morgen zur Arbeit?', opts: ['Mit öffentlichen Verkehrsmitteln.', 'Mit einem Leihwagen für 25 Euro.', 'Mit ihrem Mann, der sie hinbringt.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Frau Jost', m1: 'Herr Adeyemi' },
        audio: [
          ['f1', 'Fundbüro der Stadt, guten Tag. Was kann ich für Sie tun?'],
          ['m1', 'Guten Tag. Ich habe am Samstag meinen Rucksack verloren, im Bus der Linie 31, glaube ich. Oder an der Haltestelle. Ein dunkelblauer, mit einem Laptop drin.'],
          ['f1', 'Am Samstag wurden zwei dunkelblaue Rucksäcke abgegeben, beide mit Laptop. Was war denn sonst noch drin?'],
          ['m1', 'Eine Brotdose, ein Ladekabel und – ach ja, ein Schlüsselbund mit einem roten Anhänger.'],
          ['f1', 'Roter Anhänger, ja, dann ist es dieser hier.'],
          ['m1', 'Gott sei Dank! Kann ich ihn gleich mitnehmen?'],
          ['f1', 'Im Prinzip ja. Ich brauche Ihren Ausweis, und es kostet eine Gebühr von 10 Euro. Hm, Moment. Bei teuren Geräten brauche ich außerdem einen Nachweis, dass der Laptop Ihnen gehört. Die Rechnung zum Beispiel.'],
          ['m1', 'Die Rechnung? Die habe ich zu Hause, wenn überhaupt. Reicht es nicht, wenn ich den Laptop einschalte und mein Passwort eingebe?'],
          ['f1', 'Doch, das geht auch. Aber der Akku ist leer, das habe ich schon probiert.'],
          ['m1', 'Das Ladekabel ist doch im Rucksack!'],
          ['f1', 'Stimmt, natürlich. Dann machen wir das so, da drüben ist eine Steckdose. Den Rucksack und den Rest können Sie sowieso schon haben. Ihren Ausweis bitte.'],
          ['m1', 'Hier. Kann ich mit Karte zahlen?'],
          ['f1', 'Leider nur bar.'],
        ],
        items: [
          { n: 12, q: 'Herr Adeyemi kann zeigen, dass der Laptop ihm gehört, ohne die Rechnung von zu Hause zu holen.', opts: RF, a: 0 },
          { n: 13, q: 'Woran erkennt Frau Jost den richtigen Rucksack?', opts: ['An etwas, das an den Schlüsseln hängt.', 'An der dunkelblauen Farbe.', 'An dem Laptop, der im Rucksack liegt.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Lena', m1: 'Karim' },
        audio: [
          ['f1', 'Karim, wir müssen noch den Transporter für den Umzug bestellen. Ich habe geschaut: Bei Mietwagen Sturm kostet er am Samstag 89 Euro.'],
          ['m1', 'Samstag ist doch am teuersten. Nehmen wir ihn lieber am Freitag, da kostet er bestimmt weniger.'],
          ['f1', '59 Euro, ja. Aber am Freitag arbeitest du bis vier, und ich allein –'],
          ['m1', 'Ich könnte mir freinehmen. Obwohl … nein, am Freitag ist die Übergabe mit dem neuen Kollegen, da kann ich nicht fehlen.'],
          ['f1', 'Siehst du. Also doch Samstag?'],
          ['m1', 'Warte mal. Was ist mit Freitagabend? Wenn wir den Wagen um fünf holen und über Nacht behalten –'],
          ['f1', 'Dann zahlen wir zwei Tage, das habe ich schon gefragt. Außer wir nehmen den Wochenendtarif: von Freitag 17 Uhr bis Montag 8 Uhr für 119 Euro.'],
          ['m1', '119 Euro? Das ist mehr als der Samstag allein.'],
          ['f1', 'Schon, aber dann müssen wir nicht alles an einem Tag schaffen. Und dein Bruder kann sowieso erst am Sonntag helfen.'],
          ['m1', 'Stimmt, ohne Tarek kriegen wir das Sofa und die Waschmaschine nicht die Treppe runter. Na gut, dann den Wochenendtarif.'],
          ['f1', 'Ich buche gleich. Den Führerschein brauchen sie nur von dem, der fährt.'],
          ['m1', 'Dann trag mich ein. Du fährst ja nicht gern so große Autos.'],
        ],
        items: [
          { n: 14, q: 'Karim nimmt sich am Freitag frei, damit sie den Transporter günstiger bekommen.', opts: RF, a: 1 },
          { n: 15, q: 'Warum entscheiden sich die beiden für den Wochenendtarif?', opts: ['Weil er billiger ist als die Miete am Samstag.', 'Weil sie den Wagen dann auch noch am Sonntag haben.', 'Weil Lena den Transporter nicht fahren möchte.'], a: 1 },
        ],
      },
      {
        who: { m1: 'Herr Costa', f1: 'Frau Albrecht' },
        audio: [
          ['m1', 'Frau Albrecht, haben Sie eine Minute? Es geht um meinen Urlaubsantrag für August.'],
          ['f1', 'Ja, den habe ich gesehen. Drei Wochen ab dem 4. August, richtig? Das wird schwierig, Herr Costa. In den ersten beiden Augustwochen ist schon Frau Mertens weg, und zwei aus dem Lager gleichzeitig, das geht nicht.'],
          ['m1', 'Aber meine Kinder haben nur dann Ferien. Und wir wollten zu meinen Eltern nach Portugal fliegen.'],
          ['f1', 'Das verstehe ich. Haben Sie die Flüge schon –'],
          ['m1', 'Nein, gebucht ist noch nichts.'],
          ['f1', 'Gut. Könnten Sie nicht einfach zwei Wochen später fahren, ab dem 18. August?'],
          ['m1', 'Dann hätten wir nur noch eine Woche, die Schule fängt am 25. August wieder an. Hm … Und wenn ich nur diese eine Woche nehme und den Rest im Herbst?'],
          ['f1', 'Das wäre schade für Sie. Warten Sie, ich habe eine andere Idee: Wenn Sie am 11. August anfangen, sind Sie und Frau Mertens nur eine Woche gleichzeitig weg. Für diese Woche könnte ich eine Aushilfe holen.'],
          ['m1', 'Vom 11. bis zum 22. August, also zwei Wochen statt drei?'],
          ['f1', 'Ja. Die dritte Woche nehmen Sie in den Herbstferien, die genehmige ich Ihnen jetzt schon.'],
          ['m1', 'Einverstanden. Soll ich einen neuen Antrag schreiben?'],
          ['f1', 'Ja bitte, bis Freitag.'],
        ],
        items: [
          { n: 16, q: 'Herr Costa bekommt im Sommer weniger Urlaub, als er beantragt hat.', opts: RF, a: 0 },
          { n: 17, q: 'Wie löst Frau Albrecht das Problem in der Woche, in der zwei Mitarbeiter fehlen?', opts: ['Frau Mertens kommt früher aus dem Urlaub zurück.', 'Sie lässt für kurze Zeit jemanden zusätzlich arbeiten.', 'Herr Costa fährt erst ab dem 18. August.'], a: 1 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 2,
        audio: [['f1', 'Früher hatte ich immer ein dickes Portemonnaie voller Münzen dabei, und an der Kasse habe ich ewig gesucht. Heute halte ich beim Einkaufen einfach mein Handy an das Gerät, und fertig. Natürlich gibt es noch den Bäcker an der Ecke, der nur Bargeld nimmt, das nervt mich ein bisschen. Und meine Mutter findet das alles unsicher. Aber ehrlich: Ich muss nie mehr zum Geldautomaten laufen und nie mehr Kleingeld zählen. Einfacher geht es doch gar nicht.']],
        items: [],
      },
      {
        audio: [['m1', 'Im Supermarkt zahle ich ganz normal mit Karte, das geht schnell, da habe ich nichts dagegen. Aber beim Gemüsehändler oder im kleinen Café bei uns im Viertel lege ich Scheine hin. Der Besitzer hat mir mal erklärt, dass er bei jeder Kartenzahlung etwas an die Bank abgeben muss. Bei einem Kaffee für 3 Euro bleibt ihm dann spürbar weniger. Ich möchte, dass es solche Geschäfte weiter gibt. Deshalb habe ich für sie immer Bargeld in der Tasche.']],
        items: [{ n: 18, q: '', opts: AF, a: 5 }],
      },
      {
        audio: [['f2', 'Klar, die Karte ist bequem, das gebe ich zu. Zwei Jahre lang habe ich alles damit bezahlt. Nur wusste ich am Monatsende nie, wo mein Geld geblieben war: hier 8 Euro, dort 12 Euro, das merkt man gar nicht. Jetzt hebe ich jeden Montag 120 Euro ab, das ist mein Geld für die Woche. Wenn ich im Portemonnaie nur noch einen Zehner sehe, weiß ich: Jetzt wird nicht mehr essen gegangen. Seitdem komme ich mit meinem Gehalt viel besser aus.']],
        items: [{ n: 19, q: '', opts: AF, a: 0 }],
      },
      {
        audio: [['m2', 'Ich bin Handwerker und viel unterwegs, und eigentlich zahle ich alles mit dem Handy: Tanken, Mittagessen, Material. Bargeld fand ich lange überflüssig. Bis letzten Winter. Da gab es in der ganzen Stadt eine Störung, und an keiner Kasse ging mehr eine Karte. Ich stand mit vollem Tank an der Tankstelle und konnte nicht bezahlen, das war sehr peinlich. Seitdem steckt hinten im Portemonnaie immer ein Fünfziger. Den benutze ich sonst nie, aber er beruhigt mich.']],
        items: [{ n: 20, q: '', opts: AF, a: 1 }],
      },
    ], {
      topic: 'Thema: Bargeld oder Karte',
      stmts: [
        'Mit Bargeld sehe ich besser, wie viel ich ausgebe.',
        'Ich zahle fast alles mit Karte, habe aber Bargeld dabei, falls die Technik einmal ausfällt.',
        'Ohne Bargeld zu bezahlen ist für mich am bequemsten.',
        'Ich zahle nur noch bar, seit jemand mit meinen Kartendaten eingekauft hat.',
        'Mit der Karte gebe ich weniger aus als früher mit Bargeld.',
        'In kleinen Geschäften zahle ich bar, damit den Händlern keine Gebühren entstehen.',
      ],
    }),
  ],
};
