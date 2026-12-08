import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v55', title: 'Variante 5', about: 'Mieterverein · Gastronomie und Lieferdienste · Betrüger an der Haustür, Freiwillige Feuerwehr, Stromabrechnung · Elternzeit und Elterngeld · Beschwerde beim Paketdienst',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>mieterverein-talbrueck.example – Rat und Hilfe für Mieterinnen und Mieter</h3>
<p><b>Mitglied werden</b> Beitrittsformular · Beiträge und Ermäßigungen · Vorteile der Mitgliedschaft</p>
<p><b>Rechtsberatung</b> (nur für Mitglieder) Termin vereinbaren · telefonische Kurzberatung · Außenstellen</p>
<p><b>Einzug & Mietvertrag</b> Vertrag vor der Unterschrift prüfen · Höhe der Kaution · Übergabeprotokoll · Untermiete</p>
<p><b>Nebenkosten & Heizung</b> Jahresabrechnung prüfen · Nachzahlungen · Heizkosten senken</p>
<p><b>Mieterhöhung & Mietspiegel</b> aktueller Mietspiegel nach Stadtteilen · Mieterhöhung prüfen · Modernisierung</p>
<p><b>Mängel & Reparaturen</b> Schimmel und Feuchtigkeit · Heizungsausfall · Mietminderung · Kleinreparaturen</p>
<p><b>Nachbarschaft & Hausordnung</b> Lärm und Ruhezeiten · Haustiere · Treppenhaus und Hof</p>
<p><b>Kündigung & Auszug</b> Kündigungsfristen · Eigenbedarf · Wohnungsübergabe · Rückzahlung der Kaution</p>
<p><b>Veranstaltungen</b> (für alle offen) Infoabende · Vorträge zum Mietrecht · Mietertreff</p>
<p><b>Kontakt</b> Geschäftsstelle · Öffnungszeiten · Anfahrt</p></div>`,
      items: [
        { n: 1, q: 'In der Wohnung über Ihnen wird fast jede Nacht bis zwei Uhr gefeiert. Sie möchten nachlesen, ab wann es im Haus still sein muss.', opts: ['Mängel & Reparaturen', 'Nachbarschaft & Hausordnung', 'andere Rubrik'], a: 1 },
        { n: 2, q: 'Hinter Ihrem Kleiderschrank ist die Wand seit Wochen nass und hat schwarze Flecken. Sie wollen wissen, ob Sie deshalb weniger Miete überweisen dürfen.', opts: ['Nebenkosten & Heizung', 'Mängel & Reparaturen', 'andere Rubrik'], a: 1 },
        { n: 3, q: 'Sie wollen dem Verein noch nicht beitreten, sondern sich zuerst bei einem Vortrag über Ihre Rechte als Mieter informieren.', opts: ['Mitglied werden', 'Rechtsberatung', 'andere Rubrik'], a: 2 },
        { n: 4, q: 'Ihr Vermieter verlangt ab dem nächsten Monat 60 Euro mehr. Sie möchten nachsehen, wie viel für vergleichbare Wohnungen in Ihrem Viertel üblicherweise gezahlt wird.', opts: ['Nebenkosten & Heizung', 'Einzug & Mietvertrag', 'andere Rubrik'], a: 2 },
        { n: 5, q: 'Sie sind vor vier Monaten umgezogen. Die 1.200 Euro, die Sie damals als Sicherheit hinterlegt haben, hat Ihr früherer Vermieter noch immer nicht überwiesen.', opts: ['Kündigung & Auszug', 'Einzug & Mietvertrag', 'andere Rubrik'], a: 0 },
      ],
    }], { instr: 'Sie lesen eine Seite im Internet. Lesen Sie die Aufgaben 1–5 und die Übersicht. Wo finden Sie etwas Passendes? Wählen Sie a, b oder c.', ru: 'Прочитайте обзор сайта и выберите подходящую рубрику.' }),
    part(2, [{
      html: [
        ad('a', 'Gasthaus Zur Linde', 'Regionale Küche. Eigener Raum für Feiern bis 30 Pers., Eingang und WC ebenerdig. Di–So 11.30–22 Uhr, Mo Ruhetag. Tel. 0151 555 02 11'),
        ad('b', 'Mittagstisch-Express', 'Mo–Fr 11–14 Uhr bringen wir täglich drei warme Gerichte (eins davon fleischlos) für 7,50–9 € an Ihren Arbeitsplatz. Kein Mindestbestellwert. Buffets für Firmenfeiern nur werktags.'),
        ad('c', 'Nachtküche Karaman', 'Burger, Wraps, Suppen, Salate. Lieferung täglich 18–2 Uhr, Mindestbestellwert 12 €. Zahlung bar oder mit Karte an der Tür.'),
        ad('d', 'Pizzeria Stella – Lieferservice', 'Pizza und Pasta aus dem Steinofen. Lieferung So–Do 17–22.30 Uhr, Fr und Sa bis 1 Uhr. Ab 15 € Bestellwert keine Liefergebühr.'),
        ad('e', 'Asia-Wok Lotus', 'Lieferung täglich 11–23 Uhr, viele vegetarische Gerichte. Mindestbestellwert 20 €. Für Feiern: warme Platten für bis zu 15 Personen.'),
        ad('f', 'Ratskeller am Brunnenhof', 'Gutbürgerliche Küche, täglich 11–23 Uhr. Saal für Gruppen bis 24 Gäste. Das Lokal liegt im Untergeschoss und ist nur über eine Treppe erreichbar.'),
        ad('g', 'Partyservice Demirel', 'Kalte und warme Buffets für 20–150 Personen, auf Wunsch ohne Schweinefleisch. Wir liefern auch am Wochenende; Geschirr und Besteck sind im Preis enthalten.'),
        ad('h', 'Bistro am Stadtpark', 'Barrierefrei, mit eigenem Raum für bis zu 16 Personen. Mo–Sa 17–23 Uhr, sonntags geschlossen. Mittags kein Betrieb.'),
      ].join(''),
      items: [
        { n: 6, q: 'Sie möchten am Sonntagmittag mit zehn Verwandten den 80. Geburtstag Ihrer Mutter feiern und dabei unter sich sein. Ihre Mutter sitzt im Rollstuhl.', opts: AX, a: 0 },
        { n: 7, q: 'Ihre Abteilung will an einem Montagabend den Abschied einer Kollegin feiern. Sie suchen für die 28 Gäste ein Lokal, in dem Sie einen Raum für sich allein haben.', opts: AX, a: 8 },
        { n: 8, q: 'In Ihrer Mittagspause möchten Sie sich ein warmes Essen ohne Fleisch ins Büro bringen lassen. Sie bestellen nur für sich und geben dafür höchstens 10 Euro aus.', opts: AX, a: 1 },
        { n: 9, q: 'Für die Hochzeit Ihrer Tochter haben Sie am Samstag den Saal im Gemeindehaus gemietet. Für die 40 Gäste brauchen Sie ein Buffet, das dorthin gebracht wird; Teller und Besteck gibt es im Saal nicht.', opts: AX, a: 6 },
        { n: 10, q: 'Sie haben diese Woche Spätschicht und sind erst kurz nach Mitternacht zu Hause. Am Mittwoch möchten Sie sich dann noch etwas Warmes liefern lassen.', opts: AX, a: 2 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Die Polizei warnt: Falsche Handwerker an der Haustür</h4><p>Reinsfeld. In den vergangenen zwei Wochen sind der Polizei elf Fälle gemeldet worden, in denen sich Unbekannte als Mitarbeiter der Stadtwerke ausgegeben haben. Unter dem Vorwand, nach einem Rohrbruch den Wasserdruck prüfen zu müssen, verschafften sie sich Zutritt zu Wohnungen vorwiegend älterer Menschen. Während ein Täter die Bewohner im Bad ablenkte, durchsuchte ein zweiter die übrigen Räume nach Bargeld und Schmuck.</p><p>Die Stadtwerke weisen darauf hin, dass ihre Beschäftigten nur noch nach schriftlicher Ankündigung ins Haus kommen und stets einen Dienstausweis mit Foto vorzeigen. Eine Ausnahme bilden lediglich echte Notfälle; in solchen Fällen können sich die Bewohner den Einsatz jedoch unter der Servicenummer telefonisch bestätigen lassen. Die Polizei rät, Fremde grundsätzlich nicht in die Wohnung zu lassen und im Zweifel den Notruf 110 zu wählen. Wer bereits Besuch von angeblichen Handwerkern hatte, wird gebeten, sich bei der Polizeiinspektion Reinsfeld zu melden, auch wenn nichts gestohlen wurde.</p>`,
        items: [
          { n: 11, q: 'Auch Personen, denen bei einem solchen Besuch nichts weggenommen wurde, sollen die Polizei informieren.', opts: RF, a: 0 },
          { n: 12, q: 'Mitarbeiter der Stadtwerke …', opts: ['kommen normalerweise nicht, ohne dass ihr Besuch vorher per Brief mitgeteilt wurde.', 'zeigen ihren Dienstausweis nur noch in Notfällen vor.', 'rufen vor jedem Besuch selbst unter der Servicenummer bei den Bewohnern an.'], a: 0 },
        ],
      },
      {
        html: `<h4>Freiwillige Feuerwehr Oberhagen sucht Verstärkung</h4><p>Oberhagen. Die Freiwillige Feuerwehr ist im vergangenen Jahr zu 214 Einsätzen ausgerückt, fast ein Drittel mehr als im Jahr zuvor. Gleichzeitig ist die Zahl der aktiven Mitglieder von 62 auf 55 gesunken. „Brände machen nur noch einen kleinen Teil unserer Arbeit aus; meist werden wir nach Unwettern oder Verkehrsunfällen gerufen“, erklärt Wehrleiterin Carola Tessmer. Tagsüber sei es besonders schwierig, genügend Kräfte zusammenzubekommen, weil viele Mitglieder außerhalb des Ortes arbeiten.</p><p>Mitmachen kann jeder ab 18 Jahren, der gesundheitlich geeignet ist; Vorkenntnisse werden nicht erwartet. Die Grundausbildung umfasst 70 Stunden und findet an Wochenenden statt, die Kosten trägt die Gemeinde. Arbeitgeber sind gesetzlich verpflichtet, Mitglieder für Einsätze freizustellen, und bekommen den Lohn für diese Zeit auf Antrag von der Gemeinde erstattet. Ein Informationsabend findet am 6. März um 19 Uhr im Gerätehaus statt.</p>`,
        items: [
          { n: 13, q: 'Der größte Teil der Einsätze hat heute nichts mehr mit Feuer zu tun.', opts: RF, a: 0 },
          { n: 14, q: 'Wer während der Arbeitszeit zu einem Einsatz gerufen wird, …', opts: ['muss die versäumten Stunden später nacharbeiten.', 'muss vom Betrieb gehen gelassen werden; der Betrieb kann sich den gezahlten Lohn zurückholen.', 'braucht dafür jedes Mal eine schriftliche Erlaubnis der Gemeinde.'], a: 1 },
        ],
      },
      {
        html: `<p>Sehr geehrter Herr Okonjo,</p><p>Ihr Stromzähler wurde am 14. Januar abgelesen. Auf dieser Grundlage haben wir Ihre Jahresabrechnung erstellt, die Sie in der Anlage finden. Ihr Verbrauch ist gegenüber dem Vorjahr um rund 400 Kilowattstunden gestiegen, sodass sich eine Nachzahlung von 96,40 Euro ergibt. Dieser Betrag wird am 15. Februar zusammen mit dem neuen Abschlag von Ihrem Konto abgebucht.</p><p>Ihr monatlicher Abschlag erhöht sich ab Februar von 68 auf 76 Euro. Sollte Ihr Verbrauch voraussichtlich wieder sinken, etwa weil eine Person aus dem Haushalt ausgezogen ist, können Sie den Abschlag in unserem Kundenportal selbst anpassen, höchstens jedoch um 20 Prozent. Für größere Änderungen wenden Sie sich bitte an unseren Kundenservice. Einwände gegen die Abrechnung müssen uns innerhalb von sechs Wochen nach Erhalt schriftlich mitgeteilt werden; die Nachzahlung ist dennoch zunächst fristgerecht zu leisten.</p><p>Mit freundlichen Grüßen<br>Energieversorgung Marlenau, Kundenservice</p>`,
        items: [
          { n: 15, q: 'Wer mit der Abrechnung nicht einverstanden ist, braucht die Nachzahlung erst zu leisten, nachdem sein Einwand geprüft wurde.', opts: RF, a: 1 },
          { n: 16, q: 'Den monatlichen Abschlag …', opts: ['kann Herr Okonjo im Kundenportal so weit senken, wie er möchte.', 'darf ausschließlich der Kundenservice ändern.', 'kann Herr Okonjo online nur in begrenztem Umfang selbst verändern.'], a: 2 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Elternzeit und Elterngeld – das sollten Sie wissen</h4>
<p>Mütter und Väter, die in einem Arbeitsverhältnis stehen, haben Anspruch auf Elternzeit: Bis zu drei Jahre pro Kind können sie sich unbezahlt von der Arbeit freistellen lassen. Eine Zustimmung des Arbeitgebers ist dafür nicht erforderlich. Allerdings muss ihm die Elternzeit spätestens sieben Wochen vor ihrem Beginn mitgeteilt werden; dabei ist verbindlich anzugeben, für welche Zeiträume in den ersten zwei Jahren sie genommen wird. Während der Elternzeit darf in der Regel nicht gekündigt werden. Wer möchte, kann in Teilzeit weiterarbeiten, höchstens jedoch 32 Stunden pro Woche.</p>
<p>Elternzeit und Elterngeld werden oft verwechselt. Das Elterngeld zahlt nicht der Arbeitgeber, sondern der Staat, und es muss gesondert bei der zuständigen Elterngeldstelle beantragt werden. Das sogenannte Basiselterngeld beträgt meist 65 Prozent des bisherigen Nettoeinkommens, mindestens 300 und höchstens 1.800 Euro im Monat. Ein Elternteil allein kann es höchstens zwölf Monate lang beziehen. Zwei weitere Monate kommen bei Paaren nur dann hinzu, wenn sich auch der andere Elternteil an der Betreuung beteiligt und in dieser Zeit weniger oder gar nicht arbeitet; Alleinerziehenden stehen die vollen 14 Monate ohnehin zu.</p>
<p>Mit dem Antrag sollte man nicht zu lange warten: Rückwirkend wird Elterngeld nur für die letzten drei Lebensmonate vor dem Monat gezahlt, in dem der Antrag eingegangen ist. Vor der Geburt kann er allerdings noch nicht gestellt werden.</p>`,
      items: [
        { n: 17, q: 'Solange man in Elternzeit ist, darf man überhaupt nicht berufstätig sein.', opts: RF, a: 1 },
        { n: 18, q: 'Ein Paar erhält die 14 Monate Basiselterngeld nur, wenn nicht ein Elternteil allein das Kind betreut.', opts: RF, a: 0 },
        { n: 19, q: 'Wer den Antrag erst stellt, wenn das Kind schon sechs Monate alt ist, bekommt nicht mehr für die ganze Zeit seit der Geburt Elterngeld.', opts: RF, a: 0 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrte Damen und Herren,</p>
<p>hiermit möchte ich mich über die Zustellung meiner Sendung mit der Nummer 4471 2093 beschweren. Laut Sendungsverfolgung ${gap(20)} das Paket am 3. Juni um 11.20 Uhr zugestellt. Zu diesem Zeitpunkt war ich jedoch zu Hause, und es hat niemand geklingelt. Ich habe ${gap(21)} eine Benachrichtigungskarte im Briefkasten gefunden, noch ist das Paket bei einem meiner Nachbarn abgegeben worden.</p>
<p>Der Fahrer, mit ${gap(22)} ich am nächsten Tag vor dem Haus gesprochen habe, konnte sich an die Sendung nicht erinnern. ${gap(23)} ich Ihre Hotline inzwischen dreimal angerufen habe, hat mir bisher niemand weiterhelfen können. Der Absender, eine Versandapotheke, hat bereits einen Nachforschungsauftrag gestellt, aber ebenfalls noch keine Antwort erhalten.</p>
<p>Das Paket enthält Medikamente, auf die ich dringend angewiesen bin. Ich ${gap(24)} Ihnen deshalb sehr dankbar, wenn Sie umgehend klären würden, wo sich die Sendung befindet. Sollte sie nicht mehr auffindbar sein, bitte ich um Erstattung des Warenwerts von 84,90 Euro. Ich erwarte Ihre schriftliche Antwort ${gap(25)} zum 20. Juni.</p>
<p>Mit freundlichen Grüßen<br>Ilka Brandhorst</p>`,
      items: [
        { n: 20, q: '', opts: ['hat', 'wurde', 'konnte'], a: 1 },
        { n: 21, q: '', opts: ['entweder', 'nicht nur', 'weder'], a: 2 },
        { n: 22, q: '', opts: ['den', 'dem', 'der'], a: 1 },
        { n: 23, q: '', opts: ['Weil', 'Trotzdem', 'Obwohl'], a: 2 },
        { n: 24, q: '', opts: ['würde', 'wäre', 'hätte'], a: 1 },
        { n: 25, q: '', opts: ['bis', 'ab', 'in'], a: 0 },
      ],
    }], { gaps: true }),
  ],
};
