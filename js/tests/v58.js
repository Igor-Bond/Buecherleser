import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v58', title: 'Variante 8', about: 'Internetseite der Krankenkasse · Freizeit und Sport · Straßenbahn-Baustelle, neue Badeordnung, Beitragserhöhung der Versicherung · Probezeit im neuen Job · Widerspruch gegen eine Handwerkerrechnung',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>gesundkasse-nordland.example – Ihre Krankenkasse online</h3>
<p><b>Mitgliedschaft & Beiträge</b> Mitglied werden · Beitragssätze · Familienversicherung für Ehepartner und Kinder · Kassenwechsel</p>
<p><b>Leistungen A–Z</b> Zahnersatz · Brillen und Hörgeräte · Krankengeld (nur bei eigener Erkrankung) · Reha und Kuren · Haushaltshilfe</p>
<p><b>Vorsorge & Bonus</b> Impfungen · Früherkennung · Gesundheitskurse: Zuschuss beantragen · Bonusprogramm</p>
<p><b>Schwangerschaft & Familie</b> Hebammensuche · Mutterschaftsgeld · Kinderkrankengeld · Untersuchungen für Kinder</p>
<p><b>Arzt- & Kliniksuche</b> Fachärzte in Ihrer Nähe · Terminservice · Zweite ärztliche Meinung</p>
<p><b>Im Ausland</b> Europäische Versichertenkarte · Reisen außerhalb Europas · Arbeiten im Ausland</p>
<p><b>Formulare & Anträge</b> Gesundheitskarte neu bestellen · Foto hochladen · Bescheinigungen · Adresse ändern</p>
<p><b>Für Arbeitgeber</b> (nur für Firmenkunden) Meldungen · Beitragsnachweise</p>
<p><b>Kontakt</b> Geschäftsstellen · Rückruf vereinbaren · Lob und Beschwerde</p></div>`,
      items: [
        { n: 1, q: 'Ihr Sohn hat hohes Fieber. Sie müssen bei ihm zu Hause bleiben und bekommen für diese Tage keinen Lohn. Sie möchten wissen, ob die Kasse Ihnen dafür Geld zahlt.', opts: ['Leistungen A–Z', 'Vorsorge & Bonus', 'andere Rubrik'], a: 2 },
        { n: 2, q: 'Die Chipkarte, die Sie in jeder Arztpraxis vorzeigen müssen, ist seit dem Wochenende verschwunden. Sie brauchen schnell Ersatz.', opts: ['Mitgliedschaft & Beiträge', 'Formulare & Anträge', 'andere Rubrik'], a: 1 },
        { n: 3, q: 'Sie haben sich bei einer Sportschule zu einem Rückentraining angemeldet und möchten erfahren, ob die Kasse einen Teil der Gebühr übernimmt.', opts: ['Leistungen A–Z', 'Vorsorge & Bonus', 'andere Rubrik'], a: 1 },
        { n: 4, q: 'Sie fliegen im Winter für drei Wochen nach Thailand. Geimpft sind Sie bereits. Sie möchten wissen, ob Sie dort versichert sind, falls Sie zum Arzt müssen.', opts: ['Vorsorge & Bonus', 'Leistungen A–Z', 'andere Rubrik'], a: 2 },
        { n: 5, q: 'Sie sind Mitglied der Kasse. Ihre Frau hat zurzeit kein eigenes Einkommen und soll über Sie mitversichert werden.', opts: ['Mitgliedschaft & Beiträge', 'Schwangerschaft & Familie', 'andere Rubrik'], a: 0 },
      ],
    }], { instr: 'Sie lesen die Internetseite einer Krankenkasse. Lesen Sie die Aufgaben 1–5 und die Übersicht. Wo finden Sie die passende Information? Wählen Sie a, b oder c.', ru: 'Прочитайте обзор сайта больничной кассы и выберите подходящую рубрику.' }),
    part(2, [{
      html: [
        ad('a', 'Schwimmen lernen für Erwachsene', 'Anfängerkurs für Nichtschwimmer ab 16 Jahren. Hallenbad Eichfeld, mittwochs 19–20 Uhr, 10 Termine, 95 €. Ein anderer Wochentag ist nicht möglich.'),
        ad('b', 'Seepferdchen-Kurs', 'Schwimmkurs für Kinder von 5 bis 8 Jahren ohne Vorkenntnisse. Samstags 10–10.45 Uhr, 12 Termine, 110 €. Die Eltern bleiben außerhalb des Beckens.'),
        ad('c', 'Lauftreff am Stadtpark', 'Wir laufen dienstags und donnerstags um 18.30 Uhr rund 10 km in zügigem Tempo. Für Anfänger nicht geeignet. Kostenlos, ohne Anmeldung, kein Verein.'),
        ad('d', 'Yoga vor der Arbeit', 'Mo und Fr 7–8 Uhr im Studio Lotusraum. Erste Stunde gratis, danach 10er-Karte für 90 € – kein Vertrag, keine Kündigungsfrist.'),
        ad('e', 'Laufkurs „Von 0 auf 5 km“', 'Für alle, die noch nie oder lange nicht gelaufen sind. Eine Trainerin begleitet die Gruppe 8 Wochen lang, samstags 9 Uhr. 60 €.'),
        ad('f', 'Wassergewöhnung für die Kleinsten', 'Für Kinder bis 4 Jahre zusammen mit einem Elternteil im warmen Becken. Sonntags 9.30–10 Uhr. Kein Schwimmkurs – schwimmen lernen die Kinder hier noch nicht.'),
        ad('g', 'Yoga-Abendkurs', 'Mittwochs 19.30–21 Uhr, 8 Wochen, 120 €. Anmeldung nur für den gesamten Kurs, einzelne Stunden können nicht gebucht werden.'),
        ad('h', 'TSV Eichfeld – Sport im Verein', 'Laufgruppe für Fortgeschrittene (Mo 18 Uhr) und Yoga am Morgen (Fr 6.45 Uhr). Nur für Mitglieder: Jahresbeitrag 180 €, Kündigung nur zum Jahresende.'),
      ].join(''),
      items: [
        { n: 6, q: 'Ihre sechsjährige Tochter kann noch nicht schwimmen und soll es in einem Kurs lernen. Unter der Woche können Sie sie nicht hinbringen.', opts: AX, a: 1 },
        { n: 7, q: 'Sie sind 38 Jahre alt, haben nie schwimmen gelernt und möchten das jetzt nachholen. Weil Sie mittwochs immer Spätschicht haben, kommt dieser Tag für Sie nicht infrage.', opts: AX, a: 8 },
        { n: 8, q: 'Sie möchten Yoga ausprobieren, sich aber nicht für längere Zeit festlegen. Zeit haben Sie nur am frühen Morgen, bevor Sie um 9 Uhr im Büro sein müssen.', opts: AX, a: 3 },
        { n: 9, q: 'Sie laufen seit Jahren regelmäßig und suchen Leute, mit denen Sie nach Feierabend gemeinsam trainieren können. Geld möchten Sie dafür nicht ausgeben.', opts: AX, a: 2 },
        { n: 10, q: 'Sie haben lange keinen Sport gemacht und möchten mit dem Joggen beginnen – langsam und mit jemandem, der Ihnen zeigt, wie man richtig trainiert. Zeit haben Sie am Wochenende.', opts: AX, a: 4 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Linie 4 wird ab Montag für sechs Wochen unterbrochen</h4><p>Kronau. Wegen der Erneuerung der Gleise in der Bahnhofstraße wird die Straßenbahnlinie 4 von Montag, dem 3. Juni, bis voraussichtlich Sonntag, dem 14. Juli, zwischen den Haltestellen Rathaus und Nordfriedhof unterbrochen. Auf diesem Abschnitt werden Ersatzbusse eingesetzt, die allerdings nicht an der Haltestelle Marktgasse halten können; Fahrgäste werden gebeten, dort auf die Linie 7 auszuweichen. Die Busse fahren tagsüber alle zehn Minuten, nach 20 Uhr nur noch alle halbe Stunde.</p><p>Da die Busse im Berufsverkehr länger brauchen als die Bahn, sollte man etwa 15 Minuten mehr einplanen. Fahrräder dürfen in den Ersatzbussen nicht mitgenommen werden, Kinderwagen und Rollstühle dagegen schon. Alle Fahrkarten behalten ihre Gültigkeit. Die übrigen Linien verkehren nach dem gewohnten Fahrplan. Ob die Arbeiten pünktlich abgeschlossen werden, hängt nach Angaben der Verkehrsbetriebe vom Wetter ab.</p>`,
        items: [
          { n: 11, q: 'Die Ersatzbusse bedienen alle Haltestellen, an denen die Linie 4 auf diesem Abschnitt sonst hält.', opts: RF, a: 1 },
          { n: 12, q: 'Wer nach 20 Uhr mit dem Ersatzbus fährt, …', opts: ['braucht dafür eine zusätzliche Fahrkarte.', 'muss unter Umständen länger auf den Bus warten als am Tag.', 'darf dann auch ein Fahrrad mitnehmen.'], a: 1 },
        ],
      },
      {
        html: `<h4>Hallenbad Seewinkel: Neue Regeln ab Oktober</h4><p>Seewinkel. Mit Beginn der Wintersaison am 1. Oktober ändert die Stadt die Badeordnung im Hallenbad. Kinder unter zehn Jahren werden nur noch in Begleitung einer erwachsenen Person eingelassen – bisher lag die Grenze bei sieben Jahren. Ausgenommen sind Kinder, die das Schwimmabzeichen in Bronze vorzeigen können. Außerdem wird die Badezeit an Wochenenden auf drei Stunden begrenzt, weil das Bad samstags und sonntags häufig überfüllt war; von Montag bis Freitag bleibt es bei der Tageskarte ohne zeitliche Beschränkung. Wer die Zeit überschreitet, zahlt am Ausgang zwei Euro pro angefangene halbe Stunde nach.</p><p>Das Fotografieren ist im gesamten Bad untersagt, auch mit dem Handy. Die Eintrittspreise werden nicht erhöht. Der Bürgermeister begründete die Änderungen mit mehreren Unfällen im vergangenen Winter; mit den neuen Regeln solle vor allem die Sicherheit der jüngsten Gäste verbessert werden.</p>`,
        items: [
          { n: 13, q: 'Ein neunjähriges Kind, das das Bronze-Abzeichen besitzt, darf auch künftig ohne Erwachsene ins Hallenbad.', opts: RF, a: 0 },
          { n: 14, q: 'Länger als drei Stunden …', opts: ['darf man künftig an keinem Tag mehr im Bad bleiben.', 'kann man nur noch schwimmen, wenn man vorher eine teurere Tageskarte kauft.', 'kann man unter der Woche weiterhin ohne Nachzahlung bleiben.'], a: 2 },
        ],
      },
      {
        html: `<p>Sehr geehrter Herr Bajrami,</p><p>zum 1. Januar wird der Beitrag für Ihre Hausratversicherung angepasst. Statt bisher 96 Euro werden künftig 108 Euro pro Jahr berechnet. Grund dafür sind die gestiegenen Kosten für Reparaturen und Ersatzbeschaffungen. Der Umfang Ihres Versicherungsschutzes bleibt unverändert; Fahrräder sind wie bisher nur bis zu einem Wert von 500 Euro mitversichert.</p><p>Aufgrund der Beitragserhöhung steht Ihnen ein Sonderkündigungsrecht zu: Sie können den Vertrag innerhalb eines Monats nach Erhalt dieses Schreibens kündigen. Die Kündigung muss schriftlich erfolgen und wird frühestens zum Zeitpunkt der Erhöhung wirksam. Sofern Sie nichts unternehmen, wird der neue Betrag automatisch von Ihrem Konto abgebucht. Sollten Sie stattdessen einen günstigeren Tarif mit Selbstbeteiligung wünschen, berät Sie unser Kundenservice gern – allerdings nicht mehr in der Filiale, sondern nur noch telefonisch oder per E-Mail.</p><p>Mit freundlichen Grüßen<br>Ihre Arvenia Versicherung</p>`,
        items: [
          { n: 15, q: 'Wenn Herr Bajrami auf den Brief nicht reagiert, zahlt er im nächsten Jahr zwölf Euro mehr als bisher.', opts: RF, a: 0 },
          { n: 16, q: 'Wer sich zu einem anderen Tarif beraten lassen möchte, …', opts: ['kann dafür nicht mehr persönlich in die Filiale kommen.', 'muss zuerst den alten Vertrag schriftlich kündigen.', 'bekommt dann auch für teurere Fahrräder Versicherungsschutz.'], a: 0 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Neu im Job: Was in der Probezeit gilt</h4>
<p>In den meisten Arbeitsverträgen wird eine Probezeit vereinbart. Sie soll beiden Seiten Gelegenheit geben, einander kennenzulernen, und darf höchstens sechs Monate dauern. Automatisch gilt sie nicht: Steht im Vertrag nichts von einer Probezeit, gibt es auch keine.</p>
<p>Während der Probezeit kann das Arbeitsverhältnis mit einer Frist von nur zwei Wochen beendet werden – sowohl vom Arbeitgeber als auch vom Arbeitnehmer. Ein Grund muss dabei nicht genannt werden. Die Kündigung muss jedoch schriftlich auf Papier erfolgen; eine E-Mail oder eine Nachricht auf dem Handy ist unwirksam. Schwangeren Mitarbeiterinnen darf auch in der Probezeit in der Regel nicht gekündigt werden.</p>
<p>Viele glauben, dass in den ersten Monaten kein Urlaub genommen werden darf. Das stimmt so nicht: Mit jedem vollen Monat wird ein Zwölftel des Jahresurlaubs erworben, und diese Tage können mit Zustimmung des Arbeitgebers auch schon genommen werden. Der volle Jahresurlaub steht einem allerdings erst nach sechs Monaten zu.</p>
<p>Wer in den ersten vier Wochen krank wird, erhält noch keinen Lohn vom Arbeitgeber. In dieser Zeit zahlt in der Regel die Krankenkasse Krankengeld, das jedoch niedriger ist als der Lohn. Erst danach wird das Gehalt bei Krankheit bis zu sechs Wochen lang weitergezahlt.</p>`,
      items: [
        { n: 17, q: 'Eine Kündigung, die der Chef während der Probezeit per E-Mail schickt, ist nicht gültig.', opts: RF, a: 0 },
        { n: 18, q: 'Wer in der dritten Woche im neuen Job krank wird, bekommt sein Gehalt vom Arbeitgeber weiter.', opts: RF, a: 1 },
        { n: 19, q: 'Urlaub kann man grundsätzlich erst nehmen, wenn man ein halbes Jahr im Betrieb ist.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p>Widerspruch gegen Ihre Rechnung Nr. 2291 vom 4. März</p>
<p>Sehr geehrter Herr Lohmeier,</p>
<p>vielen Dank für die schnelle Reparatur unserer Heizung am 27. Februar. Mit Ihrer Rechnung bin ich allerdings nicht einverstanden und lege hiermit Widerspruch ein.</p>
<p>Ihr Mitarbeiter, ${gap(20)} ich vor dem Termin am Telefon gesprochen habe, hatte mir einen Festpreis von 180 Euro einschließlich Anfahrt genannt. In der Rechnung ${gap(21)} nun aber drei Arbeitsstunden und die Anfahrt einzeln berechnet, sodass ich insgesamt 265 Euro zahlen soll. Dabei war Ihr Monteur höchstens eineinhalb Stunden bei uns; das können auch meine Nachbarn bestätigen.</p>
<p>Bitte schicken Sie mir ${gap(22)} eine korrigierte Rechnung oder erklären Sie mir schriftlich, wie der höhere Betrag zustande kommt. Ich ${gap(23)} Ihnen dankbar, wenn Sie mir bis zum 20. März antworten könnten. Die vereinbarten 180 Euro überweise ich noch heute; einen möglichen Restbetrag zahle ich erst, ${gap(24)} die Angelegenheit geklärt worden ist.</p>
<p>Sollte ich bis zum genannten Datum nichts von Ihnen hören, werde ich mich ${gap(25)} die Verbraucherzentrale wenden. Eine Kopie der Rechnung lege ich diesem Schreiben bei.</p>
<p>Mit freundlichen Grüßen<br>Milena Castellani</p>`,
      items: [
        { n: 20, q: '', opts: ['mit den', 'mit dem', 'mit der'], a: 1 },
        { n: 21, q: '', opts: ['wird', 'werden', 'haben'], a: 1 },
        { n: 22, q: '', opts: ['weder', 'sowohl', 'entweder'], a: 2 },
        { n: 23, q: '', opts: ['wäre', 'würde', 'hätte'], a: 0 },
        { n: 24, q: '', opts: ['bevor', 'nachdem', 'während'], a: 1 },
        { n: 25, q: '', opts: ['bei', 'zu', 'an'], a: 2 },
      ],
    }], { gaps: true }),
  ],
};
