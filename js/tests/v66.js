import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v66', title: 'Variante 6', about: 'Einkaufszentrum · Sprachkurse und Prüfungsvorbereitung · Ausbildungsmesse, Winterdienst, Kita-Öffnungszeiten · Haftpflichtversicherung · Absage an einen Arbeitgeber',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>Rosenau-Center – Wegweiser</h3>
<p><b>3. Obergeschoss</b> Kino · Bowling · Restaurants · Fitnessstudio (Zutritt nur für Mitglieder)</p>
<p><b>2. Obergeschoss</b> Elektronikmarkt · Handy-Reparatur · Fotostudio (Pass- und Bewerbungsfotos) · Spielwaren · Buchhandlung</p>
<p><b>1. Obergeschoss</b> Damen- und Herrenmode · Schuhgeschäfte · Änderungsschneiderei · Optiker · Friseur · Sportgeschäft (Bekleidung, Fitnessgeräte)</p>
<p><b>Erdgeschoss</b> Apotheke · Drogerie · Bäckerei · Blumen · Schlüssel- und Schuhdienst · Reisebüro · Kundeninformation (Fundsachen, Geschenkgutscheine, Rollstuhlverleih)</p>
<p><b>Untergeschoss</b> Supermarkt · Getränkemarkt · Post- und Paketfiliale · Textilreinigung · Geldautomaten · Schließfächer · Fotoautomat*</p>
<p><b>Parkebene</b> Parkhauskasse · Ladestationen für E-Autos · Fahrradstation (Stellplätze, Reparatur)</p>
<p>* Die Bilder aus dem Fotoautomaten sind nicht für amtliche Ausweise geeignet.</p></div>`,
      items: [
        { n: 1, q: 'Sie haben eine Hose gekauft, die Ihnen zu lang ist. Sie möchten sie kürzen lassen.', opts: ['1. Obergeschoss', 'Untergeschoss', 'anderer Stock'], a: 0 },
        { n: 2, q: 'Sie wollen nächste Woche im Bürgeramt einen neuen Reisepass beantragen. Dafür fehlt Ihnen noch ein Bild.', opts: ['Untergeschoss', '2. Obergeschoss', 'anderer Stock'], a: 1 },
        { n: 3, q: 'Sie haben beim Einkaufen irgendwo im Center Ihren Regenschirm liegen lassen und möchten fragen, ob ihn jemand abgegeben hat.', opts: ['Erdgeschoss', 'Untergeschoss', 'anderer Stock'], a: 0 },
        { n: 4, q: 'Ihr Fahrrad hat einen platten Reifen. Sie möchten es in Ordnung bringen lassen, während Sie Ihre Einkäufe erledigen.', opts: ['1. Obergeschoss', 'Untergeschoss', 'anderer Stock'], a: 2 },
        { n: 5, q: 'An Ihren Winterstiefeln ist ein Absatz abgebrochen. Sie möchten keine neuen kaufen, sondern die alten weiter tragen.', opts: ['1. Obergeschoss', 'Untergeschoss', 'anderer Stock'], a: 2 },
      ],
    }]),
    part(2, [{
      html: [
        ad('a', 'Intensivkurs B1 am Vormittag', 'Mo–Fr 8.30–12.30 Uhr, 8 Wochen, Beginn 3. März. Kinderbetreuung im Haus für Kinder ab 1 Jahr (kostenlos). Sprachschule Wortbrücke, Tel. 0151 555 03 12'),
        ad('b', 'In 8 Wochen zum Niveau B1', 'Intensivkurs Mo–Fr 9–13 Uhr, Beginn 3. März, max. 12 Teilnehmende. Eine Kinderbetreuung können wir leider nicht anbieten. Institut Klartext, Tel. 0151 555 03 25'),
        ad('c', 'Abendkurs B1', 'Dienstag und Donnerstag 18.30–20.45 Uhr, 12 Wochen, Unterricht im Kursraum in kleiner Gruppe. Neuer Kurs jeden Monat. Lernhaus Mitte, Tel. 0151 555 03 31'),
        ad('d', 'Fit für den DTZ', 'Prüfungsvorbereitung an zwei Wochenenden, Sa und So 10–15 Uhr, in unserem Schulgebäude. Alle Prüfungsteile, mit Modelltest. 120 €. Sprachschule Wortbrücke, Tel. 0151 555 03 12'),
        ad('e', 'Online-Kurs B2 für den Beruf', 'Montag und Mittwoch 19–20.30 Uhr, live per Video mit Lehrkraft, 16 Wochen. Sie brauchen nur Computer und Internet. Institut Klartext, Tel. 0151 555 03 25'),
        ad('f', 'DTZ-Training per Video', 'Vier Samstage, 9–12 Uhr, live im Internet: Hören, Lesen, Schreiben, dazu ein Einzeltermin zum Sprechen. 90 €. Lernhaus Mitte, Tel. 0151 555 03 31'),
        ad('g', 'Abendkurs B2', 'Dienstag und Donnerstag 18–20.15 Uhr im Bildungszentrum am Markt, 14 Wochen, Gruppe bis 15 Personen. Kein Online-Unterricht. Tel. 0151 555 03 48'),
        ad('h', 'Einzelunterricht Deutsch ab B2', 'Sie bestimmen die Termine selbst und können sie jede Woche neu vereinbaren, auch am Wochenende. Unterricht in unseren Räumen, nicht online. 38 €/45 Min. Tel. 0151 555 03 56'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie möchten in kurzer Zeit das Niveau B1 erreichen und könnten jeden Vormittag lernen. Allerdings haben Sie für Ihre zweijährige Tochter noch keinen Kitaplatz und niemanden, der auf sie aufpasst.', opts: AX, a: 0 },
        { n: 7, q: 'Sie arbeiten tagsüber und suchen einen B1-Kurs am Abend, bei dem Sie gemeinsam mit anderen in einem Kursraum lernen. Dienstags müssen Sie allerdings immer bis 20 Uhr arbeiten.', opts: AX, a: 8 },
        { n: 8, q: 'Sie haben Ihren B1-Kurs beendet und möchten vor dem Deutsch-Test für Zuwanderer die Aufgaben noch einmal gezielt üben. Von Montag bis Freitag arbeiten Sie, und am Wochenende müssen Sie bei Ihren Kindern zu Hause bleiben.', opts: AX, a: 5 },
        { n: 9, q: 'Sie arbeiten als Pflegekraft in ständig wechselnden Schichten und können deshalb keinen Kurs mit festen Zeiten besuchen. Für Ihre Anerkennung brauchen Sie das Niveau B2. Sie möchten mit einer Lehrkraft im selben Raum lernen, nicht am Bildschirm.', opts: AX, a: 7 },
        { n: 10, q: 'Sie haben die B1-Prüfung bestanden und brauchen für Ihre Stelle nun das nächste Niveau. Tagsüber arbeiten Sie, und weil in Ihrem Dorf abends kein Bus mehr fährt, kommt nur Unterricht von zu Hause aus infrage.', opts: AX, a: 4 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Ausbildungsmesse: Viele Besucher, aber das Handwerk sucht weiter</h4><p>Talberg. Mehr als 2.300 Besucher kamen am Samstag zur Ausbildungsmesse in die Stadthalle, rund 300 mehr als im Vorjahr. 84 Betriebe aus der Region stellten ihre Ausbildungsberufe vor. Besonders groß war der Andrang an den Ständen der Stadtverwaltung und der Sparkasse, während viele Handwerksbetriebe über mangelndes Interesse klagten. „Bei uns sind drei von fünf Lehrstellen noch unbesetzt, obwohl wir unseren Auszubildenden inzwischen sogar den Führerschein bezahlen“, sagte Dachdeckermeister Ruven Albers.</p><p>Erstmals konnten Jugendliche an einigen Ständen sofort ein kurzes Vorstellungsgespräch führen; wer überzeugte, erhielt eine Einladung zu einem Praktikum. Nach Angaben der Veranstalter wurden auf diese Weise rund 140 Praktikumsplätze vergeben. Neu war auch eine Beratung für Erwachsene über 25, die noch keinen Berufsabschluss haben. Sie wurde allerdings kaum genutzt – vermutlich, weil vorher zu wenig darauf hingewiesen worden war. Die Organisatoren wollen das Angebot im kommenden Jahr dennoch beibehalten und rechtzeitig dafür werben.</p>`,
        items: [
          { n: 11, q: 'Im Jahr davor hatte die Messe ungefähr 2.000 Besucher.', opts: RF, a: 0 },
          { n: 12, q: 'Dachdeckermeister Albers …', opts: ['hat für dieses Jahr schon die meisten seiner Lehrstellen vergeben.', 'will den Führerschein für Auszubildende künftig nicht mehr bezahlen.', 'findet trotz eines besonderen Vorteils nicht genügend Auszubildende.'], a: 2 },
        ],
      },
      {
        html: `<h4>Winterdienst – bitte beachten!</h4><p>Liebe Hausgemeinschaft der Birkenallee 9,</p><p>laut Mietvertrag sind die Mieter abwechselnd dafür verantwortlich, den Gehweg vor dem Haus und den Weg zu den Mülltonnen zu räumen und zu streuen. Der Plan für diesen Winter hängt neben den Briefkästen; er gilt von Montag, dem 3. November, bis Sonntag, dem 29. März. Jede Mietpartei ist jeweils eine ganze Woche lang zuständig.</p><p>Geräumt sein muss werktags bis 7 Uhr, an Sonn- und Feiertagen bis 9 Uhr. Schneit es tagsüber weiter, ist bis 20 Uhr bei Bedarf erneut zu räumen. Bitte verwenden Sie ausschließlich den Sand aus der Kiste im Hof; Streusalz ist in unserer Stadt verboten, außer auf Treppen.</p><p>Wer in seiner Woche verreist oder krank ist, muss selbst für eine Vertretung sorgen – am einfachsten durch einen Tausch mit Nachbarn, den Sie bitte in den Plan eintragen. Das Ehepaar Petrov aus dem Erdgeschoss ist aus Altersgründen vom Winterdienst befreit; seine Wochen übernimmt der Hausmeister.</p><p>Ihre Hausverwaltung Kellner</p>`,
        items: [
          { n: 13, q: 'Frau Demir aus dem zweiten Stock bekommt in ihrer Winterdienst-Woche Grippe. In diesem Fall räumt der Hausmeister für sie den Schnee.', opts: RF, a: 1 },
          { n: 14, q: 'In der Nacht zu einem Sonntag im Januar schneit es. Wer in dieser Woche Dienst hat, …', opts: ['hat an diesem Morgen zwei Stunden länger Zeit als an einem Werktag.', 'muss den Gehweg bis 7 Uhr vom Schnee befreit haben.', 'darf auf dem Gehweg ausnahmsweise Salz streuen.'], a: 0 },
        ],
      },
      {
        html: `<p>Liebe Eltern,</p><p>wie Sie wissen, fehlen uns seit Oktober zwei Erzieherinnen. Trotz aller Bemühungen konnten die Stellen bisher nicht neu besetzt werden. Wir müssen deshalb ab Montag, dem 12. Januar, unsere Öffnungszeiten vorübergehend einschränken: Die Kita schließt dann bereits um 15 Uhr statt um 17 Uhr. Der Frühdienst ab 7 Uhr bleibt bestehen.</p><p>Für Kinder, deren Eltern beide berufstätig oder alleinerziehend und berufstätig sind, richten wir eine Notgruppe bis 16.30 Uhr ein. Bitte reichen Sie dafür bis zum 19. Dezember eine Bescheinigung Ihres Arbeitgebers über Ihre Arbeitszeiten ein; ohne diesen Nachweis ist eine Aufnahme nicht möglich.</p><p>Die Stadt hat zugesagt, die Elternbeiträge für die Dauer der Einschränkung um ein Viertel zu senken. Das gilt jedoch nicht für Kinder in der Notgruppe, da sie fast die volle Betreuungszeit erhalten. Sobald wir neues Personal gefunden haben, kehren wir zu den gewohnten Zeiten zurück. Uns ist bewusst, wie schwierig diese Lösung für viele Familien ist, und wir bitten Sie um Ihr Verständnis.</p><p>Ihr Team der Kita Sonnenhügel</p>`,
        items: [
          { n: 15, q: 'Familie Yilmaz zahlt bisher 200 Euro im Monat, und ihr Sohn wird in die Notgruppe aufgenommen. Ab Mitte Januar muss die Familie deshalb nur noch 150 Euro zahlen.', opts: RF, a: 1 },
          { n: 16, q: 'Das Team der Kita …', opts: ['rechnet damit, dass die kürzeren Öffnungszeiten für immer bleiben.', 'weiß, dass die Änderung die Eltern belastet, hält sie aber für unvermeidlich.', 'gibt der Stadt die Schuld daran, dass Personal fehlt.'], a: 1 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Private Haftpflicht: kleiner Beitrag, großer Schutz</h4>
<p>Wer einem anderen einen Schaden zufügt, muss ihn ersetzen – und zwar in unbegrenzter Höhe, notfalls mit seinem gesamten Vermögen. Ein Moment der Unaufmerksamkeit genügt: Sie stoßen als Radfahrer mit einem Fußgänger zusammen, und dieser kann nie wieder arbeiten. Anders als die Kfz-Haftpflicht ist die private Haftpflichtversicherung zwar keine Pflicht, Verbraucherschützer halten sie aber für die wichtigste freiwillige Versicherung überhaupt. Gute Tarife gibt es schon für 50 bis 80 Euro im Jahr.</p>
<p>In einem Familientarif sind Ehe- oder Lebenspartner im selben Haushalt sowie die Kinder mitversichert, Letztere in der Regel bis zum Ende der ersten Ausbildung oder des ersten Studiums. Wer danach arbeitet, braucht einen eigenen Vertrag, selbst wenn er noch bei den Eltern wohnt.</p>
<p>Nicht jeder Schaden wird übernommen. Ausgeschlossen sind grundsätzlich Schäden, die man absichtlich verursacht, und meist auch solche, die sich Familienmitglieder desselben Haushalts gegenseitig zufügen. Geliehene Gegenstände sind ebenfalls häufig nicht versichert, es sei denn, der Vertrag schließt sie ausdrücklich ein. Wer einen Hund hält, benötigt eine eigene Tierhalterhaftpflicht; Katzen und andere kleine Haustiere sind dagegen in der Regel im normalen Vertrag enthalten.</p>
<p>Kinder unter sieben Jahren haften nach dem Gesetz nicht für Schäden, die sie anrichten. Die Eltern müssen nur dann zahlen, wenn sie ihre Aufsichtspflicht verletzt haben. Haben sie gut aufgepasst, bekommt der Geschädigte also nichts – außer der Tarif enthält dafür eine besondere Klausel.</p>
<p>Melden Sie einen Schaden so schnell wie möglich, in der Regel innerhalb einer Woche, und überlassen Sie die Prüfung der Forderung der Versicherung.</p>`,
      items: [
        { n: 17, q: 'Der 24-jährige Sohn von Familie Brandt hat seine Ausbildung beendet und arbeitet jetzt als Mechaniker. Solange er bei seinen Eltern wohnt, ist er über deren Familientarif versichert.', opts: RF, a: 1 },
        { n: 18, q: 'Wer das geliehene Fahrrad eines Freundes beschädigt, kann sich nicht bei jedem Vertrag darauf verlassen, dass die Versicherung den Schaden bezahlt.', opts: RF, a: 0 },
        { n: 19, q: 'Ein Fünfjähriger zerkratzt beim Spielen ein fremdes Auto, obwohl seine Mutter gut auf ihn aufgepasst hat. Die Mutter ist trotzdem verpflichtet, den Schaden selbst zu bezahlen.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrte Frau Lindqvist,</p>
<p>vielen Dank für das freundliche Gespräch am vergangenen Donnerstag und für Ihr Angebot, ab dem 1. April in Ihrem Lager anzufangen. Das Gespräch und der Rundgang durch den Betrieb haben bei mir einen sehr ${gap(20)} Eindruck hinterlassen.</p>
<p>${gap(21)} Ihres großzügigen Angebots muss ich Ihnen heute leider absagen. In der Zwischenzeit hat mir ein anderes Unternehmen eine Stelle angeboten, die nur zehn Minuten von meiner Wohnung entfernt liegt. Da ich zwei kleine Kinder habe, ist der kurze Arbeitsweg für mich entscheidend. Die Entscheidung, die ich jetzt ${gap(22)} habe, ist mir wirklich nicht leichtgefallen.</p>
<p>Wenn ich früher gewusst hätte, dass Ihre Firma im Herbst eine Filiale in meinem Stadtteil eröffnet, ${gap(23)} ich mich vielleicht anders entschieden. Leider habe ich erst gestern ${gap(24)} erfahren, als ich den neuen Vertrag schon unterschrieben hatte.</p>
<p>Ich möchte mich ausdrücklich für die Zeit bedanken, die Sie sich für mich genommen haben. Sollte bei Ihnen später wieder eine Stelle frei werden, würde ich mich freuen, wenn Sie mir Bescheid ${gap(25)} könnten.</p>
<p>Ich bitte Sie um Verständnis und wünsche Ihnen, dass Sie bald eine passende Mitarbeiterin oder einen passenden Mitarbeiter finden.</p>
<p>Mit freundlichen Grüßen<br>Samira Haddad</p>`,
      items: [
        { n: 20, q: '', opts: ['guten', 'guter', 'gutes'], a: 0 },
        { n: 21, q: '', opts: ['Wegen', 'Während', 'Trotz'], a: 2 },
        { n: 22, q: '', opts: ['getroffen', 'gemacht', 'genommen'], a: 0 },
        { n: 23, q: '', opts: ['wäre', 'hätte', 'würde'], a: 1 },
        { n: 24, q: '', opts: ['dafür', 'daran', 'davon'], a: 2 },
        { n: 25, q: '', opts: ['machen', 'geben', 'stellen'], a: 1 },
      ],
    }], { gaps: true }),
  ],
};
