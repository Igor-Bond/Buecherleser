import { part, RF, AF } from './fmt.js';

export default {
  id: 'h41', title: 'Variante 1', about: 'Regionalzug, Autowerkstatt, Zahnarztpraxis, Kaufhaus · Freiluftkino, Weihnachtsmarkt, Wetter, Unfall auf der Bundesstraße, Hallenbad · Fahrschule, Abschiedsgeschenk, Reklamation, Computerkurs · Mehrsprachig aufwachsen',
  parts: [
    part(1, [
      {
        audio: [['m1', 'Sehr geehrte Fahrgäste, wegen einer Störung an einem Signal wird unser Zug heute nicht bis Talheim fahren, sondern endet bereits in Neustetten. Dort werden Busse eingesetzt, die allerdings nur bis Kirchfeld fahren. Wer weiter nach Talheim möchte, steigt in Neustetten bitte in die Regionalbahn um 16 Uhr 42 auf Gleis 3 um. Diese Bahn hält nicht in Kirchfeld. Unsere Ankunft in Neustetten verzögert sich um etwa zehn Minuten, wir sind also gegen 16 Uhr 35 da. Die Regionalbahn wird auf uns warten. Fahrkarten nach Talheim bleiben gültig, im Bus müssten Sie Ihre Fahrkarte dagegen beim Fahrer vorzeigen. Wir bitten um Entschuldigung.']],
        items: [{ n: 1, q: 'Eine Frau möchte nach Kirchfeld. Was folgt aus der Durchsage für sie?', opts: ['Sie steigt in Neustetten auf Gleis 3 in die Regionalbahn um.', 'Sie kann sitzen bleiben, weil der Zug nur zehn Minuten später in Kirchfeld hält.', 'Sie fährt das letzte Stück ab Neustetten auf der Straße.'], a: 2 }],
      },
      {
        audio: [['f1', 'Guten Tag, Herr Demir, Autohaus Lindner, Weber am Apparat. Wir haben uns Ihren Wagen angesehen. Die Bremsen müssen auf jeden Fall erneuert werden, das würde 340 Euro kosten. Außerdem ist uns aufgefallen, dass der Auspuff bald durchrostet. Mit Auspuff kämen wir auf 590 Euro. Sie hatten ja gesagt, dass wir bis 400 Euro ohne Rückfrage arbeiten dürfen. Deshalb fangen wir heute mit den Bremsen an. Den Auspuff tauschen wir nur, wenn Sie uns bis morgen um 10 Uhr Bescheid geben. Ohne Ihren Anruf wäre der Wagen morgen ab 15 Uhr fertig, sonst erst übermorgen Mittag. Auf Wiederhören.']],
        items: [{ n: 2, q: 'Was passiert, wenn Herr Demir nicht zurückruft?', opts: ['Die Werkstatt beginnt erst übermorgen mit den Bremsen.', 'Der Auspuff wird getauscht, und er bezahlt 590 Euro.', 'Nur eine der beiden Reparaturen wird gemacht, und das Auto steht morgen Nachmittag bereit.'], a: 2 }],
      },
      {
        audio: [['f1', 'Sie sind mit der Zahnarztpraxis von Doktor Marek verbunden. Vom 12. bis zum 23. August ist unsere Praxis wegen Urlaub geschlossen. In dringenden Fällen wenden Sie sich bitte an die Praxis Doktor Sievers in der Gartenstraße. In der ersten Woche werden dort Patienten ohne Termin jeden Vormittag bis 11 Uhr angenommen, in der zweiten Woche jedoch nur dienstags und donnerstags. An den übrigen Tagen und am Wochenende hilft Ihnen der zahnärztliche Notdienst im Klinikum Westend. Rezepte können in dieser Zeit nicht ausgestellt werden. Ab Montag, dem 26. August, sind wir wieder wie gewohnt ab 8 Uhr für Sie da.']],
        items: [{ n: 3, q: 'Herr Roth bekommt am Mittwoch, dem 21. August, starke Zahnschmerzen. Wohin soll er gehen?', opts: ['Am Vormittag bis 11 Uhr in die Praxis in der Gartenstraße.', 'In das Krankenhaus, in dem Zahnärzte für eilige Fälle da sind.', 'Ab 8 Uhr in die Praxis von Doktor Marek.'], a: 1 }],
      },
      {
        audio: [['m1', 'Liebe Kundinnen und Kunden, heute schließt unser Haus wegen einer Betriebsversammlung schon um 18 Uhr statt um 20 Uhr. Die Kassen im Erdgeschoss bleiben bis zum Schluss besetzt, die Kassen in den oberen Etagen werden dagegen schon eine halbe Stunde früher geschlossen. Das Restaurant im dritten Stock nimmt ab 17 Uhr keine Bestellungen mehr an. Wer eine Ware umtauschen möchte, wendet sich bitte an den Kundendienst im ersten Stock. Bitte denken Sie auch daran, dass das Parkhaus eine Stunde nach Ladenschluss abgeschlossen wird. Danach könnte Ihr Wagen erst morgen früh wieder abgeholt werden. Vielen Dank für Ihr Verständnis.']],
        items: [{ n: 4, q: 'Es ist 17 Uhr 40. Was ist jetzt noch möglich?', opts: ['Im zweiten Stock eine Jacke bezahlen.', 'Einen Einkauf ganz unten im Haus bezahlen.', 'Im Restaurant im dritten Stock etwas bestellen.'], a: 1 }],
      },
    ]),
    part(2, [
      {
        audio: [['m1', 'Unser Tipp fürs Wochenende: Das Freiluftkino im Schlosspark Auental zeigt am Freitag eine Komödie, am Samstag einen Krimi und am Sonntag einen Familienfilm. Einlass ist jeweils ab 20 Uhr, der Film beginnt aber erst, wenn es dunkel ist, also gegen 21 Uhr 30. Karten kosten an der Abendkasse 9 Euro, im Vorverkauf 7 Euro. Kinder unter zwölf zahlen sonntags gar nichts. Bei Regen wird die Vorstellung nicht abgesagt, sondern in die Reithalle nebenan verlegt. Dort gibt es allerdings nur 150 Plätze, und Vorverkaufskarten haben Vorrang. Decken können ausgeliehen werden, Stühle sollte man selbst mitbringen. Getränke gibt es an einem Stand am Eingang.']],
        items: [{ n: 5, q: 'Was bedeutet Regen für Besucher, die ihre Karte erst an der Abendkasse kaufen?', opts: ['Sie bekommen ihre 9 Euro zurück, weil die Vorstellung abgesagt wird.', 'Es kann sein, dass für sie kein Platz mehr frei ist.', 'Sie dürfen als Erste in die Reithalle.'], a: 1 }],
      },
      {
        audio: [['f1', 'Und noch ein Tipp: Am Freitag wird der Weihnachtsmarkt auf dem Domplatz in Brunnstedt eröffnet. Er ist bis zum 23. Dezember täglich von 11 bis 21 Uhr geöffnet, freitags und samstags eine Stunde länger. Neu ist in diesem Jahr die Eisbahn hinter dem Rathaus. Schlittschuhe werden dort für 4 Euro verliehen. Parkplätze gibt es in der Altstadt kaum. Die Stadt empfiehlt deshalb, den Wagen am Messegelände abzustellen. Von dort fährt alle 20 Minuten ein Bus zum Domplatz, der mit dem Parkschein kostenlos benutzt werden kann. Der letzte Bus zurück zum Messegelände fährt eine halbe Stunde nach Marktschluss.']],
        items: [{ n: 6, q: 'Familie Kurz parkt am Samstag am Messegelände. Wann fährt ihr letzter Bus zurück?', opts: ['Um 21 Uhr 30.', 'Um 22 Uhr 30.', 'Um 22 Uhr.'], a: 1 }],
      },
      {
        audio: [['m1', 'Das Wetter für die Region: Heute Vormittag bleibt es im ganzen Sendegebiet neblig, erst gegen Mittag kommt die Sonne durch. Im Bergland wird sie schon zwei Stunden früher erwartet. Die Temperaturen steigen auf 8 Grad im Flachland und auf 11 Grad in den Bergen, wo es heute also ausnahmsweise milder ist als unten. In der Nacht sinken die Werte auf minus 2 Grad, und auf Brücken muss mit Glätte gerechnet werden. Morgen zieht von Westen Regen heran, der am Abend auch den Osten erreicht. Wer noch draußen arbeiten wollte, sollte das also lieber heute Nachmittag erledigen als morgen.']],
        items: [{ n: 7, q: 'Was kann man aus dem Wetterbericht schließen?', opts: ['Im Flachland wird es heute wärmer als in den Bergen.', 'Im Osten bleibt es morgen bis in die Nacht trocken.', 'Wer heute schon vor zwölf Sonne haben möchte, sollte in die Höhe fahren.'], a: 2 }],
      },
      {
        audio: [['f1', 'Die Verkehrsmeldungen. Auf der Bundesstraße 27 zwischen Hagenau und Mühlbrück ist nach einem Unfall mit einem Lastwagen nur eine Spur frei. Der Verkehr wird abwechselnd an der Unfallstelle vorbeigeleitet, im Moment verlieren Sie dort etwa 40 Minuten. Die Polizei rechnet damit, dass die Straße erst gegen 18 Uhr wieder ganz freigegeben wird. Wer es eilig hat, könnte ab Hagenau über Sternfeld ausweichen. Dieser Weg ist zwar 15 Kilometer länger, man bräuchte dafür aber nur etwa 20 Minuten mehr als sonst. Lastwagen dürfen diese Strecke allerdings nicht nehmen, weil die Straße durch Sternfeld zu eng ist.']],
        items: [{ n: 8, q: 'Wie kommt ein Autofahrer jetzt am schnellsten von Hagenau nach Mühlbrück?', opts: ['Er nimmt den Umweg, obwohl er dabei mehr Kilometer fährt.', 'Er bleibt auf der Bundesstraße, weil er dort nur 15 Minuten verliert.', 'Er bleibt auf der Bundesstraße, weil sie in 20 Minuten wieder frei ist.'], a: 0 }],
      },
      {
        audio: [['m1', 'Aus dem Stadtrat: Das Hallenbad am Rosenpark wird ab dem 1. Februar für die Sanierung geschlossen. Ursprünglich sollte es schon im September wieder geöffnet werden, nun ist von Dezember die Rede, weil auch das Dach erneuert werden muss. Die Schwimmkurse für Kinder werden in dieser Zeit ins Bad der Nachbarstadt Ellerau verlegt. Ein Ersatz für erwachsene Schwimmer ist bisher nicht vorgesehen. Jahreskarten werden um die Dauer der Schließung verlängert. Wer das nicht möchte, kann sich das Geld bis Ende Januar im Rathaus zurückzahlen lassen. Die Bürgermeisterin sagte, sie hätte sich eine schnellere Lösung gewünscht, die Arbeiten seien aber nicht länger aufzuschieben.']],
        items: [{ n: 9, q: 'Frau Lang hat eine Jahreskarte und unternimmt nichts. Was folgt für sie?', opts: ['Ihre Karte gilt nach der Wiedereröffnung entsprechend länger.', 'Ihr Geld wird ihr Ende Januar vom Rathaus zurückgezahlt.', 'Sie kann mit ihrer Jahreskarte im Bad in Ellerau schwimmen.'], a: 0 }],
      },
    ]),
    part(3, [
      {
        who: { m1: 'Herr Okafor', f1: 'Frau Brandl' },
        audio: [
          ['m1', 'Frau Brandl, haben Sie kurz Zeit? Ich wollte fragen, wann ich endlich zur praktischen Prüfung kann.'],
          ['f1', 'Mal sehen. Die Theorie haben Sie ja im März bestanden, und die gilt zwölf Monate. Zeit hätten wir also genug.'],
          ['m1', 'Schon, aber mein neuer Arbeitgeber meinte, dass ich den Führerschein bis zum 1. Juli brauche. Sonst bekäme ein anderer die Stelle.'],
          ['f1', 'Verstehe. Ihnen fehlen noch zwei Nachtfahrten und eine Autobahnfahrt. Die sind Pflicht, vorher darf ich Sie gar nicht anmelden.'],
          ['m1', 'Könnten wir die nicht alle nächste Woche machen?'],
          ['f1', 'Nachts fahre ich nur dienstags und donnerstags. Die Autobahn würde am Mittwoch gehen. Dann wären Sie am Donnerstagabend fertig.'],
          ['m1', 'Und die Prüfung?'],
          ['f1', 'Der Prüfer kommt am 12., am 19. und am 26. Juni. Für den 12. ist die Anmeldefrist schon abgelaufen, und am 26. bin ich im Urlaub.'],
          ['m1', 'Und wenn ich durchfalle? Das passiert ja vielen beim ersten Mal.'],
          ['f1', 'Dann müssten Sie mindestens zwei Wochen warten, das wäre für Ihre Stelle zu spät. Deshalb würde ich vorher noch zwei Übungsstunden in der Stadt empfehlen, das Einparken klappt ja noch nicht immer.'],
          ['m1', 'Einverstanden. Die bezahle ich dann zusammen mit der Prüfungsgebühr, wenn das geht.'],
        ],
        items: [
          { n: 10, q: 'Wenn Herr Okafor die Stelle bekommen will, hat er für die praktische Prüfung nur einen Versuch.', opts: RF, a: 0 },
          { n: 11, q: 'Wann findet die Prüfung von Herrn Okafor statt?', opts: ['Am 12. Juni.', 'Am 26. Juni.', 'Am 19. Juni.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Carla', m1: 'Timo' },
        audio: [
          ['f1', 'Timo, du weißt ja, dass Herr Jansen Ende des Monats in Rente geht. Ich sammle für das Geschenk.'],
          ['m1', 'Klar, ich gebe gern etwas. Wie viel ist denn schon zusammen?'],
          ['f1', 'Bis jetzt 140 Euro. Die Chefin meinte, dass die Firma noch 50 Euro dazulegt, wenn wir über 150 kommen.'],
          ['m1', 'Dann gebe ich 15, damit wären wir drüber. Und was soll es werden?'],
          ['f1', 'Zuerst dachte ich an einen Gutschein für das Restaurant Seeblick. Aber seine Frau hat mir erzählt, dass er dort nicht mehr gern hingeht.'],
          ['m1', 'Er angelt doch so gern. Wie wäre es mit einer neuen Angel?'],
          ['f1', 'Davon verstehen wir beide nichts, da kaufen wir bestimmt die falsche. Sie hat aber auch gesagt, dass er sich schon lange ein gutes Fernglas wünscht, um am See Vögel zu beobachten.'],
          ['m1', 'Gute Idee. Was kostet so etwas?'],
          ['f1', 'Im Fotogeschäft am Markt habe ich eins für 189 Euro gesehen.'],
          ['m1', 'Dann bliebe ja sogar noch etwas übrig, für Blumen zum Beispiel.'],
          ['f1', 'Blumen bekommt er schon von der Firma. Für den Rest besorge ich lieber eine schöne Karte, auf der alle unterschreiben.'],
          ['m1', 'Gut. Soll ich das Fernglas abholen? Ich wohne ja gleich um die Ecke.'],
          ['f1', 'Das wäre super. Das Geld bringe ich dir morgen mit.'],
        ],
        items: [
          { n: 12, q: 'Auch mit Timos Beitrag haben die Kollegen zu wenig gesammelt, damit die Firma etwas dazugibt.', opts: RF, a: 1 },
          { n: 13, q: 'Was wird von dem gesammelten Geld gekauft?', opts: ['Ein Gerät, mit dem man Tiere aus der Ferne sieht, und eine Glückwunschkarte.', 'Ein Fernglas und Blumen.', 'Eine Angel und ein Gutschein für das Restaurant Seeblick.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Frau Babic', m1: 'Verkäufer' },
        audio: [
          ['f1', 'Guten Tag. Ich habe vor fünf Wochen bei Ihnen diese Kaffeemaschine gekauft, und jetzt läuft unten Wasser heraus.'],
          ['m1', 'Das tut mir leid. Haben Sie den Kassenzettel dabei?'],
          ['f1', 'Ja, hier. Ich hätte am liebsten mein Geld zurück.'],
          ['m1', 'Das geht leider nur in den ersten 14 Tagen. Danach wird das Gerät repariert oder umgetauscht.'],
          ['f1', 'Wie lange würde eine Reparatur dauern?'],
          ['m1', 'Wir müssten die Maschine einschicken, das dauert ungefähr drei Wochen.'],
          ['f1', 'Drei Wochen ohne Kaffee? Meine Schwester meinte, dass man in so einem Fall ein Leihgerät bekommt.'],
          ['m1', 'Das gibt es bei uns nur für Waschmaschinen und Kühlschränke. Aber ich könnte Ihnen dasselbe Modell sofort neu mitgeben, wir haben noch zwei im Lager.'],
          ['f1', 'Dasselbe? Und wenn das wieder kaputtgeht? Hätten Sie nicht ein anderes?'],
          ['m1', 'Doch, das Modell von Varo für 129 Euro. Ihres hat 99 gekostet, Sie müssten also den Unterschied zahlen.'],
          ['f1', 'Hm, 30 Euro mehr. Ach nein, das ist mir zu viel. Fängt denn die Garantie bei einem neuen Gerät wieder von vorn an?'],
          ['m1', 'Ja, Sie hätten wieder volle zwei Jahre.'],
          ['f1', 'Na gut, dann nehme ich doch die gleiche noch einmal.'],
          ['m1', 'Gern. Ich hole sie Ihnen aus dem Lager.'],
        ],
        items: [
          { n: 14, q: 'Frau Babic kann ihr Geld nicht zurückbekommen, weil seit dem Kauf zu viel Zeit vergangen ist.', opts: RF, a: 0 },
          { n: 15, q: 'Wie wird das Problem gelöst?', opts: ['Frau Babic geht mit einem neuen Gerät der gleichen Art nach Hause.', 'Die Maschine wird eingeschickt, und Frau Babic bekommt ein Leihgerät.', 'Frau Babic zahlt 30 Euro dazu und nimmt das Modell von Varo.'], a: 0 },
        ],
      },
      {
        who: { m1: 'Herr Tran', f1: 'Beraterin' },
        audio: [
          ['m1', 'Guten Tag, ich interessiere mich für einen Computerkurs. Im Programm habe ich drei gefunden und weiß nicht, welcher passt.'],
          ['f1', 'Wofür brauchen Sie den Kurs denn?'],
          ['m1', 'Ich arbeite im Lager, und ab Herbst sollen wir alle Bestellungen in Tabellen eintragen. Mein Chef hat gesagt, dass er die Kursgebühr übernimmt, falls ich eine Bescheinigung bekomme.'],
          ['f1', 'Dann wäre der Grundkurs nichts für Sie, da geht es nur um E-Mails und das Internet. Der Tabellenkurs am Montagabend kostet 90 Euro und der Intensivkurs am Wochenende 120.'],
          ['m1', 'Montags habe ich Spätschicht, die geht bis 22 Uhr.'],
          ['f1', 'Schade. Der Montagskurs wird allerdings auch online angeboten, den könnten Sie sich später ansehen.'],
          ['m1', 'Bekäme ich dafür auch eine Bescheinigung?'],
          ['f1', 'Nein, die gibt es nur, wenn man an mindestens acht von zehn Abenden persönlich teilnimmt.'],
          ['m1', 'Dann bleibt ja nur das Wochenende. Wann wäre das?'],
          ['f1', 'An zwei Samstagen, am 14. und am 21. September, jeweils von 9 bis 16 Uhr.'],
          ['m1', 'Am 21. heiratet mein Bruder. Nein, Moment, das ist ja erst am 28. Dann geht es.'],
          ['f1', 'Gut. Soll ich Sie gleich eintragen?'],
          ['m1', 'Ja, bitte. Bezahlen muss ich aber erst einmal selbst, oder?'],
          ['f1', 'Genau, die Rechnung geben Sie dann Ihrem Chef.'],
        ],
        items: [
          { n: 16, q: 'Herr Tran kann einen der beiden Samstage nicht besuchen, weil er zu einer Hochzeit muss.', opts: RF, a: 1 },
          { n: 17, q: 'Warum kommt der Online-Kurs für Herrn Tran nicht in Frage?', opts: ['Weil er montags bis 22 Uhr arbeiten muss.', 'Weil der Kurs im Internet 120 Euro kostet.', 'Weil sein Arbeitgeber die Kosten dann nicht tragen würde.'], a: 2 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 0,
        audio: [['f1', 'Viele glauben ja, dass Kinder durcheinanderkommen, wenn sie mit zwei Sprachen groß werden. Das habe ich vor der Geburt unserer Tochter auch gedacht. Heute sehe ich das anders. Mein Mann redet mit ihr nur Portugiesisch, ich nur Deutsch, und daran halten wir uns wirklich immer, auch wenn Besuch da ist. Sie ist jetzt vier und wechselt ohne Probleme hin und her. Anstrengend war das für sie nie. Ich glaube, es klappt so gut, weil für sie klar ist, wer welche Sprache spricht.']],
        items: [],
      },
      {
        audio: [['m1', 'Früher hätte ich gesagt: Es reicht, wenn wir in der Familie Arabisch sprechen, mehr braucht es nicht. Aber mein Sohn hat mir irgendwann nur noch auf Deutsch geantwortet. Für ihn war Arabisch die Sprache der Küche, sonst nichts. Geändert hat sich das erst, als er in einen Fußballverein kam, in dem viele Jungen Arabisch reden, und als wir im Sommer bei seinen Cousins waren. Seitdem merkt er, dass er mit der Sprache etwas anfangen kann. Lesen kann er sie übrigens nicht, das stört mich aber nicht.']],
        items: [{ n: 18, q: '', opts: AF, a: 3 }],
      },
      {
        audio: [['f2', 'Meine Eltern waren überzeugt, dass ein Kind die Muttersprache nur behält, wenn man streng ist. Jeden Samstag musste ich in die polnische Schule, und wer zu Hause Deutsch sprach, bekam Ärger. Das Ergebnis war, dass ich Polnisch jahrelang gehasst habe. Bei meinen eigenen Kindern mache ich es anders. Ich rede Polnisch mit ihnen, aber sie dürfen antworten, wie sie wollen, auch auf Deutsch. Und siehe da: Die Große fragt jetzt von selbst nach polnischen Büchern. Mit Druck hätte ich das nie erreicht.']],
        items: [{ n: 19, q: '', opts: AF, a: 4 }],
      },
      {
        audio: [['m2', 'Man hört oft, dass Sprechen genügt und dass alles andere von selbst kommt. Bei mir war das nicht so. Mit meinen Eltern habe ich immer Griechisch gesprochen, und zwar gern, keiner musste mich dazu zwingen. Aber als ich mit zwanzig einen Brief an meine Großmutter schicken wollte, konnte ich keinen einzigen Satz richtig aufschreiben. Auch die Zeitung habe ich kaum verstanden. Deshalb gehen meine Töchter jetzt einmal pro Woche zum Griechischunterricht. Ohne Bücher und Hefte verliert man eine Sprache nach und nach, davon bin ich überzeugt.']],
        items: [{ n: 20, q: '', opts: AF, a: 2 }],
      },
    ], {
      topic: 'Thema: Mehrsprachig aufwachsen',
      stmts: [
        'Zwei Sprachen sind für ein Kind kein Problem, wenn jeder Elternteil fest bei seiner Sprache bleibt.',
        'Zwei Sprachen gleichzeitig sind für kleine Kinder eine zu große Belastung.',
        'Eine Sprache bleibt nur erhalten, wenn man sie auch lesen und schreiben lernt.',
        'Kinder müssen die Familiensprache auch außerhalb der eigenen Wohnung gebrauchen können.',
        'Man sollte Kinder nicht dazu zwingen, die Sprache der Eltern zu sprechen.',
        'Wer zu Hause kein Deutsch spricht, hat es später in der Schule schwerer.',
      ],
    }),
  ],
};
