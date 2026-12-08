import { part, RF, AF } from './fmt.js';

export default {
  id: 'h38', title: 'Variante 8', about: 'Werkhalle, Fahrschule, Kita-Ausflug, Bahnsteig · Trinkwasser, Tunnelsperrung, Optiker, Museumsnacht, Wetter · Handwerkerangebot, Berichtsheft, Renovierungslärm, Elterngespräch · Wohnen: Miete oder Eigentum',
  parts: [
    part(1, [
      {
        audio: [['m1', 'Achtung, eine Durchsage für alle Mitarbeiterinnen und Mitarbeiter in Halle 2. Wegen der Wartung der Lüftungsanlage wird die Produktion an Linie 3 heute schon um 13 Uhr gestoppt, nicht erst um 14 Uhr, wie es im Plan steht. Die Kolleginnen und Kollegen von Linie 3 gehen aber bitte nicht nach Hause, sondern helfen bis Schichtende in der Verpackung aus. An den Linien 1 und 2 wird normal weitergearbeitet. Bitte beachten Sie außerdem: Der Durchgang zum Lager ist während der Wartung gesperrt, außer für Staplerfahrer. Alle anderen benutzen den Weg über den Hof. Die Betriebsversammlung morgen um 10 Uhr findet wie geplant in der Kantine statt.']],
        items: [{ n: 1, q: 'Was sollen die Beschäftigten von Linie 3 heute tun?', opts: ['Ab 13 Uhr an einem anderen Arbeitsplatz mitarbeiten.', 'Die Produktion um 14 Uhr stoppen.', 'Nach dem Stopp der Linie nach Hause gehen.'], a: 0 }],
      },
      {
        audio: [['f1', 'Hallo Frau Tanaka, hier ist Petra Vogt von der Fahrschule Grünpfeil. Es geht um Ihre praktische Prüfung. Der Termin am Dienstag um 9 Uhr 30 muss leider ausfallen, weil der Prüfer an dem Tag nicht kann. Ich habe für Sie jetzt den Freitag um 11 Uhr 15 reserviert. Wenn Ihnen das nicht passt, wäre der nächste freie Termin erst in drei Wochen. Ihre Fahrstunde am Montag bleibt bestehen. Ich würde Ihnen außerdem raten, vor der Prüfung noch eine zusätzliche Stunde zu nehmen, am Donnerstag hätte Herr Kern Zeit. Die müssten Sie allerdings extra bezahlen. Melden Sie sich bitte bis morgen Mittag bei mir. Danke!']],
        items: [{ n: 2, q: 'Was erfährt Frau Tanaka?', opts: ['Ihre Fahrstunde am Montag fällt aus.', 'Ihre Prüfung findet erst in drei Wochen statt.', 'Für ihre Prüfung ist schon ein Ersatztag vorgemerkt.'], a: 2 }],
      },
      {
        audio: [['m1', 'Guten Tag, Frau Marino, hier spricht Jonas Feld aus der Kita Sonnenhügel. Ich rufe wegen des Ausflugs zum Bauernhof an. Der sollte ja am Mittwoch stattfinden, wegen des angekündigten Regens verschieben wir ihn aber auf Freitag. Abfahrt ist nicht wie sonst um 9 Uhr, sondern schon um 8 Uhr 15, bitte bringen Sie Lena pünktlich. Ein Mittagessen bekommen die Kinder auf dem Hof, mitgeben müssen Sie nur eine Trinkflasche und Gummistiefel. Die 6 Euro für den Bus haben Sie schon bezahlt. Was uns noch fehlt, ist Ihre Unterschrift auf dem Zettel, ohne die darf Lena leider nicht mitfahren. Bitte geben Sie ihn bis Donnerstag ab.']],
        items: [{ n: 3, q: 'Was muss Frau Marino noch erledigen?', opts: ['Schriftlich erlauben, dass ihr Kind mitkommt.', 'Die 6 Euro für den Bus bezahlen.', 'Lena ein Mittagessen mitgeben.'], a: 0 }],
      },
      {
        audio: [['f1', 'Verehrte Fahrgäste auf Gleis 4, bitte beachten Sie: Der Regionalexpress nach Neuenfels, planmäßige Abfahrt 16 Uhr 42, hat heute etwa 25 Minuten Verspätung. Außerdem fährt der Zug heute nicht von Gleis 4, sondern von Gleis 7 ab. Reisende nach Waldkirch und Sonnberg: An diesen beiden Bahnhöfen hält der Regionalexpress heute wegen der Verspätung nicht. Bitte nehmen Sie stattdessen die Regionalbahn um 17 Uhr 03 von Gleis 2, die an allen Bahnhöfen hält. Fahrräder können im Regionalexpress heute nur im letzten Wagen mitgenommen werden, da der vordere Zugteil fehlt. Wir bitten um Entschuldigung.']],
        items: [{ n: 4, q: 'Was sollen Reisende tun, die nach Waldkirch möchten?', opts: ['Zu Gleis 7 gehen und auf den Regionalexpress warten.', 'Im Regionalexpress in den letzten Wagen einsteigen.', 'Eine andere Verbindung nehmen, die überall stoppt.'], a: 2 }],
      },
    ]),
    part(2, [
      {
        audio: [['m1', 'Eine wichtige Meldung für die Einwohner von Brückenau. Nach einem Rohrbruch in der Mühlenstraße kann das Trinkwasser im Stadtteil Nord verschmutzt sein. Die Stadtwerke bitten deshalb alle Haushalte dort, das Leitungswasser vor dem Trinken und Kochen mindestens drei Minuten abzukochen. Zum Duschen und Waschen kann das Wasser ohne Bedenken benutzt werden. Die übrigen Stadtteile sind nicht betroffen. Die Maßnahme gilt voraussichtlich bis Donnerstag, aufgehoben wird sie aber erst, wenn die Ergebnisse der Proben vorliegen. Wer nicht abkochen kann, bekommt am Feuerwehrhaus in der Gartenstraße kostenlos Wasser in Flaschen, allerdings höchstens sechs Flaschen pro Haushalt.']],
        items: [{ n: 5, q: 'Was gilt für die Bewohner im Stadtteil Nord?', opts: ['Sie sollen im Moment nicht mit Leitungswasser duschen.', 'Sie können das Wasser ab Donnerstag sicher wieder normal trinken.', 'Sie dürfen das Wasser erst nach dem Erhitzen zum Essenmachen nehmen.'], a: 2 }],
      },
      {
        audio: [['f1', 'Der Verkehr. Der Lindbergtunnel auf der Bundesstraße 27 ist nach einem Unfall mit einem Lastwagen in Richtung Talheim gesperrt. Die Bergungsarbeiten dauern nach Angaben der Polizei noch mindestens bis 18 Uhr. In der Gegenrichtung, also nach Felsberg, ist der Tunnel frei, wegen neugieriger Autofahrer geht es dort allerdings nur langsam voran. Wer nach Talheim möchte, wird ab der Ausfahrt Seeblick über die Landstraße umgeleitet. Diese Strecke ist für Fahrzeuge mit Anhänger nicht geeignet, sie sollten weiträumig über die Autobahn 9 ausweichen. Und noch ein Hinweis: Die Tankstelle vor dem Tunnel ist zurzeit nur aus Richtung Felsberg erreichbar.']],
        items: [{ n: 6, q: 'Was erfährt man über die Fahrt in Richtung Felsberg?', opts: ['Man wird ab Seeblick über die Landstraße umgeleitet.', 'Man kommt durch, braucht aber Geduld.', 'Der Tunnel ist in dieser Richtung bis 18 Uhr gesperrt.'], a: 1 }],
      },
      {
        audio: [['m1', 'Sehen Sie noch gut? Bei Optik Sehfreund am Kornmarkt bekommen Sie im ganzen Oktober einen kostenlosen Sehtest, ganz ohne Termin. Und wenn Sie sich für eine neue Brille entscheiden, schenken wir Ihnen das zweite Paar Gläser dazu, zum Beispiel für eine Sonnenbrille. Das Angebot gilt allerdings nur für Brillen ab 150 Euro, und das Gestell für die zweite Brille zahlen Sie selbst. Kontaktlinsen sind von der Aktion ausgenommen. Für Kinder bis vierzehn Jahre reparieren wir Brillen das ganze Jahr über gratis, egal, wo sie gekauft wurden. Optik Sehfreund, montags bis samstags von 9 bis 18 Uhr.']],
        items: [{ n: 7, q: 'Was bekommen Kunden im Oktober beim Brillenkauf dazu?', opts: ['Ein zweites Gestell für eine Sonnenbrille.', 'Weitere Gläser, wenn die Brille teuer genug ist.', 'Kontaktlinsen, wenn die Brille mindestens 150 Euro kostet.'], a: 1 }],
      },
      {
        audio: [['f1', 'Unser Tipp für Samstag: die Lange Nacht der Museen in Albersried. Von 18 Uhr bis Mitternacht haben acht Museen geöffnet. Mit einer Karte für 12 Euro kommen Sie in alle Häuser, Kinder unter sechzehn zahlen nichts. Die Karte gilt auch als Fahrschein für die Sonderbusse zwischen den Museen, in den normalen Linienbussen gilt sie dagegen nicht. Führungen gibt es stündlich, im Technikmuseum allerdings nur um 19 und um 21 Uhr, und dort ist die Zahl der Plätze begrenzt. Karten bekommen Sie im Vorverkauf im Rathaus oder am Abend direkt an jeder Museumskasse, dann kosten sie aber 2 Euro mehr.']],
        items: [{ n: 8, q: 'Was erfährt man über die Karten?', opts: ['Man kann mit ihnen an dem Abend alle Busse der Stadt benutzen.', 'Kinder unter sechzehn zahlen 2 Euro weniger.', 'Wer sie früher besorgt, zahlt weniger als am Samstag selbst.'], a: 2 }],
      },
      {
        audio: [['m1', 'Und nun das Wetter. Heute Abend bleibt es zunächst noch trocken, in der Nacht kommt dann von Norden Regen auf, der bis zum Morgen das ganze Land erreicht. Morgen Vormittag regnet es fast überall, nur an der Küste zeigt sich ab und zu schon die Sonne. Am Nachmittag hört der Regen auch im Süden auf, dafür wird es dort stürmisch. Die Temperaturen liegen zwischen 8 Grad im Norden und 13 Grad im Süden. In der Nacht zum Donnerstag kann es im Bergland zum ersten Mal Frost geben, Autofahrer sollten dort mit glatten Straßen rechnen. Im Flachland bleibt es dagegen frostfrei.']],
        items: [{ n: 9, q: 'Wie wird das Wetter morgen Nachmittag im Süden?', opts: ['Es regnet weiter, und es gibt Frost.', 'Es fällt nichts mehr vom Himmel, aber der Wind wird stark.', 'Es wird mit 8 Grad kälter als im Norden.'], a: 1 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Frau Brenner', m1: 'Herr Kaya' },
        audio: [
          ['f1', 'Guten Tag, Herr Kaya, Brenner hier. Ich habe Ihr Angebot für das Badezimmer bekommen, 4200 Euro. Ehrlich gesagt, das ist mehr, als ich …'],
          ['m1', 'Guten Tag, Frau Brenner. Ich weiß, das ist viel Geld. Der größte Teil sind die neuen Fliesen und die Dusche ohne Stufe.'],
          ['f1', 'Und wenn wir die alten Fliesen an der Wand lassen und nur den Boden neu machen?'],
          ['m1', 'Das ginge, damit sparen Sie ungefähr 900 Euro. Allerdings sieht man dann den Unterschied zwischen alt und neu.'],
          ['f1', 'Hm. Nein, das möchte ich doch nicht, das ärgert mich dann jeden Tag. Könnte ich vielleicht die alten Fliesen selbst abschlagen? Mein Sohn würde mir helfen.'],
          ['m1', 'Ja, das ist möglich. Dann ziehe ich 500 Euro ab, Sie müssten aber auch den Schutt selbst wegbringen.'],
          ['f1', 'Das schaffen wir. Also 3700 Euro. Und wann könnten Sie anfangen?'],
          ['m1', 'Eigentlich erst im März. Aber warten Sie, mir ist gerade ein Auftrag abgesagt worden: Ich könnte am zwölften Februar kommen, vorausgesetzt, die Wände sind bis dahin frei.'],
          ['f1', 'Das müsste klappen. Wie lange kann ich das Bad dann nicht benutzen?'],
          ['m1', 'Rechnen Sie mit acht Arbeitstagen.'],
          ['f1', 'Gut. Schicken Sie mir bitte ein neues Angebot, dann unterschreibe ich.'],
          ['m1', 'Das bekommen Sie morgen per E-Mail.'],
        ],
        items: [
          { n: 10, q: 'Frau Brenner lässt im Bad nur den Boden neu machen, um Geld zu sparen.', opts: RF, a: 1 },
          { n: 11, q: 'Was muss Frau Brenner bis zum zwölften Februar erledigen?', opts: ['Die 3700 Euro bezahlen.', 'Das neue Angebot per E-Mail an Herrn Kaya schicken.', 'Die alten Platten im Bad entfernen.'], a: 2 },
        ],
      },
      {
        who: { m1: 'Herr Lorenz', f1: 'Samira' },
        audio: [
          ['m1', 'Samira, kommen Sie bitte kurz herein. Ich habe mir Ihr Berichtsheft angesehen.'],
          ['f1', 'Oh. Ist etwas nicht in Ordnung, Herr Lorenz?'],
          ['m1', 'Die Berichte bis September sind sehr ordentlich. Aber seit Oktober fehlen fünf Wochen, und ohne vollständiges Heft werden Sie nicht zur Zwischenprüfung zugelassen.'],
          ['f1', 'Ich weiß. Ich war im Oktober zwei Wochen krank, und danach kam die Inventur. Abends war ich einfach zu müde.'],
          ['m1', 'Das verstehe ich ja. Für die Krankheitswochen tragen Sie nur „krank“ ein, das ist schnell gemacht. Aber die anderen drei Wochen brauche ich. Schaffen Sie das bis Freitag?'],
          ['f1', 'Bis Freitag? Ich habe doch Donnerstag und Freitag Berufsschule, das wird …'],
          ['m1', 'Stimmt, das hatte ich vergessen. Dann bis Montag.'],
          ['f1', 'Am Montag sind Sie doch auf der Messe, oder?'],
          ['m1', 'Ach ja, richtig. Dann legen Sie es mir Dienstag früh auf den Schreibtisch. Sie dürfen übrigens während der Arbeitszeit schreiben, das steht Ihnen zu.'],
          ['f1', 'Wirklich? Ich dachte, das muss man zu Hause machen.'],
          ['m1', 'Nein. Ab jetzt nehmen Sie sich jeden Mittwoch die letzte halbe Stunde dafür. Diese Woche bekommen Sie ausnahmsweise zwei Stunden.'],
          ['f1', 'Danke. Darf ich auch am Computer schreiben?'],
          ['m1', 'Ja, aber unterschreiben muss ich es auf Papier.'],
        ],
        items: [
          { n: 12, q: 'Samira muss nicht für alle fehlenden Wochen einen ausführlichen Bericht schreiben.', opts: RF, a: 0 },
          { n: 13, q: 'Was hat Samira bisher nicht gewusst?', opts: ['Dass sie das Heft am Computer schreiben muss.', 'Dass sie die Berichte im Betrieb schreiben darf.', 'Dass ihr Heft für die Zwischenprüfung vollständig sein muss.'], a: 1 },
        ],
      },
      {
        who: { m1: 'Herr Petrov', f1: 'Frau Winkler' },
        audio: [
          ['m1', 'Guten Abend, Frau Winkler. Entschuldigen Sie die Störung. Ich wollte Ihnen nur sagen, dass wir am Wochenende unser Wohnzimmer renovieren.'],
          ['f1', 'Guten Abend, Herr Petrov. Ach, am Wochenende? Da wird es wohl laut, oder?'],
          ['m1', 'Leider ja, wir müssen ein paar Löcher bohren und den alten Boden herausnehmen. Ich dachte, wir fangen am Samstag um acht an, dann …'],
          ['f1', 'Um acht? Oh nein, bitte nicht. Ich habe Freitagnacht Dienst im Pflegeheim und komme erst um sieben nach Hause. Da muss ich schlafen.'],
          ['m1', 'Das wusste ich nicht. Und wenn wir das Laute auf den Sonntag legen?'],
          ['f1', 'Sonntags ist Bohren doch gar nicht erlaubt, das steht in der Hausordnung.'],
          ['m1', 'Stimmt, da haben Sie recht. Hm. Wie lange schlafen Sie denn nach dem Nachtdienst?'],
          ['f1', 'Meistens bis eins. Danach stört es mich nicht mehr, ich fahre um zwei sowieso zu meiner Schwester.'],
          ['m1', 'Dann streichen wir am Vormittag nur, das hört man nicht, und bohren erst ab zwei, wenn Sie weg sind.'],
          ['f1', 'Das wäre sehr nett von Ihnen. Brauchen Sie übrigens eine Leiter? Meine steht im Keller.'],
          ['m1', 'Oh ja, gern. Unsere ist zu kurz für die hohe Decke.'],
          ['f1', 'Ich stelle sie Ihnen morgen Abend vor die Tür.'],
        ],
        items: [
          { n: 14, q: 'Familie Petrov arbeitet am Samstagvormittag noch gar nicht in der Wohnung.', opts: RF, a: 1 },
          { n: 15, q: 'Warum ist das Bohren am Samstagnachmittag für Frau Winkler kein Problem?', opts: ['Sie ist dann unterwegs.', 'Sie hat dann Dienst im Pflegeheim.', 'Die Hausordnung erlaubt es nur am Nachmittag.'], a: 0 },
        ],
      },
      {
        who: { m1: 'Herr Hakimi', f1: 'Frau Seidel' },
        audio: [
          ['m1', 'Guten Tag, Frau Seidel. Danke, dass Sie Zeit haben. Es geht um Karims Note in Mathematik.'],
          ['f1', 'Guten Tag, Herr Hakimi. Ja, die letzte Arbeit war leider eine Fünf. Dabei macht Karim im Unterricht gut mit.'],
          ['m1', 'Zu Hause sagt er, er versteht alles. Aber in der Arbeit, ich weiß auch nicht …'],
          ['f1', 'Ich glaube, er wird nervös und arbeitet zu schnell. Seine Hausaufgaben sind fast immer richtig.'],
          ['m1', 'Sollen wir ihn zur Nachhilfe schicken? Ein Institut in unserer Straße nimmt 25 Euro pro Stunde.'],
          ['f1', 'Das würde ich mir sparen, am Stoff liegt es ja nicht. Wir haben an der Schule eine Lerngruppe, dienstags nach der sechsten Stunde, die ist kostenlos.'],
          ['m1', 'Dienstags hat er Fußballtraining. Das gibt er, nein, das gibt er bestimmt nicht auf.'],
          ['f1', 'Verstehe. Dann ein anderer Vorschlag: Ich gebe ihm jede Woche eine alte Klassenarbeit mit. Die löst er zu Hause in 45 Minuten, mit Uhr, wie in der Schule.'],
          ['m1', 'Und wer kontrolliert das?'],
          ['f1', 'Er gibt sie mir montags ab, und ich sehe sie durch. Wichtig ist nur, dass er dabei nicht gestört wird.'],
          ['m1', 'Dafür sorge ich. Probieren wir es bis zu den Ferien.'],
          ['f1', 'Gern. Danach sprechen wir noch einmal miteinander.'],
        ],
        items: [
          { n: 16, q: 'Die Lehrerin meint, dass Karim die Inhalte eigentlich beherrscht.', opts: RF, a: 0 },
          { n: 17, q: 'Worauf einigen sich die beiden?', opts: ['Karim übt daheim wie in einer echten Prüfung.', 'Karim geht dienstags in die Lerngruppe der Schule.', 'Karim bekommt Nachhilfe für 25 Euro pro Stunde.'], a: 0 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 2,
        audio: [['f1', 'Wir haben zwölf Jahre zur Miete gewohnt, und eigentlich war das bequem: Wenn die Heizung kaputt war, hat der Vermieter den Handwerker bestellt. Aber für jede Kleinigkeit mussten wir fragen. Eine Wand herausnehmen, ein Hund, sogar die Farbe der Küche, immer brauchten wir eine Erlaubnis. Seit vier Jahren haben wir ein kleines Haus am Stadtrand. Das war nicht billig, und fertig sind wir noch lange nicht. Aber jetzt entscheiden wir selbst, wie es bei uns aussieht, und das genieße ich jeden Tag.']],
        items: [],
      },
      {
        audio: [['m1', 'Meine Eltern sagen immer, Miete ist verlorenes Geld, und ganz falsch ist das wohl nicht. Aber ich arbeite in der Hotelbranche und habe in den letzten sechs Jahren in drei Städten gelebt. Wenn mir morgen eine gute Stelle im Ausland angeboten wird, kündige ich meine Wohnung und bin in drei Monaten dort. Mit einer Eigentumswohnung müsste ich erst einen Käufer finden. Das Geld für einen Kredit hätte ich vielleicht sogar, aber im Moment möchte ich mich einfach nicht festlegen.']],
        items: [{ n: 18, q: '', opts: AF, a: 0 }],
      },
      {
        audio: [['f2', 'Natürlich war der Kauf damals ein Risiko. Wir haben zwanzig Jahre lang den Kredit abbezahlt und konnten uns in der Zeit kaum einen Urlaub leisten. Billiger als Mieten war das unter dem Strich wahrscheinlich nicht. Aber nächstes Jahr gehe ich in Rente, und meine Rente ist nicht hoch. Meine Nachbarin hat Angst vor jeder Mieterhöhung, und einer Bekannten wurde mit siebzig die Wohnung gekündigt. Das kann mir nicht passieren. Die Wohnung gehört mir, und dieses Gefühl ist mir heute mehr wert als alle Reisen.']],
        items: [{ n: 19, q: '', opts: AF, a: 1 }],
      },
      {
        audio: [['m2', 'Als wir das Haus gekauft haben, dachte ich: endlich keine Miete mehr, endlich frei. Die Freiheit haben wir auch, das stimmt. Nur hat mir vorher niemand gesagt, was alles dazukommt. Letztes Jahr brauchten wir eine neue Heizung, dieses Jahr ist das Dach undicht, und im Garten bin ich jedes Wochenende beschäftigt. Dazu kommen Versicherungen und Steuern. Ich will mich nicht beschweren, wir wohnen gern hier. Aber wer glaubt, als Eigentümer lebt man günstig und bequem, der irrt sich.']],
        items: [{ n: 20, q: '', opts: AF, a: 4 }],
      },
    ], {
      topic: 'Thema: Wohnen: Miete oder Eigentum',
      stmts: [
        'Als Mieter bleibe ich beweglich, falls ich umziehen muss.',
        'Eine eigene Wohnung bedeutet für mich Sicherheit im Alter.',
        'Im eigenen Haus kann ich alles so gestalten, wie ich will.',
        'Ich hätte gern etwas Eigenes, bekomme aber keinen Kredit.',
        'Eigentum bringt mehr Arbeit und Ausgaben, als viele denken.',
        'Mieten ist auf Dauer teurer als Kaufen.',
      ],
    }),
  ],
};
