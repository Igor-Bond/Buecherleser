import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v63', title: 'Variante 3', about: 'Wegweiser im Krankenhaus · Umzug und Transport · Treppenhausreinigung, Vereinsbeiträge, Bürgeramt · Urlaubsanspruch · Anmeldung zur Weiterbildung',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>Marienklinikum Wendelsburg – Wegweiser Haus A</h3>
<p><b>4. Stock</b> Station 4A Innere Medizin · Station 4B Kardiologie (Herz) · Besuchercafé „Ausblick“ (Sa, So und feiertags 14–17 Uhr)</p>
<p><b>3. Stock</b> Station 3A Chirurgie · Station 3B Orthopädie · Physiotherapie (nur für Patienten, die im Haus liegen)</p>
<p><b>2. Stock</b> Geburtshilfe · Kinderstation · Sozialdienst: Beratung zu Pflege und Reha nach dem Aufenthalt · Seelsorge</p>
<p><b>1. Stock</b> Sprechstunden, nur mit Termin: Orthopädie, Kardiologie, Chirurgie* · Röntgen · Labor und Blutabnahme (Mo–Fr 7–11 Uhr)</p>
<p><b>Erdgeschoss</b> Information · Patientenaufnahme · Notaufnahme (Tag und Nacht) · Cafeteria (Mo–Fr 8–16 Uhr) · Kiosk: Zeitungen und Blumen (Mo–Sa 9–17 Uhr)</p>
<p><b>Untergeschoss</b> Patientenarchiv: Kopien von Befunden und Röntgenbildern (Di und Do 13–15 Uhr) · Ambulante Physiotherapie mit Rezept, Terminvergabe vor Ort · Krankenhausapotheke (kein Verkauf)</p>
<p>* Wegen Umbauarbeiten findet die chirurgische Sprechstunde bis auf Weiteres im Untergeschoss, Raum U 12, statt.</p></div>`,
      items: [
        { n: 1, q: 'Ihr Vater liegt seit einer Woche auf der Station für Herzkranke und darf bald nach Hause. Sie möchten sich beraten lassen, wer ihm danach in seiner Wohnung beim Waschen und Anziehen helfen kann.', opts: ['2. Stock', '4. Stock', 'anderes Stockwerk'], a: 0 },
        { n: 2, q: 'Sie wurden vor zwei Wochen am Knie operiert und sind inzwischen wieder zu Hause. Ihr Hausarzt hat Ihnen Krankengymnastik verschrieben, und Sie möchten dafür im Klinikum Termine ausmachen.', opts: ['3. Stock', '1. Stock', 'anderes Stockwerk'], a: 2 },
        { n: 3, q: 'Im letzten Monat hat man Ihnen im Klinikum die Gallenblase entfernt. Heute haben Sie einen Termin zur Nachkontrolle bei der Chirurgin, die Sie operiert hat.', opts: ['1. Stock', '3. Stock', 'anderes Stockwerk'], a: 2 },
        { n: 4, q: 'Am Sonntagnachmittag besuchen Sie einen Kollegen, der nach einer Operation im Klinikum liegt. Er darf schon aufstehen, und Sie möchten mit ihm irgendwo im Haus einen Kaffee trinken.', opts: ['4. Stock', 'Erdgeschoss', 'anderes Stockwerk'], a: 0 },
        { n: 5, q: 'Sie sind umgezogen. Ihr neuer Orthopäde möchte die Aufnahmen sehen, die im vergangenen Jahr im Klinikum von Ihrer Schulter gemacht wurden. Sie wollen sich davon eine Kopie besorgen.', opts: ['1. Stock', 'Untergeschoss', 'anderes Stockwerk'], a: 1 },
      ],
    }]),
    part(2, [{
      html: [
        ad('a', 'Autovermietung Rollmann', 'Kastenwagen 11 m³ (Führerschein Klasse B genügt) 59 € pro Tag, Lkw 7,5 t (nur mit Klasse C1) 95 € pro Tag, jeweils 150 km frei. Abholung und Rückgabe täglich 7–20 Uhr, auch sonn- und feiertags. Tel. 0151 555 02 11'),
        ad('b', 'Transporter-Verleih Hobel', 'Kastenwagen 12 m³, mit Pkw-Führerschein zu fahren. 45 € pro Tag inkl. 100 km. Abholung und Rückgabe nur Mo–Sa 8–18 Uhr, jeder angefangene Tag wird berechnet. Tel. 0151 555 02 24'),
        ad('c', 'Lagerboxen am Ring', 'Boxen von 1 bis 5 m², trocken und videoüberwacht. Mietdauer ab 1 Woche. Zugang Mo–Sa 8–20 Uhr. 5 m² für 49 € im Monat. Anlieferung nur durch den Kunden selbst. Tel. 0151 555 02 37'),
        ad('d', 'Kleintransporte Yildirim & Sohn', 'Wir holen einzelne Möbel und Geräte ab und bringen sie zu Ihnen – nur im Stadtgebiet. Zwei Mitarbeiter tragen alles aus der Wohnung und in die Wohnung, auch ohne Aufzug. Pauschal 75 € pro Fahrt, Mo–Sa. Tel. 0151 555 02 45'),
        ad('e', 'Lagerhaus Nordhafen', 'Lagerräume von 2 bis 20 m², trocken und beheizt. Mindestmietdauer 1 Monat, danach monatlich kündbar. Auf Wunsch holen wir Ihre Möbel bei Ihnen ab (einmalig 60 €). Zugang Mo–Sa 7–20 Uhr. 10 m² ab 95 € im Monat. Tel. 0151 555 02 58'),
        ad('f', 'Umzüge Tannert', 'Umzüge in ganz Deutschland zum Festpreis. Auf Wunsch packen wir Ihre Kartons ein und aus und bauen Küche und Möbel ab und wieder auf. Kostenlose Besichtigung vor Ort, Termine auch am Wochenende. Tel. 0151 555 02 63'),
        ad('g', 'Stadtumzüge Fleck', 'Umzüge in Wendelsburg und bis 50 km Entfernung. Packservice, Abbau und Aufbau von Möbeln und Küchen. Nur für unsere Umzugskunden: Einlagerung von Möbeln bis höchstens drei Monate. Tel. 0151 555 02 76'),
        ad('h', 'Möbeltaxi Flink', 'Fahrer mit Transporter für 39 € pro Stunde – für einzelne Möbel oder den kleinen Umzug in Stadt und Region, auch sonntags. Der Fahrer fasst mit an, schwere Stücke trägt er aber nicht allein: Sie müssen mittragen. Tel. 0151 555 02 89'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie ziehen aus beruflichen Gründen von Wendelsburg in eine 400 Kilometer entfernte Stadt. Weil Sie bis zum letzten Tag arbeiten, soll die Firma auch Geschirr und Bücher verpacken und Ihre Küche ab- und in der neuen Wohnung wieder aufbauen.', opts: AX, a: 5 },
        { n: 7, q: 'Sie haben über eine Kleinanzeige ein Sofa gekauft, das am anderen Ende der Stadt im dritten Stock steht. Wegen Ihres Rückens dürfen Sie nichts Schweres heben, und Helfer haben Sie nicht. Für den Transport können Sie höchstens 80 Euro ausgeben.', opts: AX, a: 3 },
        { n: 8, q: 'Am Sonntag helfen Ihnen Freunde beim Umzug in eine andere Straße. Sie brauchen nur für diesen einen Tag ein Fahrzeug, das Sie mit Ihrem normalen Pkw-Führerschein selbst fahren können. Mehr als 70 Euro wollen Sie dafür insgesamt nicht bezahlen.', opts: AX, a: 0 },
        { n: 9, q: 'Sie arbeiten ab Januar für acht Monate im Ausland und geben Ihre Wohnung auf. Für Ihre Möbel brauchen Sie in dieser Zeit etwa zehn Quadratmeter Platz. Da Sie kein Auto haben, müsste jemand die Sachen bei Ihnen abholen.', opts: AX, a: 4 },
        { n: 10, q: 'Ihre Wohnung wird saniert, deshalb müssen Sie Ihre Möbel für sechs Wochen unterstellen; sie brauchen etwa zwölf Quadratmeter. Da Sie von Montag bis Samstag auswärts auf Montage sind, müssen Sie auch sonntags an Ihre Sachen kommen können.', opts: AX, a: 8 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<p>Sehr geehrte Mieterinnen und Mieter der Birkenallee 7,</p><p>bisher haben Sie das Treppenhaus nach dem Plan im Hausflur abwechselnd selbst gereinigt. Leider ist das in den letzten Monaten immer seltener geschehen, und mehrere Mietparteien haben sich deswegen bei uns beschwert. Wir haben daher entschieden, ab dem 1. Oktober die Firma Glanzwerk mit der Reinigung zu beauftragen. Sie kommt jeden Freitagvormittag; bitte stellen Sie an diesem Tag nichts im Treppenhaus ab.</p><p>Die Kosten von 96 Euro im Monat werden gleichmäßig auf die acht Wohnungen des Hauses verteilt und über die Nebenkosten abgerechnet; Ihre monatliche Vorauszahlung erhöht sich entsprechend. Das gilt auch für die beiden Wohnungen im Erdgeschoss, obwohl deren Bewohner die Treppe kaum benutzen, denn Hausflur und Kellerabgang werden ebenfalls gereinigt.</p><p>Den Bereich direkt vor Ihrer Wohnungstür halten Sie bitte weiterhin selbst sauber. Der bisherige Reinigungsplan verliert mit Ablauf des 30. September seine Gültigkeit.</p><p>Mit freundlichen Grüßen<br>Hausverwaltung Ostermeier</p>`,
        items: [
          { n: 11, q: 'Von Oktober an muss jede Mietpartei im Haus jeden Monat zwölf Euro mehr im Voraus bezahlen.', opts: RF, a: 0 },
          { n: 12, q: 'Die Hausverwaltung lässt das Treppenhaus künftig von einer Firma putzen, weil …', opts: ['sich die Bewohner zuletzt nicht mehr zuverlässig darum gekümmert haben.', 'die Mieter im Erdgeschoss sich über den Plan beschwert haben.', 'der Plan im Hausflur schon vor Monaten ungültig geworden ist.'], a: 0 },
        ],
      },
      {
        html: `<h4>TSV Rotbach 1921 e. V. – Mitteilung an alle Mitglieder</h4><p>Auf der Hauptversammlung am 14. November wurde beschlossen, die Beiträge zum 1. Januar anzuheben – zum ersten Mal seit sechs Jahren. Grund sind vor allem die stark gestiegenen Kosten für Heizung und Hallenmiete. Erwachsene zahlen künftig 14 statt 11 Euro im Monat, Kinder und Jugendliche bis 17 Jahre unverändert 6 Euro. Der Familienbeitrag steigt von 22 auf 26 Euro; er gilt für Eltern mit allen Kindern unter 18 Jahren, die im selben Haushalt leben.</p><p>Wer Bürgergeld oder Wohngeld erhält, zahlt auf Antrag nur die Hälfte; der Nachweis ist jedes Jahr neu vorzulegen. Die Beiträge werden wie bisher vierteljährlich abgebucht.</p><p>Normalerweise ist ein Austritt nur zum Jahresende möglich und muss drei Monate vorher erklärt werden. Wer mit der Erhöhung nicht einverstanden ist, kann diesmal ausnahmsweise noch bis zum 15. Dezember zum Jahresende kündigen. Die Kündigung muss bis zu diesem Tag schriftlich in der Geschäftsstelle vorliegen.</p>`,
        items: [
          { n: 13, q: 'Für ein Ehepaar mit einer zwölfjährigen Tochter ist der Familienbeitrag ab Januar günstiger als drei einzelne Beiträge.', opts: RF, a: 0 },
          { n: 14, q: 'Herr Aksoy will wegen der Erhöhung zum Jahresende aus dem Verein austreten. Er …', opts: ['hätte das spätestens drei Monate vorher erklären müssen und ist nun ein weiteres Jahr Mitglied.', 'kann das bis Ende Dezember telefonisch in der Geschäftsstelle mitteilen.', 'muss dafür sorgen, dass sein Schreiben bis Mitte Dezember beim Verein angekommen ist.'], a: 2 },
        ],
      },
      {
        html: `<h4>Bürgeramt: Ab März fast nur noch mit Termin</h4><p>Wendelsburg. Wer einen neuen Ausweis beantragen oder sich ummelden will, braucht im Bürgeramt am Rathausplatz ab dem 3. März einen Termin. Die Stadt reagiert damit auf die langen Wartezeiten: Zuletzt standen Besucher oft mehr als zwei Stunden an. Termine können im Internet oder telefonisch vereinbart werden, frühestens vier Wochen im Voraus. Ohne Termin geht es künftig nur noch mittwochs von 8 bis 12 Uhr – und auch dann nur für Personen, die fertige Dokumente abholen möchten.</p><p>Amtsleiterin Dorothea Quast rechnet damit, dass sich die Lage schnell entspannt: „In anderen Städten hat sich die Wartezeit auf wenige Minuten verkürzt.“ Weniger zufrieden ist der Seniorenbeirat. Viele ältere Menschen hätten kein Internet, und am Telefon komme man schon heute kaum durch, sagte der Vorsitzende Egon Pröll. Die Stadt will deshalb in den ersten drei Monaten zwei zusätzliche Mitarbeiter am Telefon einsetzen. Für die Außenstelle im Stadtteil Rotbach ändert sich vorerst nichts.</p>`,
        items: [
          { n: 15, q: 'Wer ab März seinen neuen Wohnsitz anmelden will, kann dafür am Mittwochvormittag ohne Termin ins Bürgeramt am Rathausplatz gehen.', opts: RF, a: 1 },
          { n: 16, q: 'Herr Pröll …', opts: ['erwartet, dass man bald nur noch wenige Minuten warten muss.', 'befürchtet, dass die neue Regelung für ältere Leute ein Hindernis ist.', 'verlangt, dass die Stadt auch in Rotbach Termine vergibt.'], a: 1 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Urlaub – was Beschäftigten zusteht</h4>
<p>Wer an fünf Tagen in der Woche arbeitet, hat nach dem Gesetz Anspruch auf mindestens 20 Urlaubstage im Jahr; viele Arbeits- und Tarifverträge sehen mehr vor. Für Teilzeitkräfte gilt dasselbe, allerdings wird nach Arbeitstagen gerechnet: Wer nur an drei Tagen pro Woche arbeitet, erhält mindestens zwölf Tage – und hat damit ebenfalls vier Wochen frei.</p>
<p>Den vollen Jahresurlaub können neue Mitarbeiter erst verlangen, wenn sie sechs Monate im Betrieb sind. Bis dahin entsteht für jeden vollen Monat ein Zwölftel des Jahresurlaubs.</p>
<p>Wann Sie Urlaub nehmen, bestimmen Sie nicht allein. Der Arbeitgeber muss Ihre Wünsche zwar berücksichtigen, darf einen Antrag aber ablehnen, wenn dringende betriebliche Gründe dagegen sprechen oder wenn Kollegen Vorrang haben, etwa Eltern schulpflichtiger Kinder in den Ferien.</p>
<p>Urlaub soll im laufenden Kalenderjahr genommen werden. Ins nächste Jahr lässt er sich in der Regel nur übertragen, wenn er aus betrieblichen oder persönlichen Gründen, zum Beispiel wegen einer Krankheit, nicht möglich war; dann muss er meist bis zum 31. März genommen werden.</p>
<p>Werden Sie im Urlaub krank, gehen die Tage nicht verloren – vorausgesetzt, Sie legen ein ärztliches Attest vor. Die bescheinigten Tage werden dann nicht auf den Urlaub angerechnet. Eigenmächtig verlängern dürfen Sie Ihren Urlaub deshalb aber nicht; die Tage müssen neu beantragt werden.</p>
<p>Geld statt freier Tage gibt es grundsätzlich nicht. Nur wenn das Arbeitsverhältnis endet und der Urlaub deshalb nicht mehr genommen werden kann, wird er ausbezahlt.</p>`,
      items: [
        { n: 17, q: 'Wem laut Vertrag 24 Urlaubstage im Jahr zustehen und wer seit genau drei Monaten in der Firma ist, hat bisher Anspruch auf sechs Tage.', opts: RF, a: 0 },
        { n: 18, q: 'Wer in den Ferien eine Woche mit Fieber im Bett liegt, bekommt diese Urlaubstage nur dann zurück, wenn ein Arzt die Krankheit bestätigt hat.', opts: RF, a: 0 },
        { n: 19, q: 'Wer in seiner Firma bleibt, aber lieber auf freie Tage verzichtet, kann sich den restlichen Urlaub am Jahresende bezahlen lassen.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrte Frau Albrecht,</p>
<p>vielen Dank für das freundliche Telefongespräch am vergangenen Dienstag. Hiermit melde ich mich verbindlich für die Weiterbildung „Fachkraft für Lagerlogistik“ an, die am 2. September in Ihrem Haus beginnt.</p>
<p>${gap(20)} meiner Schichtarbeit war es mir leider nicht möglich, am Informationsabend teilzunehmen. Deshalb habe ich noch zwei Fragen: Könnten Sie mir bitte mitteilen, ${gap(21)} Unterlagen ich außer dem Lebenslauf und den Zeugnissen noch einreichen muss? Außerdem wüsste ich gern, ob der Unterricht auch samstags stattfindet, denn an diesem Tag müsste ich die Betreuung meiner Kinder rechtzeitig organisieren.</p>
<p>Mein Arbeitgeber hat mir schon zugesagt, mich während des Kurses an zwei Tagen pro Woche freizustellen. Die Agentur für Arbeit dagegen hat die Entscheidung über den Bildungsgutschein noch nicht ${gap(22)}. Hätte ich früher von dieser Förderung erfahren, ${gap(23)} ich den Antrag schon im Frühjahr gestellt. Ich rechne aber ${gap(24)}, dass ich den Bescheid innerhalb der nächsten zwei Wochen bekomme, und reiche ihn dann sofort nach. Sollte der Antrag wider Erwarten abgelehnt werden, würde ich gern die von Ihnen angebotene Ratenzahlung in Anspruch nehmen.</p>
<p>Bitte senden Sie mir den Vertrag und alle ${gap(25)} Informationen per E-Mail zu. Für Rückfragen stehe ich Ihnen nachmittags telefonisch zur Verfügung.</p>
<p>Mit freundlichen Grüßen<br>Tomasz Wieczorek</p>`,
      items: [
        { n: 20, q: '', opts: ['Weil', 'Wegen', 'Trotz'], a: 1 },
        { n: 21, q: '', opts: ['was', 'welche', 'wofür'], a: 1 },
        { n: 22, q: '', opts: ['getroffen', 'gemacht', 'genommen'], a: 0 },
        { n: 23, q: '', opts: ['hätte', 'wäre', 'würde'], a: 0 },
        { n: 24, q: '', opts: ['dafür', 'damit', 'davon'], a: 1 },
        { n: 25, q: '', opts: ['weiterer', 'weiteres', 'weiteren'], a: 2 },
      ],
    }], { gaps: true }),
  ],
};
