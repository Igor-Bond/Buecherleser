import { part, RF, AF } from './fmt.js';

export default {
  id: 'h24', title: 'Variante 4', about: 'Bibliothek, Parkhaus, Möbellieferung, Bahnsteig · Hitze, Fahrradladen, Bürgeramt, Nacht der Berufe, Bundesstraße · Kredit, Fahrradkauf, Schichttausch, Abendkurs · Nachbarschaft: Hilfe oder Distanz',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Guten Tag, Sie sind mit der Stadtbibliothek Marienfeld verbunden. Leider rufen Sie außerhalb unserer Öffnungszeiten an. Wir sind dienstags bis freitags von 10 bis 18 Uhr für Sie da, samstags von 10 bis 13 Uhr. Montags bleibt die Bibliothek geschlossen. Bücher können Sie trotzdem jederzeit zurückgeben, und zwar über den Automaten rechts neben dem Eingang. Filme und Spiele nimmt der Automat allerdings nicht an, die geben Sie bitte am Schalter ab. Wenn Sie die Leihfrist verlängern möchten, geht das über unsere Internetseite oder per E-Mail, telefonisch leider nicht mehr. Vielen Dank für Ihren Anruf.']],
        items: [{ n: 1, q: 'Was erfährt der Anrufer?', opts: ['Die Bibliothek ist montags von 10 bis 13 Uhr geöffnet.', 'Wer etwas länger behalten möchte, kann das nicht am Telefon regeln.', 'Filme und Spiele kann man jederzeit am Automaten zurückgeben.'], a: 1 }],
      },
      {
        audio: [['m1', 'Sehr geehrte Kundinnen und Kunden, eine Information zu unserem Parkhaus. Wegen Reinigungsarbeiten wird die Ebene 3 heute um 18 Uhr geschlossen. Wenn Ihr Fahrzeug dort steht, fahren Sie es bitte bis dahin auf eine andere Ebene oder auf den Parkplatz hinter dem Gebäude. Die Ebenen 1 und 2 sind nicht betroffen und bleiben wie das Einkaufszentrum bis 20 Uhr geöffnet. Und denken Sie daran: Ab einem Einkauf von 20 Euro parken Sie zwei Stunden kostenlos. Lassen Sie dazu Ihr Parkticket an der Kasse eines Geschäfts stempeln, an der Information ist das nicht möglich.']],
        items: [{ n: 2, q: 'Was müssen Kunden tun, deren Auto auf der Ebene 3 steht?', opts: ['Das Parkhaus bis 20 Uhr verlassen.', 'Ihren Wagen rechtzeitig woanders abstellen.', 'Ihr Parkticket an der Information stempeln lassen.'], a: 1 }],
      },
      {
        audio: [['f1', 'Guten Tag, Herr Yilmaz, Möbelhaus Brandner, Schuster am Apparat. Es geht um Ihr Sofa. Die Lieferung war ja für Mittwoch geplant, aber der Lastwagen kommt erst am Freitag bei uns an. Wir könnten Ihnen Samstag zwischen 8 und 12 Uhr anbieten oder Dienstag nächste Woche am Nachmittag. Am Samstag kostet die Lieferung allerdings 15 Euro extra. Das alte Sofa nehmen unsere Fahrer wie vereinbart mit, es muss aber schon unten vor der Haustür stehen, aus der Wohnung tragen sie es nicht. Bitte rufen Sie mich bis morgen Mittag zurück und sagen Sie mir, welcher Termin Ihnen passt.']],
        items: [{ n: 3, q: 'Was muss Herr Yilmaz vor der Lieferung tun?', opts: ['Sein bisheriges Möbelstück selbst nach draußen bringen.', '15 Euro bezahlen, damit das alte Sofa mitgenommen wird.', 'Am Mittwoch zwischen 8 und 12 Uhr zu Hause sein.'], a: 0 }],
      },
      {
        audio: [['m1', 'Sehr geehrte Fahrgäste auf Gleis 4, bitte beachten Sie: Der Regionalexpress nach Sandhausen, planmäßige Abfahrt 16 Uhr 12, fährt heute wegen einer technischen Störung nicht von Gleis 4, sondern von Gleis 7 ab. Die Abfahrt verzögert sich um etwa 15 Minuten. Der Zug hält heute außerdem nicht in Birkenau. Reisende nach Birkenau nehmen bitte die Regionalbahn um 16 Uhr 40 von Gleis 2, die dort hält. Der Aufzug an Gleis 7 ist leider defekt. Fahrgäste mit Kinderwagen oder Rollstuhl wenden sich bitte an unser Personal am Bahnsteig, das Ihnen gern hilft.']],
        items: [{ n: 4, q: 'Was sollen Fahrgäste tun, die nach Birkenau möchten?', opts: ['Auf eine spätere Verbindung an einem anderen Bahnsteig warten.', 'Zu Gleis 7 gehen und dort in den Regionalexpress steigen.', 'Sich an das Personal auf Gleis 4 wenden.'], a: 0 }],
      },
    ]),
    part(2, [
      {
        audio: [['f1', 'Das Wetter: Die Hitze bleibt uns noch erhalten. Bis Mittwoch steigen die Temperaturen täglich auf 35 Grad, in der Innenstadt sogar auf 37. Auch nachts kühlt es kaum ab, die Werte sinken nicht unter 22 Grad. Die Stadt bittet darum, zwischen 12 und 17 Uhr keinen Sport im Freien zu treiben und viel zu trinken. Ältere Menschen sollten in dieser Zeit möglichst zu Hause bleiben. Erst am Donnerstag bringen Gewitter etwas Abkühlung, dann sind es noch 28 Grad. Wegen der Trockenheit ist das Grillen in allen städtischen Parks ab sofort verboten, das Freibad hat dafür bis 21 Uhr geöffnet.']],
        items: [{ n: 5, q: 'Was erfährt man in der Meldung?', opts: ['Nachts sinken die Temperaturen unter 22 Grad.', 'Ab Donnerstag darf man in den Parks wieder grillen.', 'Vor Donnerstag ändert sich am Wetter nichts.'], a: 2 }],
      },
      {
        audio: [['m1', 'Aufgepasst, Radfahrer! Radhaus Kettler im Gewerbepark Ost räumt das Lager. Bis zum 30. September bekommen Sie alle Stadträder des Vorjahres 15 Prozent günstiger, Kinderräder sogar 25 Prozent. Elektroräder sind vom Rabatt ausgenommen, dafür können Sie diese ein ganzes Wochenende lang kostenlos testen. Sie brauchen nur Ihren Ausweis und eine Kaution von 100 Euro, die Sie bei der Rückgabe natürlich zurückbekommen. Wer sein altes Rad mitbringt, erhält außerdem einen Gutschein über 30 Euro für Zubehör wie Helm oder Schloss. Geöffnet ist montags bis samstags von 9 bis 19 Uhr.']],
        items: [{ n: 6, q: 'Was bietet der Laden bei Elektrorädern an?', opts: ['Man darf sie eine Zeit lang gratis ausprobieren.', 'Man bekommt sie 15 Prozent günstiger.', 'Man erhält beim Kauf 100 Euro zurück.'], a: 0 }],
      },
      {
        audio: [['f1', 'Aus der Region: Das Bürgeramt in Hallstedt zieht um. Von Montag bis Mittwoch nächster Woche bleibt das Amt deshalb komplett geschlossen. Ab Donnerstag finden Sie es dann im neuen Rathaus am Schillerplatz, im ersten Stock. Bereits vereinbarte Termine für diese drei Tage fallen nicht aus, sondern werden automatisch um eine Woche verschoben, Sie müssen also nichts tun. Wer in dieser Zeit dringend einen Ausweis braucht, kann sich an das Bürgeramt im Nachbarort Wehrbach wenden. Übrigens: Am neuen Standort kann man künftig auch ohne Termin kommen, allerdings nur dienstags vormittags.']],
        items: [{ n: 7, q: 'Was gilt für Bürger, die an den drei Tagen einen Termin hatten?', opts: ['Sie werden sieben Tage später im neuen Gebäude erwartet.', 'Sie müssen zum Bürgeramt in Wehrbach fahren.', 'Sie können am Donnerstag ohne Termin kommen.'], a: 0 }],
      },
      {
        audio: [['m1', 'Und hier unser Tipp für Freitag: die lange Nacht der Berufe im Kongresszentrum Weidenau. Von 17 bis 22 Uhr stellen sich über sechzig Betriebe aus Handwerk, Pflege und Handel vor. Viele suchen nicht nur Auszubildende, sondern auch Erwachsene, die den Beruf wechseln möchten. Um 18 Uhr und um 20 Uhr können Sie Ihre Bewerbungsmappe kostenlos prüfen lassen, dafür müssen Sie sich allerdings vorher online anmelden. Der Eintritt ist frei. Und wer Kinder hat: Im ersten Stock gibt es bis 21 Uhr eine Betreuung für Kinder ab drei Jahren.']],
        items: [{ n: 8, q: 'Was erfährt man über die Veranstaltung?', opts: ['Die Betriebe suchen dort nur Auszubildende.', 'Die Betreuung für Kinder ist bis 22 Uhr geöffnet.', 'Nicht bei allem kann man dort spontan mitmachen.'], a: 2 }],
      },
      {
        audio: [['f1', 'Die Verkehrsmeldungen. Auf der Bundesstraße 27 ist zwischen Hohenfeld und Krummbach nach einem Unfall mit einem Lastwagen die Fahrbahn in Richtung Krummbach gesperrt. Die Polizei rechnet damit, dass die Bergung noch bis etwa 19 Uhr dauert. Die Gegenrichtung ist frei, dort gibt es aber zwei Kilometer Stau durch Neugierige. Autofahrer nach Krummbach werden ab Hohenfeld über die Landstraße durch Altdorf umgeleitet. Dort ist die Ortsdurchfahrt allerdings sehr eng, deshalb sollen Lastwagen auf dem Parkplatz in Hohenfeld warten, bis die Strecke wieder frei ist. Und in der Innenstadt: Die Kanalbrücke ist wieder ohne Einschränkungen befahrbar.']],
        items: [{ n: 9, q: 'Was sollen Lastwagenfahrer tun, die nach Krummbach wollen?', opts: ['Eine Pause machen, bis die Bundesstraße wieder offen ist.', 'Die Umleitung durch Altdorf nehmen.', 'Über die Kanalbrücke in der Innenstadt fahren.'], a: 0 }],
      },
    ]),
    part(3, [
      {
        who: { m1: 'Herr Novak', f1: 'Frau Brandt' },
        audio: [
          ['m1', 'Guten Tag, Frau Brandt. Ich brauche ein neues Auto und wollte fragen, ob ich dafür einen Kredit über zwölftausend Euro bekommen kann.'],
          ['f1', 'Grundsätzlich ja, Herr Novak. Seit wann arbeiten Sie denn bei Ihrer jetzigen Firma?'],
          ['m1', 'Seit acht Monaten. Die Probezeit ist seit Februar vorbei, und der Vertrag ist unbefristet.'],
          ['f1', 'Sehr gut, das ist für uns das Wichtigste. Bei fünf Jahren Laufzeit wären das ungefähr 230 Euro im Monat.'],
          ['m1', 'Hm, das ist mir zu viel. Mehr als 180 Euro möchte ich monatlich nicht zahlen.'],
          ['f1', 'Dann gibt es zwei Wege: Entweder verlängern wir auf sieben Jahre, dann zahlen Sie aber insgesamt mehr Zinsen. Oder Sie nehmen weniger auf.'],
          ['m1', 'Sieben Jahre sind mir zu lang. Ich habe dreitausend Euro gespart, die könnte ich anzahlen.'],
          ['f1', 'Dann bräuchten Sie nur neuntausend Euro, und bei fünf Jahren lägen wir bei etwa 175 Euro.'],
          ['m1', 'Das passt. Was brauchen Sie von mir?'],
          ['f1', 'Die letzten drei Gehaltsabrechnungen und Ihren Arbeitsvertrag. Den Ausweis habe ich ja schon kopiert.'],
          ['m1', 'Die Abrechnungen habe ich dabei, den Vertrag muss ich erst zu Hause suchen.'],
          ['f1', 'Schicken Sie ihn mir einfach als Foto per E-Mail. Dann bereite ich alles vor, und Sie kommen nächste Woche nur noch zum Unterschreiben.'],
        ],
        items: [
          { n: 10, q: 'Herr Novak leiht sich weniger Geld als zuerst geplant, weil er einen Teil des Autos mit Erspartem bezahlt.', opts: RF, a: 0 },
          { n: 11, q: 'Was fehlt der Bank noch von Herrn Novak?', opts: ['Die letzten drei Gehaltsabrechnungen.', 'Eine Kopie von seinem Ausweis.', 'Das Papier, das er mit seinem Arbeitgeber unterschrieben hat.'], a: 2 },
        ],
      },
      {
        who: { m1: 'Verkäufer', f1: 'Kundin' },
        audio: [
          ['m1', 'Guten Tag, kann ich Ihnen helfen?'],
          ['f1', 'Ja, ich suche ein Fahrrad für den Weg zur Arbeit, ungefähr acht Kilometer. Mein altes ist letzte Woche gestohlen worden.'],
          ['m1', 'Oh, das ist ärgerlich. Dann würde ich Ihnen ein Elektrorad empfehlen, damit kommen Sie nicht verschwitzt im Büro an. Dieses hier kostet 2200 Euro.'],
          ['f1', 'Das ist mir ehrlich gesagt zu teuer. Und die Strecke ist ja ganz flach.'],
          ['m1', 'Dann reicht ein normales Stadtrad. Das blaue hier hat sieben Gänge und kostet 650 Euro, das rote daneben nur 480, hat aber bloß drei Gänge.'],
          ['f1', 'Drei Gänge genügen mir eigentlich. Aber hat das rote einen festen Gepäckträger? Ich bringe morgens meine Tochter in die Kita.'],
          ['m1', 'Für einen Kindersitz ist der leider nicht stabil genug. Beim blauen wäre das kein Problem, der trägt bis 25 Kilo.'],
          ['f1', 'Dann muss es wohl doch das blaue sein. Können Sie den Kindersitz gleich montieren?'],
          ['m1', 'Ja, aber nicht sofort, unsere Werkstatt ist heute voll. Sie könnten das Rad morgen ab 15 Uhr fertig abholen.'],
          ['f1', 'Morgen arbeite ich bis 18 Uhr. Geht auch Samstagvormittag?'],
          ['m1', 'Natürlich, samstags haben wir bis 14 Uhr geöffnet.'],
          ['f1', 'Gut, dann komme ich am Samstag. Ein gutes Schloss nehme ich diesmal auch gleich dazu.'],
        ],
        items: [
          { n: 12, q: 'Die Kundin kauft das günstigere Stadtrad, weil ihr drei Gänge reichen.', opts: RF, a: 1 },
          { n: 13, q: 'Wann bekommt die Kundin ihr Fahrrad?', opts: ['Sofort, weil die Werkstatt gerade Zeit hat.', 'Erst am Wochenende, dann aber mit eingebautem Sitz.', 'Morgen nach 18 Uhr, wenn sie von der Arbeit kommt.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Dana', m1: 'Oliver' },
        audio: [
          ['f1', 'Oliver, kannst du am Samstag meine Schicht übernehmen? Meine Schwester heiratet, und ich habe es der Chefin zu spät gesagt.'],
          ['m1', 'Diesen Samstag? Da habe ich eigentlich frei und wollte mit meinem Sohn zu seinem Fußballturnier.'],
          ['f1', 'Schade. Dauert das Turnier denn den ganzen Tag?'],
          ['m1', 'Nein, nur bis etwa 13 Uhr. Wann fängt deine Schicht denn an?'],
          ['f1', 'Ich hätte die Spätschicht, von 14 bis 22 Uhr.'],
          ['m1', 'Hm, das könnte ich schaffen, wenn ich direkt vom Sportplatz komme. Aber was bekomme ich dafür?'],
          ['f1', 'Ich übernehme nächste Woche einen Tag von dir. Welcher wäre dir am liebsten?'],
          ['m1', 'Der Mittwoch, da hat mein Sohn Geburtstag. Nein, warte, am Mittwoch habe ich sowieso Frühschicht und bin um 14 Uhr zu Hause. Lieber den Freitag, dann habe ich ein langes Wochenende.'],
          ['f1', 'Freitag geht, da habe ich frei. Müssen wir das noch melden?'],
          ['m1', 'Ja, Frau Kessler will jeden Tausch schriftlich haben. Am besten trägst du es heute noch in die Liste im Büro ein, und ich unterschreibe morgen.'],
          ['f1', 'Mache ich gleich nach der Pause. Danke, du rettest mich!'],
          ['m1', 'Schon gut. Bring mir einfach ein Stück Hochzeitstorte mit.'],
        ],
        items: [
          { n: 14, q: 'Oliver kann am Samstag für Dana arbeiten, weil ihre Schicht erst nach dem Turnier seines Sohnes beginnt.', opts: RF, a: 0 },
          { n: 15, q: 'Was bekommt Oliver für den Tausch?', opts: ['Er hat am Geburtstag seines Sohnes frei.', 'Er muss nächste Woche am letzten Tag vor dem Wochenende nicht arbeiten.', 'Er muss am Mittwoch erst um 14 Uhr zur Arbeit kommen.'], a: 1 },
        ],
      },
      {
        who: { m1: 'Herr Costa', f1: 'Mitarbeiterin' },
        audio: [
          ['m1', 'Guten Tag, ich möchte mich für den Abendkurs Deutsch für den Beruf anmelden, der im September beginnt.'],
          ['f1', 'Gern. Der Kurs am Montag und Mittwoch ist leider schon voll. Am Dienstag und Donnerstag sind noch drei Plätze frei, jeweils von 18 bis 20 Uhr 30.'],
          ['m1', 'Donnerstags habe ich eigentlich Training, aber das kann ich verschieben. Was kostet der Kurs?'],
          ['f1', '320 Euro. Wenn Ihr Arbeitgeber bestätigt, dass Sie den Kurs für den Beruf brauchen, sind es nur 240 Euro.'],
          ['m1', 'Ich arbeite im Krankenhaus, die Bestätigung bekomme ich sicher. Kann ich die nachreichen?'],
          ['f1', 'Ja, bis zum ersten Kurstag. Sonst gilt der volle Preis. Haben Sie schon ein Zertifikat über die Stufe B1?'],
          ['m1', 'Die Prüfung habe ich im Juni gemacht, aber das Zeugnis ist noch nicht da.'],
          ['f1', 'Ohne Zertifikat müssten Sie eigentlich einen Einstufungstest machen. Der nächste ist am Samstag um 10 Uhr.'],
          ['m1', 'Und wenn das Zeugnis vorher kommt?'],
          ['f1', 'Dann brauchen Sie den Test nicht, schicken Sie uns einfach eine Kopie. Den Platz reserviere ich Ihnen bis Samstag, länger kann ich ihn nicht freihalten.'],
          ['m1', 'Gut, dann warte ich bis Freitag auf die Post und komme sonst am Samstag zum Test.'],
        ],
        items: [
          { n: 16, q: 'Herr Costa muss am Samstag auf jeden Fall einen Test machen, weil sein Zeugnis noch fehlt.', opts: RF, a: 1 },
          { n: 17, q: 'Was muss Herr Costa tun, damit er weniger bezahlt?', opts: ['Den Kurs am Montag und Mittwoch wählen.', 'Bis Freitag eine Kopie von seinem Zeugnis schicken.', 'Bis zum Kursbeginn ein Schreiben von seiner Arbeitsstelle abgeben.'], a: 2 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 2,
        audio: [['m1', 'Ich wohne seit zwölf Jahren in einem Haus mit acht Parteien. Natürlich nehme ich ein Paket an, wenn jemand nicht da ist, und im Sommer gieße ich bei Frau Albrecht die Blumen. Das ist für mich selbstverständlich. Aber gemeinsame Grillabende oder jeden Sonntag Kaffee trinken? Nein, danke. Wenn man sich zu gut kennt und sich dann einmal streitet, begegnet man sich trotzdem jeden Tag im Treppenhaus. Ein freundliches Hallo und ein bisschen Abstand, damit bin ich bisher am besten gefahren.']],
        items: [],
      },
      {
        audio: [['f1', 'Bei uns im Haus bin ich diejenige, die immer gefragt wird. Ich habe ein Auto und arbeite von zu Hause, also fahre ich Herrn Maier zum Arzt, hole die Kinder von nebenan ab oder leihe meine Bohrmaschine aus. Das mache ich eigentlich gern, wirklich. Nur als ich im Frühjahr innerhalb des Hauses umgezogen bin, vom zweiten in den vierten Stock, hatte plötzlich niemand Zeit zu tragen. Da habe ich mich schon gefragt, ob das alles nicht etwas einseitig ist.']],
        items: [{ n: 18, q: '', opts: AF, a: 4 }],
      },
      {
        audio: [['m2', 'Als wir vor drei Jahren hierher gezogen sind, hat uns im Haus kaum jemand gegrüßt. Meine Frau meinte, die Leute seien eben so. Ich habe dann einfach Zettel in alle Briefkästen gesteckt und zu Kaffee und Kuchen im Hof eingeladen. Es kamen nur fünf Leute, aber das war der Anfang. Heute haben wir eine gemeinsame Werkzeugkiste im Keller und feiern jedes Jahr ein Sommerfest. Wer darauf wartet, dass die anderen anfangen, wartet wahrscheinlich ewig.']],
        items: [{ n: 19, q: '', opts: AF, a: 5 }],
      },
      {
        audio: [['f2', 'Ich war früher stolz darauf, niemanden zu brauchen. Tür zu, Ruhe, fertig. Die Namen meiner Nachbarn kannte ich nur von den Klingelschildern. Dann habe ich mir im Winter das Bein gebrochen und saß sechs Wochen im dritten Stock ohne Aufzug fest. Die junge Familie von gegenüber hat für mich eingekauft, den Müll runtergebracht und mir sogar Suppe gekocht, ohne dass ich fragen musste. Das hätte ich nie erwartet. Seitdem klingle ich öfter mal nebenan.']],
        items: [{ n: 20, q: '', opts: AF, a: 0 }],
      },
    ], {
      topic: 'Thema: Nachbarschaft – Hilfe oder Distanz',
      stmts: [
        'Erst als es mir selbst schlecht ging, habe ich gemerkt, wie wertvoll Nachbarn sind.',
        'In einem großen Wohnblock ist gute Nachbarschaft gar nicht möglich.',
        'Kleine Gefälligkeiten ja, aber enge Freundschaften im Haus möchte ich nicht.',
        'Mit meinen Nachbarn habe ich oft Ärger wegen Lärm.',
        'Ich helfe gern, fühle mich aber manchmal ausgenutzt.',
        'Gute Nachbarschaft kommt nicht von allein, einer muss den ersten Schritt machen.',
      ],
    }),
  ],
};
