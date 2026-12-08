import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v54', title: 'Variante 4', about: 'Möbelhaus · Anzeigen Gesundheit und Pflege · Repair-Café, Mieterhöhung, Krankmeldung im Betrieb · Schönheitsreparaturen beim Auszug · Schulwechsel',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>Möbelhaus Brandhorst – Wegweiser</h3>
<p><b>3. Stock</b> Restaurant (11–18 Uhr) · Kinderspielbereich (Betreuung nur freitags und samstags) · Kundentoiletten</p>
<p><b>2. Stock</b> Schlafzimmer · Betten und Matratzen · Kleiderschränke · Kinder- und Jugendzimmer</p>
<p><b>1. Stock</b> Wohnzimmer · Sofas und Sessel · Regale · Büromöbel · Küchenstudio (Planung nur mit Termin – Terminvergabe an der Information)</p>
<p><b>Erdgeschoss</b> Information · Finanzierung · Lampen · Teppiche · Gardinen und Bettwäsche · Geschirr und Haushaltswaren</p>
<p><b>Untergeschoss</b> Fundgrube: Einzelstücke und Ausstellungsmöbel aus allen Abteilungen (kein Umtausch) · Badmöbel · Gartenmöbel (nur März bis September)</p>
<p><b>Nebengebäude (über den Parkplatz)</b> Warenausgabe und Abholung · Reklamation und Umtausch · Lieferservice · Transporterverleih</p></div>`,
      items: [
        { n: 1, q: 'Sie haben letzte Woche einen Kleiderschrank gekauft. Beim Aufbau stellen Sie fest, dass eine Tür einen Riss hat. Sie wollen sich deshalb beschweren.', opts: ['2. Stock', 'Erdgeschoss', 'anderer Bereich'], a: 2 },
        { n: 2, q: 'Sie arbeiten oft zu Hause am Computer. Für Ihr Arbeitszimmer brauchen Sie einen Drehstuhl, auf dem Sie viele Stunden bequem sitzen können.', opts: ['2. Stock', '1. Stock', 'anderer Bereich'], a: 1 },
        { n: 3, q: 'Sie brauchen ein Sofa, haben aber wenig Geld. Sie suchen deshalb gezielt eines, das schon im Geschäft ausgestellt war und nun billiger verkauft wird.', opts: ['1. Stock', 'Erdgeschoss', 'anderer Bereich'], a: 2 },
        { n: 4, q: 'Sie möchten sich eine neue Einbauküche planen lassen, haben dafür aber noch keinen Termin vereinbart. Das wollen Sie jetzt nachholen.', opts: ['Erdgeschoss', '1. Stock', 'anderer Bereich'], a: 0 },
        { n: 5, q: 'Sie haben ein Regal gekauft, das nicht in Ihr Auto passt. Sie wollen es heute noch selbst nach Hause bringen und dafür ein größeres Fahrzeug mieten.', opts: ['Nebengebäude', '1. Stock', 'anderer Bereich'], a: 0 },
      ],
    }]),
    part(2, [{
      html: [
        ad('a', 'Pflegedienst Sonnenhof', 'Hilfe beim Waschen und Anziehen, Medikamentengabe, Spritzen. Täglich, auch am Wochenende, Einsätze nur morgens (6–10 Uhr) und abends (17–21 Uhr). Keine Haushaltshilfe. Alle Pflegekassen. Tel. 0151 555 03 12'),
        ad('b', 'Alltagshilfe für Senioren', 'Wir kaufen ein, putzen und begleiten zum Arzt. Mo–Fr vormittags, 24 € pro Stunde, Abrechnung über die Pflegekasse möglich. Keine Pflege, keine Medikamentengabe. Tel. 0151 555 03 25'),
        ad('c', 'Physiotherapie am Markt', 'Krankengymnastik und Massage, nur mit Rezept. Termine Mo–Fr 8–20 Uhr, alle Kassen. Praxis im Erdgeschoss ohne Stufen. Keine Hausbesuche, keine Kurse. Tel. 0151 555 03 31'),
        ad('d', 'Mobile Physiotherapie Kessler', 'Krankengymnastik bei Ihnen zu Hause, wenn der Arzt einen Hausbesuch verordnet hat. Mo–Fr, alle gesetzlichen Kassen. Tel. 0151 555 03 48'),
        ad('e', 'Rückenschule im Gesundheitszentrum', 'Gruppenkurs für Anfänger, Mo und Mi 18–19 Uhr, 10 Termine 110 €. Die meisten Krankenkassen erstatten einen Teil der Kosten. Tel. 0151 555 03 54'),
        ad('f', 'Rückenfit am Samstag', 'Kräftigung für alle, die viel sitzen. Kleine Gruppe, samstags 10–11 Uhr, 8 Termine 96 €. Kein Rezept nötig, Zuschuss der Krankenkassen möglich. Tel. 0151 555 03 67'),
        ad('g', 'Tagespflege Lindenhof', 'Betreuung für Senioren, auch mit Demenz, Mo–Fr 8–16.30 Uhr, auch an einzelnen Wochentagen. Mittagessen inklusive, unser Fahrdienst holt und bringt die Gäste. Tel. 0151 555 03 73'),
        ad('h', 'Hausnotruf Nordheim', 'Hilfe auf Knopfdruck, rund um die Uhr. Für Menschen, die allein leben und sicher sein wollen. 25,50 € im Monat, Kostenübernahme durch die Pflegekasse möglich. Tel. 0151 555 03 89'),
      ].join(''),
      items: [
        { n: 6, q: 'Ihre 82-jährige Mutter wäscht sich noch selbst und zieht sich allein an, schafft aber das Putzen und Einkaufen nicht mehr. Sie suchen jemanden, der ihr dienstags und freitags am Vormittag in ihrer Wohnung hilft.', opts: AX, a: 1 },
        { n: 7, q: 'Nach einer Knieoperation hat Ihnen der Arzt Krankengymnastik verordnet. Weil Sie Ihre Wohnung im dritten Stock noch nicht verlassen können, steht auf dem Rezept „Hausbesuch“. Sie sind gesetzlich versichert.', opts: AX, a: 3 },
        { n: 8, q: 'Ihr Vater hat Demenz und kann nicht mehr allein bleiben. Sie arbeiten von Montag bis Donnerstag bis 15 Uhr und brauchen für diese Tage eine Betreuung. Sie haben kein Auto und können ihn nirgends hinbringen.', opts: AX, a: 6 },
        { n: 9, q: 'Sie sitzen den ganzen Tag im Büro und möchten etwas für Ihren Rücken tun, am liebsten in einer Gruppe. Ein Rezept haben Sie nicht. Von Montag bis Freitag arbeiten Sie bis 19 Uhr.', opts: AX, a: 5 },
        { n: 10, q: 'Ihr Mann braucht jeden Tag gegen 12 Uhr eine Spritze, die er sich nicht selbst geben kann. Morgens und abends sind Sie zu Hause und helfen ihm, mittags sind Sie bei der Arbeit. Er soll in der Wohnung bleiben.', opts: AX, a: 8 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Reparieren statt wegwerfen: Repair-Café Kaltenbrunn wird fünf Jahre alt</h4><p>Kaltenbrunn. Seit fünf Jahren treffen sich an jedem ersten Samstag im Monat Freiwillige im Stadtteilzentrum, um gemeinsam mit den Besuchern defekte Gegenstände zu reparieren. Rund 2.300 Toaster, Lampen, Fahrräder und Hosen wurden seither gebracht; etwa zwei Drittel davon konnten gerettet werden. „Bei uns wird nichts einfach abgegeben und später abgeholt“, betont Organisatorin Mechthild Aumann. „Die Besitzer bleiben dabei und lernen, wie es geht.“</p><p>Die Hilfe ist kostenlos, Spenden sind jedoch willkommen. Lediglich Ersatzteile müssen von den Besuchern selbst bezahlt oder mitgebracht werden. Nicht angenommen werden Mikrowellen und Geräte mit Gasanschluss, da ihre Reparatur zu gefährlich wäre. Eine Garantie kann für die Reparaturen nicht übernommen werden. Weil der Andrang zuletzt stark gestiegen ist, werden ab Oktober pro Person nur noch zwei Gegenstände angenommen. Dringend gesucht werden weitere Helfer, die sich mit Computern und Handys auskennen.</p>`,
        items: [
          { n: 11, q: 'Wer wenig Zeit hat, kann sein kaputtes Gerät im Stadtteilzentrum lassen und es später repariert abholen.', opts: RF, a: 1 },
          { n: 12, q: 'Wer ins Repair-Café kommt, …', opts: ['muss für die Arbeit der Helfer nichts bezahlen, wohl aber für neue Teile.', 'bekommt auf jede Reparatur eine Garantie.', 'darf ab Oktober nur noch zweimal im Jahr etwas mitbringen.'], a: 0 },
        ],
      },
      {
        html: `<p>Kaltenbrunn, 12. Februar</p><p><b>Mieterhöhung für Ihre Wohnung Lindenallee 27, 2. OG links</b></p><p>Sehr geehrte Frau Petrović,</p><p>die Miete für Ihre Wohnung ist seit über drei Jahren unverändert. Unter Bezugnahme auf den aktuellen Mietspiegel der Stadt Kaltenbrunn bitte ich Sie daher, einer Erhöhung der Kaltmiete von bisher 540 Euro auf 594 Euro monatlich zuzustimmen. Die Vorauszahlung für die Nebenkosten bleibt mit 160 Euro unverändert.</p><p>Die neue Miete ist erstmals zum 1. Mai zu zahlen. Ich bitte Sie, mir Ihre Zustimmung bis spätestens 30. April schriftlich zu erteilen; ein entsprechendes Formular liegt bei. Sollten Sie mit der Erhöhung nicht einverstanden sein, steht Ihnen ein Sonderkündigungsrecht zu: Sie können das Mietverhältnis dann bis zum 30. April zum 30. Juni kündigen. In diesem Fall bliebe es bis zu Ihrem Auszug bei der bisherigen Miete.</p><p>Den für Ihre Wohnung maßgeblichen Auszug aus dem Mietspiegel habe ich beigefügt.</p><p>Mit freundlichen Grüßen<br>Reinhard Löffler</p>`,
        items: [
          { n: 13, q: 'Stimmt Frau Petrović zu, so soll sie ab Mai für Miete und Nebenkosten zusammen 754 Euro im Monat überweisen.', opts: RF, a: 0 },
          { n: 14, q: 'Wenn Frau Petrović die höhere Miete nicht akzeptieren will, …', opts: ['muss sie bis zum 30. April aus der Wohnung ausziehen.', 'kann sie kündigen und zahlt bis zum Auszug so viel wie bisher.', 'muss sie das beiliegende Formular bis Ende Juni zurückschicken.'], a: 1 },
        ],
      },
      {
        html: `<h4>Großbäckerei Sandkuhl – Aushang der Personalabteilung: Neue Regelung bei Krankheit ab 1. Januar</h4><p>Wer krank ist, muss sich wie bisher vor Arbeitsbeginn telefonisch bei der Schichtleitung abmelden; eine Nachricht an Kollegen reicht nicht aus. Neu ist, dass die Krankschreibung nicht mehr in Papierform im Personalbüro abgegeben werden muss. Die Arztpraxis übermittelt die Daten elektronisch an die Krankenkasse, bei der sie vom Personalbüro abgerufen werden. Sie müssen uns jedoch weiterhin selbst mitteilen, bis wann Sie voraussichtlich krankgeschrieben sind.</p><p>Eine ärztliche Bescheinigung ist spätestens ab dem vierten Krankheitstag erforderlich. In begründeten Einzelfällen kann die Betriebsleitung sie bereits ab dem ersten Tag verlangen. Für privat Versicherte ändert sich nichts: Sie reichen die Bescheinigung nach wie vor selbst im Personalbüro ein. Auch wer im Ausland erkrankt, hat weiterhin eine Bescheinigung auf Papier vorzulegen.</p>`,
        items: [
          { n: 15, q: 'Auch gesetzlich versicherte Beschäftigte müssen dem Betrieb selbst sagen, wie lange sie wahrscheinlich fehlen werden.', opts: RF, a: 0 },
          { n: 16, q: 'Eine Krankschreibung auf Papier …', opts: ['wird ab Januar von niemandem mehr verlangt.', 'muss künftig schon am ersten Krankheitstag im Personalbüro sein.', 'brauchen unter anderem Beschäftigte, die privat versichert sind.'], a: 2 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Auszug: Muss ich wirklich renovieren?</h4>
<p>Viele Mieter glauben, dass sie ihre Wohnung beim Auszug immer frisch gestrichen übergeben müssen. Das stimmt so nicht. Nach dem Gesetz ist grundsätzlich der Vermieter für die sogenannten Schönheitsreparaturen zuständig, also vor allem für das Streichen von Wänden, Decken, Heizkörpern und Innentüren. Allerdings wird diese Pflicht in den meisten Mietverträgen auf den Mieter übertragen.</p>
<p>Nicht jede solche Vertragsklausel ist jedoch gültig. Unwirksam sind nach der Rechtsprechung zum Beispiel Klauseln, die feste Fristen ohne Ausnahme vorschreiben („alle drei Jahre“), oder solche, die den Mieter verpflichten, beim Auszug in jedem Fall zu renovieren – unabhängig davon, in welchem Zustand die Wohnung ist. Auch wer eine unrenovierte Wohnung übernommen und dafür keinen Ausgleich erhalten hat, muss in der Regel nicht streichen. Ist die Klausel unwirksam, entfällt die Renovierungspflicht ganz.</p>
<p>Davon zu unterscheiden sind Schäden und ungewöhnliche Farben: Löcher in einer Tür oder Brandflecken im Teppich muss der Mieter auf jeden Fall beseitigen, und Wände in kräftigem Rot oder Schwarz sind in neutralen Farben zu überstreichen – egal, was im Vertrag steht. Außerdem ist die Wohnung „besenrein“, das heißt grob gereinigt, zu übergeben.</p>
<p>Lassen Sie Ihren Vertrag im Zweifel von einem Mieterverein prüfen, bevor Sie zum Pinsel greifen, und bestehen Sie bei der Übergabe auf einem schriftlichen Protokoll.</p>`,
      items: [
        { n: 17, q: 'Steht im Mietvertrag, dass der Mieter beim Auszug renovieren muss, dann ist er dazu auch immer verpflichtet.', opts: RF, a: 1 },
        { n: 18, q: 'Wer seine Wände dunkelrot gestrichen hat, darf sie beim Auszug so lassen, sofern die Renovierungsklausel in seinem Vertrag ungültig ist.', opts: RF, a: 1 },
        { n: 19, q: 'Ein Mieter, der beim Einzug eine nicht renovierte Wohnung ohne Gegenleistung bekommen hat, braucht beim Auszug meist nicht zu streichen.', opts: RF, a: 0 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrte Frau Direktorin Hagedorn,</p>
<p>${gap(20)} meine Familie Ende Januar aus beruflichen Gründen nach Kaltenbrunn umzieht, möchte ich meine Tochter Amira zum zweiten Halbjahr an Ihrer Schule anmelden. Sie besucht zurzeit die 6. Klasse der Gesamtschule Nordheim, ${gap(21)} sie sich sehr wohlfühlt. Wir werden in der Birkenstraße wohnen, die nur wenige Minuten von Ihrer Schule entfernt ist.</p>
<p>Amira lernt gern und hat ${gap(22)} in Mathematik noch in Englisch Schwierigkeiten. In Deutsch braucht sie allerdings noch etwas Unterstützung, weil wir erst seit drei Jahren in Deutschland leben. Deshalb wäre ich Ihnen sehr dankbar, wenn sie an Ihrem Förderunterricht teilnehmen ${gap(23)}.</p>
<p>Das letzte Zeugnis und unsere Meldebescheinigung lege ich bei. Die Schulbescheinigung ${gap(24)} uns von der bisherigen Schule erst nach den Weihnachtsferien ausgestellt; ich schicke sie Ihnen dann umgehend zu.</p>
<p>Könnten Sie mir bitte mitteilen, ob in der 6. Klasse noch ein Platz frei ist und welche Unterlagen Sie außerdem benötigen? Je früher wir Bescheid wissen, ${gap(25)} besser können wir den Umzug planen. Gern komme ich mit Amira auch zu einem persönlichen Gespräch.</p>
<p>Mit freundlichen Grüßen<br>Samira Haddad</p>`,
      items: [
        { n: 20, q: '', opts: ['Da', 'Denn', 'Deshalb'], a: 0 },
        { n: 21, q: '', opts: ['an die', 'in den', 'an der'], a: 2 },
        { n: 22, q: '', opts: ['sowohl', 'entweder', 'weder'], a: 2 },
        { n: 23, q: '', opts: ['könnte', 'gekonnt', 'können'], a: 0 },
        { n: 24, q: '', opts: ['wird', 'hat', 'ist'], a: 0 },
        { n: 25, q: '', opts: ['als', 'desto', 'dann'], a: 1 },
      ],
    }], { gaps: true }),
  ],
};
