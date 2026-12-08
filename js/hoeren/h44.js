import { part, RF, AF } from './fmt.js';

export default {
  id: 'h44', title: 'Variante 4', about: 'Wasserzähler, Wohnungsbesichtigung, Tiefgarage, Autowerkstatt · Sperrmüll, Gewitter, Autobahnunfall, Optiker, Tierpark · Pflegeberatung, Klassenfahrt, Badrenovierung, Reisepass · Feiertage in der Familie',
  parts: [
    part(1, [
      {
        audio: [['m1', 'Guten Tag, Frau Aksoy, hier ist Reinhardt, Ihr Vermieter. Wie Sie wissen, werden im Haus die Wasserzähler ausgetauscht. Die Firma Holler kommt am Mittwoch, und zwar zwischen 8 und 11 Uhr in die Wohnungen im Erdgeschoss und im ersten Stock, danach bis etwa 14 Uhr in die oberen Etagen. Während der Arbeiten wird das Wasser im ganzen Haus abgestellt, also von 8 bis 14 Uhr. Sie im dritten Stock müssen vormittags nicht zu Hause sein. Falls Sie mittags nicht da sein können, geben Sie bitte Herrn Brückner im Erdgeschoss einen Schlüssel. Ein zweiter Termin würde Ihnen nämlich von der Firma berechnet.']],
        items: [{ n: 1, q: 'Was bedeutet die Nachricht für Frau Aksoy am Mittwoch?', opts: ['Sie hat schon ab dem Morgen kein Wasser, die Firma kommt aber erst später zu ihr.', 'Sie muss ab 8 Uhr zu Hause auf die Firma warten.', 'Sie muss einen zweiten Termin bezahlen, wenn sie den Schlüssel abgibt.'], a: 0 }],
      },
      {
        audio: [['f1', 'Hallo Herr Tanaka, hier ist Gabriele Winter. Sie hatten sich auf die Dreizimmerwohnung in der Ulmenallee gemeldet. Die Besichtigung findet am Freitag statt. Ursprünglich war 17 Uhr geplant. Weil aber so viele Anfragen gekommen sind, werden die Interessenten in drei Gruppen eingeteilt: um 16 Uhr, um 16 Uhr 45 und um 17 Uhr 30. Sie stehen in der mittleren Gruppe. Der jetzige Mieter meinte, dass er die Küche gern verkaufen würde, darüber müssten Sie mit ihm selbst sprechen. Bringen Sie bitte eine Gehaltsbescheinigung mit. Die Selbstauskunft können Sie dort ausfüllen. Sollten Sie verhindert sein, sagen Sie bitte ab, getauscht werden kann nicht.']],
        items: [{ n: 2, q: 'Was folgt aus der Nachricht für Herrn Tanaka?', opts: ['Er soll um 17 Uhr 30 kommen und die Selbstauskunft mitbringen.', 'Er muss am Freitag eine Viertelstunde früher da sein als zuerst geplant.', 'Er muss die Küche kaufen, wenn er die Wohnung haben will.'], a: 1 }],
      },
      {
        audio: [['f1', 'Liebe Kundinnen und Kunden, wegen einer technischen Prüfung wird heute um 18 Uhr die Tiefgarage auf Ebene 2 geschlossen. Fahrzeuge, die dort stehen, müssen bis spätestens 17 Uhr 45 herausgefahren werden. Ebene 1 bleibt wie gewohnt bis 21 Uhr geöffnet. Wer sein Auto umparken möchte, zieht bitte kein neues Ticket, sondern meldet sich an der Information im Erdgeschoss. Dort wird Ihr Parkschein verlängert, ohne dass Ihnen zusätzliche Kosten entstehen. Autos, die nach 18 Uhr noch auf Ebene 2 stehen, können erst morgen ab 7 Uhr wieder abgeholt werden. Unsere Geschäfte sind heute wie immer bis 20 Uhr für Sie da.']],
        items: [{ n: 3, q: 'Eine Kundin parkt auf Ebene 2 und möchte bis 20 Uhr einkaufen. Was sollte sie tun?', opts: ['Für Ebene 1 ein neues Ticket ziehen.', 'Das Auto stehen lassen und es nach dem Einkauf holen.', 'Den Wagen rechtzeitig umstellen und sich an der Information melden.'], a: 2 }],
      },
      {
        audio: [['f1', 'Guten Tag, Herr Baumann, Autohaus Stegner, Frau Illic am Apparat. Ihr Wagen ist leider noch nicht fertig. Bei der Inspektion wurde festgestellt, dass die vorderen Bremsen erneuert werden müssen. Das würde zusätzlich 280 Euro kosten, die Inspektion selbst bleibt bei 190 Euro. Ohne Ihre Zustimmung wird natürlich nichts gemacht. Wenn Sie uns bis 12 Uhr anrufen, bekommen Sie das Auto heute um 17 Uhr zurück. Sonst wird es morgen Nachmittag. Unser Meister meinte allerdings, dass Sie mit diesen Bremsen nicht mehr auf die Autobahn sollten. Falls Sie morgen ein Auto brauchen: Ein Leihwagen wäre für 25 Euro pro Tag zu haben.']],
        items: [{ n: 4, q: 'Herr Baumann ruft um 11 Uhr an und lässt die Bremsen erneuern. Wie viel bezahlt er, wenn er sein Auto abholt?', opts: ['Insgesamt 470 Euro.', 'Nur die 280 Euro für die Bremsen.', '495 Euro, weil ein Leihwagen dazukommt.'], a: 0 }],
      },
    ]),
    part(2, [
      {
        audio: [['f1', 'Aus dem Rathaus: Für den Sperrmüll gelten in Kirchhain ab dem 1. April neue Regeln. Bisher wurden alte Möbel viermal im Jahr an festen Tagen abgeholt. Künftig muss jede Abholung angemeldet werden, telefonisch oder über die Internetseite der Stadt. Einen Termin bekommt man in der Regel innerhalb von drei Wochen. Zwei Abholungen pro Jahr und Haushalt bleiben kostenlos, jede weitere kostet 20 Euro. Elektrogeräte wie Kühlschränke werden gar nicht mehr mitgenommen, sie müssen zum Wertstoffhof gebracht werden. Die Sachen dürfen frühestens am Abend vor dem Termin an die Straße gestellt werden. Wer sie früher hinausstellt, muss mit einem Bußgeld von 50 Euro rechnen.']],
        items: [{ n: 5, q: 'Eine Familie hat seit April schon zweimal Sperrmüll abholen lassen. Was gilt, wenn sie in diesem Jahr noch ein altes Sofa loswerden will?', opts: ['Die Abholung ist für sie nicht mehr gratis.', 'Sie muss das Sofa selbst zum Wertstoffhof bringen.', 'Sie kann es am nächsten festen Abholtag an die Straße stellen.'], a: 0 }],
      },
      {
        audio: [['m1', 'Das Wetter für das Wochenende: Am Samstag bleibt es zunächst sonnig und mit 31 Grad sehr heiß. Am Nachmittag bilden sich im Bergland erste Gewitter, die sich bis zum Abend auf das ganze Sendegebiet ausbreiten. Dabei kann es Hagel und Sturmböen geben. Das Stadtfest in Wallau soll trotzdem stattfinden. Das Feuerwerk wurde allerdings von 22 Uhr auf 23 Uhr verschoben, weil die Gewitter bis dahin abgezogen sein dürften. Der Sonntag wird deutlich angenehmer: 24 Grad, ein Wechsel aus Sonne und Wolken, und es bleibt trocken. Erst am Montag steigen die Temperaturen wieder, dann auf 28 Grad.']],
        items: [{ n: 6, q: 'Was bedeutet die Vorhersage für die Besucher des Stadtfests am Samstag?', opts: ['Das Fest fällt wegen der Gewitter aus.', 'Sie sehen das Feuerwerk um 22 Uhr, erst danach kommen die Gewitter.', 'Sie müssen am Abend mit Unwetter rechnen und länger auf das Feuerwerk warten.'], a: 2 }],
      },
      {
        audio: [['f1', 'Die Verkehrslage: Auf der Autobahn 7 in Richtung Norden hat sich nach einem Unfall mit einem Lastwagen zwischen Rodau und Steinfeld ein Stau von 9 Kilometern gebildet. Die Bergung dauert voraussichtlich bis 17 Uhr. Autofahrern wird empfohlen, schon in Rodau abzufahren und der Umleitung über die Landstraße nach Steinfeld zu folgen. Dort brauchen Sie zurzeit etwa 25 Minuten länger als sonst. Wer bereits hinter Rodau im Stau steht, hat keine Möglichkeit mehr abzufahren und sollte den Motor abstellen. In Richtung Süden läuft der Verkehr, allerdings wird dort langsam gefahren, weil viele Fahrer zur Unfallstelle hinüberschauen.']],
        items: [{ n: 7, q: 'Was sollte jemand tun, der in Richtung Norden fährt und Rodau noch nicht erreicht hat?', opts: ['Den Motor abstellen und bis 17 Uhr warten.', 'Von der Autobahn abfahren und einen Umweg über die Landstraße nehmen.', 'Weiterfahren, weil der Verkehr in seiner Richtung läuft.'], a: 1 }],
      },
      {
        audio: [['m1', 'Sehen Sie noch gut? Bei Optik Sander am Kirchplatz gibt es im Oktober zu jeder neuen Brille ab 150 Euro eine zweite Brille mit denselben Gläsern gratis dazu, zum Beispiel als Sonnenbrille. Der Sehtest ist bei uns immer kostenlos und dauert nur 15 Minuten, einen Termin brauchen Sie dafür nicht. Nur wenn die Augen für den Führerschein geprüft werden sollen, berechnen wir 7 Euro, weil Ihnen dann eine Bescheinigung ausgestellt wird. Reparaturen an Brillen, die bei uns gekauft wurden, werden zwei Jahre lang kostenlos durchgeführt. Für fremde Brillen berechnen wir 10 Euro. Wir sind montags bis samstags von 9 bis 18 Uhr für Sie da.']],
        items: [{ n: 8, q: 'Was bekommt ein Kunde, der im Oktober bei Optik Sander eine Brille für 120 Euro kauft?', opts: ['Eine zweite Brille als Geschenk.', 'Eine Bescheinigung für den Führerschein ohne Aufpreis.', 'Zwei Jahre lang Hilfe, wenn an der Brille etwas kaputtgeht, ohne dafür zu zahlen.'], a: 2 }],
      },
      {
        audio: [['f1', 'Unser Tipp für Familien: Am Sonntag lädt der Tierpark Hohenbuch zum Herbstfest ein. Von 10 bis 17 Uhr gibt es Führungen, Ponyreiten und ein Kindertheater. Der Eintritt kostet an diesem Tag für Erwachsene 9 Euro statt 12 Euro, Kinder unter sechs Jahren zahlen wie immer nichts, ältere Kinder 4 Euro. Die Führungen beginnen um 11, um 13 und um 15 Uhr. Nur die letzte ist auch für Kinderwagen geeignet, weil sie nicht durch den Wald führt. Parkplätze gibt es am Tierpark nur wenige. Vom Bahnhof Hohenbuch fährt deshalb alle 20 Minuten ein kostenloser Bus, der letzte fährt um 17 Uhr 30 zurück.']],
        items: [{ n: 9, q: 'Eine Familie mit Kinderwagen möchte an einer Führung teilnehmen. Was folgt für sie?', opts: ['Sie kann um 11 oder um 13 Uhr mitgehen, aber nicht um 15 Uhr.', 'Für sie kommt nur der Rundgang am Nachmittag in Frage.', 'Sie kann an jeder Führung teilnehmen, weil keine durch den Wald führt.'], a: 1 }],
      },
    ]),
    part(3, [
      {
        who: { m1: 'Herr Kovac', f1: 'Frau Engel' },
        audio: [
          ['m1', 'Guten Tag, Frau Engel. Ich komme wegen meiner Mutter. Sie ist 84 und schafft den Haushalt nicht mehr allein.'],
          ['f1', 'Guten Tag, Herr Kovac. Hat Ihre Mutter schon einen Pflegegrad?'],
          ['m1', 'Nein. Meine Schwester meinte, dass man dafür erst ins Krankenhaus müsste.'],
          ['f1', 'Das stimmt nicht. Der Antrag wird bei der Pflegekasse gestellt, also bei der Krankenkasse Ihrer Mutter, ein Anruf genügt. Danach kommt ein Gutachter zu Ihrer Mutter nach Hause.'],
          ['m1', 'Und wie lange dauert das?'],
          ['f1', 'In der Regel wird innerhalb von fünf Wochen entschieden. Wichtig ist: Geld gibt es rückwirkend ab dem Tag des Antrags, nicht erst ab dem Besuch des Gutachters.'],
          ['m1', 'Dann sollte ich wohl nicht bis nach meinem Urlaub im August warten.'],
          ['f1', 'Auf keinen Fall. Beim Besuch des Gutachters sollten Sie aber dabei sein. Viele ältere Menschen sagen dann nämlich, sie kämen wunderbar zurecht.'],
          ['m1', 'Das würde meine Mutter auch tun. Kann ich bis dahin schon etwas vorbereiten?'],
          ['f1', 'Schreiben Sie zwei Wochen lang auf, wobei sie Hilfe braucht: beim Waschen, beim Anziehen, beim Kochen. Dieses Pflegetagebuch geben Sie dem Gutachter.'],
          ['m1', 'Gut. Dann rufe ich heute noch bei der Kasse an und fange morgen mit dem Tagebuch an. Vielen Dank für die Beratung.'],
        ],
        items: [
          { n: 10, q: 'Herr Kovac will den Antrag erst nach seinem Urlaub stellen.', opts: RF, a: 1 },
          { n: 11, q: 'Warum soll Herr Kovac beim Termin mit dem Gutachter anwesend sein?', opts: ['Weil das Geld sonst nicht rückwirkend gezahlt wird.', 'Weil seine Mutter den Gutachter sonst nicht in die Wohnung lässt.', 'Weil seine Mutter ihre Schwierigkeiten sonst wahrscheinlich kleiner darstellt.'], a: 2 },
        ],
      },
      {
        who: { m1: 'Herr Lohse', f1: 'Frau Demirci' },
        audio: [
          ['m1', 'Frau Demirci, schön, dass Sie gekommen sind. Emre hat den Zettel für die Klassenfahrt noch nicht abgegeben.'],
          ['f1', 'Ja, deshalb bin ich hier. 310 Euro für fünf Tage an der Ostsee, das ist für uns im Moment viel Geld. Mein Mann arbeitet seit März nur noch halbtags, und wir haben noch zwei kleinere Kinder.'],
          ['m1', 'Das verstehe ich. Darf ich fragen, ob Sie Wohngeld oder Kinderzuschlag bekommen?'],
          ['f1', 'Wohngeld, seit dem Frühjahr.'],
          ['m1', 'Dann können die Kosten vom Amt übernommen werden. Ich bestätige Ihnen nur den Preis auf einem Formular, das Sie dort abgeben.'],
          ['f1', 'Wirklich alles? Eine Bekannte meinte, man bekäme höchstens die Hälfte.'],
          ['m1', 'Nein, die Fahrt wird ganz bezahlt. Nur das Taschengeld, wir empfehlen 30 Euro, müssten Sie selbst geben.'],
          ['f1', 'Das schaffen wir. Und bis wann muss ich das erledigen?'],
          ['m1', 'Die Anmeldung brauche ich bis Freitag. Der Antrag beim Amt kann später gestellt werden, er muss nur vor der Abfahrt am 16. Juni dort sein.'],
          ['f1', 'Emre hat übrigens Angst, dass die anderen davon erfahren.'],
          ['m1', 'Keine Sorge. Das Geld wird direkt an die Schule überwiesen, in der Klasse merkt das niemand.'],
          ['f1', 'Dann unterschreibe ich den Zettel gleich hier. Da wird er sich freuen.'],
        ],
        items: [
          { n: 12, q: 'Familie Demirci muss für die Klassenfahrt am Ende nur das Taschengeld selbst bezahlen.', opts: RF, a: 0 },
          { n: 13, q: 'Was braucht Herr Lohse bis Freitag?', opts: ['Die Bestätigung, dass der Antrag beim Amt eingegangen ist.', 'Die 310 Euro auf dem Konto der Schule.', 'Die Zusage, dass Emre mitfährt.'], a: 2 },
        ],
      },
      {
        who: { f1: 'Frau Sommerfeld', m1: 'Herr Petrov' },
        audio: [
          ['f1', 'Herr Petrov, gut, dass ich Sie treffe. Ich wollte Ihnen sagen, dass wir ab Montag das Bad renovieren lassen.'],
          ['m1', 'Oh. Wie lange wird das denn dauern? Ich habe im Moment Nachtschicht und schlafe vormittags.'],
          ['f1', 'Das tut mir leid. Die Handwerker meinten, dass sie ungefähr zwei Wochen brauchen. Gearbeitet wird von 8 bis 16 Uhr.'],
          ['m1', 'Zwei Wochen Lärm ab acht, das wird hart. Ich komme erst um halb sieben nach Hause.'],
          ['f1', 'Richtig laut wird es nur an den ersten drei Tagen, wenn die alten Fliesen herausgeschlagen werden. Danach hört man kaum noch etwas.'],
          ['m1', 'Könnten die an diesen Tagen nicht später anfangen, sagen wir um elf?'],
          ['f1', 'Das habe ich schon gefragt. Später anfangen können sie nicht, aber sie würden die lauten Arbeiten auf den Nachmittag legen, also ab 13 Uhr.'],
          ['m1', 'Damit könnte ich leben. Ab Donnerstag habe ich ohnehin wieder Frühschicht, dann bin ich tagsüber gar nicht da.'],
          ['f1', 'Dann betrifft es Sie ja nur von Montag bis Mittwoch.'],
          ['m1', 'Genau. Und wenn ich bis eins schlafen kann, reicht mir das.'],
          ['f1', 'Prima. Falls doch etwas stört, klingeln Sie bitte einfach bei mir.'],
          ['m1', 'Mache ich. Danke, dass Sie vorher Bescheid sagen.'],
        ],
        items: [
          { n: 14, q: 'An den Tagen mit dem stärksten Lärm ist Herr Petrov vormittags noch zu Hause.', opts: RF, a: 0 },
          { n: 15, q: 'Worauf einigen sich die beiden?', opts: ['Die Handwerker beginnen an den ersten Tagen erst um 11 Uhr.', 'Die lauten Arbeiten finden erst statt, wenn Herr Petrov ausgeschlafen hat.', 'Herr Petrov tauscht seine Schicht, damit er tagsüber nicht da ist.'], a: 1 },
        ],
      },
      {
        who: { f1: 'Frau Nowak', m1: 'Mitarbeiter' },
        audio: [
          ['f1', 'Guten Tag. Ich möchte einen Reisepass beantragen. Wir fliegen am 2. August nach Kanada, zu meiner Schwester.'],
          ['m1', 'Guten Tag. Heute ist der 30. Juni. Ein normaler Pass wird in der Druckerei in Berlin hergestellt, das dauert zurzeit etwa sechs Wochen.'],
          ['f1', 'Sechs Wochen? Das ist aber knapp, oder?'],
          ['m1', 'Mehr als knapp, darauf würde ich mich nicht verlassen. Es gibt aber den Expresspass, der ist nach vier Werktagen fertig. Er kostet allerdings 102 Euro statt 70 Euro.'],
          ['f1', 'Hm. Mein Mann meinte, es gäbe auch einen vorläufigen Pass, den man sofort mitnehmen könnte.'],
          ['m1', 'Den gibt es, für 26 Euro. Für Kanada bräuchten Sie damit aber ein Visum, und das dauert länger als der Expresspass.'],
          ['f1', 'Dann also Express. Was brauchen Sie von mir?'],
          ['m1', 'Ihren Personalausweis und ein aktuelles Passbild. Haben Sie eins dabei?'],
          ['f1', 'Nur ein altes, von vor drei Jahren.'],
          ['m1', 'Das wird nicht akzeptiert, es darf höchstens sechs Monate alt sein. Im Flur steht ein Automat, da können Sie gleich eins machen, das kostet 8 Euro.'],
          ['f1', 'Gut, das mache ich. Muss ich mich danach wieder anstellen?'],
          ['m1', 'Nein, kommen Sie direkt zu mir an Schalter 4, ich lege Ihren Antrag solange zur Seite.'],
        ],
        items: [
          { n: 16, q: 'Mit einem normalen Reisepass hätte Frau Nowak ihr Dokument noch rechtzeitig vor dem Abflug.', opts: RF, a: 1 },
          { n: 17, q: 'Wofür entscheidet sich Frau Nowak?', opts: ['Für das Dokument, das 32 Euro mehr kostet als das normale.', 'Für den vorläufigen Pass, den sie sofort mitnehmen kann.', 'Für den normalen Pass und ein Visum für Kanada.'], a: 0 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 1,
        audio: [['f1', 'Meine Kinder sagen, wir könnten Weihnachten doch mal anders feiern, mit Pizza oder im Restaurant, das wäre weniger Arbeit. Als junge Frau hätte ich das wahrscheinlich auch gewollt. Heute sehe ich das anders. Bei uns gibt es am Heiligabend Kartoffelsalat mit Würstchen, wie schon bei meiner Großmutter, danach wird gesungen, und erst dann werden die Geschenke ausgepackt. Wenn das alles fehlen würde, wäre es für mich ein ganz normaler Abend. Gerade weil jedes Jahr alles gleich abläuft, freue ich mich so darauf.']],
        items: [],
      },
      {
        audio: [['m1', 'Früher war für mich klar: Ostern und Weihnachten gehört man zu den Eltern. Wir sind jedes Jahr 500 Kilometer gefahren, haben drei Tage auf dem Sofa geschlafen und zu viel gegessen. Gestritten haben wir nie, darum geht es nicht. Aber meine Frau und ich haben beide anstrengende Berufe und nur wenige freie Tage. Seit zwei Jahren buchen wir deshalb über die Feiertage ein Häuschen am Meer. Die Eltern besuchen wir dafür im Sommer, eine ganze Woche lang, und dann haben wir wirklich Zeit füreinander.']],
        items: [{ n: 18, q: '', opts: AF, a: 4 }],
      },
      {
        audio: [['f2', 'Alle sagen immer, wie gemütlich Feiertage mit der ganzen Familie sind. Für mich waren sie das lange nicht: Ich stand zwei Tage in der Küche, während die anderen am Tisch saßen. Letztes Jahr wollte ich deshalb schon absagen und allein zu Hause bleiben. Dann haben wir in Ruhe geredet. Jetzt bringt meine Schwester die Vorspeise mit, mein Bruder kocht das Hauptgericht, und die Kinder räumen ab. So macht es mir wieder Freude. Ohne diese Abmachung würde ich niemanden mehr einladen.']],
        items: [{ n: 19, q: '', opts: AF, a: 0 }],
      },
      {
        audio: [['m2', 'Als ich noch bei meinen Eltern in Portugal wohnte, fand ich die Feiertage ehrlich gesagt langweilig: immer dieselben Besuche, immer dieselben Gespräche. Ich wäre lieber mit Freunden ans Meer gefahren. Seit acht Jahren lebe ich nun in Deutschland, und plötzlich ist das anders. Zu Ostern nehme ich extra Urlaub und fliege zu meiner Familie nach Hause, auch wenn die Flüge in dieser Zeit doppelt so teuer sind. Erst hier habe ich gemerkt, wie viel mir diese Tage mit allen zusammen bedeuten.']],
        items: [{ n: 20, q: '', opts: AF, a: 5 }],
      },
    ], {
      topic: 'Thema: Feiertage in der Familie',
      stmts: [
        'Ein Familienfest macht mir nur Freude, wenn alle bei der Arbeit mithelfen.',
        'Zu einem Feiertag gehören für mich feste Bräuche, die sich nicht ändern.',
        'Ich meide Familienfeste, weil dort jedes Mal gestritten wird.',
        'An Feiertagen bleibe ich am liebsten allein zu Hause und genieße die Ruhe.',
        'Über die Feiertage fahre ich lieber weg, als die Verwandten zu besuchen.',
        'Erst durch die Entfernung habe ich gemerkt, wie wichtig mir Familienfeste sind.',
      ],
    }),
  ],
};
