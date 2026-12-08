import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v46', title: 'Variante 6', about: 'Handwerkskammer · Minijobs und Ferienjobs · Hoffest, Warnstreik im öffentlichen Dienst, Zählerablesung · Überstunden · Bitte um ein Arbeitszeugnis',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>hwk-nordhagen.example – Handwerkskammer Nordhagen</h3>
<p><b>Ausbildung</b> Berufe von A bis Z · freie Lehrstellen · Probewochen für Erwachsene · Hilfe bei Problemen im Betrieb</p>
<p><b>Praktikum & Schule</b> Praktikumsbörse (nur für Schülerinnen und Schüler ab Klasse 8) · Werkstatt-Tage für Schulklassen</p>
<p><b>Weiterbildung & Meister</b> Meisterkurse in Vollzeit oder neben dem Beruf · Fachkurse · Förderung und Finanzierung</p>
<p><b>Prüfungen</b> Termine der Gesellenprüfung · Anmeldung · Ergebnisse</p>
<p><b>Anerkennung</b> Berufsabschlüsse aus dem Ausland prüfen lassen · Beratung mit Termin · Kosten</p>
<p><b>Betrieb gründen</b> Schritte in die Selbstständigkeit · Eintragung bei der Kammer · Gründerseminare</p>
<p><b>Für Betriebe</b> Betriebsberatung und Rechtsauskunft (nur für Mitgliedsbetriebe) · Fachkräfte finden</p>
<p><b>Handwerker finden</b> Betriebssuche nach Ort und Beruf · Notdienste</p>
<p><b>Kundenservice</b> Schlichtung bei Streit mit einem Betrieb · Liste der Sachverständigen</p>
<p><b>Über uns</b> Kontakt · Öffnungszeiten · Anfahrt</p></div>`,
      items: [
        { n: 1, q: 'Sie haben in Ihrem Heimatland den Beruf Elektriker gelernt und dort auch Ihr Zeugnis bekommen. Jetzt möchten Sie wissen, ob Sie damit in Deutschland in Ihrem Beruf arbeiten dürfen.', opts: ['Ausbildung', 'Anerkennung', 'andere Rubrik'], a: 1 },
        { n: 2, q: 'Sie sind 35 Jahre alt und überlegen, Bäcker zu werden. Bevor Sie sich entscheiden, möchten Sie zwei Wochen lang in einer Bäckerei mitarbeiten, um den Beruf kennenzulernen.', opts: ['Praktikum & Schule', 'Ausbildung', 'andere Rubrik'], a: 1 },
        { n: 3, q: 'Ein Maler hat Ihre Wohnung gestrichen, aber schlecht gearbeitet, und er will die Fehler nicht korrigieren. Sie suchen eine neutrale Stelle, die zwischen Ihnen und der Firma vermittelt.', opts: ['Handwerker finden', 'Für Betriebe', 'andere Rubrik'], a: 2 },
        { n: 4, q: 'Sie sind gelernte Schneiderin und waren bisher angestellt. Nun möchten Sie eine eigene Änderungsschneiderei eröffnen und wollen wissen, was Sie dafür tun müssen.', opts: ['Für Betriebe', 'Weiterbildung & Meister', 'andere Rubrik'], a: 2 },
        { n: 5, q: 'Sie arbeiten als Geselle in einer Autowerkstatt. Sie möchten einen höheren Abschluss machen, aber Ihre Stelle behalten und deshalb abends und am Wochenende lernen.', opts: ['Weiterbildung & Meister', 'Ausbildung', 'andere Rubrik'], a: 0 },
      ],
    }], { instr: 'Sie lesen eine Seite im Internet. Lesen Sie die Aufgaben 1–5 und die Übersicht. Wo finden Sie etwas Passendes? Wählen Sie a, b oder c.', ru: 'Прочитайте обзор сайта и выберите подходящую рубрику.' }),
    part(2, [{
      html: [
        ad('a', 'Prospekte austragen', 'Wir suchen zuverlässige Schüler ab 13 J., die jeden Samstag tagsüber im eigenen Wohnviertel Prospekte verteilen (ca. 2 Std.). Tel. 0151 555 03 21'),
        ad('b', 'Ferienjob im Getränkelager', 'Juli/August, Vollzeit: Mo–Fr 6–14 Uhr. Mindestalter 18 J., mind. 3 Wochen am Stück. 14 €/Std. Getränke Hollmann, Tel. 0151 555 03 32'),
        ad('c', 'Eiscafé Venezia sucht Aushilfen', 'Für die ganze Saison (Mai–Sept.): Sa, So und feiertags 13–19 Uhr. Ab 16 J., Erfahrung nicht nötig. Tel. 0151 555 03 43'),
        ad('d', 'Ferienjob in der Gärtnerei', 'In den Sommerferien, Mo–Fr 7–12 Uhr. Ab 16 J., mindestens 3 Wochen. Gärtnerei Sandkamp, Tel. 0151 555 03 54'),
        ad('e', 'Minijob: Reinigung einer Arztpraxis', 'Dauerhaft, Mo, Mi und Fr jeweils 18.30–20.30 Uhr. Zuverlässigkeit wichtig, Erfahrung von Vorteil. Tel. 0151 555 03 65'),
        ad('f', 'Babysitter/in gesucht', 'Für zwei Kinder (3 und 6 J.), dienstags und donnerstags 15–18 Uhr. Ab 16 J., gern mit Erfahrung. Fam. Reuter, Tel. 0151 555 03 76'),
        ad('g', 'Kurierfahrer/in auf Minijob-Basis', 'Fr und Sa 17–21 Uhr, Lieferung von Medikamenten. Eigener Pkw erforderlich, wir zahlen Kilometergeld. Tel. 0151 555 03 87'),
        ad('h', 'Pizzeria Bella Luna sucht Fahrer/in', 'Fr–So 17–22 Uhr, mind. zwei Abende pro Woche. Führerschein Kl. B nötig, Lieferwagen wird gestellt. Tel. 0151 555 03 98'),
      ].join(''),
      items: [
        { n: 6, q: 'Ihre Tochter ist 14 Jahre alt und möchte etwas Geld verdienen. Unter der Woche hat sie wegen Schule und Sportverein keine Zeit, sie kann nur am Wochenende arbeiten.', opts: AX, a: 0 },
        { n: 7, q: 'Ihr Sohn ist 19 und studiert. Im August möchte er vier Wochen lang arbeiten. Er sucht eine Stelle mit voller Stundenzahl, weil er Geld für den Führerschein braucht.', opts: AX, a: 1 },
        { n: 8, q: 'Sie arbeiten tagsüber in einem Büro und suchen für längere Zeit eine zusätzliche Arbeit am Abend. Am Samstag und Sonntag wollen Sie aber freihaben.', opts: AX, a: 4 },
        { n: 9, q: 'Sie sind 17 Jahre alt und möchten in den ersten beiden Wochen der Sommerferien von Montag bis Freitag arbeiten. Danach verreisen Sie mit Ihrer Familie.', opts: AX, a: 8 },
        { n: 10, q: 'Sie haben einen Führerschein und möchten am Freitag- und Samstagabend als Fahrer etwas dazuverdienen. Ein eigenes Auto besitzen Sie nicht.', opts: AX, a: 7 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<p>Liebe Nachbarinnen und Nachbarn,</p><p>auch in diesem Jahr möchten wir wieder zusammen feiern: Unser Hoffest findet am Samstag, dem 14. September, ab 15 Uhr im Innenhof der Gerberstraße 7–11 statt. Sollte es regnen, ziehen wir in die Tiefgarage um – abgesagt wird also nicht. Für Getränke und Grillkohle sorgt die Hausgemeinschaft; das Geld dafür nehmen wir aus der Gemeinschaftskasse. Alles andere bringen wir selbst mit: Bitte tragen Sie bis zum 8. September in die Liste im Hausflur von Nr. 9 ein, ob Sie einen Salat, einen Kuchen oder etwas zum Grillen beisteuern.</p><p>Teller und Besteck bringt jeder für sich mit, damit wenig Müll entsteht. Für den Aufbau der Tische um 13 Uhr suchen wir noch vier Helfer – sprechen Sie uns einfach an. Um 22 Uhr schalten wir die Musik aus, damit auch die Nachbarn in der Umgebung ihre Ruhe haben.</p><p>Ihr Festkomitee<br>Ilka Brandner und Tomasz Wrona</p>`,
        items: [
          { n: 11, q: 'Das Fest wird auch bei schlechtem Wetter gefeiert.', opts: RF, a: 0 },
          { n: 12, q: 'Die Bewohner sollen …', opts: ['vorher aufschreiben, welches Essen sie zum Fest mitbringen.', 'für die Getränke etwas in die Gemeinschaftskasse zahlen.', 'das Geschirr gemeinsam aus der Tiefgarage holen.'], a: 0 },
        ],
      },
      {
        html: `<h4>Warnstreik: Städtische Kitas und Bürgerämter am Dienstag geschlossen</h4><p>Nordhagen. Die Gewerkschaft hat die Beschäftigten der Stadt für kommenden Dienstag zu einem eintägigen Warnstreik aufgerufen. Betroffen sind vor allem die 23 städtischen Kindertagesstätten, die Bürgerämter und die Müllabfuhr. Nach Angaben der Stadt bleiben die meisten Kitas ganz geschlossen. Nur in vier Einrichtungen gibt es eine Notbetreuung für Kinder, deren Eltern beide arbeiten müssen und keine andere Lösung finden; dafür müssen sich die Eltern bis Montagmittag bei der Kita-Leitung anmelden.</p><p>Termine im Bürgeramt fallen aus. Sie werden nicht automatisch verschoben, sondern müssen von den Bürgern neu gebucht werden. Mülltonnen, die am Dienstag stehen bleiben, werden am Samstag geleert. Kitas von Kirchen und Vereinen sind vom Streik nicht betroffen. Die Gewerkschaft verlangt sieben Prozent mehr Lohn; die nächste Verhandlung findet in zwei Wochen statt.</p>`,
        items: [
          { n: 13, q: 'Wer für Dienstag einen Termin im Bürgeramt hatte, muss sich selbst um einen neuen kümmern.', opts: RF, a: 0 },
          { n: 14, q: 'Die Notbetreuung …', opts: ['wird in allen 23 städtischen Kitas angeboten.', 'kann man am Dienstag ohne Anmeldung nutzen.', 'ist für Familien gedacht, die ihr Kind nicht anders unterbringen können.'], a: 2 },
        ],
      },
      {
        html: `<p>Sehr geehrter Herr Okafor,</p><p>einmal im Jahr lesen wir die Strom- und Wasserzähler unserer Kunden ab. In Ihr Haus kommt unser Mitarbeiter am Donnerstag, dem 21. November, zwischen 8 und 12 Uhr. Er trägt einen Dienstausweis, den er Ihnen gern zeigt. Bitte sorgen Sie dafür, dass die Zähler gut zu erreichen sind.</p><p>Falls Sie an diesem Vormittag nicht zu Hause sind, brauchen Sie keinen neuen Termin zu vereinbaren. Sie können die Zählerstände selbst ablesen und uns bis zum 28. November mitteilen – über unser Kundenportal im Internet oder mit der beiliegenden Karte, die Sie kostenlos zurückschicken. Erhalten wir bis dahin keine Zahlen, schätzen wir Ihren Verbrauch auf der Grundlage des Vorjahres. Bitte beachten Sie außerdem: Unsere Mitarbeiter verlangen an der Wohnungstür niemals Geld.</p><p>Mit freundlichen Grüßen<br>Stadtwerke Nordhagen, Kundenservice</p>`,
        items: [
          { n: 15, q: 'Herr Okafor muss am 21. November zu Hause sein, weil die Zähler nur von einem Mitarbeiter abgelesen werden dürfen.', opts: RF, a: 1 },
          { n: 16, q: 'Wenn die Stadtwerke bis zum 28. November keinen Zählerstand bekommen, …', opts: ['schicken sie den Mitarbeiter ein zweites Mal.', 'berechnen sie den Verbrauch nach den Zahlen des letzten Jahres.', 'muss der Kunde an der Tür eine Gebühr bezahlen.'], a: 1 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Überstunden – was gilt?</h4>
<p>Wenn viel zu tun ist, bleiben viele Beschäftigte länger im Betrieb. Doch nicht jede zusätzliche Stunde ist automatisch eine Überstunde, die bezahlt werden muss. Entscheidend ist, dass der Arbeitgeber die Mehrarbeit angeordnet oder zumindest gewusst und akzeptiert hat. Wer freiwillig länger bleibt, ohne dass der Chef davon weiß, hat später oft Schwierigkeiten, dafür Geld zu bekommen.</p>
<p>Ob Sie überhaupt Überstunden machen müssen, steht in der Regel im Arbeitsvertrag oder im Tarifvertrag. Gibt es dort keine Regelung, darf der Arbeitgeber Mehrarbeit normalerweise nur in echten Notfällen verlangen. Außerdem setzt das Arbeitszeitgesetz eine Grenze: Mehr als zehn Stunden an einem Tag sind grundsätzlich nicht erlaubt.</p>
<p>Überstunden werden entweder bezahlt oder durch Freizeit ausgeglichen – was gilt, regelt meist ebenfalls der Vertrag. Einen Zuschlag, also mehr Geld als für eine normale Stunde, schreibt das Gesetz dagegen nicht vor; ihn gibt es nur, wenn er vereinbart wurde.</p>
<p>Unser Tipp: Schreiben Sie jeden Tag auf, wann Sie angefangen und aufgehört haben, und lassen Sie die Liste möglichst vom Vorgesetzten unterschreiben. Im Streitfall müssen nämlich in der Regel Sie beweisen, dass Sie die Stunden wirklich geleistet haben.</p>`,
      items: [
        { n: 17, q: 'Für längere Arbeitszeiten, von denen der Arbeitgeber nichts wusste, bekommt man möglicherweise kein Geld.', opts: RF, a: 0 },
        { n: 18, q: 'Nach dem Gesetz muss jede Überstunde besser bezahlt werden als die normale Arbeitszeit.', opts: RF, a: 1 },
        { n: 19, q: 'Gibt es Streit um Überstunden, muss meist der Arbeitnehmer zeigen können, dass er länger gearbeitet hat.', opts: RF, a: 0 },
      ],
    }]),
    part(5, [{
      html: `<p><b>Bitte um ein Arbeitszeugnis</b></p>
<p>Sehr geehrter Herr Lindqvist,</p>
<p>wie Sie wissen, habe ich meine Stelle zum 31. März gekündigt, ${gap(20)} ich mit meiner Familie nach Süddeutschland ziehe. Ich möchte mich schon heute ${gap(21)} die gute Zusammenarbeit in den vergangenen vier Jahren bedanken. Die Arbeit in Ihrem Team hat mir immer Freude gemacht.</p>
<p>Für meine Bewerbungen am neuen Wohnort brauche ich einen Nachweis über meine Tätigkeit. Deshalb bitte ich Sie ${gap(22)} ein qualifiziertes Arbeitszeugnis. Es wäre schön, wenn darin nicht nur meine Aufgaben im Lager, sondern auch meine Mitarbeit bei ${gap(23)} Einarbeitung neuer Kollegen genannt würden.</p>
<p>${gap(24)} ich mich bereits im Februar bei mehreren Firmen vorstellen möchte, wäre ich Ihnen sehr dankbar, wenn ich das Zeugnis bis Ende Januar bekommen ${gap(25)}. Sollte das nicht möglich sein, geben Sie mir bitte kurz Bescheid. Gern komme ich auch persönlich im Personalbüro vorbei, um das Dokument abzuholen.</p>
<p>Vielen Dank für Ihre Mühe.</p>
<p>Mit freundlichen Grüßen<br>Emre Aydemir</p>`,
      items: [
        { n: 20, q: '', opts: ['deshalb', 'weil', 'trotzdem'], a: 1 },
        { n: 21, q: '', opts: ['über', 'für', 'an'], a: 1 },
        { n: 22, q: '', opts: ['für', 'nach', 'um'], a: 2 },
        { n: 23, q: '', opts: ['die', 'den', 'der'], a: 2 },
        { n: 24, q: '', opts: ['Da', 'Denn', 'Deshalb'], a: 0 },
        { n: 25, q: '', opts: ['konnte', 'könnte', 'gekonnt'], a: 1 },
      ],
    }], { gaps: true }),
  ],
};
