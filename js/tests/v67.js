import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v67', title: 'Variante 7', about: 'Stadtbibliothek online · Ausflüge und Kurzreisen · Handyverbot an der Schule, Tafel, Volkshochschule · Kündigungsfristen bei Verträgen · Beschwerde an die Hausverwaltung',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>stadtbibliothek-marnitz.example – Übersicht</h3>
<p><b>Ausweis & Gebühren</b> Anmeldung · Jahresgebühr und Ermäßigungen · Ausweis verloren · offene Gebühren bezahlen · Konto entsperren</p>
<p><b>Mein Konto</b> Leihfristen ansehen und verlängern* · Vormerkungen · Passwort ändern<br>* Bei gesperrtem Konto ist das nicht möglich – Hilfe dazu nur unter „Ausweis & Gebühren“.</p>
<p><b>Katalog & Suche</b> Bücher, Filme und Spiele finden · Neuerwerbungen · Anschaffungswunsch</p>
<p><b>Digitale Angebote</b> E-Books · Hörbücher zum Herunterladen · Zeitungen online · Sprachkurse online</p>
<p><b>Kinder & Jugend</b> Vorlesestunden · Bilderbuchkino · Hausaufgabenhilfe (nur Klassen 1–6) · Ferienprogramm</p>
<p><b>Lernen & Arbeiten</b> Einzelarbeitsplätze · Gruppenräume reservieren (ab 12 Jahren) · WLAN · Drucken, Kopieren, Scannen</p>
<p><b>Veranstaltungen</b> Lesungen · Sprachcafé für Erwachsene · Computerkurse für Einsteiger · Ausstellungen</p>
<p><b>Standorte & Öffnungszeiten</b> Zentralbibliothek · Zweigstellen · Haltestellen des Bücherbusses · Rückgabeautomat (rund um die Uhr)</p>
<p><b>Service</b> Fernleihe aus anderen Bibliotheken · Bücherlieferung nach Hause für Personen, die ihre Wohnung nicht verlassen können · Führungen für Gruppen</p>
<p><b>Über uns</b> Team · Stellenangebote und Praktikum · Bücherspenden · Kontakt</p></div>`,
      items: [
        { n: 1, q: 'Sie möchten zwei Romane länger behalten. Beim Einloggen lesen Sie aber die Meldung, dass Ihr Konto gesperrt ist.', opts: ['Mein Konto', 'Ausweis & Gebühren', 'andere Rubrik'], a: 1 },
        { n: 2, q: 'Ihr Sohn geht in die 8. Klasse. Er braucht keine Unterstützung beim Lernen, aber einen ruhigen Platz, an dem er mit zwei Mitschülern ein Referat vorbereiten kann.', opts: ['Kinder & Jugend', 'Lernen & Arbeiten', 'andere Rubrik'], a: 1 },
        { n: 3, q: 'Ihre Mutter muss nach einer Operation mehrere Monate im Bett bleiben. Sie liest gern Krimis, aber nur auf Papier. Sie möchten wissen, wie sie trotzdem an Bücher kommt.', opts: ['Service', 'Digitale Angebote', 'andere Rubrik'], a: 0 },
        { n: 4, q: 'Sie lernen Deutsch und möchten vor allem das Sprechen üben – im Gespräch mit anderen Menschen, nicht allein am Bildschirm.', opts: ['Veranstaltungen', 'Digitale Angebote', 'andere Rubrik'], a: 0 },
        { n: 5, q: 'Die Leihfrist Ihrer Bücher endet am Sonntag und lässt sich nicht mehr verlängern. Sie möchten herausfinden, ob Sie die Bücher auch abgeben können, wenn die Bibliothek geschlossen ist.', opts: ['Mein Konto', 'Service', 'andere Rubrik'], a: 2 },
      ],
    }], { instr: 'Sie lesen eine Seite im Internet. Lesen Sie die Aufgaben 1–5 und die Übersicht. Wo finden Sie etwas Passendes? Wählen Sie a, b oder c.', ru: 'Прочитайте обзор сайта и выберите подходящую рубрику.' }),
    part(2, [{
      html: [
        ad('a', 'Tagesfahrt an die Nordsee', 'Di 17.6., Abfahrt 6.30 Uhr ab ZOB, Rückkehr ca. 21 Uhr. 39 € p. P., Kinder bis 12 J. 25 €. Schifffahrt zu den Seehundbänken extra (12 €). Verpflegung bitte selbst mitbringen. Tel. 0151 555 02 11'),
        ad('b', 'Wochenende im Harz', 'Fr 20.–So 22.6., Busreise, 2 Ü/HP im Hotel, zwei geführte Wanderungen (leicht). 189 € p. P. im DZ, EZ-Zuschlag 40 €. Hunde erlaubt. Tel. 0151 555 02 24'),
        ad('c', 'Wanderwochenende im Elbtal', 'Fr 27.–So 29.6., Busreise, 2 Ü/F in einer Pension, zwei geführte Touren. 175 € p. P. im DZ. Haustiere können nicht mitgenommen werden. Tel. 0151 555 02 37'),
        ad('d', 'Familienfahrt zum Tierpark Wildenau', 'Jeden So im Juni, Bus ab ZOB 9 Uhr, zurück gegen 17 Uhr. Erw. 29 €, Kinder (4–14 J.) 15 €, unter 4 J. frei – Eintritt inklusive. Kinderwagen fahren kostenlos mit. Tel. 0151 555 02 45'),
        ad('e', 'Tagesfahrt zum Weinfest Rebenau', 'Sa 21.6., Abfahrt 10 Uhr ab ZOB, Rückkehr gegen 23 Uhr. 34 € p. P. inkl. Weinprobe. Teilnahme erst ab 18 J. Tel. 0151 555 02 58'),
        ad('f', 'Radtour mit Busbegleitung', 'So 15.6., 45 km am Fluss entlang, Abfahrt 8 Uhr ab ZOB. Eigenes Rad nötig (Transport im Anhänger). 32 € p. P., Teilnahme ab 14 J. Tel. 0151 555 02 63'),
        ad('g', 'Seniorenfahrt Schloss und Park Hohenried', 'Mi 18.6., Abfahrt 9.30 Uhr, Rückkehr 17 Uhr. Bus mit Hebebühne für Rollstühle, alle Wege ohne Stufen. 36 € p. P. inkl. Führung und Mittagessen. Tel. 0151 555 02 79'),
        ad('h', 'Tagesfahrt Schloss Hohenried', 'Sa 28.6., Abfahrt 7.45 Uhr ab ZOB, Rückkehr 18 Uhr. 31 € p. P. inkl. Schlossführung (viele Treppen, nicht barrierefrei). Ohne Mittagessen. Tel. 0151 555 02 86'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie möchten mit drei Kolleginnen an einem Samstag im Juni einen Tagesausflug machen. Vor neun Uhr morgens können Sie nicht losfahren, und pro Person wollen Sie nicht mehr als 35 Euro ausgeben.', opts: AX, a: 4 },
        { n: 7, q: 'Sie wollen an einem Sonntag mit Ihrer Frau und Ihren Kindern (2 und 6 Jahre) etwas unternehmen. Für die ganze Familie haben Sie 80 Euro eingeplant, und der Kinderwagen muss mit.', opts: AX, a: 3 },
        { n: 8, q: 'Ihr Vater sitzt im Rollstuhl und braucht einen Bus, in den er damit hineinkommt. Sie möchten ihn auf einer Tagesfahrt begleiten, haben aber von Montag bis Freitag keine Zeit.', opts: AX, a: 8 },
        { n: 9, q: 'Ihre Eltern, beide über 75, wünschen sich einen Tagesausflug mit einer Besichtigung. An den Wochenenden passen sie auf die Enkel auf, und sie möchten unterwegs kein Restaurant suchen und kein Essen mitnehmen müssen.', opts: AX, a: 6 },
        { n: 10, q: 'Sie möchten mit Ihrem Partner zwei Nächte wegfahren und dabei zu Fuß in der Natur unterwegs sein. Ihr Hund soll mitkommen, und zusammen wollen Sie höchstens 400 Euro bezahlen.', opts: AX, a: 1 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<p>Liebe Eltern,</p><p>die Schulkonferenz hat am 3. Februar beschlossen, die Regeln für Mobiltelefone zu ändern. Ab Montag, dem 2. März, müssen Handys und Smartwatches auf dem gesamten Schulgelände ausgeschaltet in der Tasche bleiben – auch in den Pausen, in denen sie bisher erlaubt waren. Ausgenommen sind lediglich die Jahrgänge 11 bis 13, die ihre Geräte weiterhin im Oberstufenraum benutzen dürfen, sowie Unterrichtsstunden, in denen eine Lehrkraft die Nutzung ausdrücklich anordnet.</p><p>Wer gegen die Regel verstößt, gibt das Gerät bis zum Ende des Schultages im Sekretariat ab. Beim dritten Verstoß innerhalb eines Halbjahres wird es nur noch an die Eltern persönlich herausgegeben. In dringenden Fällen können Ihre Kinder jederzeit vom Sekretariat aus telefonieren; umgekehrt erreichen Sie Ihr Kind dort ebenfalls.</p><p>Uns ist bewusst, dass nicht alle Familien diese Entscheidung begrüßen. Die Erfahrungen der vergangenen Monate – Streit um heimlich gemachte Fotos, kaum noch Gespräche auf dem Hof – haben uns jedoch gezeigt, dass freiwillige Absprachen mit den Klassen nicht ausreichen.</p><p>Mit freundlichen Grüßen<br>Dr. Almut Kressin, Schulleiterin</p>`,
        items: [
          { n: 11, q: 'Eine Schülerin der 8. Klasse, die in diesem Halbjahr zum zweiten Mal mit eingeschaltetem Handy gesehen wird, bekommt es erst zurück, wenn ihre Eltern in die Schule kommen.', opts: RF, a: 1 },
          { n: 12, q: 'Die Schulleiterin macht in ihrem Schreiben deutlich, dass …', opts: ['die neue Regel zunächst nur zur Probe eingeführt wird.', 'die Schule es zuerst ohne Verbot versucht hat, jedoch ohne Erfolg.', 'das Verbot von den meisten Familien gewünscht wurde.'], a: 1 },
        ],
      },
      {
        html: `<h4>Tafel Bernsdorf: mehr Kundschaft, weniger Ware</h4><p>Bernsdorf. Die Tafel in der Mühlgasse versorgt inzwischen rund 900 Menschen pro Woche mit Lebensmitteln – fast doppelt so viele wie vor drei Jahren. Gleichzeitig geben die Supermärkte der Umgebung deutlich weniger ab, weil sie Waren kurz vor dem Ablaufdatum inzwischen selbst verbilligt verkaufen. „Wir müssen die Tüten kleiner packen, damit niemand mit leeren Händen nach Hause geht“, sagt die Vorsitzende Renate Olbrich. Neue Kunden werden vorerst nur noch aufgenommen, wenn ein Platz frei wird; auf der Warteliste stehen derzeit 70 Haushalte.</p><p>Wer helfen will, kann haltbare Lebensmittel wie Nudeln, Reis oder Konserven dienstags und freitags von 9 bis 12 Uhr abgeben. Frisches Obst und Gemüse aus dem eigenen Garten ist ebenfalls willkommen, selbst gekochte Speisen dürfen dagegen aus hygienischen Gründen nicht angenommen werden. Noch dringender als Ware fehlen laut Olbrich allerdings Fahrer, die morgens die Spenden bei den Geschäften abholen: Zwei der sechs Touren pro Woche fallen im Moment aus.</p>`,
        items: [
          { n: 13, q: 'Zurzeit können pro Woche nur vier Fahrten zu den Geschäften stattfinden.', opts: RF, a: 0 },
          { n: 14, q: 'Was folgt aus dem Bericht für jemanden, der die Tafel unterstützen möchte?', opts: ['Er sollte vor allem Nudeln und Konserven bringen, denn daran fehlt es am meisten.', 'Er kann an jedem Vormittag auch eine selbst gekochte Suppe abgeben.', 'Am meisten hilft er, wenn er als Fahrer Lebensmittel bei den Läden einsammelt.'], a: 2 },
        ],
      },
      {
        html: `<h4>Volkshochschule Tannroda – Hinweise zur An- und Abmeldung</h4><p>Für alle Kurse ist eine Anmeldung erforderlich. Sie ist online, schriftlich oder persönlich in der Geschäftsstelle möglich, jedoch nicht am Telefon. Die Kursgebühr wird etwa eine Woche vor Kursbeginn von Ihrem Konto abgebucht.</p><p>Bis sieben Tage vor dem ersten Termin können Sie sich kostenlos wieder abmelden. Bei einer späteren Abmeldung berechnen wir die halbe Gebühr, nach dem zweiten Kurstermin die volle. Es genügt nicht, dem Kurs einfach fernzubleiben oder nur der Kursleitung Bescheid zu sagen: Die Abmeldung muss schriftlich bei der Geschäftsstelle eingehen.</p><p>Ein Kurs findet in der Regel nur statt, wenn sich mindestens acht Personen angemeldet haben. Wird diese Zahl nicht erreicht, fällt er aus und Sie erhalten Ihr Geld vollständig zurück.</p><p>Eine Ermäßigung von 30 Prozent erhalten Auszubildende, Studierende und Personen, die Bürgergeld beziehen. Der Nachweis muss bei der Anmeldung vorliegen und kann nicht nachgereicht werden. Für Tagesveranstaltungen und Materialkosten gilt die Ermäßigung nicht.</p>`,
        items: [
          { n: 15, q: 'Herr Aksoy hat sich für einen Kurs angemeldet, der am 20. September beginnt. Wenn er am 16. September schriftlich absagt, muss er nichts bezahlen.', opts: RF, a: 1 },
          { n: 16, q: 'Frau Lindqvist studiert und meldet sich für einen Abendkurs an, der 80 Euro kostet. Ihren Studentenausweis zeigt sie erst am ersten Kursabend vor. Was bedeutet das für sie?', opts: ['Sie muss die ganzen 80 Euro bezahlen.', 'Sie zahlt nur 56 Euro, sobald der Ausweis geprüft ist.', 'Sie bekommt 30 Prozent der Gebühr später zurück.'], a: 0 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Verträge kündigen – diese Fristen sollten Sie kennen</h4>
<p>Ob Handy, Fitnessstudio oder Streamingdienst: Viele Verträge werden zunächst für eine feste Zeit geschlossen, meist für 12 oder 24 Monate. Während dieser Mindestlaufzeit kommt man in der Regel nicht vorzeitig aus dem Vertrag heraus. Wer zum Ende der Laufzeit aufhören möchte, muss die Kündigungsfrist beachten; bei Verträgen, die seit März 2022 geschlossen wurden, darf sie höchstens einen Monat betragen.</p>
<p>Wird nicht gekündigt, läuft der Vertrag weiter. Früher verlängerte er sich dann oft automatisch um ein ganzes Jahr. Für die neueren Verträge gilt das nicht mehr: Sie laufen nach der Mindestlaufzeit zwar weiter, können dann aber jederzeit mit einer Frist von einem Monat beendet werden. Bei älteren Verträgen lohnt sich dagegen ein Blick in die Unterlagen, denn hier können noch die alten Bedingungen gelten.</p>
<p>Ein Sonderfall sind Preiserhöhungen. Erhöht der Anbieter den Preis, steht den Kunden häufig ein Sonderkündigungsrecht zu, auch mitten in der Mindestlaufzeit. Allerdings muss man es meist innerhalb weniger Wochen nutzen, nachdem man über die Erhöhung informiert wurde; wer diese Frist verstreichen lässt, hat den neuen Preis akzeptiert. Ein Umzug allein ist dagegen in der Regel kein Grund für eine vorzeitige Kündigung – es sei denn, der Anbieter kann seine Leistung am neuen Wohnort gar nicht erbringen, wie es etwa bei einem Internetanschluss vorkommt.</p>
<p>Für die meisten Kündigungen genügt heute eine E-Mail. Eine Ausnahme bilden Miet- und Arbeitsverträge: Sie müssen weiterhin auf Papier und mit eigenhändiger Unterschrift gekündigt werden. In jedem Fall sollten Sie sich die Kündigung bestätigen lassen und die Bestätigung gut aufbewahren.</p>`,
      items: [
        { n: 17, q: 'Wer seinen Handyvertrag im Sommer 2023 abgeschlossen und die Kündigung zum Ende der Mindestlaufzeit verpasst hat, ist trotzdem nicht für ein weiteres Jahr gebunden.', opts: RF, a: 0 },
        { n: 18, q: 'Nach einer Preiserhöhung kann man in aller Ruhe überlegen: Das Recht, deshalb vorzeitig zu kündigen, bleibt bis zum Ende der Mindestlaufzeit bestehen.', opts: RF, a: 1 },
        { n: 19, q: 'Auch wer aus seiner Wohnung ausziehen will, kann dem Vermieter die Kündigung einfach per E-Mail schicken.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrte Frau Wiesinger,</p>
<p>seit dem 3. November ist der Aufzug in unserem Haus im Kastanienweg 22 außer Betrieb. ${gap(20)} mehrerer Anrufe bei Ihrem Notdienst ist bis heute kein Techniker erschienen. Für die meisten Bewohner ist das nur lästig. Meine Nachbarin im fünften Stock, die auf einen Rollator angewiesen ist, kann ihre Wohnung jedoch seit fast drei Wochen nicht mehr allein verlassen; ihre Einkäufe erledigen inzwischen wir Nachbarn.</p>
<p>Bereits am 10. November habe ich Sie schriftlich ${gap(21)} gebeten, uns einen Termin für die Reparatur zu nennen. Eine Antwort habe ich bis heute nicht bekommen. Ich kann beim besten Willen nicht verstehen, ${gap(22)} eine Verwaltung Ihrer Größe so lange braucht, um eine Fachfirma zu beauftragen. Wenn Sie uns wenigstens über den Stand der Dinge informiert ${gap(23)}, wäre der Ärger im Haus sicher geringer gewesen.</p>
<p>Ich fordere Sie deshalb auf, innerhalb der ${gap(24)} Woche für die Reparatur zu sorgen und allen Mietern mitzuteilen, wann die Arbeiten beginnen. Sollte der Aufzug bis zum 28. November nicht wieder zur Verfügung ${gap(25)}, werde ich mich vom Mieterverein beraten lassen und die Miete für die Zeit des Ausfalls mindern.</p>
<p>Ich hoffe, dass es dazu nicht kommen muss, und erwarte Ihre Antwort.</p>
<p>Mit freundlichen Grüßen<br>Tomasz Wierzbicki</p>`,
      items: [
        { n: 20, q: '', opts: ['Trotz', 'Obwohl', 'Trotzdem'], a: 0 },
        { n: 21, q: '', opts: ['darum', 'dafür', 'daran'], a: 0 },
        { n: 22, q: '', opts: ['was', 'worum', 'warum'], a: 2 },
        { n: 23, q: '', opts: ['wären', 'hätten', 'würden'], a: 1 },
        { n: 24, q: '', opts: ['nächste', 'nächsten', 'nächster'], a: 1 },
        { n: 25, q: '', opts: ['stehen', 'stellen', 'geben'], a: 0 },
      ],
    }], { gaps: true }),
  ],
};
