import { part, RF, AF } from './fmt.js';

export default {
  id: 'h34', title: 'Variante 4', about: 'Malerbetrieb, Jobcenter, Stadtbücherei, Autowerkstatt · Neue Kita, Sturmwarnung, Sportstudio, Stadtbahn, Flohmarkt · Schimmel in der Wohnung, Weiterbildung, Kindergeburtstag, Handyvertrag · Hausarzt oder Notaufnahme',
  parts: [
    part(1, [
      {
        audio: [['m1', 'Guten Tag, Herr Lindqvist, Malerbetrieb Rosner am Apparat. Sie hatten uns ja um ein Angebot für Ihr Wohnzimmer und den Flur gebeten. Das habe ich Ihnen heute per E-Mail geschickt: Beide Räume zusammen kosten 980 Euro, die Farbe ist dabei schon mitgerechnet. Nicht im Preis enthalten ist allerdings das Ausräumen der Möbel, das müssten Sie selbst übernehmen. Anfangen könnten wir frühestens in der Woche ab dem 12. Mai, vorher sind wir ausgebucht. Das Angebot gilt vierzehn Tage. Wenn Sie einverstanden sind, schicken Sie es mir bitte unterschrieben zurück, ein Anruf allein reicht dafür nicht. Vielen Dank, auf Wiederhören.']],
        items: [{ n: 1, q: 'Was muss Herr Lindqvist tun, wenn er den Auftrag geben will?', opts: ['Den Maler innerhalb von vierzehn Tagen anrufen.', 'Das Schreiben mit seinem Namen darunter zurücksenden.', 'Die Farbe für beide Räume selbst besorgen.'], a: 1 }],
      },
      {
        audio: [['f1', 'Guten Tag, Frau Haddad, hier spricht Wenzel vom Jobcenter Elmshagen. Ich bearbeite gerade Ihren Antrag, und dabei fehlen mir noch zwei Unterlagen. Den Mietvertrag haben Sie zwar abgegeben, aber nicht die letzte Nebenkostenabrechnung. Außerdem brauche ich die Kontoauszüge der letzten drei Monate, nicht nur vom letzten Monat. Sie können alles über unser Online-Portal hochladen oder in den Briefkasten am Eingang werfen. Bitte schicken Sie keine Originale, Kopien genügen. Wenn die Unterlagen bis zum 20. Juni bei uns sind, bekommen Sie Ihr Geld pünktlich. Einen Termin brauchen Sie dafür nicht, es sei denn, Sie haben noch Fragen.']],
        items: [{ n: 2, q: 'Was soll Frau Haddad tun?', opts: ['Den Mietvertrag noch einmal im Original abgeben.', 'Einen Termin vereinbaren, um die Unterlagen zu bringen.', 'Weitere Papiere nachreichen, zum Beispiel von ihrer Bank.'], a: 2 }],
      },
      {
        audio: [['m1', 'Stadtbücherei Marlow, guten Tag. Leider rufen Sie außerhalb unserer Öffnungszeiten an. Wir sind dienstags bis freitags von 10 bis 18 Uhr für Sie da, samstags nur bis 13 Uhr. Wegen des Umbaus bleibt die Kinderabteilung noch bis Ende März geschlossen. Kinderbücher können Sie aber weiterhin bestellen und am nächsten Tag an der Information abholen. Ausgeliehene Bücher verlängern Sie bitte über unsere Internetseite, telefonisch ist das nicht mehr möglich. Das gilt allerdings nicht für Bücher, die ein anderer Leser schon vorbestellt hat, die müssen pünktlich zurückgegeben werden. Der Rückgabekasten vor dem Haus ist rund um die Uhr geöffnet.']],
        items: [{ n: 3, q: 'Welche Bücher kann man nicht verlängern?', opts: ['Kinderbücher, solange die Abteilung umgebaut wird.', 'Bücher, die man über die Internetseite bestellt hat.', 'Bücher, auf die schon jemand anderes wartet.'], a: 2 }],
      },
      {
        audio: [['f1', 'Guten Tag, Herr Baran, hier ist Frau Sieg von der Autowerkstatt Kolbe. Ihr Wagen ist leider noch nicht fertig. Die Inspektion haben wir gemacht, aber dabei haben wir gesehen, dass die Bremsen vorne erneuert werden müssen. Das würde zusätzlich etwa 260 Euro kosten. Ohne Ihre Zustimmung fangen wir damit natürlich nicht an. Wenn Sie uns heute bis 16 Uhr Bescheid geben, können Sie das Auto morgen Mittag abholen, sonst wird es erst Freitag. Einen Ersatzwagen hätten wir für morgen übrigens frei, der kostet aber 25 Euro am Tag. Sie erreichen mich unter der Nummer 5 5 2 0 9. Auf Wiederhören.']],
        items: [{ n: 4, q: 'Warum soll Herr Baran zurückrufen?', opts: ['Um zu sagen, ob eine weitere Reparatur gemacht werden soll.', 'Um einen Termin für die Inspektion zu vereinbaren.', 'Weil sein Auto heute bis 16 Uhr abgeholt werden muss.'], a: 0 }],
      },
    ]),
    part(2, [
      {
        audio: [['f1', 'Aus der Region: In Bergfelde ist gestern die neue Kindertagesstätte „Sonnenhügel“ eröffnet worden. Sie bietet Platz für neunzig Kinder, sechzig davon im Kindergarten und dreißig in der Krippe. Die Plätze für Kinder über drei Jahren sind bereits alle vergeben. Für die Kleinsten gibt es dagegen noch zwölf freie Plätze, allerdings erst ab Oktober, weil zwei Erzieherinnen später anfangen. Eltern können sich ab Montag anmelden, aber nur über das Internetportal der Stadt und nicht direkt in der Kita. Geöffnet ist das Haus von 7 bis 17 Uhr, freitags nur bis 15 Uhr. Am Samstag können alle Interessierten die Räume von 10 bis 14 Uhr besichtigen.']],
        items: [{ n: 5, q: 'Was sagt die Meldung über freie Plätze?', opts: ['Es gibt noch welche für Kinder über drei Jahren.', 'Nur in der Gruppe für die Jüngsten ist noch etwas zu haben.', 'Man kann sich dafür direkt in der Kita anmelden.'], a: 1 }],
      },
      {
        audio: [['m1', 'Und nun das Wetter mit einer Sturmwarnung. Ab heute Abend, etwa 20 Uhr, zieht ein Sturmtief über den Norden. An der Küste werden Windgeschwindigkeiten bis 110 Kilometer pro Stunde erwartet, im Binnenland bis 80. Die Fähren zu den Inseln fahren heute nur noch bis 16 Uhr. Der Bahnverkehr läuft vorerst normal, die Strecke an der Küste zwischen Dünenhaven und Westersiel wird allerdings ab 19 Uhr gesperrt. Dort fahren auch keine Ersatzbusse. Die Schulen im Landkreis bleiben morgen geöffnet, nur die Schulbusse fahren nicht. Morgen Mittag lässt der Wind nach, es bleibt aber regnerisch bei 9 Grad.']],
        items: [{ n: 6, q: 'Was gilt morgen für Schüler im Landkreis?', opts: ['Der Unterricht findet statt, aber sie müssen anders als sonst hinkommen.', 'Die Schulen bleiben wegen des Sturms geschlossen.', 'Sie fahren mit Ersatzbussen zur Schule.'], a: 0 }],
      },
      {
        audio: [['f1', 'Fit ins neue Jahr mit dem Sportstudio Vitalis am Rathausplatz! Wer sich bis zum 31. Januar anmeldet, zahlt in den ersten drei Monaten nur 19 Euro statt 35 Euro im Monat. Die Aufnahmegebühr von 49 Euro schenken wir Ihnen, allerdings nur bei einem Vertrag über zwei Jahre. Bei einem Jahresvertrag zahlen Sie die Hälfte. Alle Kurse von Yoga bis Rückentraining sind im Preis enthalten, die Sauna kostet 5 Euro pro Besuch extra. Und wenn Sie erst einmal schauen wollen: Ein Probetraining ist bei uns immer kostenlos, Sie müssen sich nur vorher telefonisch anmelden. Vitalis – täglich von 6 bis 23 Uhr.']],
        items: [{ n: 7, q: 'Was kostet bei Vitalis für alle nichts?', opts: ['Die Aufnahme ins Studio.', 'Der Besuch der Sauna.', 'Ein erstes Training zum Ausprobieren.'], a: 2 }],
      },
      {
        audio: [['m1', 'Hinweise für Fahrgäste der Stadtbahn: Wegen Gleisarbeiten fährt die Linie 4 von Montag bis Mittwoch nicht zwischen Hauptbahnhof und Messeplatz. Auf diesem Abschnitt sind Busse im Einsatz, die alle zehn Minuten fahren, abends nach 20 Uhr allerdings nur noch alle zwanzig Minuten. Die Busse halten nicht direkt am Hauptbahnhof, sondern an der Haltestelle Poststraße, etwa drei Minuten zu Fuß entfernt. Planen Sie für Ihre Fahrt bitte eine Viertelstunde mehr ein. Die Linie 6 ist von den Arbeiten nicht betroffen, sie fährt aber wegen eines Stadtfestes am Mittwochabend nicht über den Marktplatz.']],
        items: [{ n: 8, q: 'Was müssen Fahrgäste der Linie 4 beachten?', opts: ['Die Busse fahren den ganzen Tag alle zehn Minuten.', 'Am Mittwochabend fahren die Busse nicht über den Marktplatz.', 'Zum Ersatzbus muss man vom Hauptbahnhof ein kurzes Stück laufen.'], a: 2 }],
      },
      {
        audio: [['f1', 'Unser Tipp für Sonntag: Im Bürgerpark Lindenau findet von 11 bis 17 Uhr der große Familienflohmarkt statt. Verkaufen dürfen nur Privatpersonen, Händler sind nicht zugelassen. Ein Stand kostet 8 Euro, wer einen Kuchen für das Büfett mitbringt, zahlt nur die Hälfte. Kinder, die auf einer Decke ihr Spielzeug verkaufen, brauchen nichts zu bezahlen. Anmelden muss man sich bis Freitag im Stadtteilbüro, spontan am Sonntag geht es nicht mehr. Bei Regen fällt der Flohmarkt nicht aus, sondern wird in die Turnhalle der Parkschule verlegt. Dort gibt es allerdings weniger Platz, deshalb bekommen dann zuerst die Stände einen Platz, die sich früh angemeldet haben.']],
        items: [{ n: 9, q: 'Wer zahlt für seinen Stand weniger als 8 Euro?', opts: ['Wer sich früh im Stadtteilbüro anmeldet.', 'Wer bei Regen in der Turnhalle verkauft.', 'Wer etwas zum Essen für alle beisteuert.'], a: 2 }],
      },
    ]),
    part(3, [
      {
        who: { f1: 'Frau Okonkwo', m1: 'Herr Brehm' },
        audio: [
          ['f1', 'Guten Tag, Herr Brehm, Okonkwo aus der Ulmenstraße 8. Ich habe im Schlafzimmer Schimmel an der Wand, hinter dem Schrank.'],
          ['m1', 'Seit wann ist das denn so?'],
          ['f1', 'Bemerkt habe ich es vor zwei Wochen. Ich lüfte jeden Tag, aber es wird immer …'],
          ['m1', 'Viele Mieter lüften zu kurz. Steht der Schrank an einer Außenwand?'],
          ['f1', 'Ja, aber das war drei Jahre lang kein Problem. Erst seit oben das Dach repariert wurde, ist die Wand feucht.'],
          ['m1', 'Ach so, das ist etwas anderes. Dann muss sich das ein Fachmann ansehen. Ich könnte Ihnen Herrn Jung schicken, am Dienstag um zehn.'],
          ['f1', 'Dienstags arbeite ich bis 15 Uhr. Ginge es auch am späten Nachmittag?'],
          ['m1', 'Nachmittags ist er … Moment … nein, da ist er nur am Donnerstag frei, um 16 Uhr.'],
          ['f1', 'Donnerstag, hm, eigentlich habe ich da einen Arzttermin. Ach, den verschiebe ich, das hier ist wichtiger.'],
          ['m1', 'Gut, dann Donnerstag, 16 Uhr. Bitte rücken Sie den Schrank vorher von der Wand weg.'],
          ['f1', 'Und den Schimmel? Soll ich den selbst entfernen?'],
          ['m1', 'Nein, lassen Sie bitte alles so. Herr Jung muss ja sehen, wie groß die Stelle ist.'],
          ['f1', 'Wer bezahlt das eigentlich?'],
          ['m1', 'Wenn es wirklich am Dach liegt, natürlich wir. Sonst müssten wir noch einmal darüber reden.'],
        ],
        items: [
          { n: 10, q: 'Herr Brehm verspricht, dass die Hausverwaltung die Kosten in jedem Fall übernimmt.', opts: RF, a: 1 },
          { n: 11, q: 'Was soll Frau Okonkwo vor dem Termin tun?', opts: ['Dafür sorgen, dass man gut an die Stelle herankommt.', 'Den Schimmel von der Wand entfernen.', 'Ihren Arzttermin auf Dienstag um zehn verlegen.'], a: 0 },
        ],
      },
      {
        who: { f1: 'Frau Reimann', m1: 'Herr Castillo' },
        audio: [
          ['f1', 'Herr Castillo, Sie wollten mit mir über eine Weiterbildung sprechen.'],
          ['m1', 'Ja. Ich war in Kolumbien Elektriker, aber hier finde ich nur Jobs im Lager. Ich würde gern wieder in meinem Beruf …'],
          ['f1', 'Ist Ihr Abschluss denn schon anerkannt?'],
          ['m1', 'Teilweise. Im Bescheid steht, dass mir noch ein Kurs über deutsche Vorschriften fehlt.'],
          ['f1', 'Da gibt es einen Lehrgang beim Bildungswerk Nordhof, sechs Monate in Vollzeit. Der beginnt im September.'],
          ['m1', 'Vollzeit? Hm. Dann müsste ich meinen Minijob aufgeben. Gibt es das nicht abends?'],
          ['f1', 'Abends schon, das dauert dann ein Jahr, und … Moment, der Abendkurs wird nur bezahlt, wenn Sie daneben mindestens zwanzig Stunden pro Woche arbeiten. Mit einem Minijob geht das nicht.'],
          ['m1', 'Ach so. Dann eben doch Vollzeit. Und wer zahlt den Kurs?'],
          ['f1', 'Wir, mit einem Bildungsgutschein, die Fahrtkosten auch. Vorher brauchen Sie allerdings Deutsch auf dem Niveau B2, das verlangt die Schule.'],
          ['m1', 'Ich habe nur B1. Die Prüfung für B2 mache ich im Juni.'],
          ['f1', 'Wenn Sie die bestehen, reicht das noch für September. Den Gutschein kann ich aber erst ausstellen, wenn Sie mir das Zertifikat zeigen.'],
          ['m1', 'Und wenn ich nicht bestehe?'],
          ['f1', 'Dann startet der nächste Kurs im Februar. Melden Sie sich bitte gleich nach der Prüfung.'],
          ['m1', 'Gut, das mache ich.'],
        ],
        items: [
          { n: 12, q: 'Herr Castillo kann im September nur anfangen, wenn er vorher eine Sprachprüfung schafft.', opts: RF, a: 0 },
          { n: 13, q: 'Warum kommt der Abendkurs für Herrn Castillo nicht in Frage?', opts: ['Weil er erst im Februar beginnt.', 'Weil er dafür zu wenig arbeitet.', 'Weil er seinen Minijob dafür aufgeben müsste.'], a: 1 },
        ],
      },
      {
        who: { m1: 'Olaf', f1: 'Sabine' },
        audio: [
          ['m1', 'Sabine, wir müssen noch Finns Geburtstag planen. Er wird ja am 14. November acht.'],
          ['f1', 'Ich weiß. Er wünscht sich, dass wir ins Kletterzentrum gehen, mit der ganzen Klasse.'],
          ['m1', 'Mit zweiundzwanzig Kindern? Das ist doch viel zu … Was kostet das überhaupt?'],
          ['f1', '15 Euro pro Kind. Aber ich dachte sowieso eher an acht Kinder.'],
          ['m1', 'Acht mal fünfzehn, das sind 120 Euro, plus Essen. Hm. Und wenn wir einfach im Garten feiern, mit einer Schatzsuche?'],
          ['f1', 'Im November? Wenn es regnet, sitzen alle bei uns im Wohnzimmer. Nein, danke.'],
          ['m1', 'Stimmt auch wieder. Und das Schwimmbad? Da kostet der Eintritt nur 4 Euro.'],
          ['f1', 'Schwimmbad wäre … nein, warte, Finns Freund Leo kann noch nicht schwimmen, und den will er unbedingt dabeihaben.'],
          ['m1', 'Na gut, dann eben doch klettern. Aber nur sechs Kinder, einverstanden? Mehr passen auch nicht in zwei Autos.'],
          ['f1', 'Sechs mit Finn oder ohne?'],
          ['m1', 'Mit Finn. Also fünf Gäste.'],
          ['f1', 'Gut. Der 14. ist allerdings ein Dienstag, da hat das Kletterzentrum erst ab 16 Uhr für Gruppen offen. Ich würde lieber am Samstag danach feiern.'],
          ['m1', 'Einverstanden. Rufst du dort an? Ich kümmere mich um die Einladungen.'],
          ['f1', 'Mache ich gleich morgen.'],
        ],
        items: [
          { n: 14, q: 'Finn feiert genau an seinem Geburtstag mit seinen Freunden.', opts: RF, a: 1 },
          { n: 15, q: 'Wie wird der Geburtstag gefeiert?', opts: ['Beim Klettern, mit fünf eingeladenen Kindern.', 'Beim Klettern, mit acht Kindern aus der Klasse.', 'Im Schwimmbad, weil der Eintritt dort nur 4 Euro kostet.'], a: 0 },
        ],
      },
      {
        who: { m1: 'Herr Tanaka', f1: 'Verkäuferin' },
        audio: [
          ['m1', 'Guten Tag. Mein Handyvertrag läuft im März aus, und ich zahle im Moment 30 Euro im Monat. Das ist mir zu viel.'],
          ['f1', 'Guten Tag. Wie viel Datenvolumen haben Sie denn?'],
          ['m1', 'Zwanzig Gigabyte, aber ich brauche höchstens … na, vielleicht fünf. Zu Hause habe ich ja Internet.'],
          ['f1', 'Dann wäre unser Tarif „Klein“ etwas für Sie: sechs Gigabyte für 12 Euro.'],
          ['m1', 'Das klingt gut. Kann ich damit auch im Ausland telefonieren? Ich fliege zweimal im Jahr nach Japan.'],
          ['f1', 'In Europa ja, außerhalb leider nicht. Dafür bräuchten Sie den Tarif „Welt“ für 25 Euro, da sind …'],
          ['m1', '25 Euro? Dann spare ich ja fast nichts. Nein, nein.'],
          ['f1', 'Oder Sie nehmen den kleinen Tarif und buchen nur für die Reisemonate ein Auslandspaket dazu. Das kostet 10 Euro pro Monat.'],
          ['m1', 'Hm, zweimal zehn im Jahr, das ist in Ordnung. So machen wir es. Bekomme ich ein neues Handy dazu?'],
          ['f1', 'Mit Handy kostet der Tarif 9 Euro mehr, und Sie sind zwei Jahre gebunden. Ohne Handy können Sie jeden Monat kündigen.'],
          ['m1', 'Mein altes funktioniert noch gut. Also ohne. Meine Nummer behalte ich doch?'],
          ['f1', 'Ja, das kostet nichts. Der neue Tarif beginnt allerdings erst im März, bis dahin läuft der alte weiter.'],
          ['m1', 'Schade, aber gut.'],
        ],
        items: [
          { n: 16, q: 'Mit dem neuen Vertrag bezahlt Herr Tanaka in den meisten Monaten 12 Euro.', opts: RF, a: 0 },
          { n: 17, q: 'Wie löst Herr Tanaka das Problem mit den Reisen nach Japan?', opts: ['Er nimmt den Tarif „Welt“ für 25 Euro.', 'Er zahlt nur dann etwas zusätzlich, wenn er verreist.', 'Er telefoniert dort mit dem kleinen Tarif ohne weitere Kosten.'], a: 1 },
        ],
      },
    ]),
    part(4, [
      {
        ex: 4,
        audio: [['f1', 'Ich gehe seit zwanzig Jahren zu Doktor Hansen. Ja, ich weiß, im Krankenhaus haben sie die besseren Geräte, und manchmal sitzt man bei ihm lange im Wartezimmer. Aber er weiß, welche Medikamente ich vertrage und was ich schon alles hatte. Im Krankenhaus müsste ich das jedes Mal neu erzählen. Nur einmal, als ich mir nachts die Hand gebrochen habe, bin ich direkt in die Notaufnahme gefahren. Sonst ist seine Praxis für mich immer die erste Adresse.']],
        items: [],
      },
      {
        audio: [['m1', 'Letztes Jahr hatte mein Sohn am Sonntagabend hohes Fieber, und ich wollte sofort mit ihm ins Krankenhaus. Meine Frau meinte: Ruf doch erst beim ärztlichen Bereitschaftsdienst an. Ich fand das übertrieben, ehrlich gesagt. Aber die Frau dort hat genau nachgefragt und uns erklärt, was wir tun sollen und dass der Kinderarzt am Montag reicht. Seitdem mache ich das immer so. Natürlich, wenn jemand keine Luft mehr bekommt, wähle ich den Notruf. Aber sonst greife ich zuerst zum Hörer und fahre nicht einfach los.']],
        items: [{ n: 18, q: '', opts: AF, a: 2 }],
      },
      {
        audio: [['f2', 'Natürlich weiß ich, dass die Notaufnahme für Unfälle und schwere Fälle da ist, und ich habe ein schlechtes Gewissen dabei. Aber was soll ich machen? Seit meine Ärztin in Rente ist, habe ich eine neue Praxis, und dort bekomme ich frühestens in drei Wochen einen Termin. Mit starken Rückenschmerzen kann ich nicht drei Wochen zu Hause sitzen. Also bin ich am Samstag ins Krankenhaus gefahren. Vier Stunden habe ich dort gewartet, aber wenigstens hat mich am selben Tag jemand untersucht.']],
        items: [{ n: 19, q: '', opts: AF, a: 0 }],
      },
      {
        audio: [['m2', 'Ich bin Krankenpfleger, und ich verstehe, dass Leute Angst haben, wenn ihnen abends etwas wehtut. Trotzdem ärgere ich mich oft. Da kommt jemand, der seit einer Woche Husten hat, oder einer mit einem kleinen Schnitt im Finger. Und nebenan liegt ein Mensch mit Herzinfarkt, für den wir dann weniger Zeit haben. Geld dafür zu verlangen, halte ich für falsch, das trifft nur die Armen. Aber jeder sollte sich fragen: Kann das nicht warten, bis die Praxis morgen wieder offen hat?']],
        items: [{ n: 20, q: '', opts: AF, a: 3 }],
      },
    ], {
      topic: 'Thema: Arztbesuch: Hausarzt oder Notaufnahme',
      stmts: [
        'Ich gehe in die Notaufnahme, weil ich in der Praxis zu lange auf einen Termin warten muss.',
        'Wer ohne echten Notfall in die Notaufnahme kommt, sollte dafür eine Gebühr bezahlen.',
        'Bevor ich irgendwohin fahre, lasse ich mich erst am Telefon beraten.',
        'Mit kleinen Beschwerden sollte man die Notaufnahme nicht belasten.',
        'Mein Hausarzt kennt mich am besten, deshalb gehe ich fast immer zuerst zu ihm.',
        'Auf dem Land ist das Krankenhaus zu weit weg, deshalb bleibt nur der Hausarzt.',
      ],
    }),
  ],
};
