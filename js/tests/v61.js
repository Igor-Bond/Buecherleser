import { part, ad, gap, RF, AX } from '../tests-lesen-b1.js';

export default {
  id: 'v61', title: 'Variante 1', about: 'Familienzentrum · Beratungsstellen · Wahlbenachrichtigung, Jahresabrechnung Strom, Leserbrief zum Wochenmarkt · Krankmeldung beim Arbeitgeber · Entschuldigung an die Schule',
  parts: [
    part(1, [{
      html: `<div class="board"><h3>Familienzentrum Lindenhof – Übersicht</h3>
<p><b>3. Stock</b> Erziehungs- und Familienberatung (nur nach Terminvereinbarung) · Schuldnerberatung (offene Sprechstunde Mo und Do 9–12 Uhr, ohne Anmeldung) · Leitung und Verwaltung</p>
<p><b>2. Stock</b> Hebammensprechstunde und Stillberatung (für Eltern mit Kindern bis 12 Monate) · Sozialberatung: Hilfe bei Anträgen und Formularen (nur mit Termin) · Kursraum: Deutsch für Eltern, Erste Hilfe am Kind · Hausaufgabenhilfe für die Klassen 1–4*</p>
<p><b>1. Stock</b> Eltern-Kind-Gruppen (1–3 Jahre) · Bewegungsraum: Kinderturnen, Rückbildungsgymnastik · Kinderbetreuung während der Kurse (nur für Kinder von Kursteilnehmern)</p>
<p><b>Erdgeschoss</b> Empfang · Anmeldung und Bezahlung für alle Kurse und Gruppen · Elterncafé · Kleiderkammer (Di und Fr 10–13 Uhr) · Wickelraum</p>
<p><b>Untergeschoss</b> Jugendtreff (ab 10 Jahren) · Werkraum · Spielzeugausleihe · Abstellraum für Kinderwagen</p>
<p>* Schülerinnen und Schüler ab Klasse 5 erhalten Lernhilfe im Jugendtreff.</p></div>`,
      items: [
        { n: 1, q: 'Ihr Sohn besucht die sechste Klasse und hat Schwierigkeiten in Mathematik. Er ist bereits angemeldet, und Sie begleiten ihn heute zum ersten Mal zur Lernhilfe.', opts: ['Untergeschoss', '2. Stock', 'anderes Stockwerk'], a: 0 },
        { n: 2, q: 'Sie haben vor zwei Monaten ein Kind bekommen und möchten sich heute für die Rückbildungsgymnastik einschreiben und die Gebühr bezahlen.', opts: ['1. Stock', '2. Stock', 'anderes Stockwerk'], a: 2 },
        { n: 3, q: 'Sie können mehrere Rechnungen nicht mehr bezahlen und brauchen heute, an einem Donnerstagvormittag, dringend Rat. Einen Termin haben Sie nicht.', opts: ['2. Stock', 'Erdgeschoss', 'anderes Stockwerk'], a: 2 },
        { n: 4, q: 'Sie nehmen am Kurs «Deutsch für Eltern» teil. Bevor der Unterricht beginnt, bringen Sie Ihre zweijährige Tochter zur Betreuung.', opts: ['1. Stock', '2. Stock', 'anderes Stockwerk'], a: 0 },
        { n: 5, q: 'Ihr Baby ist vier Monate alt und trinkt seit einigen Tagen schlecht an der Brust. Sie möchten dazu mit einer Fachfrau sprechen.', opts: ['3. Stock', '2. Stock', 'anderes Stockwerk'], a: 1 },
      ],
    }]),
    part(2, [{
      html: [
        ad('a', 'Mieterverein Wernstadt e. V.', 'Beratung zu Mietvertrag, Mieterhöhung, Nebenkosten und Kündigung. Nur für Mitglieder (Jahresbeitrag 72 €). Mo–Fr 9–13 Uhr, Termin erforderlich. Tel. 0351 555 02 11'),
        ad('b', 'Mieterhilfe im Stadtteilbüro Ost', 'Kostenlose Erstberatung zu Mieterhöhung und Nebenkostenabrechnung – auch ohne Mitgliedschaft. Di 17–19.30 Uhr, ohne Termin. Bitte Mietvertrag mitbringen.'),
        ad('c', 'Energieberatung der Verbraucherhilfe', 'Strom, Gas, Heizung: Rechnung prüfen, Anbieter wechseln, Vertrag widerrufen oder kündigen. Kostenlos. Mo–Do 9–16 Uhr, nur mit Termin. Tel. 0351 555 02 24'),
        ad('d', 'Schuldnerberatung «Neustart»', 'Hilfe bei Schulden, Mahnungen und Kontopfändung. Kostenlos und vertraulich. Beratung Mo–Fr 8–13 Uhr, Termin nötig. Tel. 0351 555 02 37'),
        ad('e', 'Migrationsberatung für Erwachsene', 'Für Zugewanderte ab 27 Jahren: Aufenthalt, Anerkennung von Berufsabschlüssen, Deutschkurse. Persönliche Beratung im Büro, auch auf Arabisch, Russisch und Türkisch. Kostenlos. Mo–Fr nach Vereinbarung.'),
        ad('f', 'Jugendmigrationsdienst', 'Für junge Zugewanderte von 12 bis 26 Jahren: Schule, Suche nach einem Ausbildungsplatz, Bewerbungen. Kostenlos. Offene Sprechzeit Mo und Mi 14–18 Uhr.'),
        ad('g', 'Anerkennungsberatung online', 'Wie wird mein ausländischer Berufsabschluss anerkannt? Beratung ausschließlich per Video, auf Deutsch oder Englisch. Kostenlos, für alle Altersgruppen. Termine Mo–Sa.'),
        ad('h', 'Verbraucherberatung am Samstag', 'Handy-, Strom- und Fitnessstudioverträge, Käufe im Internet: Widerruf und Kündigung. Keine Beratung zum Mietrecht. 25 € pro Gespräch. Sa 10–14 Uhr, Termin online buchen.'),
      ].join(''),
      items: [
        { n: 6, q: 'Ein Vertreter hat Sie am Telefon zu einem neuen Stromvertrag überredet, den Sie wieder loswerden möchten. Von Montag bis Freitag haben Sie keine Zeit für ein Beratungsgespräch; dass die Beratung etwas kostet, stört Sie nicht.', opts: AX, a: 7 },
        { n: 7, q: 'Ihre Tochter ist 17 Jahre alt und lebt seit einem Jahr in Deutschland. Nach dem Schulabschluss möchte sie eine Lehre machen und braucht Hilfe bei den Bewerbungen. Wegen der Schule hat sie nur nachmittags Zeit.', opts: AX, a: 5 },
        { n: 8, q: 'Ihr Vermieter verlangt ab nächstem Monat 60 Euro mehr. Sie möchten prüfen lassen, ob das erlaubt ist, gehören aber keinem Verein an und wollen auch keinem beitreten. Da Sie täglich bis 16 Uhr arbeiten, können Sie erst danach kommen.', opts: AX, a: 1 },
        { n: 9, q: 'Sie haben Schulden bei Ihrer Bank und bei einem Versandhaus und haben schon mehrere Mahnungen bekommen. Sie suchen eine kostenlose Beratung. Weil Sie in der Frühschicht arbeiten, können Sie an Werktagen erst ab 14.30 Uhr.', opts: AX, a: 8 },
        { n: 10, q: 'Sie sind 34 Jahre alt und haben in Ihrem Heimatland als Krankenpfleger gearbeitet. Sie möchten erfahren, wie Ihr Abschluss hier anerkannt wird, und wünschen sich ein Gespräch von Angesicht zu Angesicht in russischer Sprache.', opts: AX, a: 4 },
      ],
    }], { compact: true }),
    part(3, [
      {
        html: `<h4>Oberbürgermeisterwahl am 14. September – Hinweise des Wahlamts</h4><p>Die Stadt Wernstadt hat in den vergangenen Tagen die Wahlbenachrichtigungen an alle rund 86.000 Wahlberechtigten verschickt. Wer bis zum 24. August keinen Brief erhalten hat, obwohl er glaubt, wahlberechtigt zu sein, sollte sich umgehend beim Wahlamt melden, denn das Wählerverzeichnis kann nur bis zum 29. August berichtigt werden.</p><p>Die Benachrichtigung nennt Ihr Wahllokal und dient zugleich als Antrag auf Briefwahl: Füllen Sie dazu die Rückseite aus und schicken Sie sie an das Wahlamt; schneller geht es über den aufgedruckten QR-Code. Briefwahlunterlagen können bis Freitag, den 12. September, 15 Uhr beantragt werden, bei nachgewiesener plötzlicher Erkrankung ausnahmsweise noch am Wahltag bis 15 Uhr.</p><p>Wer seine Benachrichtigung verlegt hat, braucht keine neue zu beantragen: Im Wahllokal genügt dann ein gültiger Personalausweis oder Reisepass. Die Wahllokale sind am Wahlsonntag von 8 bis 18 Uhr geöffnet.</p>`,
        items: [
          { n: 11, q: 'Frau Kessler findet ihre Wahlbenachrichtigung nicht mehr. Wenn sie am 14. September ihren Reisepass vorzeigt, darf sie in ihrem Wahllokal trotzdem wählen.', opts: RF, a: 0 },
          { n: 12, q: 'Herr Aydin wird am Samstag, dem 13. September, unerwartet krank und kann am nächsten Tag nicht ins Wahllokal gehen. Er …', opts: ['hat keine Möglichkeit mehr zu wählen, weil die Frist für die Briefwahl am Freitag abgelaufen ist.', 'bekommt die Briefwahlunterlagen in diesem Fall automatisch nach Hause geschickt.', 'kann die Unterlagen für die Briefwahl noch erhalten, wenn er seine Erkrankung belegt.'], a: 2 },
        ],
      },
      {
        html: `<p>Sehr geehrter Herr Okafor,</p><p>anbei erhalten Sie Ihre Jahresabrechnung für Strom für den Zeitraum vom 1. Januar bis 31. Dezember. In dieser Zeit haben Sie 2.850 Kilowattstunden verbraucht, etwa 300 mehr als im Vorjahr. Daraus ergeben sich Kosten von 1.068 Euro. Da Sie mit Ihren zwölf Abschlägen von je 82 Euro insgesamt 984 Euro gezahlt haben, bleibt ein Betrag von 84 Euro offen. Diesen buchen wir am 15. Februar zusammen mit dem neuen Abschlag von Ihrem Konto ab; Sie müssen also nichts überweisen.</p><p>Wegen Ihres höheren Verbrauchs haben wir den monatlichen Abschlag ab Februar auf 89 Euro angehoben. Falls Sie künftig mit einem geringeren Verbrauch rechnen, etwa weil weniger Personen in Ihrem Haushalt leben, können Sie den Abschlag in unserem Kundenportal jederzeit selbst ändern.</p><p>Sollten Sie mit der Abrechnung nicht einverstanden sein, teilen Sie uns dies bitte innerhalb von sechs Wochen nach Erhalt dieses Schreibens mit. Der offene Betrag wird trotzdem zunächst abgebucht und gegebenenfalls später erstattet.</p><p>Mit freundlichen Grüßen<br>Stadtwerke Wernstadt, Kundenservice</p>`,
        items: [
          { n: 13, q: 'Am 15. Februar buchen die Stadtwerke insgesamt 89 Euro von Herrn Okafors Konto ab.', opts: RF, a: 1 },
          { n: 14, q: 'Wenn Herr Okafor die Abrechnung für fehlerhaft hält, …', opts: ['wird der fehlende Betrag dennoch erst einmal von seinem Konto eingezogen.', 'darf er die 84 Euro zurückhalten, bis die Sache geklärt ist.', 'setzen die Stadtwerke seinen Abschlag wieder auf 82 Euro herab.'], a: 0 },
        ],
      },
      {
        html: `<h4>Leserbrief – Zum Artikel «Wochenmarkt soll auf den Festplatz umziehen» vom 3. Mai</h4><p>Mit Erstaunen habe ich gelesen, dass der Wochenmarkt ab Herbst nicht mehr auf dem Rathausplatz, sondern auf dem Festplatz am Stadtrand stattfinden soll. Die Stadt begründet das mit den Bauarbeiten in der Innenstadt und verspricht mehr Parkplätze. Das mag für Autofahrer bequem sein. Viele ältere Kundinnen und Kunden kommen aber zu Fuß, und zum Festplatz fährt nur einmal pro Stunde ein Bus.</p><p>Ich selbst verkaufe seit 18 Jahren Käse auf dem Markt und weiß, dass gerade diese Stammkunden uns durch schwierige Zeiten getragen haben. Dass während der Bauarbeiten etwas geschehen muss, bestreite ich nicht. Aber warum hat niemand mit uns Händlern gesprochen, bevor dieser Plan vorgestellt wurde? Der Parkplatz hinter der Stadthalle liegt nur drei Gehminuten vom Rathaus entfernt und wäre groß genug für alle Stände. Ich bitte den Stadtrat dringend, diese Möglichkeit zu prüfen, bevor im Juni endgültig abgestimmt wird.</p><p>Marta Wielandt, Wernstadt</p>`,
        items: [
          { n: 15, q: 'Frau Wielandt verlangt, dass der Markt auch während der Bauarbeiten auf dem Rathausplatz bleibt.', opts: RF, a: 1 },
          { n: 16, q: 'Mit ihrem Brief möchte Frau Wielandt erreichen, dass …', opts: ['zum Festplatz künftig häufiger Busse fahren.', 'die Politiker über einen Ort nachdenken, der näher am Zentrum liegt.', 'die Bauarbeiten in der Innenstadt auf später verschoben werden.'], a: 1 },
        ],
      },
    ]),
    part(4, [{
      html: `<h4>Krank – und jetzt? Was Beschäftigte bei der Krankmeldung beachten müssen</h4>
<p>Wer morgens merkt, dass er nicht arbeiten kann, muss seinen Arbeitgeber unverzüglich informieren – möglichst noch vor Arbeitsbeginn – und mitteilen, wie lange er voraussichtlich fehlen wird. Woran man erkrankt ist, geht den Arbeitgeber dagegen nichts an.</p>
<p>Davon zu unterscheiden ist die ärztliche Bescheinigung. Nach dem Gesetz wird sie erst gebraucht, wenn die Krankheit länger als drei Kalendertage dauert; dann muss sie spätestens am folgenden Arbeitstag vorliegen. Der Arbeitgeber darf sie allerdings auch früher verlangen, sogar schon ab dem ersten Tag. Ein Blick in den Arbeitsvertrag lohnt sich also.</p>
<p>Für gesetzlich Versicherte ist inzwischen vieles einfacher: Die Praxis übermittelt die Bescheinigung elektronisch an die Krankenkasse, und der Arbeitgeber ruft sie dort ab. Den „gelben Schein“ muss man also nicht mehr selbst abgeben. Die Pflicht, sich beim Arbeitgeber zu melden, bleibt davon jedoch unberührt. Privat Versicherte bekommen die Bescheinigung nach wie vor auf Papier und müssen sie selbst weiterleiten.</p>
<p>Während der Krankheit zahlt der Arbeitgeber den Lohn bis zu sechs Wochen lang weiter – vorausgesetzt, das Arbeitsverhältnis besteht seit mindestens vier Wochen. Wer in dieser Wartezeit erkrankt, erhält stattdessen in der Regel Krankengeld von seiner Krankenkasse. Dasselbe gilt nach Ablauf der sechs Wochen; das Krankengeld ist allerdings niedriger als der gewohnte Lohn.</p>
<p>Übrigens: Wer krankgeschrieben ist, muss nicht den ganzen Tag im Bett bleiben. Erlaubt ist alles, was die Genesung nicht verzögert. Ein Spaziergang oder der Einkauf im Supermarkt sind bei einer Erkältung meist unproblematisch, ein Abend in der Kneipe dagegen kann eine Abmahnung zur Folge haben.</p>`,
      items: [
        { n: 17, q: 'Herr Brandt ist gesetzlich versichert. Obwohl seine Praxis die Bescheinigung elektronisch weitergibt, muss er seiner Firma weiterhin selbst Bescheid sagen, dass er fehlt.', opts: RF, a: 0 },
        { n: 18, q: 'Eine Verkäuferin, die ihre Stelle vor zwei Wochen angetreten hat und nun krank wird, bekommt ihren Lohn vorerst nicht vom Arbeitgeber weitergezahlt.', opts: RF, a: 0 },
        { n: 19, q: 'Wer nur zwei Tage krank ist, braucht in keinem Fall eine Bescheinigung vom Arzt.', opts: RF, a: 1 },
      ],
    }]),
    part(5, [{
      html: `<p>Sehr geehrte Frau Albrecht,</p>
<p>hiermit möchte ich meine Tochter Nilay Demirci, Klasse 6c, für die Zeit vom 10. bis 14. März entschuldigen. ${gap(20)} einer schweren Grippe mit hohem Fieber konnte sie die ganze Woche nicht am Unterricht teilnehmen. Eine Bescheinigung unserer Kinderärztin lege ich diesem Schreiben bei.</p>
<p>Leider habe ich es versäumt, Ihnen gleich am ersten Tag Bescheid zu ${gap(21)}. Ich hätte im Sekretariat anrufen ${gap(22)}, habe aber in der Aufregung nicht ${gap(23)} gedacht. Dafür bitte ich Sie um Entschuldigung.</p>
<p>Nilay hat in dieser Woche die Mathematikarbeit verpasst. Könnten Sie mir bitte mitteilen, ${gap(24)} sie die Arbeit nachschreiben kann und welche Themen sie dafür wiederholen soll? Außerdem wäre ich Ihnen dankbar, wenn eine Mitschülerin ihr die Arbeitsblätter der vergangenen Woche mitbringen könnte, damit sie den versäumten Stoff zu Hause nachholen kann.</p>
<p>Bei dieser Gelegenheit habe ich noch eine Bitte: Am 2. April hat Nilay um 11 Uhr einen ${gap(25)} Termin beim Kieferorthopäden, der sich leider nicht verschieben lässt. Ich bitte Sie deshalb, sie an diesem Tag nach der dritten Stunde vom Unterricht zu befreien.</p>
<p>Für Rückfragen bin ich tagsüber unter der Nummer 0351 555 02 68 zu erreichen. Vielen Dank für Ihr Verständnis.</p>
<p>Mit freundlichen Grüßen<br>Selin Demirci</p>`,
      items: [
        { n: 20, q: '', opts: ['Trotz', 'Wegen', 'Innerhalb'], a: 1 },
        { n: 21, q: '', opts: ['geben', 'machen', 'nehmen'], a: 0 },
        { n: 22, q: '', opts: ['müssen', 'gemusst', 'musste'], a: 0 },
        { n: 23, q: '', opts: ['darüber', 'dafür', 'daran'], a: 2 },
        { n: 24, q: '', opts: ['als', 'was', 'wann'], a: 2 },
        { n: 25, q: '', opts: ['wichtigen', 'wichtiger', 'wichtiges'], a: 0 },
      ],
    }], { gaps: true }),
  ],
};
