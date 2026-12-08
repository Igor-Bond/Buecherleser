import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v47', title: 'Variante 7', about: 'Universitätsklinik · Gebrauchtwaren und Möbel · Kita-Öffnungszeiten, Tag der offenen Tür im Pflegeheim, Stadtbücherei · Fahrgastrechte bei Verspätung · Nachfrage nach einer Bewerbung',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>Universitätsklinikum Marbeck – Wegweiser Hauptgebäude</h3>
<p><b>5. Stock</b> Kinderklinik · Kinderambulanz (Mo–Fr, nur mit Überweisung) · Elternzimmer</p>
<p><b>4. Stock</b> Innere Medizin · Kardiologie (Herz) · Diabetesberatung (Di und Do)</p>
<p><b>3. Stock</b> Chirurgie · Orthopädie · Physiotherapie (nur für Patienten der Stationen)</p>
<p><b>2. Stock</b> Frauenklinik · Kreißsaal · Anmeldung zur Geburt · Kurse für werdende Eltern</p>
<p><b>1. Stock</b> Augenklinik · Hals-Nasen-Ohren-Klinik · Radiologie (Röntgen, Ultraschall, MRT)</p>
<p><b>Erdgeschoss</b> Information · Patientenaufnahme · Notaufnahme (täglich 24 Stunden) · Ernährungsberatung (nur Mo und Mi) · Cafeteria · Kiosk</p>
<p><b>Untergeschoss</b> Ambulantes Therapiezentrum (Krankengymnastik und Massage mit Rezept) · Labor · Sozialdienst</p></div>`,
      items: [
        { n: 1, q: 'Sie wurden vor drei Wochen am Knie operiert und sind längst wieder zu Hause. Ihr Arzt hat Ihnen Krankengymnastik verschrieben, die Sie in der Klinik machen möchten.', opts: ['3. Stock', 'Untergeschoss', 'anderer Stock'], a: 1 },
        { n: 2, q: 'Ihr achtjähriger Sohn ist am Sonntagabend vom Fahrrad gefallen, sein Arm ist stark geschwollen. Eine Überweisung haben Sie nicht.', opts: ['5. Stock', '3. Stock', 'anderer Stock'], a: 2 },
        { n: 3, q: 'Ihre Frau erwartet in zwei Monaten ein Baby. Sie wollen gemeinsam lernen, wie man sich auf die ersten Wochen mit dem Kind vorbereitet.', opts: ['2. Stock', '5. Stock', 'anderer Stock'], a: 0 },
        { n: 4, q: 'Ihre Hausärztin vermutet, dass bei Ihrem Sturz eine Rippe gebrochen ist. Sie schickt Sie in die Klinik, damit dort eine Aufnahme gemacht wird.', opts: ['3. Stock', '1. Stock', 'anderer Stock'], a: 1 },
        { n: 5, q: 'Sie sind zuckerkrank und möchten sich erklären lassen, wie Sie Ihre Mahlzeiten besser planen. Zeit haben Sie nur am Donnerstag.', opts: ['4. Stock', 'Erdgeschoss', 'anderer Stock'], a: 0 },
      ],
    }]),
    part(2, [{
      html: [
        ad('a', 'Schlafsofa, grau', '2 Jahre alt, Liegefläche 140 × 200 cm, mit Bettkasten. 140 €. Lieferung im Stadtgebiet für 20 € möglich. Tel. 0151 555 02 11'),
        ad('b', 'Ecksofa mit Schlaffunktion', 'Beige, guter Zustand, Nichtraucherhaushalt. 120 €. Nur an Selbstabholer (3. OG, kein Aufzug). Tel. 0151 555 02 24'),
        ad('c', 'Waschmaschine, 6 kg', '5 Jahre alt, läuft einwandfrei. 90 €. Privatverkauf, daher keine Garantie und keine Rücknahme. Tel. 0151 555 02 35'),
        ad('d', 'Möbelspenden gesucht!', 'Verein Neustart e. V. holt gut erhaltene Möbel kostenlos bei Ihnen ab und gibt sie an Familien mit wenig Geld weiter. Kein Verkauf. Tel. 0151 555 02 46'),
        ad('e', 'Kinderschreibtisch', 'Höhe verstellbar, wächst mit, dazu passender Stuhl. Zusammen 45 €. Abholung samstags oder sonntags. Tel. 0151 555 02 52'),
        ad('f', 'Wegen Umzug abzugeben', 'Kleiderschrank, weiß, 3-türig, H 2,10 m, 60 €. Höhenverstellbarer Schreibtisch, 40 €. Abholung nur Mo–Fr bis 17 Uhr. Tel. 0151 555 02 63'),
        ad('g', 'Entrümpelungen Bartsch', 'Wir räumen Wohnungen, Keller und Dachböden und nehmen Möbel aller Art mit. Preis nach Aufwand, ab 80 €. Tel. 0151 555 02 78'),
        ad('h', 'Gebrauchtgeräte Henning', 'Geprüfte Waschmaschinen, Trockner und Kühlschränke ab 120 €. Auf jedes Gerät 12 Monate Garantie. Keine Möbel. Tel. 0151 555 02 89'),
      ].join(''),
      items: [
        { n: 6, q: 'Wenn Ihre Eltern zu Besuch kommen, brauchen Sie im Wohnzimmer einen Schlafplatz für zwei Personen. Da Sie kein Auto haben, muss Ihnen das Möbelstück gebracht werden.', opts: AX, a: 0 },
        { n: 7, q: 'Ihre Waschmaschine ist kaputt. Für eine gebrauchte können Sie höchstens 150 Euro ausgeben, und Sie möchten sicher sein, dass sie bei einem Defekt kostenlos repariert oder ersetzt wird.', opts: AX, a: 7 },
        { n: 8, q: 'Sie suchen für Ihr Schlafzimmer unter dem Dach einen Kleiderschrank für höchstens 80 Euro. Wegen der schrägen Wand darf er nicht höher als 1,80 m sein.', opts: AX, a: 8 },
        { n: 9, q: 'Sie ziehen in eine kleinere Wohnung und brauchen Ihr Bett und zwei Regale nicht mehr. Die Möbel sind noch in Ordnung, und Sie möchten für das Abholen nichts bezahlen.', opts: AX, a: 3 },
        { n: 10, q: 'Ihre Tochter kommt in die Schule und braucht einen Tisch für die Hausaufgaben, der sich später höher stellen lässt. Abholen können Sie ihn nur am Wochenende, weil Sie in der Woche bis 19 Uhr arbeiten.', opts: AX, a: 4 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<p>Liebe Eltern,</p><p>ab dem 1. September ändern sich die Öffnungszeiten unserer Kita Sonnenhügel. Zwei Erzieherinnen gehen in Rente, und wir konnten bisher nur eine der beiden Stellen neu besetzen. Deshalb schließen wir montags bis donnerstags bereits um 16.30 Uhr statt wie bisher um 17 Uhr. Freitags bleibt es bei 15 Uhr. Dafür öffnen wir morgens künftig schon um 7 Uhr, also eine halbe Stunde früher als jetzt.</p><p>Eltern, die ihr Kind wegen ihrer Arbeitszeiten nicht bis 16.30 Uhr abholen können, melden sich bitte bis zum 15. August bei der Leitung. Für diese Kinder richten wir eine Spätgruppe bis 17 Uhr ein; dafür benötigen wir eine Bescheinigung des Arbeitgebers. Der Monatsbeitrag ändert sich nicht. Sobald die zweite Stelle besetzt ist, kehren wir zu den alten Zeiten zurück.</p><p>Mit freundlichen Grüßen<br>Marlies Tönnes, Kitaleitung</p>`,
        items: [
          { n: 11, q: 'Bis Ende August können Eltern ihre Kinder morgens erst ab 7.30 Uhr in die Kita bringen.', opts: RF, a: 0 },
          { n: 12, q: 'Eltern, die ihr Kind auch nach dem 1. September erst um 17 Uhr abholen wollen, …', opts: ['müssen dafür einen höheren Beitrag bezahlen.', 'müssen nachweisen, dass sie beruflich nicht früher kommen können.', 'können das nur noch am Freitag tun.'], a: 1 },
        ],
      },
      {
        html: `<h4>Großes Interesse am Tag der offenen Tür im „Haus am Mühlbach“</h4><p>Wernsbach. Mehr als 300 Besucherinnen und Besucher haben am Samstag das Pflegeheim „Haus am Mühlbach“ besichtigt – fast doppelt so viele wie im Vorjahr. Bei Führungen konnten sie Zimmer, Speisesaal und den neu angelegten Garten kennenlernen. Besonders gefragt war der Vortrag über die Kosten eines Heimplatzes: Der Saal war so voll, dass der Vortrag am Nachmittag wiederholt wurde.</p><p>Heimleiter Georg Albrecht nutzte den Tag auch, um Personal zu suchen. „Wir haben derzeit zwölf freie Zimmer, können sie aber nicht vergeben, weil uns Pflegekräfte fehlen“, erklärte er. Wer sich für eine Ausbildung in der Pflege interessiert, kann im Haus ein zweiwöchiges Praktikum machen. Fünf Jugendliche haben sich am Samstag bereits dafür angemeldet. Die Bewohner freuten sich vor allem über das Konzert des Schulchors.</p>`,
        items: [
          { n: 13, q: 'Zum Tag der offenen Tür kamen in diesem Jahr weniger Gäste als im letzten Jahr.', opts: RF, a: 1 },
          { n: 14, q: 'Der Heimleiter …', opts: ['würde gern mehr Menschen aufnehmen, hat dafür aber zu wenig Mitarbeiter.', 'hat am Samstag fünf neue Pflegekräfte eingestellt.', 'kann zurzeit niemanden aufnehmen, weil alle Zimmer belegt sind.'], a: 0 },
        ],
      },
      {
        html: `<h4>Stadtbücherei Wernsbach – das ist neu ab Januar</h4><p><b>Ausweis:</b> Der Bücherei-Ausweis kostet für Erwachsene künftig 18 Euro im Jahr (bisher 15 Euro). Für Kinder und Jugendliche unter 18 Jahren sowie für Inhaber des Stadtpasses bleibt er kostenlos.</p><p><b>Ausleihe:</b> Bücher können Sie wie bisher vier Wochen behalten, Filme und Spiele nur noch zwei Wochen. Die Frist lässt sich zweimal verlängern – telefonisch, online oder vor Ort –, solange kein anderer Leser das Medium vorbestellt hat.</p><p><b>Mahngebühren:</b> Wer die Frist überschreitet, zahlt pro Medium und Woche 1 Euro. Neu ist, dass wir Sie drei Tage vor Ablauf per E-Mail erinnern, wenn Sie uns Ihre Adresse mitgeteilt haben.</p><p><b>Rückgabe:</b> Am Eingang steht jetzt ein Rückgabekasten, in den Sie Bücher auch außerhalb der Öffnungszeiten einwerfen können. Filme und Spiele geben Sie bitte weiterhin an der Theke ab.</p>`,
        items: [
          { n: 15, q: 'Ein 16-jähriger Schüler muss auch im neuen Jahr nichts für den Ausweis bezahlen.', opts: RF, a: 0 },
          { n: 16, q: 'Ein ausgeliehener Film …', opts: ['darf ab Januar vier Wochen behalten werden.', 'kann auch nachts in den Kasten am Eingang gelegt werden.', 'kann nicht verlängert werden, wenn ihn schon jemand anderes reserviert hat.'], a: 2 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Zug verspätet – welche Rechte haben Sie?</h4>
<p>Wer mit der Bahn fährt, braucht manchmal Geduld. Bei größeren Verspätungen bekommen Sie aber einen Teil des Fahrpreises zurück: Kommen Sie mindestens 60 Minuten zu spät an Ihrem Ziel an, sind es 25 Prozent, ab 120 Minuten 50 Prozent. Entscheidend ist dabei die Ankunft am Zielbahnhof, nicht die Abfahrt. Fährt Ihr Zug also 70 Minuten zu spät los, holt aber unterwegs so viel Zeit auf, dass Sie nur 50 Minuten später ankommen, erhalten Sie nichts.</p>
<p>Keine Entschädigung gibt es außerdem, wenn die Verspätung durch außergewöhnliche Umstände entstanden ist, zum Beispiel durch ein schweres Unwetter. Ein Streik des Bahnpersonals gehört in der Regel nicht dazu.</p>
<p>Ist schon vor der Abfahrt klar, dass Sie Ihr Ziel mit mehr als 60 Minuten Verspätung erreichen würden, können Sie auf die Reise verzichten und sich den vollen Fahrpreis erstatten lassen.</p>
<p>Das Geld kommt nicht automatisch. Sie müssen einen Antrag stellen – online oder mit dem Fahrgastrechte-Formular, das Sie im Zug oder am Schalter bekommen. Dafür haben Sie in der Regel drei Monate Zeit. Heben Sie Ihre Fahrkarte deshalb gut auf.</p>`,
      items: [
        { n: 17, q: 'Wer sein Ziel anderthalb Stunden später als geplant erreicht, hat normalerweise Anspruch auf ein Viertel des Fahrpreises.', opts: RF, a: 0 },
        { n: 18, q: 'Wenn ein Zug mehr als eine Stunde zu spät abfährt, erhalten die Fahrgäste in jedem Fall Geld zurück.', opts: RF, a: 1 },
        { n: 19, q: 'Verspätet sich ein Zug, weil das Bahnpersonal streikt, gehen die Fahrgäste – wie bei einem Unwetter – normalerweise leer aus.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrte Frau Lindqvist,</p>
<p>am 4. März habe ich mich bei Ihnen als Lagerist beworben. Nun warte ich schon seit fünf Wochen ${gap(20)} eine Antwort. Bis heute habe ich leider nichts von Ihnen gehört, ${gap(21)} in Ihrer Anzeige stand, dass Sie sich innerhalb von zwei Wochen bei allen Bewerbern melden. Deshalb möchte ich höflich nachfragen, ob meine Unterlagen überhaupt bei Ihnen angekommen sind.</p>
<p>Ich interessiere mich weiterhin sehr ${gap(22)} diese Stelle, weil ich schon in meiner Heimat vier Jahre in einem großen Lager gearbeitet habe. In der Zwischenzeit habe ich außerdem den Gabelstaplerschein gemacht, ${gap(23)} ich nun auch im Hochregallager eingesetzt werden kann. Eine Kopie des Zeugnisses finden Sie im Anhang.</p>
<p>${gap(24)} Sie noch weitere Unterlagen benötigen, reiche ich sie selbstverständlich gern nach. Über eine Einladung zu einem persönlichen Gespräch ${gap(25)} ich mich sehr freuen. Sie erreichen mich am besten nachmittags unter 0151 555 02 94.</p>
<p>Mit freundlichen Grüßen<br>Samir Haddou</p>`,
      items: [
        { n: 20, q: '', opts: ['auf', 'für', 'an'], a: 0 },
        { n: 21, q: '', opts: ['weil', 'damit', 'obwohl'], a: 2 },
        { n: 22, q: '', opts: ['an', 'über', 'für'], a: 2 },
        { n: 23, q: '', opts: ['trotzdem', 'sodass', 'obwohl'], a: 1 },
        { n: 24, q: '', opts: ['Damit', 'Falls', 'Deshalb'], a: 1 },
        { n: 25, q: '', opts: ['hätte', 'würde', 'wäre'], a: 1 },
      ],
    }], { gaps: true }),
  ],
};
