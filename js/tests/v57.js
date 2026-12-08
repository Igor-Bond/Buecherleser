import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v57', title: 'Variante 7', about: 'Berufsinformationszentrum · Kurse und Weiterbildung · Gemeinschaftsgarten, Deutsch nach Feierabend, Krankmeldung im Betrieb · Punkte in Flensburg · Kündigung im Fitnessstudio',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>Berufsinformationszentrum Marlenburg – Wegweiser</h3>
<p><b>3. Stock</b> Berufsberatung für Erwachsene (nur mit Termin) · Anerkennung ausländischer Abschlüsse · Vortragssaal</p>
<p><b>2. Stock</b> Berufsberatung für Jugendliche und junge Erwachsene bis 25 Jahre · Studienberatung · Bewerbungs-Check: Lebenslauf und Anschreiben (ohne Termin, Mo–Mi)</p>
<p><b>1. Stock</b> Selbstinformation: Computerplätze für die Stellensuche · Drucker, Kopierer und Scanner · Infomappen und Filme zu Ausbildungsberufen</p>
<p><b>Erdgeschoss</b> Empfang und Terminvergabe · Arbeitgeber-Service (nur für Firmen): Stellen melden, Personal suchen · Garderobe · Cafeteria</p>
<p><b>Untergeschoss</b> Tiefgarage (nur für Mitarbeiter) · Fahrradkeller · Archiv</p></div>`,
      items: [
        { n: 1, q: 'Sie haben Ihren Lebenslauf fertig geschrieben und möchten, dass ihn jemand durchsieht, bevor Sie ihn abschicken. Heute ist Dienstag, angemeldet haben Sie sich nicht.', opts: ['3. Stock', '2. Stock', 'anderer Stock'], a: 1 },
        { n: 2, q: 'Für eine Online-Bewerbung brauchen Sie Ihre Zeugnisse als Datei. Bisher haben Sie sie nur auf Papier.', opts: ['2. Stock', 'Erdgeschoss', 'anderer Stock'], a: 2 },
        { n: 3, q: 'Sie sind 34 Jahre alt und arbeiten seit Langem als Verkäufer. Nun möchten Sie besprechen, welcher andere Beruf für Sie infrage kommt. Das Gespräch dafür haben Sie für heute vereinbart.', opts: ['3. Stock', '2. Stock', 'anderer Stock'], a: 0 },
        { n: 4, q: 'Ihr 16-jähriger Sohn weiß noch nicht, was er nach der Schule lernen will. Ein Gespräch möchte er noch nicht führen, sondern sich zuerst allein ansehen, was man in verschiedenen Berufen macht.', opts: ['2. Stock', '1. Stock', 'anderer Stock'], a: 1 },
        { n: 5, q: 'Sie führen ein Restaurant. In Ihrer Küche ist ein Arbeitsplatz frei geworden, und Sie möchten, dass das Zentrum Ihnen bei der Suche nach einem Koch hilft.', opts: ['1. Stock', '3. Stock', 'anderer Stock'], a: 2 },
      ],
    }]),
    part(2, [{
      html: [
        ad('a', 'PC-Grundkurs für Einsteiger', 'Keine Vorkenntnisse nötig. Mit Kursleiter lernen Sie, Texte zu schreiben, einfache Tabellen anzulegen und E-Mails zu senden. 6 Samstage, 9–13 Uhr, Bildungshaus Erlenau. 95 €.'),
        ad('b', 'Tabellenkalkulation – Aufbaukurs', 'Formeln, Diagramme, große Listen. Sicherer Umgang mit dem PC wird vorausgesetzt. Mo + Mi 19–20.30 Uhr, 5 Wochen, Bildungshaus Erlenau, mit Kursleiterin. 110 €.'),
        ad('c', 'Deutsch für die Pflege (Ziel B2)', 'Gespräche mit Patienten und im Team, Übergabe, Dokumentation. Di + Do 17.30–19.45 Uhr. Teilnahme erst ab Niveau B1. Für Beschäftigte in Pflegeberufen kostenlos.'),
        ad('d', 'Buchhaltung Grundlagen – Fernkurs', 'Sie lernen online, wann und wo Sie wollen; Fragen beantworten wir per E-Mail. Dauer ca. 12 Wochen. Nach bestandenem Abschlusstest erhalten Sie ein Zertifikat. 260 €.'),
        ad('e', 'Deutsch im Büro', 'Geschäftliche E-Mails, Telefonate, Protokolle. Kleine Gruppe mit Lehrerin, 8 Samstage, 10–13 Uhr. Ab Niveau B1. 140 €.'),
        ad('f', 'Buchhaltung kompakt', 'Kurs im Schulungsraum mit Zertifikat der Kammer. 4 Wochen, Mo–Fr 8.30–12.30 Uhr, keine anderen Zeiten. Vorkenntnisse nicht erforderlich. 480 €.'),
        ad('g', 'Wissen-Abo', 'Über 200 Lernvideos zu PC-Grundlagen, Buchhaltung und Büroorganisation – jederzeit abrufbar. 15 € im Monat. Ohne Lehrkraft, ohne Prüfung, kein Zertifikat.'),
        ad('h', 'Berufsdeutsch intensiv', 'Für alle Berufe, ab Niveau A2, mit Lehrkraft. Mo–Fr 8–12 Uhr, 8 Wochen. Abschlussprüfung B1 oder B2. Nur vormittags, kein Abend- oder Wochenendkurs.'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie haben bisher kaum am Computer gearbeitet. Sie möchten in einem Kurs mit Lehrer lernen, wie man Briefe und einfache Tabellen erstellt. Von Montag bis Freitag arbeiten Sie bis 18 Uhr.', opts: AX, a: 0 },
        { n: 7, q: 'Sie arbeiten im Schichtdienst mit ständig wechselnden Arbeitszeiten und möchten Grundkenntnisse in Buchhaltung erwerben. Für Ihren Arbeitgeber brauchen Sie am Ende einen Nachweis.', opts: AX, a: 3 },
        { n: 8, q: 'Sie möchten Buchhaltung lernen – aber nicht allein vor dem Bildschirm, sondern zusammen mit anderen in einem Kursraum. Da Sie tagsüber im Büro arbeiten, kommen nur Abendtermine oder das Wochenende infrage.', opts: AX, a: 8 },
        { n: 9, q: 'Sie arbeiten bis 16 Uhr als Pflegehelferin in einem Seniorenheim und haben die B1-Prüfung bestanden. Nun möchten Sie die Sprache üben, die Sie im Gespräch mit Bewohnern und Kollegen brauchen.', opts: AX, a: 2 },
        { n: 10, q: 'Sie arbeiten von Montag bis Freitag ganztags am Empfang einer Firma. Ihr Deutsch ist auf dem Niveau B1, aber wenn Sie Kunden schreiben müssen, fühlen Sie sich unsicher. Das möchten Sie in einem Kurs ändern.', opts: AX, a: 4 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Aus der Brachfläche wird ein Garten für alle</h4><p>Wiesenrode. Auf dem Grundstück an der Färbergasse, das jahrelang ungenutzt war, wird seit April gemeinsam gepflanzt und geerntet. Die Fläche wurde dem Verein „Grünes Viertel“ von der Stadt zunächst für drei Jahre überlassen. Pacht muss nicht gezahlt werden, lediglich die Kosten für das Wasser werden vom Verein getragen. Inzwischen sind alle 28 Beete vergeben; weitere Interessierte werden auf eine Warteliste gesetzt. Ein Beet kostet 30 Euro pro Saison, wer Sozialleistungen bezieht, zahlt nur die Hälfte.</p><p>Mitmachen dürfen ausschließlich Personen, die im Stadtteil wohnen. „Am Anfang waren einige Nachbarn skeptisch und befürchteten Lärm“, berichtet die Vorsitzende Irmela Kranz. „Heute kommen dieselben Leute zu unserem Sommerfest.“ Geräte und Gießkannen stehen im Schuppen bereit, dürfen aber nicht mit nach Hause genommen werden. Ob der Vertrag verlängert wird, entscheidet der Stadtrat erst im übernächsten Jahr.</p>`,
        items: [
          { n: 11, q: 'Dem Verein entstehen durch die Nutzung des Grundstücks keinerlei Kosten.', opts: RF, a: 1 },
          { n: 12, q: 'Einige Anwohner …', opts: ['hatten zuerst Bedenken, feiern aber inzwischen mit.', 'beschweren sich bis heute über den Lärm aus dem Garten.', 'leihen sich die Gartengeräte des Vereins für zu Hause aus.'], a: 0 },
        ],
      },
      {
        html: `<h4>Deutsch lernen nach Feierabend – Nachfrage größer als das Angebot</h4><p>Bergholm. Immer mehr Berufstätige möchten neben der Arbeit Deutsch lernen. An der Volkshochschule Bergholm wurden deshalb in diesem Herbst vier zusätzliche Abendkurse eingerichtet; trotzdem konnten nicht alle Anmeldungen berücksichtigt werden. „Vormittags haben wir durchaus noch Plätze, aber die nützen Menschen mit einer Vollzeitstelle nichts“, erklärt Kursleiter Tomasz Wieland. Gesucht werden vor allem Lehrkräfte, die abends oder samstags unterrichten können.</p><p>Neu ist ein Kurs, der direkt in einem Betrieb stattfindet: Bei der Großbäckerei Hansmann lernen zwölf Beschäftigte zweimal pro Woche im Pausenraum. Der Unterricht wird zur Hälfte als Arbeitszeit angerechnet, die Kursgebühr wird vollständig vom Unternehmen übernommen. Wer mehr als drei Termine unentschuldigt versäumt, muss den Kurs allerdings selbst bezahlen. Online-Kurse werden zwar ebenfalls angeboten, sie werden laut Wieland jedoch häufiger abgebrochen als Kurse im Klassenraum.</p>`,
        items: [
          { n: 13, q: 'An der Volkshochschule Bergholm ist zurzeit in keinem Deutschkurs mehr ein Platz frei.', opts: RF, a: 1 },
          { n: 14, q: 'Die Beschäftigten der Großbäckerei …', opts: ['lernen ausschließlich in ihrer Freizeit Deutsch.', 'müssen die Hälfte der Kursgebühr selbst tragen.', 'zahlen nur dann für den Kurs, wenn sie zu oft ohne Entschuldigung fehlen.'], a: 2 },
        ],
      },
      {
        html: `<p>Liebe Mitarbeiterinnen und Mitarbeiter,</p><p>ab dem 1. März gelten in unserem Betrieb neue Regeln für die Krankmeldung. Wer erkrankt, muss sich wie bisher vor Arbeitsbeginn telefonisch bei der Schichtleitung abmelden; eine Nachricht an Kolleginnen oder Kollegen genügt nicht. Die ärztliche Bescheinigung muss künftig nicht mehr in Papierform eingereicht werden, da sie von der Arztpraxis elektronisch an die Krankenkasse übermittelt und dort von uns abgerufen wird. Dies gilt allerdings nur für gesetzlich Versicherte. Privat Versicherte reichen die Bescheinigung weiterhin selbst im Personalbüro ein.</p><p>Bitte beachten Sie außerdem: Eine ärztliche Bescheinigung wird bei uns künftig nicht erst ab dem vierten, sondern bereits ab dem zweiten Krankheitstag verlangt. Für Fragen steht Ihnen Frau Odenthal im Personalbüro zur Verfügung.</p><p>Mit freundlichen Grüßen<br>Ihre Personalabteilung, Möbelwerk Rautenberg</p>`,
        items: [
          { n: 15, q: 'Auch nach dem 1. März reicht es nicht aus, nur einem Kollegen mitzuteilen, dass man krank ist.', opts: RF, a: 0 },
          { n: 16, q: 'Die ärztliche Bescheinigung …', opts: ['braucht man in Zukunft erst ab dem vierten Tag der Krankheit.', 'müssen manche Beschäftigte auch künftig selbst abgeben.', 'wird von der Krankenkasse in Papierform an den Betrieb geschickt.'], a: 1 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Punkte in Flensburg – was Autofahrer wissen sollten</h4>
<p>Wer im Straßenverkehr gegen Regeln verstößt, muss nicht nur mit einem Bußgeld rechnen. Schwerere Verstöße werden zusätzlich im Fahreignungsregister in Flensburg gespeichert; je nach Schwere werden ein bis drei Punkte eingetragen. Für kleinere Verstöße, etwa falsches Parken mit einem Verwarnungsgeld von unter 60 Euro, gibt es dagegen keine Punkte.</p>
<p>Bei vier oder fünf Punkten wird man schriftlich ermahnt, bei sechs oder sieben Punkten verwarnt. Sind acht Punkte erreicht, wird die Fahrerlaubnis entzogen. Eine neue wird frühestens nach sechs Monaten erteilt; in der Regel muss vorher ein medizinisch-psychologisches Gutachten vorgelegt werden.</p>
<p>Punkte bleiben nicht für immer gespeichert. Verstöße, für die es einen Punkt gab, werden in der Regel nach zweieinhalb Jahren getilgt, bei schweren Verstößen dauert es fünf oder sogar zehn Jahre. Wer höchstens fünf Punkte hat, kann freiwillig ein Fahreignungsseminar besuchen; dadurch wird ein Punkt abgezogen. Diese Möglichkeit besteht jedoch nur einmal innerhalb von fünf Jahren, und ab sechs Punkten ist sie ausgeschlossen.</p>
<p>Seinen Punktestand kann jeder kostenlos beim Kraftfahrt-Bundesamt erfragen – schriftlich oder online mit dem elektronischen Personalausweis. Telefonisch wird aus Gründen des Datenschutzes keine Auskunft erteilt.</p>`,
      items: [
        { n: 17, q: 'Wer bereits sieben Punkte hat, kann durch den freiwilligen Besuch eines Seminars noch einen Punkt abbauen.', opts: RF, a: 1 },
        { n: 18, q: 'Nicht jeder Verstoß gegen die Verkehrsregeln führt zu einem Eintrag in Flensburg.', opts: RF, a: 0 },
        { n: 19, q: 'Wem die Fahrerlaubnis wegen acht Punkten entzogen wurde, der bekommt mindestens ein halbes Jahr lang keine neue.', opts: RF, a: 0 },
      ],
    }]),
    part(5, [{
      html: `<p>Kündigung meiner Mitgliedschaft – Mitgliedsnummer 48 117</p>
<p>Sehr geehrte Damen und Herren,</p>
<p>hiermit kündige ich meine Mitgliedschaft in Ihrem Studio fristgerecht zum 30. September. Der Vertrag, ${gap(20)} ich mich im Oktober letzten Jahres entschieden habe, endet nach zwölf Monaten und soll nicht verlängert werden.</p>
<p>Der Grund ist mein Umzug: Ab Herbst arbeite ich in einer anderen Stadt, in der Ihre Kette kein Studio betreibt. Dazu kommt, dass ich in den letzten drei Monaten ${gap(21)} die Kurse noch die Sauna nutzen konnte, weil beide Bereiche wegen des Umbaus geschlossen waren. Den vollen Beitrag habe ich trotzdem gezahlt.</p>
<p>Bitte bestätigen Sie mir schriftlich, dass meine Kündigung bei Ihnen eingegangen ist und zu welchem Datum der Vertrag ${gap(22)} wird. Außerdem bitte ich Sie, ab Oktober keine Beiträge mehr von meinem Konto abzubuchen. ${gap(23)} trotzdem Geld abgebucht werden, würde ich es von meiner Bank zurückholen lassen.</p>
<p>Je früher ich Ihre Bestätigung erhalte, ${gap(24)} besser kann ich alles Weitere planen. Meine Mitgliedskarte gebe ich an meinem letzten Trainingstag am Empfang ab. Für Rückfragen erreichen Sie mich ${gap(25)} der Nummer 0151 555 02 36.</p>
<p>Mit freundlichen Grüßen<br>Daria Wolnik</p>`,
      items: [
        { n: 20, q: '', opts: ['auf den', 'mit dem', 'für den'], a: 2 },
        { n: 21, q: '', opts: ['entweder', 'weder', 'sowohl'], a: 1 },
        { n: 22, q: '', opts: ['beendet', 'beenden', 'beendete'], a: 0 },
        { n: 23, q: '', opts: ['Sollte', 'Wäre', 'Hätte'], a: 0 },
        { n: 24, q: '', opts: ['als', 'so', 'desto'], a: 2 },
        { n: 25, q: '', opts: ['an', 'unter', 'bei'], a: 1 },
      ],
    }], { gaps: true }),
  ],
};
