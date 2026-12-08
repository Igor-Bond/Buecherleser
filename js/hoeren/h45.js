import { part, RF, AF } from './fmt.js';

export default {
  id: 'h45', title: 'Variante 5', about: 'Elternabend, Weihnachtsmarkt, Heizungswartung, Zugausfall · Wochenendwetter, Autobahnunfall, Bäckerei, Repair-Café, Hallenbad · Mathenote, Unfall und Versicherung, Abschiedsfeier, Computerkurs · Haustiere in der Wohnung',
  parts: [
    part(1, [
      {
        audio: [['f1', 'Guten Tag, Herr Demirci, hier ist Vogt, die Klassenlehrerin von Elif. Der Elternabend der 6b, der für Dienstag angekündigt war, muss leider verschoben werden, weil die Aula an dem Abend für ein Konzert gebraucht wird. Er findet jetzt zwei Tage später statt, wie gewohnt um 19 Uhr 30, allerdings in Raum 114. Es wird auch über die Klassenfahrt im Mai abgestimmt. Sollten Sie verhindert sein, könnte ja Ihre Frau kommen. Falls keiner von Ihnen kann, geben Sie Elif bitte bis Mittwoch einen Zettel mit, auf dem steht, ob Sie mit der Fahrt einverstanden sind. Vielen Dank und auf Wiederhören.']],
        items: [{ n: 1, q: 'Was erfährt Herr Demirci?', opts: ['Am Dienstag wird in der Aula über die Klassenfahrt abgestimmt.', 'Er muss bis Mittwoch mitteilen, ob er zum Elternabend kommt.', 'Die Eltern treffen sich am Donnerstag und an einem anderen Ort als geplant.'], a: 2 }],
      },
      {
        audio: [['m1', 'Liebe Besucherinnen und Besucher des Weihnachtsmarkts am Kornplatz, bitte beachten Sie: Wegen des angekündigten Sturms werden heute alle Stände bereits um 19 Uhr geschlossen und nicht erst um 21 Uhr. Das Konzert des Kinderchors, das für 18 Uhr 30 auf der Bühne geplant war, wird in die Marienkirche verlegt und beginnt dort eine halbe Stunde früher. Der Eintritt bleibt frei. Die Eisbahn ist bereits gesperrt worden. Wer dafür schon eine Karte gekauft hat, bekommt das Geld an der Kasse neben dem Karussell zurück oder kann die Karte an einem anderen Tag benutzen. Bitte verlassen Sie das Gelände rechtzeitig. Vielen Dank für Ihr Verständnis.']],
        items: [{ n: 2, q: 'Was sollten Besucher tun, die den Kinderchor hören möchten?', opts: ['Um 18 Uhr 30 zur Bühne kommen.', 'Schon um 18 Uhr in der Kirche sein.', 'Sich an der Kasse neben dem Karussell eine Karte holen.'], a: 1 }],
      },
      {
        audio: [['m1', 'Guten Tag, Frau Lindqvist, hier spricht Hartung von der Firma Hartung Heizungsbau. Es geht um die Wartung Ihrer Heizung. Am Montag, wie besprochen, schaffe ich es leider nicht, weil ein Ersatzteil erst am Dienstagnachmittag geliefert wird. Ich könnte am Mittwoch um 8 Uhr oder am Freitag um 13 Uhr kommen. Sie hatten ja erwähnt, dass Sie vormittags immer arbeiten und erst ab 12 Uhr zu Hause sind. Dann kommt für Sie eigentlich nur einer der beiden Termine infrage. Sollte Ihnen der nicht passen, müsste ich Sie leider um Geduld bis zur übernächsten Woche bitten. Rufen Sie mich bitte bis morgen Abend im Büro zurück. Danke!']],
        items: [{ n: 3, q: 'Welchen Termin kann Frau Lindqvist annehmen?', opts: ['Den Termin am Ende der Woche.', 'Den Termin am Mittwoch um 8 Uhr.', 'Einen Termin am Dienstagnachmittag.'], a: 0 }],
      },
      {
        audio: [['f1', 'Achtung an Gleis 3: Der Regionalexpress nach Falkenried, planmäßige Abfahrt 16 Uhr 12, fällt heute wegen einer Störung aus. Reisende nach Falkenried werden gebeten, den Regionalexpress um 16 Uhr 42 von Gleis 5 zu nehmen. Dieser Zug hält allerdings nicht in Moosbach und Seeheim. Für Reisende dorthin wird ein Ersatzbus eingesetzt, der um 16 Uhr 25 vor dem Bahnhofsgebäude abfährt. Fahrräder können im Bus leider nicht mitgenommen werden. Wer mit dem Rad nach Moosbach oder Seeheim möchte, müsste daher auf die Regionalbahn um 17 Uhr 20 warten, die an allen Stationen hält. Wir bitten um Entschuldigung.']],
        items: [{ n: 4, q: 'Eine Reisende möchte mit ihrem Fahrrad nach Seeheim. Wann kann sie abfahren?', opts: ['Um 16 Uhr 25.', 'Um 17 Uhr 20.', 'Um 16 Uhr 42.'], a: 1 }],
      },
    ]),
    part(2, [
      {
        audio: [['f1', 'Das Wetter für das Wochenende. Am Samstag bleibt es im ganzen Sendegebiet zunächst trocken, obwohl gestern noch Regen vorhergesagt worden war. Erst am späten Nachmittag ziehen von Westen her Wolken auf, und schon am frühen Abend beginnt es zu regnen. In der Nacht zum Sonntag fällt oberhalb von 600 Metern auch Schnee. Am Sonntag selbst hört der Regen erst gegen Mittag auf, und es wird deutlich kälter: Statt 9 Grad wie am Samstag werden höchstens 3 Grad erreicht, nachts sinken die Temperaturen auf minus 2 Grad. Wer am Sonntagmorgen mit dem Auto unterwegs ist, sollte also mit glatten Straßen rechnen. Am Montag wird es wieder etwas milder.']],
        items: [{ n: 5, q: 'Familie Brandt möchte am Wochenende ein Picknick machen und dabei nicht nass werden. Wann geht das?', opts: ['Am Sonntag früh am Morgen.', 'Am Samstagabend.', 'Am Samstag um die Mittagszeit.'], a: 2 }],
      },
      {
        audio: [['m1', 'Und jetzt der Verkehr. Auf der Autobahn 61 in Richtung Norden ist zwischen Tannfeld und dem Kreuz Aubach nach einem Unfall mit einem Lastwagen nur der linke Fahrstreifen frei. Der Stau ist dort inzwischen 7 Kilometer lang. Es wird empfohlen, schon in Tannfeld abzufahren und der Umleitung über die Bundesstraße 27 zu folgen. In der Gegenrichtung fließt der Verkehr. Die Polizei rechnet damit, dass die Unfallstelle gegen 17 Uhr geräumt ist. Außerdem: Die Flussbrücke in Aubach ist wegen des Hochwassers für Fußgänger und Radfahrer gesperrt worden, Autos dürfen weiterhin darüber fahren. Und in der Innenstadt von Tannfeld kommt es wegen des Stadtlaufs bis 15 Uhr zu Behinderungen.']],
        items: [{ n: 6, q: 'Was erfahren Autofahrer?', opts: ['Wer auf der Autobahn 61 nach Süden fährt, kommt ohne Probleme voran.', 'Die Flussbrücke in Aubach ist für sie gesperrt.', 'Die Autobahn 61 ist nach einem Unfall bis 17 Uhr voll gesperrt.'], a: 0 }],
      },
      {
        audio: [['f1', 'Frisch und knusprig – Bäckerei Sonnleitner! Ab dieser Woche haben unsere Filialen in der Bahnhofstraße und am Marktplatz auch sonntags geöffnet, von 7 bis 11 Uhr. Und es lohnt sich, früh aufzustehen: Wer vor 8 Uhr kommt, bekommt zu zehn Brötchen zwei gratis dazu. Unser Angebot des Monats: das Dinkelbrot für 3 Euro 20 statt 3 Euro 90. Dieses Angebot gilt allerdings nur von Montag bis Freitag. Kuchen und Torten für Ihre Feier sollten mindestens drei Tage im Voraus bestellt werden, am besten direkt im Laden. Übrigens: Brot vom Vortag wird bei uns werktags ab 17 Uhr zum halben Preis verkauft. Bäckerei Sonnleitner – hier schmeckt man das Handwerk.']],
        items: [{ n: 7, q: 'Frau Keller kauft am Sonntagmorgen ein frisches Dinkelbrot. Was bezahlt sie?', opts: ['3 Euro 90.', '3 Euro 20.', 'Die Hälfte des normalen Preises.'], a: 0 }],
      },
      {
        audio: [['m1', 'Unser Tipp für alle, die nicht gleich alles wegwerfen wollen: Im Bürgerhaus Lindenhof findet am Samstag wieder das Repair-Café statt. Von 14 bis 17 Uhr helfen Ihnen Ehrenamtliche dabei, kaputte Toaster, Lampen oder Fahrräder zu reparieren. Die Hilfe kostet nichts, nur Ersatzteile müssen selbst bezahlt werden. Kaffee und Kuchen gibt es gegen eine Spende. Angenommen wird pro Person ein Gerät, und zwar nur bis 16 Uhr, damit alles fertig wird. Handys und Computer können diesmal nicht repariert werden, weil der Fachmann dafür verreist ist. Er hat aber angekündigt, dass er beim nächsten Termin am 12. April wieder dabei sein wird.']],
        items: [{ n: 8, q: 'Herr Yilmaz möchte sein kaputtes Handy reparieren lassen. Was sollte er tun?', opts: ['Am Samstag vor 16 Uhr ins Bürgerhaus kommen.', 'Bis zum Termin im Frühjahr warten.', 'Die Ersatzteile selbst bezahlen und am Samstag mitbringen.'], a: 1 }],
      },
      {
        audio: [['f1', 'Aus der Region: Das Hallenbad in Weidenau, das seit dem Sommer saniert wird, öffnet später als geplant. Ursprünglich sollte es am 1. Dezember wieder in Betrieb gehen, doch bei den Arbeiten wurden Schäden am Dach entdeckt. Die Stadt nennt nun den 15. Januar als neuen Termin. Schulen und Vereine weichen bis dahin weiter auf das Bad in Kirchfeld aus. Wer eine Jahreskarte besitzt, soll keinen Nachteil haben: Die Karten werden automatisch um die Zeit verlängert, in der das Bad geschlossen war. Die Eintrittspreise bleiben trotz der höheren Kosten gleich, hieß es aus dem Rathaus. Nur die Sauna wird um einen Euro teurer.']],
        items: [{ n: 9, q: 'Was bedeutet die Meldung für Besitzer einer Jahreskarte?', opts: ['Sie bekommen im Rathaus ihr Geld zurück.', 'Sie können das Bad länger nutzen, ohne dass sie etwas dafür tun müssen.', 'Sie dürfen bis zum 15. Januar kostenlos im Bad in Kirchfeld schwimmen.'], a: 1 }],
      },
    ]),
    part(3, [
      {
        who: { m1: 'Herr Okafor', f1: 'Frau Reimann' },
        audio: [
          ['m1', 'Guten Tag, Frau Reimann. Danke, dass Sie Zeit haben. Ich mache mir Sorgen wegen Davids Mathenote. Im letzten Zeugnis hatte er eine Zwei, und jetzt steht er auf Vier.'],
          ['f1', 'Guten Tag, Herr Okafor. Ja, die letzten beiden Arbeiten waren schwach. Im Unterricht arbeitet er aber gut mit, daran liegt es nicht.'],
          ['m1', 'Woran dann? Meine Frau meinte, dass er vielleicht einfach zu wenig übt.'],
          ['f1', 'Das glaube ich nicht, die Hausaufgaben hat er immer. Mir fällt eher auf, dass er in den Arbeiten nicht fertig wird. Die Aufgaben, die er schafft, sind fast alle richtig.'],
          ['m1', 'Aha. Sollten wir ihm dann Nachhilfe besorgen?'],
          ['f1', 'Das wäre teuer und würde hier wenig bringen. Sinnvoller wäre es, wenn er zu Hause mit der Uhr übt: zwanzig Minuten, drei Aufgaben. Ich gebe ihm dafür jede Woche ein Blatt mit.'],
          ['m1', 'Gut, das machen wir. Und die Note im Zeugnis?'],
          ['f1', 'Die nächste Arbeit schreiben wir am 14. Juni, die Zeugnisse gibt es erst im Juli. Wenn er da eine Drei oder etwas Besseres schreibt, bekommt er im Zeugnis noch die Drei.'],
          ['m1', 'Das wäre schön. Sagen Sie mir Bescheid, wie es läuft?'],
          ['f1', 'Ich rufe Sie nach der Arbeit an.'],
        ],
        items: [
          { n: 10, q: 'Die Lehrerin meint, dass David den Stoff versteht, aber zu langsam arbeitet.', opts: RF, a: 0 },
          { n: 11, q: 'Was wird David in den nächsten Wochen tun?', opts: ['Zu Hause Aufgaben in begrenzter Zeit lösen.', 'Mit einem Nachhilfelehrer die Hausaufgaben üben.', 'Am 14. Juni die letzten beiden Arbeiten noch einmal schreiben.'], a: 0 },
        ],
      },
      {
        who: { m1: 'Herr Thiele', f1: 'Frau Jovanovic' },
        audio: [
          ['m1', 'Albus Versicherung, Thiele am Apparat. Guten Tag.'],
          ['f1', 'Guten Tag, Jovanovic. Ich möchte einen Unfall melden. Gestern ist mir auf dem Parkplatz vom Supermarkt jemand hinten ins Auto gefahren.'],
          ['m1', 'Das tut mir leid. Ist jemand verletzt worden?'],
          ['f1', 'Nein, zum Glück nicht. Aber die Stoßstange und ein Rücklicht sind kaputt. Der andere Fahrer hat zugegeben, dass er schuld war, und mir seine Daten aufgeschrieben.'],
          ['m1', 'Haben Sie die Polizei gerufen?'],
          ['f1', 'Nein, er meinte, das wäre bei so einem kleinen Schaden nicht nötig. War das falsch?'],
          ['m1', 'Nein, das geht schon. Wichtig sind in so einem Fall aber Fotos.'],
          ['f1', 'Die habe ich gemacht, auch von seinem Kennzeichen.'],
          ['m1', 'Sehr gut. Dann müssen Sie sich eigentlich gar nicht an uns wenden, sondern an seine Versicherung, denn die bezahlt den Schaden. Wissen Sie, wo er versichert ist?'],
          ['f1', 'Ja, bei der Nordstern. Soll ich das Auto schon in die Werkstatt bringen?'],
          ['m1', 'Damit würde ich warten. Erst sollte die Nordstern den Schaden bestätigen, sonst müssten Sie die Reparatur vielleicht selbst bezahlen. Schicken Sie denen heute noch die Fotos und seine Angaben.'],
          ['f1', 'Und wenn die sich nicht melden?'],
          ['m1', 'Hören Sie nach zwei Wochen nichts, rufen Sie mich wieder an. Dann helfen wir Ihnen.'],
        ],
        items: [
          { n: 12, q: 'Herr Thiele findet, dass sich Frau Jovanovic nach dem Unfall falsch verhalten hat.', opts: RF, a: 1 },
          { n: 13, q: 'Was soll Frau Jovanovic als Nächstes tun?', opts: ['Die Unterlagen an die Firma senden, bei der der andere Fahrer Kunde ist.', 'Das Auto in die Werkstatt bringen und die Rechnung an die Nordstern schicken.', 'Die Polizei rufen und den Schaden auf dem Parkplatz melden.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Carla', m1: 'Timo' },
        audio: [
          ['f1', 'Timo, hast du kurz Zeit? Es geht um den Abschied von Herrn Wendt. Er geht ja Ende des Monats in Rente.'],
          ['m1', 'Stimmt. Der Chef meinte, wir sollten etwas organisieren. Ich dachte an ein Essen im Restaurant, am Freitag.'],
          ['f1', 'Am Freitag sind aber viele schon ab mittags weg. Wäre Donnerstag nicht besser?'],
          ['m1', 'Am Donnerstag hat die halbe Abteilung Schulung bis 16 Uhr. Dann bleibt eigentlich nur der Tag davor.'],
          ['f1', 'Gut, einverstanden. Und das Restaurant, ich weiß nicht. Bei dreißig Leuten wird das teuer, und Herr Wendt mag es doch lieber einfach.'],
          ['m1', 'Dann in der Kantine? Die könnten wir nach 15 Uhr benutzen, das hat mir Frau Olsen gesagt.'],
          ['f1', 'Das passt. Jeder bringt etwas zu essen mit, und wir sammeln nur für das Geschenk. Zehn Euro pro Person?'],
          ['m1', 'Fünf reichen, hätte ich gesagt. Da kommt auch genug zusammen für den Gutschein vom Gartencenter, den seine Frau vorgeschlagen hat.'],
          ['f1', 'Einverstanden. Sammelst du das Geld ein?'],
          ['m1', 'Lieber nicht, ich bin nächste Woche auf Dienstreise. Könntest du das übernehmen? Ich schreibe dafür heute noch die Einladung.'],
          ['f1', 'In Ordnung. Aber schick sie nicht an Herrn Wendt, es soll ja eine Überraschung sein.'],
        ],
        items: [
          { n: 14, q: 'Die Feier findet an dem Tag statt, an dem viele Kollegen eine Schulung haben.', opts: RF, a: 1 },
          { n: 15, q: 'Welche Aufgabe übernimmt Carla?', opts: ['Sie schreibt die Einladung.', 'Sie fragt Frau Olsen, ob die Kantine frei ist.', 'Sie holt bei den Kollegen die Beiträge ab.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Frau Kessler', m1: 'Herr Farouk' },
        audio: [
          ['f1', 'Volkshochschule Brunnental, Kessler, guten Tag.'],
          ['m1', 'Guten Tag, Farouk hier. Ich interessiere mich für den Computerkurs für Anfänger. Im Programm stehen drei Kurse, montags, mittwochs und samstags.'],
          ['f1', 'Richtig. Der Montagskurs ist allerdings schon voll, da könnte ich Sie nur auf die Warteliste setzen.'],
          ['m1', 'Schade, der wäre mir am liebsten gewesen. Wann ist denn der am Mittwoch?'],
          ['f1', 'Von 9 bis 12 Uhr, sechs Wochen lang.'],
          ['m1', 'Das geht leider nicht. Unter der Woche habe ich nur montags frei, sonst bin ich bis 16 Uhr im Betrieb.'],
          ['f1', 'Dann bleibt der Samstag, von 10 bis 13 Uhr. Der kostet 96 Euro, also etwas mehr als die anderen, weil er acht Wochen dauert.'],
          ['m1', 'Hm. Meine Nachbarin meinte, dass man mit dem Brunnental-Pass weniger bezahlt.'],
          ['f1', 'Das stimmt, damit zahlen Sie die Hälfte. Den Pass müssten Sie aber bei der Anmeldung vorzeigen, also persönlich vorbeikommen.'],
          ['m1', 'Den habe ich. Kann ich morgen kommen?'],
          ['f1', 'Morgen ist Freitag, da haben wir nur bis 12 Uhr geöffnet. Am Montag sind wir aber bis 18 Uhr da.'],
          ['m1', 'Vormittags schaffe ich es ja nicht. Dann komme ich am Montag. Ist der Platz bis dahin sicher?'],
          ['f1', 'Ich reserviere ihn für Sie bis Montagabend.'],
        ],
        items: [
          { n: 16, q: 'Herr Farouk wird für seinen Kurs 48 Euro bezahlen.', opts: RF, a: 0 },
          { n: 17, q: 'Warum meldet sich Herr Farouk nicht schon morgen an?', opts: ['Weil er den Pass erst am Montag bekommt.', 'Weil das Büro freitags geschlossen ist.', 'Weil er während der Öffnungszeit arbeiten muss.'], a: 2 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 3,
        audio: [['f1', 'Ich wollte eigentlich nie ein Tier. Ich dachte immer, das macht nur Dreck und kostet Geld. Dann ist vor zwei Jahren mein Mann gestorben, und meine Tochter hat mir einen kleinen Kater mitgebracht. Zuerst war ich gar nicht begeistert. Aber heute könnte ich mir die Wohnung ohne ihn nicht mehr vorstellen. Wenn ich abends nach Hause komme, wartet er schon an der Tür, und ich rede sogar mit ihm. Es ist einfach jemand da, und die Abende sind nicht mehr so still.']],
        items: [],
      },
      {
        audio: [['m1', 'Viele sagen ja, ein Hund in der Wohnung macht alles schmutzig und man hat nur Arbeit damit. Das würde mich gar nicht stören, ich bin mit Hunden aufgewachsen und hätte sofort wieder einen. Nur: Ich arbeite im Schichtdienst, oft zehn Stunden am Stück, und meine Freundin ist beruflich viel unterwegs. Ein Hund will aber dreimal am Tag raus und möchte nicht den ganzen Tag allein sein. Solange sich an unseren Arbeitszeiten nichts ändert, wäre es dem Tier gegenüber nicht fair. Vielleicht in ein paar Jahren.']],
        items: [{ n: 18, q: '', opts: AF, a: 2 }],
      },
      {
        audio: [['f2', 'Früher habe ich gedacht: Was in meiner Wohnung passiert, geht keinen etwas an, auch nicht, ob ich ein Tier halte. Heute sehe ich das anders. Als wir unseren Hund bekommen haben, hat er am Anfang viel gebellt, und die Frau unter uns hat sich sofort beim Vermieter beschwert. Hätten wir vorher bei ihr geklingelt und alles erklärt, wäre das sicher nicht passiert. Inzwischen verstehen wir uns gut, sie passt sogar manchmal auf ihn auf. Aber ich würde jedem raten: Redet zuerst mit den Leuten im Haus.']],
        items: [{ n: 19, q: '', opts: AF, a: 0 }],
      },
      {
        audio: [['m2', 'Ich habe nichts gegen Tiere in der Wohnung, im Gegenteil: Wir haben selbst zwei Meerschweinchen, und die Kinder lieben sie. Aber mein Nachbar hält in seiner Zweizimmerwohnung im vierten Stock einen riesigen Schäferhund. Der Hund kommt morgens und abends kurz raus, und den Rest des Tages läuft er zwischen Sofa und Tür hin und her. Das tut mir richtig leid. So ein Tier braucht Platz zum Laufen. Wer den nicht bieten kann, sollte sich lieber etwas Kleines anschaffen, so wie wir.']],
        items: [{ n: 20, q: '', opts: AF, a: 4 }],
      },
    ], {
      topic: 'Thema: Haustiere in der Wohnung',
      stmts: [
        'Wer sich ein Tier anschafft, sollte das vorher mit den Nachbarn besprechen.',
        'Tiere gehören grundsätzlich nicht in eine Wohnung.',
        'Ich hätte gern ein Tier, aber mir fehlt dafür die Zeit.',
        'Seit ich ein Tier habe, bin ich zu Hause nicht mehr so einsam.',
        'Große Tiere sollte man nicht in einer kleinen Wohnung halten.',
        'Ein Tier sollte nur haben, wer auch einen Garten hat.',
      ],
    }),
  ],
};
