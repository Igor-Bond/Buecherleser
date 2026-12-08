import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v65', title: 'Variante 5', about: 'Wohnungsgenossenschaft · Kinderbetreuung und Nachhilfe · Betriebsrat, Feuerwerksverbot, Stromabrechnung · Lärm im Mietshaus · Anfrage an eine Sprachschule',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>wg-lindenhof.example – Wohnungsgenossenschaft Lindenhof eG</h3>
<p><b>Wohnungsangebote</b> Freie Wohnungen · Besichtigungstermine · Bewerbung um eine freie Wohnung</p>
<p><b>Mitglied werden</b> Aufnahmeantrag · Höhe der Geschäftsanteile und Eintrittsgeld · Warteliste für Neumitglieder</p>
<p><b>Mitgliederservice</b> (nur mit Login) Adress- und Kontoänderung · Bescheinigungen · Wohnungstausch unter Mitgliedern · Untervermietung beantragen</p>
<p><b>Reparaturen & Schäden</b> Schadensmeldung online · Handwerkertermine vereinbaren · Stand Ihrer Meldung</p>
<p><b>Notdienst</b> Rund um die Uhr bei Rohrbruch, Heizungsausfall, Stromausfall im ganzen Haus, stecken gebliebenem Aufzug – nicht für ausgesperrte Mieter (siehe „Rund ums Wohnen“)</p>
<p><b>Miete & Betriebskosten</b> Nebenkostenabrechnung · Mietbescheinigung · Ratenzahlung · Lastschrift</p>
<p><b>Rund ums Wohnen</b> Hausordnung · Mülltrennung · Tierhaltung · Schlüssel nachbestellen, Schlüsseldienste in Ihrer Nähe · Richtig heizen und lüften</p>
<p><b>Gemeinschaft & Nachbarschaft</b> Gästewohnung buchen · Gemeinschaftsraum mieten · Nachbarschaftstreff · Hoffeste</p>
<p><b>Kündigung & Auszug</b> Kündigungsfristen · Wohnungsübergabe · Rückzahlung der Geschäftsanteile · Nachmieter</p>
<p><b>Über uns</b> Vorstand · Geschäftsbericht · Stellenangebote · Sprechzeiten</p></div>`,
      items: [
        { n: 1, q: 'Seit gestern tropft in Ihrem Bad der Wasserhahn. Es ist nicht dringend, aber Sie möchten, dass in den nächsten Tagen jemand vorbeikommt und ihn in Ordnung bringt.', opts: ['Reparaturen & Schäden', 'Notdienst', 'andere Rubrik'], a: 0 },
        { n: 2, q: 'Ihre Schwester besucht Sie über Weihnachten für eine Woche. Bei Ihnen ist es zu eng, deshalb möchten Sie für sie eine Unterkunft in Ihrer Wohnanlage reservieren.', opts: ['Gemeinschaft & Nachbarschaft', 'Wohnungsangebote', 'andere Rubrik'], a: 0 },
        { n: 3, q: 'Es ist Samstagnacht. Sie haben die Wohnungstür hinter sich zugezogen, und der Schlüssel liegt drinnen. Sie suchen jemanden, der Ihnen die Tür öffnet.', opts: ['Notdienst', 'Rund ums Wohnen', 'andere Rubrik'], a: 1 },
        { n: 4, q: 'Sie wohnen seit zehn Jahren bei der Genossenschaft, und seit dem Auszug Ihrer Kinder haben Sie zu viel Platz. Eine Nachbarin mit drei Kindern würde gern ihre kleinere Wohnung gegen Ihre eintauschen.', opts: ['Wohnungsangebote', 'Mitgliederservice', 'andere Rubrik'], a: 1 },
        { n: 5, q: 'Sie ziehen in drei Monaten in eine andere Stadt und möchten wissen, wann Sie das Geld wiederbekommen, das Sie beim Eintritt in die Genossenschaft eingezahlt haben.', opts: ['Mitglied werden', 'Miete & Betriebskosten', 'andere Rubrik'], a: 2 },
      ],
    }], { instr: 'Sie lesen eine Seite im Internet. Lesen Sie die Aufgaben 1–5 und die Übersicht. Wo finden Sie etwas Passendes? Wählen Sie a, b oder c.', ru: 'Прочитайте обзор сайта и выберите подходящую рубрику.' }),
    part(2, [{
      html: [
        ad('a', 'Nachhilfe Mathe und Physik', 'Student (Lehramt) unterrichtet Schüler der Kl. 5–10. Nur Einzelunterricht, bei Ihnen zu Hause, auch am Wochenende. 18 €/45 Min. Tel. 0151 555 02 11'),
        ad('b', 'Lernstudio Kompass', 'Mathe, Deutsch, Englisch für Kl. 1–6. Einzeln oder in Gruppen bis 4 Kinder, Mo–Fr 14–18 Uhr. Unterricht nur in unseren Räumen, keine Hausbesuche. Ab 12 €/Std. Tel. 0151 555 02 24'),
        ad('c', 'Tagesmutter hat Plätze frei', 'Liebevolle Betreuung für Kinder von 1 bis 3 J. in kleiner Gruppe, Mo–Fr 7–15 Uhr. Zwei Plätze ab sofort. Tel. 0151 555 02 37'),
        ad('d', 'Babysitterin (19 J.)', 'Passe bei Ihnen zu Hause auf Kinder ab 3 Jahren auf – abends und auch über Nacht, nicht tagsüber. 11 €/Std. Tel. 0151 555 02 45'),
        ad('e', 'Mathematik für die Oberstufe', 'Lehrer im Ruhestand gibt Einzelunterricht für Kl. 8–13, auch Abiturvorbereitung. Bei mir zu Hause, Mo–Sa nach Absprache. 25 €/Std. Tel. 0151 555 02 52'),
        ad('f', 'Kindertagespflege „Spatzennest“', 'Zwei Tagesmütter betreuen Kinder von 6 Monaten bis 3 J., Mo–Fr 6.30–17 Uhr. Plätze ab sofort frei. Tel. 0151 555 02 68'),
        ad('g', 'Hausaufgabenhilfe mit Mittagstisch', 'Für Grundschüler: Wir holen Ihr Kind von der Schule ab, warmes Essen, Hausaufgaben, Spielen. Mo–Fr bis 16.30 Uhr. 150 €/Monat. Tel. 0151 555 02 73'),
        ad('h', 'Erfahrene Kinderfrau', 'Gelernte Erzieherin betreut Babys ab 3 Monaten und Kinder in Ihrer Wohnung: abends, nachts und am Wochenende, nicht werktags tagsüber. 14 €/Std. Tel. 0151 555 02 89'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie fangen am nächsten Montag eine neue Stelle an und arbeiten von Montag bis Freitag jeweils bis 16 Uhr. Für Ihren einjährigen Sohn brauchen Sie sofort eine Betreuung für die ganze Arbeitszeit.', opts: AX, a: 5 },
        { n: 7, q: 'Ihre Tochter besucht die 11. Klasse und kommt in Mathematik nicht mehr mit. Sie möchte allein mit einer Lehrkraft lernen, hat aber wegen des Sportvereins von Montag bis Freitag keine Zeit.', opts: AX, a: 4 },
        { n: 8, q: 'Ihr Sohn geht in die 3. Klasse und braucht Hilfe in Deutsch. Sie können ihn nachmittags nirgendwohin bringen, deshalb soll die Lehrkraft zu Ihnen in die Wohnung kommen.', opts: AX, a: 8 },
        { n: 9, q: 'Sie und Ihr Mann haben beide einmal im Monat Nachtschicht. Für diese Nächte suchen Sie jemanden, der bei Ihnen zu Hause bei Ihrer vier Monate alten Tochter bleibt.', opts: AX, a: 7 },
        { n: 10, q: 'Ihre Tochter kommt nach den Ferien in die 2. Klasse. Da Sie bis 15 Uhr arbeiten, soll jemand das Kind nach dem Unterricht abholen, ihm etwas Warmes zu essen geben und es bis zu Ihrer Rückkehr betreuen.', opts: AX, a: 6 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Der Betriebsrat informiert</h4><p>Liebe Kolleginnen und Kollegen,</p><p>die nächste Betriebsversammlung findet am Mittwoch, dem 12. November, um 13.30 Uhr in der Kantine statt. Die Teilnahme zählt als Arbeitszeit; wer an diesem Tag in der Spätschicht eingeteilt ist und deshalb früher kommen muss, bekommt die zusätzliche Zeit gutgeschrieben. Für Kolleginnen und Kollegen der Nachtschicht gilt dies nur, wenn sie ihre Teilnahme bis Freitag, den 7. November, bei ihrem Schichtleiter anmelden.</p><p>Wichtigstes Thema ist der Vorschlag der Geschäftsleitung, ab Januar an zwei Samstagen im Monat zu arbeiten. Der Betriebsrat hat diesem Vorschlag bisher nicht zugestimmt, weil als Ausgleich nur freie Tage, aber keine Zuschläge vorgesehen sind. Bevor wir weiterverhandeln, wollen wir Ihre Meinung hören. Wer nicht kommen kann, hat die Möglichkeit, uns bis zum 10. November ein paar Zeilen in den Briefkasten neben dem Pförtner zu werfen – gern auch ohne Namen.</p><p>Ihr Betriebsrat</p>`,
        items: [
          { n: 11, q: 'Ein Mitarbeiter der Nachtschicht, der sich erst am 10. November bei seinem Schichtleiter anmeldet, bekommt die Zeit der Versammlung nicht gutgeschrieben.', opts: RF, a: 0 },
          { n: 12, q: 'Der Betriebsrat …', opts: ['hat die Arbeit an Samstagen bereits endgültig abgelehnt.', 'verlangt, dass die Samstagsarbeit mit freien Tagen ausgeglichen wird.', 'ist mit der geplanten Form des Ausgleichs nicht einverstanden.'], a: 2 },
        ],
      },
      {
        html: `<h4>Altstadt bleibt an Silvester ohne Böller</h4><p>Marbeck. Der Stadtrat hat am Dienstagabend beschlossen, dass in der gesamten Altstadt in der Silvesternacht kein Feuerwerk mehr gezündet werden darf. Das Verbot gilt vom 31. Dezember, 18 Uhr, bis zum 1. Januar, 6 Uhr, und betrifft Raketen ebenso wie Böller. Wunderkerzen und Tischfeuerwerk bleiben erlaubt. Anlass waren zwei Brände im vergangenen Jahr, bei denen das Dach eines Fachwerkhauses schwer beschädigt wurde. In den übrigen Stadtteilen ändert sich nichts: Dort ist Feuerwerk wie bisher nur in unmittelbarer Nähe von Kirchen, Krankenhäusern, Kinder- und Altenheimen untersagt.</p><p>Wer gegen das neue Verbot verstößt, muss mit einem Bußgeld von mindestens 100 Euro rechnen. Bürgermeisterin Tessa Wolbring räumte allerdings ein, dass das Ordnungsamt nicht in jeder Gasse kontrollieren könne; sie setze deshalb vor allem auf die Einsicht der Bürger. Als Ersatz veranstaltet die Stadt um Mitternacht eine Lichtshow am Flussufer, die kostenlos besucht werden kann.</p>`,
        items: [
          { n: 13, q: 'Ein Kind darf am Silvesterabend um 20 Uhr auf dem Marktplatz in der Altstadt eine Wunderkerze anzünden.', opts: RF, a: 0 },
          { n: 14, q: 'Die Bürgermeisterin …', opts: ['hofft, dass sich die Menschen von selbst an die neue Regel halten.', 'verspricht, dass das Ordnungsamt alle Gassen überwachen wird.', 'möchte Raketen und Böller bald in ganz Marbeck verbieten.'], a: 0 },
        ],
      },
      {
        html: `<p>Sehr geehrter Herr Okafor,</p><p>anbei erhalten Sie Ihre Jahresabrechnung für Strom. Im Abrechnungszeitraum haben Sie weniger verbraucht als im Vorjahr: Mit Ihren zwölf monatlichen Abschlägen haben Sie insgesamt 1.020 Euro gezahlt, tatsächlich angefallen sind jedoch nur 936 Euro. Das Guthaben von 84 Euro überweisen wir Ihnen innerhalb der nächsten 14 Tage auf Ihr Konto, sofern Sie uns nicht mitteilen, dass es mit den kommenden Abschlägen verrechnet werden soll.</p><p>Da unsere Preise zum 1. März steigen, haben wir Ihren Abschlag trotz des geringeren Verbrauchs nicht gesenkt, sondern bei 85 Euro belassen. Sollten Sie einen anderen Betrag wünschen, können Sie ihn im Kundenportal selbst anpassen – allerdings um höchstens 20 Prozent nach oben oder unten.</p><p>Bitte prüfen Sie außerdem den angegebenen Zählerstand. Einwände gegen die Abrechnung können Sie innerhalb von sechs Wochen nach Erhalt dieses Schreibens erheben; die Abschläge sind in dieser Zeit unverändert weiterzuzahlen.</p><p>Mit freundlichen Grüßen<br>Stadtwerke Marbeck, Kundenservice</p>`,
        items: [
          { n: 15, q: 'Herr Okafor muss sich bei den Stadtwerken melden, damit ihm die 84 Euro ausgezahlt werden.', opts: RF, a: 1 },
          { n: 16, q: 'Herr Okafor möchte künftig jeden Monat weniger zahlen. Im Kundenportal kann er seinen Abschlag …', opts: ['auf jeden beliebigen Betrag senken.', 'auf nicht weniger als 68 Euro senken.', 'erst nach Ablauf von sechs Wochen ändern.'], a: 1 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Wie laut darf es im Mietshaus sein?</h4>
<p>Wo viele Menschen unter einem Dach wohnen, gibt es Geräusche – und nicht selten Streit darüber. Grundsätzlich gilt zwischen 22 und 6 Uhr die Nachtruhe: In dieser Zeit sollen Fernseher, Musik und Gespräche außerhalb der eigenen Wohnung kaum zu hören sein. Eine gesetzliche Mittagsruhe gibt es dagegen in den meisten Bundesländern nicht. Sie ist nur dann einzuhalten, wenn sie in der Hausordnung steht, häufig von 13 bis 15 Uhr.</p>
<p>Der verbreitete Glaube, einmal im Monat oder am Geburtstag dürfe man laut feiern, ist ein Irrtum. Auch dann muss es ab 22 Uhr leise sein, es sei denn, alle betroffenen Nachbarn sind einverstanden. Geräusche des normalen Wohnens müssen Nachbarn hingegen auch nachts hinnehmen. Wer spät von der Arbeit kommt, darf also duschen, sollte sich dabei aber kurzfassen – Gerichte halten meist etwa eine halbe Stunde für zumutbar.</p>
<p>Musizieren kann der Vermieter nicht vollständig verbieten. In der Regel sind zwei bis drei Stunden täglich erlaubt, allerdings nur außerhalb der Ruhezeiten. Kinderlärm gilt rechtlich nicht als Störung: Weinen, Lachen und Spielen sind hinzunehmen. Das heißt aber nicht, dass Eltern gar nichts tun müssen; Fußballspielen im Wohnzimmer oder Springen vom Sofa am späten Abend brauchen Nachbarn nicht zu dulden.</p>
<p>Fühlen Sie sich gestört, sprechen Sie zuerst mit den Nachbarn. Hilft das nicht, notieren Sie etwa zwei Wochen lang Datum, Uhrzeit und Art des Lärms und informieren Sie den Vermieter. Die Miete sollten Sie erst kürzen, nachdem Sie ihm die Störung gemeldet haben – und auch dann nur in angemessener Höhe.</p>`,
      items: [
        { n: 17, q: 'Enthält die Hausordnung keine Regel zur Mittagsruhe, muss man in den meisten Bundesländern zwischen 13 und 15 Uhr nicht besonders leise sein.', opts: RF, a: 0 },
        { n: 18, q: 'Wer seinen 40. Geburtstag feiert, darf ausnahmsweise bis Mitternacht laute Musik spielen, auch wenn ein Nachbar etwas dagegen hat.', opts: RF, a: 1 },
        { n: 19, q: 'Weil Kinderlärm nicht als Störung gilt, müssen Nachbarn es auch akzeptieren, wenn Kinder spätabends in der Wohnung von den Möbeln springen.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrte Damen und Herren,</p>
<p>auf Ihrer Internetseite habe ich gelesen, dass bei Ihnen im Februar ein neuer Abendkurs auf dem Niveau B1 beginnt. Ich würde mich gern anmelden, habe vorher aber noch einige Fragen.</p>
<p>${gap(20)} meiner Arbeit im Schichtdienst kann ich leider nicht jede Woche an beiden Kurstagen teilnehmen. Deshalb möchte ich gern wissen, ${gap(21)} es möglich ist, versäumte Stunden in einem anderen Kurs nachzuholen. Außerdem interessiere ich mich ${gap(22)}, wie groß die Gruppen sind. Im letzten Jahr habe ich nämlich schon einen Kurs an einer anderen Schule besucht, in dem wir über zwanzig Personen waren. Wenn die Gruppe kleiner gewesen ${gap(23)}, hätte ich sicher mehr gesprochen und schnellere Fortschritte gemacht.</p>
<p>Am Ende des Kurses möchte ich den „Deutsch-Test für Zuwanderer“ ablegen. Könnten Sie mir bitte mitteilen, wann der nächste Prüfungstermin ist und ob die Prüfungsgebühr im Kurspreis enthalten ist? Bitte schicken Sie mir auch Ihr ${gap(24)} Kursprogramm mit allen Preisen zu.</p>
<p>Eine letzte Frage: Eine Bekannte hat mir erzählt, dass neue Teilnehmer bei Ihnen eine kostenlose Probestunde in ${gap(25)} nehmen können. Gilt das noch? Falls ja, würde ich gern in der kommenden Woche vorbeikommen.</p>
<p>Für Ihre Antwort danke ich Ihnen im Voraus.</p>
<p>Mit freundlichen Grüßen<br>Dilara Yenigün</p>`,
      items: [
        { n: 20, q: '', opts: ['Trotz', 'Wegen', 'Weil'], a: 1 },
        { n: 21, q: '', opts: ['dass', 'wenn', 'ob'], a: 2 },
        { n: 22, q: '', opts: ['dafür', 'darüber', 'daran'], a: 0 },
        { n: 23, q: '', opts: ['hätte', 'wäre', 'würde'], a: 1 },
        { n: 24, q: '', opts: ['aktuelles', 'aktuelle', 'aktuellen'], a: 0 },
        { n: 25, q: '', opts: ['Auftrag', 'Anspruch', 'Angebot'], a: 1 },
      ],
    }], { gaps: true }),
  ],
};
