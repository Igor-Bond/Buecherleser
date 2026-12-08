import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v62', title: 'Variante 2', about: 'Bahnhof · Teilzeitstellen · Modernisierung im Mietshaus, Schulanmeldung, Bewertung eines Abendkurses · Arbeitszeugnis · Reklamation einer Lieferung',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>Hauptbahnhof Kaltenried – Wegweiser</h3>
<p><b>Galerie (1. Obergeschoss)</b> Reisezentrum: Schalter mit Personal für Fahrkarten, Reservierungen und Erstattungen (Mo–Sa 7–19 Uhr)* · Wartebereich mit Kinderspielecke · Fundbüro</p>
<p><b>Haupthalle (Erdgeschoss)</b> Information: Auskunft zu Abfahrtszeiten und Gleisen (kein Fahrkartenverkauf) · Fahrkartenautomaten · Bäckerei · Apotheke · Zeitschriften</p>
<p><b>Nordausgang</b> Taxistand · Stadtbusse · Fahrradparkhaus (täglich 5–24 Uhr) · Autovermietung</p>
<p><b>Südausgang</b> Fernbusse · Kurzzeitparkplätze (höchstens 30 Minuten) · Bundespolizei · Bahnhofsmission: Hilfe für Reisende, Begleitung beim Umsteigen nach Anmeldung</p>
<p><b>Untergeschoss</b> Schließfächer · Gepäckaufbewahrung mit Personal (6–22 Uhr) · Toiletten und Wickelraum · U-Bahn · Supermarkt (täglich 6–23 Uhr)</p>
<p>* Sonntags geschlossen. Fahrkarten gibt es dann nur an den Automaten in der Haupthalle.</p></div>`,
      items: [
        { n: 1, q: 'Ihr Zug ist gestern ausgefallen. Heute, am Dienstag, möchten Sie sich das Geld für die Fahrkarte zurückgeben lassen und dabei mit einem Mitarbeiter sprechen.', opts: ['Haupthalle', 'Südausgang', 'anderer Bereich'], a: 2 },
        { n: 2, q: 'Es ist Sonntagmorgen. Ihr Zug fährt in zwanzig Minuten, und Sie haben noch kein Ticket.', opts: ['Galerie', 'Haupthalle', 'anderer Bereich'], a: 1 },
        { n: 3, q: 'Ihr Vater sitzt im Rollstuhl und muss nächste Woche in Kaltenried allein den Zug wechseln. Sie möchten jemanden bestellen, der ihn zum Anschlusszug bringt.', opts: ['Haupthalle', 'Südausgang', 'anderer Bereich'], a: 1 },
        { n: 4, q: 'Sie reisen mit Ihrem acht Monate alten Sohn und müssen ihm vor der Weiterfahrt eine frische Windel anziehen.', opts: ['Untergeschoss', 'Galerie', 'anderer Bereich'], a: 0 },
        { n: 5, q: 'Sie fahren jeden Morgen mit dem Rad zum Bahnhof und suchen einen sicheren Platz, an dem es bis zum Abend stehen kann.', opts: ['Nordausgang', 'Südausgang', 'anderer Bereich'], a: 0 },
      ],
    }]),
    part(2, [{
      html: [
        ad('a', 'Reinigungskraft für Arztpraxis', 'Mo–Fr 18–20 Uhr (10 Std./Woche), 14,50 €/Std. Erfahrung nicht nötig, Sie werden eingearbeitet. Praxis Dr. Hellwig, Tel. 0371 555 03 12'),
        ad('b', 'Verkäufer/in in Bäckerei', '20 Std./Woche, Mo–Fr 6–10 Uhr. Erfahrung im Verkauf oder an der Kasse erforderlich. Bäckerei Kornmann, Tel. 0371 555 03 25'),
        ad('c', 'Küchenhilfe in Schulmensa', '20 Std./Woche, Mo–Fr 10.30–14.30 Uhr, in den Schulferien frei. Keine Ausbildung nötig. Bewerbung an: mensa@lindenschule.example'),
        ad('d', 'Verkaufshilfe im Blumenladen', '17,5 Std./Woche, Di–Sa 9–12.30 Uhr. Keine Vorkenntnisse nötig, wir lernen Sie an. Blumen Rosner, Tel. 0371 555 03 38'),
        ad('e', 'Fahrer/in für Apotheken-Botendienst', 'Mo–Fr 17.30–20 Uhr. Führerschein Klasse B und eigener Pkw erforderlich, Kilometergeld wird gezahlt. Tel. 0371 555 03 41'),
        ad('f', 'Fahrer/in für «Essen auf Rädern»', 'Mo–Fr 10–13.30 Uhr, dazu ein Wochenende im Monat. Führerschein Klasse B, Dienstwagen wird gestellt. Tel. 0371 555 03 54'),
        ad('g', 'Bürohilfe im Steuerbüro', '15 Std./Woche an drei Vormittagen (8–13 Uhr) nach Absprache. Sichere PC-Kenntnisse und Deutsch auf Niveau B2; Berufsabschluss nicht erforderlich. Tel. 0371 555 03 67'),
        ad('h', 'Bürokraft im Handwerksbetrieb', '25 Std./Woche, Mo–Fr 8–13 Uhr. Abgeschlossene kaufmännische Ausbildung Voraussetzung, gute PC-Kenntnisse. Tel. 0371 555 03 70'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie haben in Ihrer Heimat jahrelang in einem Büro gearbeitet, aber nie eine Berufsausbildung abgeschlossen. Sie kennen sich gut mit Computerprogrammen aus, haben die B2-Prüfung bestanden und möchten wieder im Büro arbeiten – allerdings nur vormittags.', opts: AX, a: 6 },
        { n: 7, q: 'Sie pflegen Ihre Mutter und müssen deshalb spätestens um 11 Uhr mit der Arbeit fertig sein. Früh aufzustehen macht Ihnen nichts aus. Sie haben mehrere Jahre in einem Lebensmittelgeschäft kassiert und möchten wieder Kunden bedienen.', opts: AX, a: 1 },
        { n: 8, q: 'Sie haben keine Berufsausbildung und suchen eine Stelle mit etwa 20 Wochenstunden, bei der Sie nicht am Computer arbeiten müssen. Weil Sie Ihre beiden Kinder morgens zur Schule bringen, können Sie erst ab 9 Uhr anfangen; samstags und in den Schulferien möchten Sie zu Hause sein.', opts: AX, a: 2 },
        { n: 9, q: 'Sie studieren und haben an allen Werktagen bis 16 Uhr Vorlesungen. Sie besitzen den Führerschein Klasse B, aber kein Auto, und möchten als Fahrer etwas Geld verdienen.', opts: AX, a: 8 },
        { n: 10, q: 'Sie arbeiten bis 17 Uhr in einem Lager und möchten von Montag bis Freitag abends noch etwas dazuverdienen, jedoch höchstens zehn Stunden pro Woche. Einen Führerschein haben Sie nicht.', opts: AX, a: 0 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<p>Sehr geehrte Mieterinnen und Mieter der Birkenallee 7–11,</p><p>wie bereits in unserem Schreiben vom Januar angekündigt, werden in Ihrem Haus neue Fenster eingebaut und die Fassade gedämmt. Die Arbeiten beginnen am Montag, dem 5. Mai, und dauern voraussichtlich zehn Wochen. Der Fenstertausch selbst nimmt pro Wohnung nur einen Tag in Anspruch; den genauen Termin erfahren Sie mindestens zwei Wochen vorher durch einen Aushang im Treppenhaus. An diesem Tag muss zwischen 7 und 17 Uhr jemand in der Wohnung sein oder ein Schlüssel bei uns hinterlegt werden.</p><p>Bitte räumen Sie vorher die Fensterbänke frei und rücken Sie Möbel etwa einen Meter von den Fenstern weg. Solange das Gerüst steht, dürfen die Balkone aus Sicherheitsgründen nicht betreten werden. Sobald sämtliche Arbeiten abgeschlossen sind, erhöht sich die monatliche Miete um 0,80 Euro pro Quadratmeter Wohnfläche; dafür ist mit deutlich niedrigeren Heizkosten zu rechnen.</p><p>Mit freundlichen Grüßen<br>Hausverwaltung Tannert</p>`,
        items: [
          { n: 11, q: 'Familie Roth ist am Tag des Fenstertauschs verreist. Die Handwerker können die Fenster trotzdem einbauen, wenn die Familie der Hausverwaltung vorher einen Schlüssel gibt.', opts: RF, a: 0 },
          { n: 12, q: 'Was bedeutet das Schreiben für Frau Lenz, deren Wohnung 50 Quadratmeter groß ist?', opts: ['Sie zahlt schon ab dem 5. Mai 40 Euro mehr Miete im Monat.', 'Sie muss zehn Wochen lang täglich von 7 bis 17 Uhr zu Hause bleiben.', 'Sie zahlt nach dem Ende der Bauarbeiten jeden Monat 40 Euro mehr.'], a: 2 },
        ],
      },
      {
        html: `<h4>Anmeldung der Schulanfänger – Information für Eltern</h4><p>Alle Kinder, die bis zum 30. September des kommenden Jahres sechs Jahre alt werden, werden im nächsten Sommer schulpflichtig. Die Anmeldung findet vom 4. bis 15. November in der zuständigen Grundschule statt; welche Schule das ist, steht in dem Brief, den die Stadt Ihnen im Oktober zugeschickt hat. Bitte vereinbaren Sie telefonisch einen Termin und bringen Sie Ihr Kind sowie die Geburtsurkunde und den Nachweis über die Masernimpfung mit.</p><p>Wünschen Sie eine andere als die zuständige Schule, müssen Sie Ihr Kind dennoch zunächst dort anmelden und zusätzlich einen schriftlichen Antrag mit Begründung stellen. Über solche Anträge wird erst im Februar entschieden, wenn feststeht, wie viele Plätze frei sind; ein Anspruch auf den Wechsel besteht nicht.</p><p>Kinder, die erst zwischen dem 1. Oktober und dem 31. Dezember sechs werden, können auf Wunsch der Eltern ebenfalls angemeldet werden. In diesem Fall entscheidet die Schulleitung nach einem Gespräch mit dem Kind über die Aufnahme.</p>`,
        items: [
          { n: 13, q: 'Mila wird am 20. November des kommenden Jahres sechs Jahre alt. Ihre Eltern sind deshalb verpflichtet, sie jetzt an der Grundschule anzumelden.', opts: RF, a: 1 },
          { n: 14, q: 'Eltern, die ihr Kind lieber auf eine andere Grundschule schicken möchten, …', opts: ['melden es gleich an der gewünschten Schule an.', 'wissen im November noch nicht, ob ihr Wunsch erfüllt wird.', 'erhalten den Platz, sobald sie ihren Antrag schriftlich begründet haben.'], a: 1 },
        ],
      },
      {
        html: `<h4>Bewertung von Tomasz K. – Abendkurs B1 an der Sprachschule «Dialog» (4 von 5 Sternen)</h4><p>Ich habe von September bis Januar den Abendkurs besucht und möchte meine Erfahrungen teilen, weil mir solche Berichte bei der Suche selbst geholfen haben. Der Unterricht fand dienstags und donnerstags von 18.30 bis 21 Uhr statt – nach einem Arbeitstag ist das anstrengend, und ehrlich gesagt hätte ich im November fast aufgegeben. Dass ich geblieben bin, liegt an unserer Lehrerin: Sie hat jede Stunde gut vorbereitet, viel mit uns gesprochen und Fehler geduldig erklärt.</p><p>Weniger zufrieden war ich mit der Organisation. Zweimal fiel der Unterricht aus, ohne dass wir vorher informiert wurden, und die versprochenen Ersatztermine gab es erst nach mehreren Nachfragen. Außerdem war die Gruppe mit 19 Personen größer, als auf der Internetseite angegeben («höchstens 15»). Die Prüfung habe ich trotzdem beim ersten Versuch bestanden. Wer abends lernen will, ist hier gut aufgehoben – sollte aber vor der Anmeldung nach der tatsächlichen Gruppengröße fragen.</p>`,
        items: [
          { n: 15, q: 'Wenn eine Stunde nicht stattfand, bot die Schule von sich aus sofort einen neuen Termin an.', opts: RF, a: 1 },
          { n: 16, q: 'Tomasz K. …', opts: ['rät trotz einiger Kritikpunkte zu diesem Kurs.', 'hält Abendkurse für Berufstätige grundsätzlich für ungeeignet.', 'hat den Kurs im November abgebrochen und allein weitergelernt.'], a: 0 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Das Arbeitszeugnis – was Beschäftigte wissen sollten</h4>
<p>Wer eine Stelle verlässt, hat Anspruch auf ein schriftliches Zeugnis – gleichgültig, ob er selbst gekündigt hat oder ihm gekündigt wurde, und auch nach einer kurzen Beschäftigung oder einem Minijob. Ohne besonderen Wunsch muss der Arbeitgeber allerdings nur ein einfaches Zeugnis ausstellen, in dem lediglich steht, wie lange und in welcher Tätigkeit jemand beschäftigt war. Ein qualifiziertes Zeugnis, das auch Leistung und Verhalten bewertet, gibt es nur, wenn man es ausdrücklich verlangt.</p>
<p>Das Zeugnis muss wahr sein, zugleich aber wohlwollend formuliert werden. Offene Kritik findet man deshalb selten. Stattdessen kommt es auf Feinheiten an: „stets zu unserer vollsten Zufriedenheit“ entspricht der Note „sehr gut“, „zu unserer Zufriedenheit“ dagegen nur einem „ausreichend“. Auch was fehlt, kann etwas bedeuten – etwa wenn am Schluss weder Dank noch gute Wünsche stehen.</p>
<p>Solange das Arbeitsverhältnis läuft, besteht kein allgemeiner Anspruch auf ein Zwischenzeugnis. Verlangen kann man es aber in der Regel, wenn es dafür einen triftigen Grund gibt, zum Beispiel wenn der Vorgesetzte wechselt, man in eine andere Abteilung versetzt wird oder eine längere Elternzeit bevorsteht.</p>
<p>Wer mit seinem Zeugnis nicht einverstanden ist, sollte zunächst das Gespräch suchen und konkrete Änderungen vorschlagen. Lehnt der Arbeitgeber ab, bleibt der Weg zum Arbeitsgericht. Dort gilt meist: Wer besser als „befriedigend“ bewertet werden will, muss selbst belegen, dass seine Leistungen überdurchschnittlich waren. Lange warten sollte man auf keinen Fall. Zwar verjährt der Anspruch erst nach drei Jahren, doch in vielen Arbeits- und Tarifverträgen stehen Fristen von nur wenigen Monaten, nach denen nichts mehr gefordert werden kann.</p>`,
      items: [
        { n: 17, q: 'Eine Angestellte, deren Abteilungsleiter in Rente geht und durch eine neue Chefin ersetzt wird, kann meist schon vor dem Ende ihrer Beschäftigung ein Zeugnis bekommen.', opts: RF, a: 0 },
        { n: 18, q: 'Wer beim Ausscheiden nichts weiter verlangt, kann sich darauf verlassen, dass im Zeugnis auch seine Leistungen beurteilt werden.', opts: RF, a: 1 },
        { n: 19, q: 'Weil der Anspruch erst nach drei Jahren verjährt, kann jeder Beschäftigte so lange mit einer Beschwerde über sein Zeugnis warten, ohne etwas zu riskieren.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p>Kaltenried, 20. Juni</p>
<p>Sehr geehrte Damen und Herren,</p>
<p>am 3. Juni habe ich in Ihrem Onlineshop einen Kleiderschrank (Bestellnummer 48 117) bestellt, der am 12. Juni geliefert wurde. Leider bin ich mit der Lieferung überhaupt nicht zufrieden.</p>
<p>Beim Auspacken stellte ich fest, dass eine der beiden Türen einen ${gap(20)} Kratzer hat und mehrere Schrauben fehlen, sodass ich den Schrank nicht aufbauen kann. Außerdem hatte ich mich ${gap(21)} verlassen, dass der Fahrer die Pakete bis in die Wohnung trägt, wie es mir Ihr Mitarbeiter am Telefon zugesagt hatte. Tatsächlich hat er sie einfach vor der Haustür abgestellt. Hätte mir mein Nachbar nicht geholfen, ${gap(22)} ich es nicht geschafft, die schweren Pakete in den dritten Stock zu tragen.</p>
<p>Ich habe bereits zweimal vergeblich versucht, Ihren Kundendienst telefonisch zu erreichen, und Ihnen am 14. Juni eine E-Mail geschrieben, ${gap(23)} ich bis heute keine Antwort erhalten habe.</p>
<p>Ich fordere Sie daher auf, mir ${gap(24)} von zehn Tagen eine neue Tür und die fehlenden Schrauben zu schicken. Bitte teilen Sie mir außerdem mit, ${gap(25)} Sie mir wegen der Unannehmlichkeiten einen Teil des Kaufpreises erstatten. Sollte ich bis zum 30. Juni nichts von Ihnen hören, werde ich vom Kauf zurücktreten und den Schrank auf Ihre Kosten abholen lassen.</p>
<p>Fotos des Schadens finden Sie im Anhang.</p>
<p>Mit freundlichen Grüßen<br>Daria Kovalenko</p>`,
      items: [
        { n: 20, q: '', opts: ['tiefen', 'tiefer', 'tiefe'], a: 0 },
        { n: 21, q: '', opts: ['dafür', 'damit', 'darauf'], a: 2 },
        { n: 22, q: '', opts: ['würde', 'hätte', 'wäre'], a: 1 },
        { n: 23, q: '', opts: ['an die', 'über die', 'auf die'], a: 2 },
        { n: 24, q: '', opts: ['während', 'außerhalb', 'innerhalb'], a: 2 },
        { n: 25, q: '', opts: ['obwohl', 'ob', 'was'], a: 1 },
      ],
    }], { gaps: true }),
  ],
};
