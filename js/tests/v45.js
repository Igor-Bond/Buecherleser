import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v45', title: 'Variante 5', about: 'Verbraucherzentrale · Ehrenamt und Nachbarschaftshilfe · Carsharing, Bonusprogramm der Krankenkasse, Bibliothek geschlossen · Mietkaution · Bewerbung um eine Teilzeitstelle',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>verbraucherzentrale-nordhagen.example – Übersicht</h3>
<p><b>Beratung vor Ort</b> Persönliches Gespräch in 14 Beratungsstellen · zu allen Themen · nur mit Termin (online buchen)</p>
<p><b>Beratung am Telefon</b> Montag bis Donnerstag 9–17 Uhr · ohne Termin · nicht bei Schulden und Rechtsstreit</p>
<p><b>Telefon & Internet</b> Handy- und Internetverträge · Kündigung und Anbieterwechsel · Störungen · Kostenfallen</p>
<p><b>Energie</b> Strom- und Gasrechnung verstehen · Tarife vergleichen · Energie sparen im Haushalt</p>
<p><b>Geld & Versicherungen</b> Girokonto · Kredite vergleichen · Haftpflicht und Hausrat · Altersvorsorge</p>
<p><b>Kaufen & Reklamieren</b> Onlinekauf und Widerruf · Gewährleistung und Garantie · Lieferung kommt nicht</p>
<p><b>Reise & Mobilität</b> Ihre Rechte bei Flug- und Zugverspätung · Pauschalreise · Mietwagen</p>
<p><b>Lebensmittel & Ernährung</b> Zutatenliste und Nährwerte lesen · Haltbarkeit · Nahrungsergänzungsmittel</p>
<p><b>Gesundheit & Pflege</b> Krankenkasse wechseln · Zahnarztrechnung · Pflegegrad beantragen</p>
<p><b>Bildung & Vorträge</b> Online-Vorträge (mittwochs, kostenlos) · Workshops für Schulklassen und Gruppen – wir kommen zu Ihnen</p>
<p><b>Musterbriefe & Checklisten</b> Fertige Vorlagen für Schreiben zu allen Themen · Checklisten zum Ausdrucken</p></div>`,
      items: [
        { n: 1, q: 'Sie möchten weniger Zucker essen und wollen deshalb verstehen, was die Angaben auf der Verpackung von Joghurt und Müsli bedeuten.', opts: ['Gesundheit & Pflege', 'Kaufen & Reklamieren', 'andere Rubrik'], a: 2 },
        { n: 2, q: 'Sie konnten mehrere Rechnungen nicht bezahlen und haben jetzt Schulden. Sie möchten mit einer Fachperson darüber sprechen und ihr dabei Ihre Unterlagen zeigen.', opts: ['Beratung vor Ort', 'Beratung am Telefon', 'andere Rubrik'], a: 0 },
        { n: 3, q: 'Ihr Flugzeug ist fünf Stunden zu spät gelandet. Sie wissen schon, dass Ihnen dafür Geld zusteht, und brauchen nur noch einen passenden Text für Ihren Brief an die Fluggesellschaft.', opts: ['Reise & Mobilität', 'Musterbriefe & Checklisten', 'andere Rubrik'], a: 1 },
        { n: 4, q: 'Ihre Waschmaschine ist acht Monate nach dem Kauf kaputtgegangen. Das Geschäft sagt, Sie müssten die Reparatur selbst bezahlen. Sie möchten nachlesen, ob das stimmt.', opts: ['Geld & Versicherungen', 'Kaufen & Reklamieren', 'andere Rubrik'], a: 1 },
        { n: 5, q: 'Sie betreuen in einem Verein Jugendliche. Sie möchten, dass jemand von der Verbraucherzentrale in den Verein kommt und der ganzen Gruppe erklärt, worauf man beim ersten Handyvertrag achten muss.', opts: ['Telefon & Internet', 'Beratung vor Ort', 'andere Rubrik'], a: 2 },
      ],
    }], { instr: 'Sie lesen eine Seite im Internet. Lesen Sie die Aufgaben 1–5 und die Übersicht. Wo finden Sie etwas Passendes? Wählen Sie a, b oder c.', ru: 'Прочитайте обзор сайта и выберите подходящую рубрику.' }),
    part(2, [{
      html: [
        ad('a', 'Lesepaten gesucht', 'Grundschule am Mühlbach sucht Erwachsene, die mit Erstklässlern lesen üben. Einmal pro Woche, dienstags oder donnerstags 9–11 Uhr. Tel. 0151 555 02 31'),
        ad('b', 'Hausaufgabenhilfe im Jugendtreff Ostend', 'Wir suchen Helfer für Schüler der Klassen 5–8, vor allem für Mathe und Englisch. Mo–Do 15–17 Uhr, ein Nachmittag pro Woche genügt. Tel. 0151 555 02 42'),
        ad('c', 'Einkaufshilfe für ältere Nachbarn', 'Nachbarschaftsverein sucht Freiwillige, die etwa einmal pro Woche für Senioren einkaufen. Wann, bestimmen Sie selbst – auch abends oder samstags. Kein Auto nötig. Tel. 0151 555 02 53'),
        ad('d', 'Fahrer für den Bürgerbus', 'Ehrenamtliche mit Führerschein Kl. B bringen Senioren zum Arzt oder zum Amt. Einsätze nur werktags 8–12 Uhr, Fahrzeug vorhanden. Tel. 0151 555 02 64'),
        ad('e', 'Besuchsdienst im Seniorenheim Am Park', 'Zeit schenken: reden, vorlesen, spazieren gehen oder spielen. Immer dienstags und freitags 10–12 Uhr. Tel. 0151 555 02 75'),
        ad('f', 'Repair-Café Hafenviertel', 'Jeden Samstag 14–17 Uhr. Wir suchen Leute, die Elektrogeräte oder Fahrräder reparieren können und ihr Wissen gern weitergeben. Tel. 0151 555 02 86'),
        ad('g', 'Spielenachmittag im Seniorentreff Lindenhof', 'Karten, Schach, Brettspiele: Jeden Mittwoch 15–17 Uhr. Wir suchen Ehrenamtliche, die mitspielen und unsere Gäste unterhalten. Tel. 0151 555 02 97'),
        ad('h', 'Reparaturtreff im Stadtteilzentrum', 'Jeden Donnerstag 18–20 Uhr reparieren wir gratis Lampen, Radios, Kaffeemaschinen. Helfer mit technischem Beruf oder Hobby willkommen. Tel. 0151 555 03 08'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie studieren Mathematik und wollen später Lehrer werden. Deshalb möchten Sie Erfahrung mit Schulkindern sammeln. Vormittags sind Sie immer an der Universität.', opts: AX, a: 1 },
        { n: 7, q: 'Sie fahren gern Auto und möchten ältere Menschen zu ihren Terminen bringen. Weil Sie von Montag bis Freitag den ganzen Tag arbeiten, können Sie nur am Wochenende helfen.', opts: AX, a: 8 },
        { n: 8, q: 'Sie möchten etwas für alte Menschen in Ihrem Viertel tun. Sie arbeiten aber im Schichtdienst und können deshalb keine festen Zeiten versprechen.', opts: AX, a: 2 },
        { n: 9, q: 'Sie spielen gern Karten und möchten älteren Menschen Gesellschaft leisten. Zeit haben Sie dafür nur am Mittwochnachmittag.', opts: AX, a: 6 },
        { n: 10, q: 'Sie sind Elektriker und möchten in Ihrer Freizeit kostenlos kaputte Geräte für andere in Ordnung bringen. Da Sie samstags oft arbeiten müssen, kommt für Sie nur ein Abend unter der Woche infrage.', opts: AX, a: 7 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Autos zum Teilen: Carsharing kommt ins Hafenviertel</h4><p>Nordhagen. Ab dem 1. Juni stehen im Hafenviertel sechs Autos zum Teilen bereit, vier davon mit Elektroantrieb. Die Stadt stellt dafür an der Werftstraße und am Fischmarkt feste Parkplätze zur Verfügung. Organisiert wird das Angebot vom Verein „Stadtmobil Nordhagen“. Wer ein Auto nutzen möchte, meldet sich einmalig für 30 Euro an und bucht dann per App oder Telefon. Bezahlt wird nach Zeit und gefahrenen Kilometern; Benzin oder Strom sind im Preis enthalten. Eine monatliche Grundgebühr gibt es nur im Tarif für Vielfahrer.</p><p>„Viele Familien hier brauchen nur ein- oder zweimal im Monat ein Auto, zum Beispiel für den Großeinkauf“, sagt Vereinssprecherin Malin Terhorst. „Für sie ist Teilen deutlich billiger als ein eigener Wagen.“ Wenn die Nachfrage groß genug ist, sollen im Herbst zwei weitere Fahrzeuge dazukommen.</p>`,
        items: [
          { n: 11, q: 'Wer nur selten ein Auto braucht, zahlt nach der Anmeldung keinen festen Betrag pro Monat.', opts: RF, a: 0 },
          { n: 12, q: 'Die Zahl der Autos …', opts: ['steigt am 1. Juni von vier auf sechs.', 'wird im Herbst auf jeden Fall erhöht.', 'wächst nur, wenn genug Leute das Angebot nutzen.'], a: 2 },
        ],
      },
      {
        html: `<p>Liebe Versicherte,</p><p>wer etwas für seine Gesundheit tut, wird bei uns belohnt. In unserem Bonusprogramm „Aktiv plus“ sammeln Sie Nachweise, zum Beispiel für die jährliche Kontrolle beim Zahnarzt, für Impfungen, für Vorsorgeuntersuchungen oder für die Mitgliedschaft in einem Sportverein. Jede Maßnahme lassen Sie sich im Bonusheft bestätigen – in der Praxis oder im Verein mit Stempel und Unterschrift.</p><p>Ab drei bestätigten Maßnahmen im Kalenderjahr zahlen wir Ihnen 60 Euro aus. Für jede weitere Maßnahme kommen 15 Euro dazu, höchstens jedoch 120 Euro pro Jahr. Bitte schicken Sie uns Ihr Bonusheft bis spätestens 31. März des folgenden Jahres; Hefte, die später bei uns eingehen, können wir leider nicht mehr berücksichtigen. Die Teilnahme ist kostenlos. Auch Kinder können mitmachen, sie erhalten ein eigenes Heft.</p><p>Ihre Lindenkasse</p>`,
        items: [
          { n: 13, q: 'Wer in einem Jahr nur zwei Maßnahmen nachweisen kann, erhält von der Kasse kein Geld.', opts: RF, a: 0 },
          { n: 14, q: 'Das Bonusheft für das laufende Jahr …', opts: ['muss am 31. Dezember bei der Kasse sein.', 'kann man noch in den ersten Monaten des nächsten Jahres abgeben.', 'gilt für Eltern und Kinder gemeinsam.'], a: 1 },
        ],
      },
      {
        html: `<h4>Stadtbibliothek Nordhagen – Information für unsere Leserinnen und Leser</h4><p>Weil der Lesesaal renoviert wird, bleibt die Hauptstelle am Rathausplatz vom 8. bis 27. Juli geschlossen. In dieser Zeit können Sie dort keine Medien ausleihen oder abholen. Bücher, deren Leihfrist in diesen Wochen endet, verlängern wir automatisch bis zum 3. August; Mahngebühren entstehen Ihnen also nicht. Wer trotzdem etwas abgeben möchte, benutzt den Kasten neben dem Eingang – er wird täglich geleert.</p><p>Die Zweigstelle im Hafenviertel hat wie gewohnt geöffnet, dienstags bis freitags von 13 bis 18 Uhr. Mit Ihrem Leseausweis bekommen Sie auch dort Bücher und Filme, allerdings ist die Auswahl kleiner. E-Books und Hörbücher stehen Ihnen im Internet rund um die Uhr zur Verfügung. Ab Montag, dem 28. Juli, sind wir am Rathausplatz wieder zu den üblichen Zeiten für Sie da.</p><p>Ihr Bibliotheksteam</p>`,
        items: [
          { n: 15, q: 'Während der Renovierung ist es nicht möglich, Bücher zur Hauptstelle zurückzubringen.', opts: RF, a: 1 },
          { n: 16, q: 'Wer zwischen dem 8. und 27. Juli ein gedrucktes Buch ausleihen möchte, …', opts: ['kann das an einem anderen Standort der Bibliothek tun.', 'muss damit bis zum 3. August warten.', 'holt es am Kasten neben dem Eingang ab.'], a: 0 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Die Mietkaution – was Mieter wissen sollten</h4>
<p>Fast jeder Vermieter verlangt beim Einzug eine Kaution. Sie dient als Sicherheit, falls der Mieter die Miete nicht zahlt oder Schäden in der Wohnung hinterlässt. Das Gesetz setzt dabei eine Grenze: Die Kaution darf höchstens drei Monatsmieten betragen, und zwar ohne Nebenkosten. Sie müssen die Summe auch nicht auf einmal überweisen. Mieter dürfen in drei gleichen Monatsraten zahlen; die erste Rate ist zu Beginn des Mietverhältnisses fällig.</p>
<p>Der Vermieter darf das Geld nicht einfach für sich verwenden. Er muss es getrennt von seinem eigenen Vermögen anlegen, meist auf einem besonderen Sparkonto. Die Zinsen gehören dem Mieter und werden am Ende zusammen mit der Kaution ausgezahlt.</p>
<p>Nach dem Auszug bekommen Sie Ihr Geld allerdings nicht sofort zurück. Der Vermieter darf zunächst prüfen, ob er noch Forderungen hat. In der Regel gelten dafür drei bis sechs Monate als angemessen. Steht noch eine Nebenkostenabrechnung aus, darf er einen Teil der Kaution auch länger behalten.</p>
<p>Übrigens: Es ist nicht erlaubt, in den letzten Monaten einfach keine Miete mehr zu überweisen, weil man ja „noch die Kaution hat“. Ein Übergabeprotokoll mit Fotos hilft, späteren Streit über den Zustand der Wohnung zu vermeiden.</p>`,
      items: [
        { n: 17, q: 'Wer eine Wohnung mietet, kann die Kaution in mehreren Teilen bezahlen.', opts: RF, a: 0 },
        { n: 18, q: 'Was das Kautionskonto an Zinsen bringt, darf der Vermieter für sich behalten.', opts: RF, a: 1 },
        { n: 19, q: 'Es kann ein halbes Jahr dauern, bis ein Mieter nach dem Auszug seine Kaution zurückerhält.', opts: RF, a: 0 },
      ],
    }]),
    part(5, [{
      html: `<p><b>Bewerbung als Verkäuferin in Teilzeit</b></p>
<p>Sehr geehrte Frau Albers,</p>
<p>in der Zeitung habe ich gelesen, dass Sie für Ihre Bäckerei in der Werftstraße eine Verkäuferin für 20 Stunden pro Woche suchen. Hiermit bewerbe ich mich ${gap(20)} diese Stelle.</p>
<p>In meinem Heimatland habe ich fünf Jahre lang in einem Lebensmittelgeschäft gearbeitet. Seit ${gap(21)} Umzug nach Deutschland vor drei Jahren lerne ich Deutsch und habe im Mai die B1-Prüfung bestanden. ${gap(22)} ich keine Ausbildung als Verkäuferin habe, kenne ich die Arbeit an der Kasse und im Verkauf gut. Zurzeit helfe ich an zwei Tagen pro Woche in einem Café aus. Ich arbeite sorgfältig und freundlich, und meine Chefin kann sich immer ${gap(23)} mich verlassen.</p>
<p>Da meine beiden Kinder bis 13 Uhr im Kindergarten sind, könnte ich jeden Vormittag arbeiten, nach Absprache auch samstags. Über eine Einladung zu einem persönlichen Gespräch ${gap(24)} ich mich sehr freuen. ${gap(25)} Sie vorher Fragen haben, erreichen Sie mich am besten nachmittags unter 0151 555 02 18.</p>
<p>Mit freundlichen Grüßen<br>Daria Kovalenko</p>`,
      items: [
        { n: 20, q: '', opts: ['an', 'um', 'über'], a: 1 },
        { n: 21, q: '', opts: ['meinem', 'meinen', 'meines'], a: 0 },
        { n: 22, q: '', opts: ['Trotzdem', 'Deshalb', 'Obwohl'], a: 2 },
        { n: 23, q: '', opts: ['auf', 'an', 'für'], a: 0 },
        { n: 24, q: '', opts: ['würde', 'hätte', 'wäre'], a: 0 },
        { n: 25, q: '', opts: ['Ob', 'Falls', 'Damit'], a: 1 },
      ],
    }], { gaps: true }),
  ],
};
