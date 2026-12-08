import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v48', title: 'Variante 8', about: 'Internetseite einer Bank · Fahrzeuge und Fahrdienste · Fahrradstraßen, Wartezeiten im Bürgeramt, Stromabrechnung · Anerkennung ausländischer Abschlüsse · Antwort auf eine Einladung zum Vorstellungsgespräch',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>volkskasse-rhedenau.example – Ihre Bank in der Region</h3>
<p><b>Konto & Karten</b> Girokonto eröffnen · Konto für Schüler und Studierende (ab 12 Jahren) · Karte sperren und neu bestellen · Kontowechsel</p>
<p><b>Online-Banking</b> Erste Anmeldung · PIN vergessen · Banking-App · Sicherheitstipps</p>
<p><b>Sparen & Anlegen</b> Tagesgeld · Sparplan · Sparen für Kinder und Enkel</p>
<p><b>Kredite & Finanzieren</b> (nur für Privatkunden) Ratenkredit · Autokredit · Baufinanzierung</p>
<p><b>Versicherungen</b> Haftpflicht · Hausrat · Reiseschutz</p>
<p><b>Ausland & Reise</b> Überweisungen ins Ausland · Fremde Währungen bestellen · Karte im Ausland nutzen</p>
<p><b>Geschäftskunden</b> Geschäftskonto · Darlehen für Selbstständige und Firmen · Kartenlesegeräte</p>
<p><b>Service & Kontakt</b> Filialen und Öffnungszeiten · Geldautomaten · Beratungstermin · Persönliche Daten ändern · Formulare</p></div>`,
      items: [
        { n: 1, q: 'Im Bus wurde Ihnen der Geldbeutel gestohlen. Sie wollen verhindern, dass jemand mit Ihrer Bankkarte bezahlt oder Geld abhebt.', opts: ['Service & Kontakt', 'Konto & Karten', 'andere Rubrik'], a: 1 },
        { n: 2, q: 'Sie eröffnen im Herbst einen eigenen Friseursalon. Für die Einrichtung möchten Sie sich 15.000 Euro leihen.', opts: ['Kredite & Finanzieren', 'Konto & Karten', 'andere Rubrik'], a: 2 },
        { n: 3, q: 'Ihre Mutter lebt in Brasilien. Sie wollen wissen, wie Sie ihr jeden Monat 100 Euro von Ihrem Konto schicken können.', opts: ['Online-Banking', 'Sparen & Anlegen', 'andere Rubrik'], a: 2 },
        { n: 4, q: 'Sie sind umgezogen. Die Bank soll Ihre Post in Zukunft an die neue Anschrift senden.', opts: ['Service & Kontakt', 'Konto & Karten', 'andere Rubrik'], a: 0 },
        { n: 5, q: 'Ihre Enkelin ist gerade geboren. Sie möchten für sie jeden Monat einen kleinen Betrag zurücklegen, den sie mit 18 Jahren bekommt.', opts: ['Sparen & Anlegen', 'Konto & Karten', 'andere Rubrik'], a: 0 },
      ],
    }], { instr: 'Sie lesen eine Seite im Internet. Lesen Sie die Aufgaben 1–5 und die Übersicht. Wo finden Sie etwas Passendes? Wählen Sie a, b oder c.', ru: 'Прочитайте обзор сайта и выберите подходящую рубрику.' }),
    part(2, [{
      html: [
        ad('a', 'Taxi Brandl', 'Tag und Nacht für Sie da. Flughafentransfer zum Festpreis (höchstens 4 Fahrgäste). Fahrten zum Arzt. Rollstühle können wir leider nicht mitnehmen. Tel. 0151 555 03 12'),
        ad('b', 'Kombi zu verkaufen', 'Bj. 2015, 112.000 km, Schaltgetriebe, Klimaanlage, TÜV neu. 3.500 €. Tel. 0151 555 03 23'),
        ad('c', 'Kleinwagen, 5-türig', 'Bj. 2014, 98.000 km, Automatik, TÜV noch 20 Monate, Winterreifen dabei. 3.800 €. Tel. 0151 555 03 34'),
        ad('d', 'Fahrdienst Mobilis', 'Fahrten zu Arzt, Klinik und Therapie, auch regelmäßig. Fahrzeuge mit Rampe – Sie bleiben im Rollstuhl sitzen. Abrechnung mit der Krankenkasse möglich. Tel. 0151 555 03 45'),
        ad('e', 'Transporter-Verleih Stock', 'Kastenwagen stundenweise ab 11 € oder pro Tag. Führerschein Klasse B genügt. Geöffnet Mo–Fr 7–18 Uhr, am Wochenende geschlossen. Tel. 0151 555 03 56'),
        ad('f', 'Miet-Transporter Ruhland', 'Transporter schon ab 2 Stunden (12 €/Std.), mit normalem Pkw-Führerschein. Abholung und Rückgabe auch samstags und sonntags. Tel. 0151 555 03 67'),
        ad('g', 'Fahrschule Tempo', 'Auto und Motorrad. Theorie Di und Do 10–11.30 Uhr, Fahrstunden täglich bis 20 Uhr. Ferienkurse für Schüler. Tel. 0151 555 03 78'),
        ad('h', 'Fahrschule Kessler', 'Führerschein Klasse B. Theorieunterricht Mo und Mi 18.30–20 Uhr, Fahrstunden nach Absprache, auch samstags. Tel. 0151 555 03 89'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie fliegen mit Ihrem Mann und Ihren vier Kindern in den Urlaub. Sie möchten zusammen in einem Wagen zum Flughafen gebracht werden und vorher wissen, was die Fahrt kostet.', opts: AX, a: 8 },
        { n: 7, q: 'Sie haben einen gebrauchten Schrank gekauft, den Sie am Samstag abholen müssen. Dafür brauchen Sie für etwa drei Stunden ein größeres Fahrzeug.', opts: AX, a: 5 },
        { n: 8, q: 'Ihr Vater muss zweimal pro Woche zur Behandlung in die Klinik gefahren werden. Er kann nicht aus seinem Rollstuhl aufstehen.', opts: AX, a: 3 },
        { n: 9, q: 'Sie suchen ein gebrauchtes Auto für höchstens 4.000 Euro. Weil Sie nach einer Operation am linken Bein nicht mehr kuppeln können, muss der Wagen von selbst schalten.', opts: AX, a: 2 },
        { n: 10, q: 'Sie möchten den Autoführerschein machen. Da Sie montags bis freitags bis 17 Uhr arbeiten, können Sie den Theorieunterricht nur am Abend besuchen.', opts: AX, a: 7 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Zwei neue Fahrradstraßen in der Innenstadt</h4><p>Rhedenau. Ab Montag, dem 5. Mai, sind die Gartenstraße und die Schillerallee Fahrradstraßen. Radfahrer haben dort künftig Vorrang und dürfen nebeneinander fahren. Autos sind nicht grundsätzlich verboten: Anwohner und Lieferanten dürfen beide Straßen weiterhin benutzen, müssen sich aber dem Tempo der Radfahrer anpassen und dürfen höchstens 30 km/h fahren. Für den Durchgangsverkehr sind die Straßen dagegen gesperrt.</p><p>Auch beim Parken ändert sich etwas: In der Gartenstraße fallen 40 der bisher 90 Stellplätze weg, in der Schillerallee bleibt alles wie bisher. In den ersten beiden Wochen will die Polizei nur informieren und noch keine Bußgelder verlangen, erst danach wird kontrolliert. Die Stadt hofft, dass durch die neuen Wege mehr Menschen vom Auto aufs Rad umsteigen. Die Händler in der Gartenstraße befürchten dagegen, Kunden zu verlieren.</p>`,
        items: [
          { n: 11, q: 'Wer in der Schillerallee wohnt, darf auch nach dem 5. Mai mit dem Auto bis vor sein Haus fahren.', opts: RF, a: 0 },
          { n: 12, q: 'In der Gartenstraße …', opts: ['dürfen ab Montag überhaupt keine Autos mehr fahren.', 'gibt es künftig nur noch 50 Parkplätze.', 'müssen Autofahrer schon am ersten Tag mit Strafen rechnen.'], a: 1 },
        ],
      },
      {
        html: `<h4>Bürgeramt: Wochenlanges Warten auf einen Termin</h4><p>Rhedenau. Wer einen neuen Personalausweis braucht oder sich nach einem Umzug ummelden will, wartet im Bürgeramt derzeit bis zu sechs Wochen auf einen Termin. Vor einem Jahr waren es noch zwei Wochen. Als Grund nennt die Stadt vor allem den Personalmangel: Von 22 Stellen sind sieben nicht besetzt, außerdem sind viele Beschäftigte krank.</p><p>Amtsleiterin Petra Voss kündigte am Dienstag Verbesserungen an. Ab Juni ist das Amt zusätzlich an jedem ersten Samstag im Monat geöffnet. Außerdem werden täglich um 7.30 Uhr online Termine freigeschaltet, die andere Bürger abgesagt haben. Ohne Termin geht es nur in Notfällen, etwa wenn jemand kurzfristig verreisen muss und sein Pass abgelaufen ist. Bürger, die die gesetzliche Frist von zwei Wochen für die Ummeldung wegen fehlender Termine nicht einhalten können, müssen laut Voss kein Bußgeld befürchten.</p>`,
        items: [
          { n: 13, q: 'Wer sich nach einem Umzug zu spät ummeldet, weil er keinen Termin bekommen hat, muss eine Strafe zahlen.', opts: RF, a: 1 },
          { n: 14, q: 'Das Bürgeramt …', opts: ['hat bald auch an einem Samstag im Monat geöffnet.', 'hat inzwischen alle freien Stellen besetzt.', 'bedient ab Juni alle Bürger auch ohne Termin.'], a: 0 },
        ],
      },
      {
        html: `<p>Sehr geehrter Herr Okafor,</p><p>vielen Dank für die Mitteilung Ihres Zählerstands. Heute erhalten Sie Ihre Jahresabrechnung für Strom. Im letzten Jahr haben Sie 2.900 Kilowattstunden verbraucht, das sind 400 mehr als im Jahr davor. Insgesamt kostet Ihr Strom 1.068 Euro. Da Sie mit Ihren monatlichen Abschlägen bereits 960 Euro bezahlt haben, bleibt ein Betrag von 108 Euro offen. Diesen buchen wir am 15. Februar von Ihrem Konto ab; Sie müssen also nichts weiter tun.</p><p>Wegen des höheren Verbrauchs passen wir außerdem Ihren Abschlag an: Statt 80 Euro zahlen Sie ab März 90 Euro im Monat. Sind Sie damit nicht einverstanden, zum Beispiel weil Sie künftig weniger Strom brauchen werden, können Sie den Betrag in unserem Kundenportal selbst ändern. Der Preis pro Kilowattstunde bleibt bis zum Jahresende gleich.</p><p>Mit freundlichen Grüßen<br>Stadtwerke Rhedenau, Kundenservice</p>`,
        items: [
          { n: 15, q: 'Herr Okafor soll den fehlenden Betrag bis zum 15. Februar an die Stadtwerke überweisen.', opts: RF, a: 1 },
          { n: 16, q: 'Der monatliche Abschlag …', opts: ['steigt, weil der Strom teurer geworden ist.', 'kann nur von den Stadtwerken geändert werden.', 'wird erhöht, weil Herr Okafor mehr Strom gebraucht hat als früher.'], a: 2 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Im Ausland gelernt – in Deutschland arbeiten</h4>
<p>Viele Zugewanderte haben in ihrem Heimatland einen Beruf gelernt oder studiert. Ob sie damit in Deutschland arbeiten dürfen, hängt vom Beruf ab. Für sogenannte reglementierte Berufe, zum Beispiel Ärztin, Krankenpfleger oder Lehrerin, ist die Anerkennung des Abschlusses Pflicht. Ohne sie darf man in diesen Berufen nicht arbeiten. In den meisten anderen Berufen, etwa als Koch oder Bürokaufmann, können Sie sich auch ohne Anerkennung bewerben. Trotzdem lohnt sich der Antrag oft, denn Arbeitgeber können Ihre Ausbildung dann besser einschätzen, und häufig verdienen Sie mehr.</p>
<p>Welche Stelle zuständig ist, hängt vom Beruf und vom Bundesland ab; eine Beratungsstelle hilft Ihnen kostenlos bei der Suche. Für den Antrag brauchen Sie Zeugnisse und Nachweise über Ihre Berufserfahrung, meist als Übersetzung von einem anerkannten Übersetzer. Das Verfahren kostet in der Regel zwischen 100 und 600 Euro. Wer arbeitslos gemeldet ist, kann beim Jobcenter oder bei der Agentur für Arbeit fragen, ob die Kosten übernommen werden – allerdings unbedingt, bevor der Antrag gestellt wird.</p>
<p>Sind alle Unterlagen vollständig, erhalten Sie meist innerhalb von drei bis vier Monaten einen Bescheid. Wird Ihr Abschluss nur teilweise anerkannt, können Sie die fehlenden Kenntnisse in einem Kurs oder Praktikum nachholen.</p>`,
      items: [
        { n: 17, q: 'Wer in Deutschland als Koch arbeiten möchte, kann das auch tun, ohne seinen ausländischen Abschluss anerkennen zu lassen.', opts: RF, a: 0 },
        { n: 18, q: 'Wer möchte, dass das Jobcenter die Gebühren bezahlt, muss dort nachfragen, noch bevor er die Anerkennung beantragt.', opts: RF, a: 0 },
        { n: 19, q: 'Wird ein Abschluss nur zum Teil anerkannt, muss man die ganze Ausbildung in Deutschland noch einmal machen.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrter Herr Baumgart,</p>
<p>vielen Dank ${gap(20)} Ihre Einladung zum Vorstellungsgespräch. Dass Sie mich kennenlernen möchten, hat mich sehr gefreut. Leider kann ich am Dienstag, dem 14. Oktober, nicht zu Ihnen kommen, ${gap(21)} ich an diesem Vormittag die Abschlussprüfung in meinem Deutschkurs habe, die sich nicht verschieben lässt.</p>
<p>An der Stelle als Verkäufer in Ihrem Baumarkt bin ich weiterhin sehr interessiert. ${gap(22)} wäre ich Ihnen dankbar, wenn wir einen anderen Termin finden ${gap(23)}. An allen übrigen Tagen dieser und der folgenden Woche habe ich Zeit, am besten nachmittags ab 14 Uhr.</p>
<p>Zum Gespräch bringe ich meine Zeugnisse im Original mit, ${gap(24)} Sie sich ein genaues Bild von meiner Ausbildung machen können. Bitte entschuldigen Sie die Umstände – ich hoffe ${gap(25)} Ihr Verständnis und freue mich auf Ihre Antwort. Sie erreichen mich jederzeit unter 0151 555 03 95.</p>
<p>Mit freundlichen Grüßen<br>Danilo Petrescu</p>`,
      items: [
        { n: 20, q: '', opts: ['um', 'über', 'für'], a: 2 },
        { n: 21, q: '', opts: ['deshalb', 'weil', 'obwohl'], a: 1 },
        { n: 22, q: '', opts: ['Weil', 'Obwohl', 'Deshalb'], a: 2 },
        { n: 23, q: '', opts: ['könnten', 'hätten', 'wären'], a: 0 },
        { n: 24, q: '', opts: ['damit', 'obwohl', 'falls'], a: 0 },
        { n: 25, q: '', opts: ['für', 'über', 'auf'], a: 2 },
      ],
    }], { gaps: true }),
  ],
};
