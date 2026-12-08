import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v43', title: 'Variante 3', about: 'Bürgerzentrum · Ausbildungsplätze und Praktika · Kontogebühren, Rentenversicherung, Wochenmarkt · Arztbesuch und Überweisung · Antrag auf unbezahlten Urlaub',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>Bürgerzentrum Marienfeld – Wegweiser</h3>
<p><b>3. Stock</b> Standesamt: Eheschließungen · Geburts- und Heiratsurkunden · Einbürgerung · Wahlamt</p>
<p><b>2. Stock</b> Bürgerbüro: An- und Ummeldung des Wohnsitzes · Personalausweis und Reisepass beantragen · Ausländerbehörde: Aufenthaltstitel (nur mit Termin) · Fundbüro (nur Di und Do)</p>
<p><b>1. Stock</b> Amt für Soziales: Wohngeld · Elterngeldstelle · Kfz-Zulassung · Führerscheinstelle</p>
<p><b>Erdgeschoss</b> Information · Kasse · Passfotoautomat · Abholung fertiger Ausweise und Pässe (ohne Termin) · Briefkasten für Anträge</p>
<p><b>Untergeschoss</b> Ordnungsamt: Bewohnerparkausweise (nur Mo–Mi) · Stadtarchiv · Fahrradkeller</p></div>`,
      items: [
        { n: 1, q: 'Ihr Reisepass ist nur noch bis zum Sommer gültig. Die Fotos haben Sie schon zu Hause gemacht, jetzt wollen Sie den neuen Pass bestellen.', opts: ['Erdgeschoss', '2. Stock', 'anderer Stock'], a: 1 },
        { n: 2, q: 'Sie stellen Ihr Auto jeden Abend in Ihrer Straße ab. Dort dürfen bald nur noch Anwohner parken, und Sie brauchen dafür eine Erlaubnis.', opts: ['1. Stock', '2. Stock', 'anderer Stock'], a: 2 },
        { n: 3, q: 'Ihre Tochter ist vor drei Wochen geboren. Sie möchten wissen, wie viel Geld Sie in den Monaten bekommen, in denen Sie zu Hause bleiben und nicht arbeiten.', opts: ['1. Stock', '3. Stock', 'anderer Stock'], a: 0 },
        { n: 4, q: 'Sie haben eine Nachricht bekommen, dass Ihr neuer Personalausweis da ist. Sie wollen ihn heute mitnehmen.', opts: ['Erdgeschoss', '2. Stock', 'anderer Stock'], a: 0 },
        { n: 5, q: 'Sie leben seit acht Jahren mit einer Aufenthaltserlaubnis in Deutschland. Nun möchten Sie Deutsche werden und wollen fragen, welche Voraussetzungen Sie dafür erfüllen müssen.', opts: ['2. Stock', '3. Stock', 'anderer Stock'], a: 1 },
      ],
    }]),
    part(2, [{
      html: [
        ad('a', 'Restaurantfachmann/-frau (m/w/d)', 'Gasthof Zur alten Linde bildet aus. Beginn 1.8., Dauer 3 Jahre. Voraussetzung: mittlerer Schulabschluss. Zimmer im Haus möglich. Tel. 0151 555 02 11'),
        ad('b', 'Ausbildung Kfz-Mechatroniker/in', 'Autohaus Lenhardt, Beginn 1.9. Wir erwarten einen mittleren Schulabschluss und Interesse an Technik. Vergütung nach Tarif. Tel. 0151 555 02 24'),
        ad('c', 'Wir bilden aus: Koch/Köchin', 'Hotel Seeblick, Beginn 1.8. oder 1.9. Hauptschulabschluss genügt – wichtig sind Fleiß und Freude am Kochen. Tel. 0151 555 02 36'),
        ad('d', 'Praktikum im Seniorenheim Rosenhof', 'Lernen Sie die Pflege kennen! Dauer 4 Wochen bis 3 Monate, Beginn jederzeit. Mindestalter 18 J., Deutsch ab B1. Auch für Berufswechsler. Tel. 0151 555 02 47'),
        ad('e', 'Ausbildung Pflegefachmann/-frau', 'Klinikum Westend, Start 1.4. und 1.10. Mittlerer Schulabschluss oder anerkannter ausl. Abschluss, Deutschkenntnisse mind. B2 (Zertifikat). Tel. 0151 555 02 59'),
        ad('f', 'Büromanagement in Teilzeit', 'Ausbildung Kaufmann/-frau für Büromanagement, 25 Std./Woche, Mo–Fr 8–13 Uhr. Besonders geeignet für Mütter und Väter. Beginn 1.9. Stadtwerke Neuhofen, Tel. 0151 555 02 63'),
        ad('g', 'Elektroniker/in – Ausbildung ab 1.9.', 'Voltring Gebäudetechnik. Hauptschulabschluss mit guter Mathenote reicht. Auch Bewerber über 25 sind willkommen. Vorher 1 Woche Probearbeit. Tel. 0151 555 02 78'),
        ad('h', 'Praktikum im Steuerbüro Mahnke', '6 Monate, Vollzeit (Mo–Fr 8–17 Uhr), 600 € mtl. Nur für Studierende der Wirtschaftswissenschaften. Tel. 0151 555 02 85'),
      ].join(''),
      items: [
        { n: 6, q: 'Ihr Sohn hat im Sommer die Hauptschule mit Abschluss beendet. Einen höheren Schulabschluss hat er nicht. Er möchte einen Beruf in der Gastronomie lernen.', opts: AX, a: 2 },
        { n: 7, q: 'Sie sind 34 Jahre alt und haben bisher in einer Fabrik gearbeitet. Bevor Sie sich für eine Ausbildung in der Altenpflege entscheiden, möchten Sie diese Arbeit zwei Monate lang ausprobieren.', opts: AX, a: 3 },
        { n: 8, q: 'Ihr Neffe ist 27 Jahre alt und hat einen Hauptschulabschluss. Er sucht einen Ausbildungsplatz in einem technischen Beruf.', opts: AX, a: 6 },
        { n: 9, q: 'Ihre beiden Kinder sind bis mittags im Kindergarten. Sie möchten endlich einen Beruf im Büro lernen, haben dafür aber nur am Vormittag Zeit.', opts: AX, a: 5 },
        { n: 10, q: 'Sie waren in Ihrem Heimatland Krankenschwester, Ihr Abschluss ist in Deutschland anerkannt. Ihr Deutschzertifikat ist B1. Ein Praktikum wollen Sie nicht mehr machen, sondern gleich eine Ausbildung in der Pflege beginnen.', opts: AX, a: 8 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<p>Sehr geehrte Frau Demirci,</p><p>wir möchten Sie über Änderungen bei Ihrem Girokonto informieren. Ab dem 1. Juli kostet die Kontoführung 5,90 Euro statt bisher 3,90 Euro im Monat. Überweisungen, die Sie online oder in unserer App ausführen, bleiben kostenlos. Für Überweisungen auf Papier, die Sie in der Filiale abgeben, berechnen wir künftig 1,50 Euro pro Auftrag. Kundinnen und Kunden unter 25 Jahren zahlen weiterhin keine Kontoführungsgebühr.</p><p>Die neuen Preise gelten nur, wenn Sie ihnen zustimmen. Das können Sie bis zum 15. Juni im Online-Banking oder in jeder Filiale tun. Ohne Ihre Zustimmung können wir das Konto leider nicht dauerhaft weiterführen. Sind Sie mit den Änderungen nicht einverstanden, können Sie das Konto bis zum 30. Juni kündigen, ohne dass Ihnen dafür Kosten entstehen.</p><p>Mit freundlichen Grüßen<br>Ihre Stadtbank Talheim</p>`,
        items: [
          { n: 11, q: 'Wer seine Überweisungen am Computer macht, zahlt dafür auch nach dem 1. Juli nichts.', opts: RF, a: 0 },
          { n: 12, q: 'Frau Demirci …', opts: ['muss ab Juli 3,90 Euro im Monat für ihr Konto bezahlen.', 'kann den neuen Preisen nur in einer Filiale zustimmen.', 'darf ihr Konto gratis beenden, wenn sie die neuen Preise ablehnt.'], a: 2 },
        ],
      },
      {
        html: `<p>Sehr geehrter Herr Kowalczyk,</p><p>bei der Prüfung Ihres Versicherungskontos haben wir festgestellt, dass für die Zeit vom 1. März 2015 bis zum 31. August 2016 keine Angaben gespeichert sind. Solche Lücken können dazu führen, dass Ihre spätere Rente niedriger ausfällt. Bitte teilen Sie uns deshalb mit, was Sie in dieser Zeit gemacht haben, zum Beispiel ob Sie gearbeitet haben, arbeitslos waren oder ein Kind erzogen haben.</p><p>Füllen Sie dazu den beiliegenden Fragebogen aus und senden Sie ihn innerhalb von vier Wochen an uns zurück. Legen Sie bitte Kopien von Nachweisen bei, etwa von Arbeitsverträgen oder Zeugnissen; Originale benötigen wir nicht. Falls Sie Hilfe beim Ausfüllen brauchen, können Sie einen Termin in unserer Beratungsstelle vereinbaren. Die Beratung ist kostenlos.</p><p>Mit freundlichen Grüßen<br>Ihre Rentenversicherung, Beratungsstelle Talheim</p>`,
        items: [
          { n: 13, q: 'Die Rentenversicherung weiß bereits, dass Herr Kowalczyk von März 2015 bis August 2016 arbeitslos war.', opts: RF, a: 1 },
          { n: 14, q: 'Herr Kowalczyk soll …', opts: ['einen Termin vereinbaren, um den Fragebogen persönlich abzugeben.', 'das Formular zusammen mit Kopien seiner Unterlagen zurückschicken.', 'für die Beratung innerhalb von vier Wochen bezahlen.'], a: 1 },
        ],
      },
      {
        html: `<h4>Wochenmarkt zieht für ein halbes Jahr um</h4><p>Neuhofen. Wegen der Bauarbeiten auf dem Rathausplatz findet der Wochenmarkt ab Anfang März nicht mehr dort, sondern auf dem Parkplatz an der Stadthalle statt. Ende August sollen die Arbeiten abgeschlossen sein. An den Markttagen, also mittwochs und samstags, bleibt es bei den gewohnten Zeiten von 7 bis 13 Uhr.</p><p>Für Autofahrer bedeutet das: An diesen beiden Tagen ist der Parkplatz bis 15 Uhr gesperrt. Wer sein Auto am Vorabend dort stehen lässt, muss damit rechnen, dass es abgeschleppt wird. Die Händler sehen den Umzug mit gemischten Gefühlen. „An der Stadthalle haben wir mehr Platz, aber viele ältere Kunden kommen zu Fuß und haben nun einen längeren Weg“, sagt Gemüsehändlerin Ilka Petersen. Die Stadt will deshalb an Markttagen einen kostenlosen Kleinbus vom Rathaus zur Stadthalle einsetzen.</p>`,
        items: [
          { n: 15, q: 'Samstags um 14 Uhr kann man auf dem Parkplatz an der Stadthalle schon wieder parken.', opts: RF, a: 1 },
          { n: 16, q: 'Frau Petersen …', opts: ['findet am neuen Ort nicht alles besser.', 'freut sich, dass ihre Kunden jetzt schneller beim Markt sind.', 'verlangt, dass die Stadt einen Bus für die Händler bezahlt.'], a: 0 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Zum Facharzt – mit oder ohne Überweisung?</h4>
<p>Wer gesetzlich versichert ist, darf seinen Arzt in Deutschland grundsätzlich frei wählen. Für die meisten Fachärzte, zum Beispiel Hautärzte oder Orthopäden, ist eine Überweisung vom Hausarzt nicht vorgeschrieben. Trotzdem ist es oft sinnvoll, zuerst in die Hausarztpraxis zu gehen: Dort kennt man Ihre Krankengeschichte, und der Facharzt erfährt durch die Überweisung, was schon untersucht wurde. Einige Praxen, etwa für Röntgen oder Laboruntersuchungen, behandeln Sie allerdings nur mit Überweisung.</p>
<p>Anders ist es, wenn Sie bei Ihrer Krankenkasse einen Hausarztvertrag unterschrieben haben. Dann müssen Sie in der Regel immer zuerst zum Hausarzt gehen; nur Augenärzte und Frauenärzte dürfen Sie meist direkt aufsuchen.</p>
<p>Eine Überweisung gilt normalerweise nur für das Quartal, in dem sie ausgestellt wurde. Bekommen Sie erst im nächsten Vierteljahr einen Termin, sollten Sie in der Hausarztpraxis nach einer neuen fragen.</p>
<p>Finden Sie selbst keinen Termin, hilft die Terminservicestelle unter der Telefonnummer 116 117. Sie vermittelt Ihnen einen Termin, auf den Sie in der Regel höchstens vier Wochen warten müssen – allerdings nicht unbedingt bei Ihrem Wunscharzt. Können Sie einen Termin nicht wahrnehmen, sagen Sie ihn rechtzeitig ab, denn manche Praxen verlangen sonst eine Gebühr.</p>`,
      items: [
        { n: 17, q: 'Wer einen Hausarztvertrag hat, braucht auch für den Besuch beim Augenarzt immer eine Überweisung.', opts: RF, a: 1 },
        { n: 18, q: 'Eine Überweisung vom Februar kann man für einen Termin im Mai in der Regel nicht mehr verwenden.', opts: RF, a: 0 },
        { n: 19, q: 'Die Terminservicestelle sorgt dafür, dass man einen Termin bei dem Arzt bekommt, den man sich ausgesucht hat.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrte Frau Lindqvist,</p>
<p>hiermit möchte ich Sie ${gap(20)} unbezahlten Urlaub vom 2. bis zum 27. September bitten. Meine Mutter, die in Izmir lebt, wird Anfang September operiert und braucht danach für einige Wochen Hilfe im Alltag. ${gap(21)} ich meinen Jahresurlaub bereits im Frühjahr genommen habe, habe ich leider keine Urlaubstage mehr übrig.</p>
<p>Mir ist bewusst, dass meine Abwesenheit für die Abteilung nicht einfach ist. ${gap(22)} habe ich schon mit meinem Kollegen Herrn Baran gesprochen: Er wäre bereit, meine Aufgaben in diesen Wochen zu übernehmen. Außerdem werde ich alle laufenden Aufträge vorher abschließen, ${gap(23)} keine Arbeit liegen bleibt.</p>
<p>Ich weiß, dass ich während ${gap(24)} Zeit kein Gehalt bekomme. Bitte teilen Sie mir auch mit, ob ich mich in diesen Wochen selbst um meine Krankenversicherung kümmern muss.</p>
<p>Es ${gap(25)} mich sehr freuen, wenn Sie meinem Antrag zustimmen. Für ein persönliches Gespräch stehe ich Ihnen jederzeit gern zur Verfügung.</p>
<p>Mit freundlichen Grüßen<br>Emre Yildiz</p>`,
      items: [
        { n: 20, q: '', opts: ['für', 'um', 'nach'], a: 1 },
        { n: 21, q: '', opts: ['Obwohl', 'Damit', 'Da'], a: 2 },
        { n: 22, q: '', opts: ['Denn', 'Sonst', 'Deshalb'], a: 2 },
        { n: 23, q: '', opts: ['damit', 'weil', 'um'], a: 0 },
        { n: 24, q: '', opts: ['dieser', 'diesem', 'diese'], a: 0 },
        { n: 25, q: '', opts: ['wäre', 'würde', 'hätte'], a: 1 },
      ],
    }], { gaps: true }),
  ],
};
