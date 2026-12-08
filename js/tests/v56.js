import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v56', title: 'Variante 6', about: 'Sportverein · Handwerker und Reparaturen · Jobcenter-Termine, Krankmeldung, Bürgeramt · Steuererklärung · Antwort an das Jobcenter',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>tsv-hohenried.example – Turn- und Sportverein Hohenried</h3>
<p><b>Aktuelles</b> Spielergebnisse · Hallensperrungen · Vereinsfeste</p>
<p><b>Mitgliedschaft</b> Aufnahmeantrag · Beiträge und Ermäßigungen · Kündigung</p>
<p><b>Kinder & Jugend</b> (bis 17 Jahre) Eltern-Kind-Turnen · Kinderschwimmen · Jugendfußball · Ferienfreizeiten</p>
<p><b>Erwachsenensport</b> (ab 18 Jahren, nur für Mitglieder) Fußball · Volleyball · Badminton · Lauftreff</p>
<p><b>Gesundheit & Reha</b> Rückengymnastik · Herzsport (nur mit ärztlicher Verordnung) · Yoga · Bewegung ab 65</p>
<p><b>Kurse für Nichtmitglieder</b> Schwimmen lernen für Erwachsene · Pilates · Selbstverteidigung (je zehn Termine, Kursgebühr)</p>
<p><b>Probetraining</b> bis zu dreimal kostenlos mitmachen · Anmeldung online</p>
<p><b>Sportstätten</b> Hallenbelegung · Anfahrt · Halle oder Platz für private Feiern mieten</p>
<p><b>Ehrenamt & Jobs</b> Übungsleiter gesucht · Trainerausbildung · Helfer bei Veranstaltungen</p>
<p><b>Kontakt</b> Geschäftsstelle · Vorstand · Abteilungsleiter</p></div>`,
      items: [
        { n: 1, q: 'Sie sind 34 Jahre alt und haben nie richtig schwimmen gelernt. Das möchten Sie nachholen, ohne gleich in den Verein einzutreten.', opts: ['Mitgliedschaft', 'Erwachsenensport', 'andere Rubrik'], a: 2 },
        { n: 2, q: 'Nach einem Herzinfarkt hat Ihnen Ihre Ärztin Bewegung in einer betreuten Gruppe verschrieben.', opts: ['Erwachsenensport', 'Gesundheit & Reha', 'andere Rubrik'], a: 1 },
        { n: 3, q: 'Ihr Sohn ist im Mai 16 geworden und möchte regelmäßig in einer Fußballmannschaft trainieren.', opts: ['Kinder & Jugend', 'Erwachsenensport', 'andere Rubrik'], a: 0 },
        { n: 4, q: 'Sie spielen seit vielen Jahren Badminton und würden gern am Wochenende selbst eine Kindergruppe leiten.', opts: ['Kinder & Jugend', 'Erwachsenensport', 'andere Rubrik'], a: 2 },
        { n: 5, q: 'Sie möchten den zehnten Geburtstag Ihrer Tochter mit zwölf Kindern in einer Turnhalle feiern und fragen sich, ob das beim Verein möglich ist.', opts: ['Sportstätten', 'Kinder & Jugend', 'andere Rubrik'], a: 0 },
      ],
    }], { instr: 'Sie lesen eine Seite im Internet. Lesen Sie die Aufgaben 1–5 und die Übersicht. Wo finden Sie etwas Passendes? Wählen Sie a, b oder c.', ru: 'Прочитайте обзор сайта и выберите подходящую рубрику.' }),
    part(2, [{
      html: [
        ad('a', 'Rohr- und Sanitärnotdienst Kessler', 'Rohrbruch, verstopfter Abfluss, defekte Spülung: Wir kommen rund um die Uhr, auch an Sonn- und Feiertagen (50 % Zuschlag). Heizungen reparieren wir nicht.'),
        ad('b', 'Hausgeräte-Service Wolter', 'Waschmaschinen, Trockner, Geschirrspüler aller Marken – Reparatur bei Ihnen zu Hause. Kostenvoranschlag gratis; die Anfahrt (25 €) berechnen wir nur, wenn Sie uns den Auftrag erteilen. Mo–Fr 8–18 Uhr.'),
        ad('c', 'Elektro-Werkstatt Adamek', 'Reparatur von Haushaltsgeräten aller Marken in unserer Werkstatt, Kostenvoranschlag kostenlos. Großgeräte holen wir nicht ab. Außerdem: Herdanschluss und Lampenmontage vor Ort.'),
        ad('d', 'Malerbetrieb Sokolow', 'Streichen, Tapezieren, Lackieren. Kostenlose Besichtigung, danach verbindlicher Festpreis. Auf Wunsch arbeiten wir auch samstags.'),
        ad('e', 'Küchenmontage Brandl', 'Wir bauen neue und gebrauchte Küchen auf – inklusive Anschluss von Herd, Spüle und Geschirrspüler durch eigene Fachkräfte. Termine Mo–Sa.'),
        ad('f', 'Handwerker-Team Vogt', 'Möbel- und Küchenaufbau, Malerarbeiten, Regale. Festpreis nach Besichtigung. Strom- und Wasseranschlüsse führen wir nicht aus. Mo–Fr 8–17 Uhr, am Wochenende arbeiten wir nicht.'),
        ad('g', 'Sanitär & Heizung Brückmann', 'Bad, Heizung, Rohrreinigung. Notdienst Mo–Fr bis 22 Uhr, samstags bis 14 Uhr. Kein Sonntagsdienst.'),
        ad('h', 'Kundendienst Hausgeräte Nord', 'Wir reparieren Waschmaschinen, Kühlschränke und Herde aller Hersteller vor Ort, Mo–Sa. Kostenvoranschlag 39 € – wird auch bei Auftrag nicht angerechnet.'),
      ].join(''),
      items: [
        { n: 6, q: 'Ihre Waschmaschine pumpt das Wasser nicht mehr ab. Sie haben kein Auto, deshalb soll jemand zu Ihnen kommen. Bevor repariert wird, wollen Sie erfahren, wie teuer es wird – ohne dafür etwas zu bezahlen.', opts: AX, a: 1 },
        { n: 7, q: 'Es ist Sonntagmorgen im Januar, und Ihre Heizung bleibt kalt. Sie brauchen noch heute einen Fachmann, der sie wieder in Gang bringt.', opts: AX, a: 8 },
        { n: 8, q: 'Vor Ihrem Auszug müssen Sie drei Zimmer weiß streichen lassen. Weil unter der Woche niemand zu Hause ist, kommt nur der Samstag infrage. Den Preis möchten Sie vorher fest vereinbaren.', opts: AX, a: 3 },
        { n: 9, q: 'Sie haben von privat eine gebrauchte Einbauküche gekauft. Jetzt suchen Sie eine Firma, die sie in Ihrer Wohnung aufbaut und auch gleich den Elektroherd anschließt.', opts: AX, a: 4 },
        { n: 10, q: 'Am Sonntagnachmittag läuft das Wasser in Ihrer Küchenspüle nicht mehr ab. Am Abend erwarten Sie Gäste, deshalb soll das Problem noch am selben Tag behoben werden.', opts: AX, a: 0 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Jobcenter Wehrstedt – Wichtige Hinweise zu Ihren Terminen</h4><p>Einladungen zu einem Gespräch im Jobcenter sind verbindlich. Wenn Sie einen Termin ohne wichtigen Grund nicht wahrnehmen, kann Ihre Leistung für einen bestimmten Zeitraum gemindert werden. Als wichtiger Grund gelten zum Beispiel eine Erkrankung, ein Vorstellungsgespräch oder die Betreuung eines kranken Kindes; ein verpasster Bus oder ein vergessener Termin werden dagegen nicht anerkannt.</p><p>Sind Sie verhindert, teilen Sie uns dies bitte so früh wie möglich mit, spätestens jedoch am Tag des Termins vor Beginn des Gesprächs. Bei Krankheit ist eine ärztliche Bescheinigung nachzureichen. Eine Absage per E-Mail genügt; Termine können außerdem über unser Online-Portal verschoben werden, allerdings höchstens einmal und nur bis zum Vortag. Telefonisch sind wir montags bis freitags von 8 bis 12 Uhr erreichbar. Bitte bringen Sie zu jedem Gespräch Ihren Ausweis und das Einladungsschreiben mit.</p>`,
        items: [
          { n: 11, q: 'Wer am Tag des Gesprächs krank aufwacht, kann noch vor dem Termin absagen, muss aber später einen Nachweis vom Arzt vorlegen.', opts: RF, a: 0 },
          { n: 12, q: 'Über das Online-Portal …', opts: ['lässt sich derselbe Termin kein zweites Mal verlegen.', 'kann man einen Termin auch noch am Tag des Gesprächs verschieben.', 'muss jede Absage erfolgen, weil eine E-Mail nicht ausreicht.'], a: 0 },
        ],
      },
      {
        html: `<p>Liebe Mitarbeiterinnen und Mitarbeiter,</p><p>aus gegebenem Anlass erinnern wir an die Regeln zur Krankmeldung. Wer erkrankt, muss dies am ersten Tag vor Arbeitsbeginn der Schichtleitung telefonisch mitteilen; eine Nachricht an Kolleginnen oder Kollegen reicht nicht aus. Dauert die Erkrankung länger als drei Kalendertage, ist spätestens am vierten Tag eine ärztliche Krankschreibung erforderlich. Für Beschäftigte in der Probezeit gilt abweichend davon, dass sie bereits ab dem ersten Tag vorliegen muss.</p><p>Gesetzlich Versicherte brauchen uns die Bescheinigung nicht mehr in Papierform zu schicken, da wir die Daten elektronisch bei der Krankenkasse abrufen. Nur privat Versicherte reichen sie weiterhin selbst im Personalbüro ein. Bitte teilen Sie uns in jedem Fall mit, bis wann Sie voraussichtlich ausfallen, und melden Sie sich erneut, falls die Krankschreibung verlängert wird. Wer während des Urlaubs erkrankt, bekommt die Urlaubstage nur gutgeschrieben, wenn ein Attest vorliegt.</p><p>Ihre Personalabteilung<br>Logistik Harnisch GmbH</p>`,
        items: [
          { n: 13, q: 'Auch gesetzlich Versicherte müssen ihre Krankschreibung nach wie vor selbst im Personalbüro abgeben.', opts: RF, a: 1 },
          { n: 14, q: 'Eine neue Mitarbeiterin, die noch in der Probezeit ist, …', opts: ['braucht erst am vierten Krankheitstag eine Krankschreibung.', 'muss schon wegen eines einzigen Krankheitstages zum Arzt gehen.', 'kann der Schichtleitung über eine Kollegin Bescheid geben lassen.'], a: 1 },
        ],
      },
      {
        html: `<h4>Bürgeramt Tannrode: Ohne Termin geht bald fast nichts mehr</h4><p>Tannrode. Wer einen Personalausweis beantragen oder seinen Wohnsitz ummelden will, braucht dafür ab dem 1. September einen Termin. Das hat die Stadtverwaltung am Dienstag bekannt gegeben. Bisher konnten Bürgerinnen und Bürger an drei Vormittagen pro Woche ohne Anmeldung vorsprechen, mussten jedoch nicht selten länger als zwei Stunden warten. Termine werden künftig online oder telefonisch vergeben, und zwar höchstens vier Wochen im Voraus.</p><p>Ohne Termin werden nur noch fertige Dokumente ausgegeben sowie Meldebescheinigungen ausgestellt; dafür wird ein eigener Schalter eingerichtet. „Wir wollen die Wartezeiten deutlich verkürzen, nicht den Service einschränken“, betonte Amtsleiter Gregor Wiesinger. Kritik kommt vom Seniorenbeirat: Viele ältere Menschen hätten keinen Internetzugang und kämen telefonisch kaum durch. Die Verwaltung hat deshalb zugesagt, die Telefonzeiten auszuweiten und donnerstags eine Terminvergabe direkt im Rathaus anzubieten.</p>`,
        items: [
          { n: 15, q: 'Seinen fertigen Ausweis kann man auch nach dem 1. September abholen, ohne sich vorher anzumelden.', opts: RF, a: 0 },
          { n: 16, q: 'Der Seniorenbeirat …', opts: ['begrüßt, dass die Wartezeiten im Bürgeramt kürzer werden sollen.', 'hat erreicht, dass ältere Menschen weiterhin ohne Termin vorsprechen dürfen.', 'befürchtet, dass ältere Menschen nur schwer an einen Termin kommen.'], a: 2 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Steuererklärung für Arbeitnehmer – Pflicht oder Chance?</h4>
<p>Viele Arbeitnehmer glauben, mit der monatlichen Lohnsteuer sei alles erledigt. Tatsächlich sind sie häufig nicht verpflichtet, eine Steuererklärung abzugeben. Eine Pflicht besteht aber zum Beispiel dann, wenn Ehepaare die Steuerklassen III und V gewählt haben oder wenn jemand im Jahr mehr als 410 Euro Arbeitslosengeld, Krankengeld oder Elterngeld erhalten hat. In diesen Fällen muss die Erklärung in der Regel bis zum 31. Juli des folgenden Jahres beim Finanzamt eingehen. Wer sie von einem Steuerberater oder einem Lohnsteuerhilfeverein erstellen lässt, hat deutlich länger Zeit. Wird die Frist versäumt, kann das Finanzamt einen Zuschlag verlangen.</p>
<p>Wer nicht verpflichtet ist, kann die Erklärung freiwillig einreichen, und zwar bis zu vier Jahre rückwirkend. Das lohnt sich meistens: Im Durchschnitt werden gut 1.000 Euro erstattet. Angerechnet werden vor allem Ausgaben, die mit dem Beruf zusammenhängen, etwa der Weg zur Arbeit, Fachbücher oder Fortbildungen. Für solche Kosten wird ohnehin ein Pauschbetrag von derzeit 1.230 Euro berücksichtigt, ohne dass Belege nötig sind. Erst wenn die tatsächlichen Ausgaben darüber liegen, zahlt es sich aus, sie einzeln anzugeben.</p>
<p>Belege müssen der Erklärung nicht mehr beigelegt werden. Sie sollten jedoch aufbewahrt werden, da das Finanzamt sie nachträglich anfordern kann. Am einfachsten wird die Erklärung über das Online-Portal der Finanzverwaltung abgegeben.</p>`,
      items: [
        { n: 17, q: 'Wer in einem Jahr 600 Euro Elterngeld bezogen hat, kommt um die Steuererklärung für dieses Jahr nicht herum.', opts: RF, a: 0 },
        { n: 18, q: 'Es lohnt sich auch dann, berufliche Ausgaben einzeln aufzuführen, wenn sie insgesamt unter 1.230 Euro bleiben.', opts: RF, a: 1 },
        { n: 19, q: 'Für Arbeitnehmer, die ihre Erklärung freiwillig abgeben, gilt die Frist bis Ende Juli des Folgejahres nicht.', opts: RF, a: 0 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrte Frau Albrecht,</p>
<p>vielen Dank für Ihr Schreiben vom 4. November, in ${gap(20)} Sie mich zu einem Gespräch am 18. November einladen. Leider kann ich diesen Termin nicht wahrnehmen, ${gap(21)} ich an diesem Vormittag ein Vorstellungsgespräch bei einer Reinigungsfirma habe. Die Einladung der Firma lege ich diesem Brief bei.</p>
<p>Ich bitte Sie deshalb ${gap(22)} einen neuen Termin. In der folgenden Woche könnte ich ${gap(23)} am Dienstag oder am Donnerstag zu Ihnen kommen, jeweils am Vormittag.</p>
<p>Außerdem haben Sie mich gebeten, die fehlenden Unterlagen nachzureichen. Der Mietvertrag und die Kontoauszüge der letzten drei Monate ${gap(24)} Ihnen bereits am 28. Oktober per Post zugeschickt. Sollten sie nicht angekommen sein, bringe ich zum Gespräch gern Kopien mit. Auf die Bescheinigung meines früheren Arbeitgebers warte ich dagegen immer noch, obwohl ich schon zweimal danach gefragt habe. ${gap(25)} ich sie schon, würde ich sie Ihnen selbstverständlich sofort schicken.</p>
<p>Für Ihr Verständnis danke ich Ihnen im Voraus.</p>
<p>Mit freundlichen Grüßen<br>Dragan Jovanović</p>`,
      items: [
        { n: 20, q: '', opts: ['das', 'der', 'dem'], a: 2 },
        { n: 21, q: '', opts: ['weil', 'deshalb', 'obwohl'], a: 0 },
        { n: 22, q: '', opts: ['für', 'um', 'nach'], a: 1 },
        { n: 23, q: '', opts: ['entweder', 'weder', 'sowohl'], a: 0 },
        { n: 24, q: '', opts: ['haben', 'wurde', 'wurden'], a: 2 },
        { n: 25, q: '', opts: ['Hätte', 'Habe', 'Würde'], a: 0 },
      ],
    }], { gaps: true }),
  ],
};
