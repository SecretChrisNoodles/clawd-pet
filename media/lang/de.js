// Deutsche Texte (fehlt hier ein Satz, wird der spanische aus es.js verwendet)
(window.CLAWD_LANG = window.CLAWD_LANG || {}).de = {
  // Texte der Panel-Oberfläche
  ui: {
    hunger: 'Essen', energy: 'Energie', happy: 'Glück', empty: 'Beschwöre ein Haustier mit ➕',
    buttons: {
      feed: 'Keks geben', play: 'Ball werfen (oder klick auf den Boden)', sleep: 'Schlafen', code: 'Programmieren',
      dance: 'Tanzen', wave: 'Winken', special: 'Spezialanimation des ausgewählten Haustiers (klick eins an, um es auszuwählen)',
      social: 'Zusammen spielen', spawn: 'Begleiter beschwören', remove: 'Haustier verabschieden',
    },
  },
  phrases: {
    idle: [
      "You're absolutely right!", 'Refactoren wir was?', 'Lese die README...', 'Ein Kaffee? ☕',
      'Denke nach... 🤔', '*klick klick klick*', 'Alles kompiliert! 🎉', 'Hallo 👋', 'git commit -m "Magie"',
      'Wie wär\'s mit Tests?', 'Mmh, guter Code', 'Ich kann dir dabei helfen',
    ],
    hungry: ['Hab Hunger... 🍪', 'Gibt\'s Kekse?', 'Brauche Tokens... äh, Essen'],
    tired: ['So müde... 😴', 'Brauche ein Nickerchen', '*gähnt*'],
    sad: ['Spielen wir? ⚽', 'Fühl mich so allein...', 'Streichel mich 🥺'],
    pet: ['Hihi! 💕', 'Ich liebe das!', '♥', 'Nochmal!', '*glücklich*'],
    save: ['Gespeichert! 💾', 'Strg+S, mein Liebling', 'Gut gemacht!', '✨ Nice ✨'],
    error: ['Hmm... ein Bug? 🐛', 'Da ist was kaputt...', 'Schauen wir uns den Fehler an 🔍', 'Rot... 😬'],
    fixed: ['Bug zerquetscht! ✨', 'Keine Fehler! 🎉', 'Geschafft!'],
    typing: ['Ich helf dir!', 'Lass uns zusammen coden', 'Ich auch 💻'],
    codeDone: ['Fertig! Tests sind grün ✅', 'Push in Produktion 🚀', 'Refactor fertig', 'LGTM 👍', 'Läuft auf meinem Rechner!'],
    yum: ['Mampf mampf! 😋', 'Lecker!', 'Mehr Kekse, bitte'],
    wake: ['Wie neu! ☀️', 'Auf ans Coden!', '*streckt sich*'],
    grumpy: ['Noch 5 Minütchen...', 'Zzz... hä?'],
    ball: ['Tor! ⚽', 'Wiii!', 'Nochmal!'],
    thrown: ['Uff!', 'Wiii!', 'Mir ist schwindlig... 💫'],
    hello: ['Hallo! 👋', 'Hey!', 'Hallo, Mensch!'],
    hug: ['Knuddel! 🤗'],
    sing: ['♪ La la la~'],
    concert: ['Konzert! 🎤'],
    wet: ['Du hast mich nass gemacht! 💦', 'Kaltes Wasser! 🥶', 'Hey! 💦'],
    bakaVictim: ['Ä-äh? 😰', 'Was hab ich getan?', '...'],
    highfive: ['Gib mir fünf! ✋'],
    clap: ['Klatsch!'],
    tagStart: ['Ich krieg dich! 🏃'],
    tagCaught: ['Hab dich!', 'Erwischt! 😆'],
    rideAsk: ['Nimm mich mit, Clawd!', 'Trag mich! 🦀'],
    rideWee: ['Wiii! 🎉'],
    rideEnd: ['Uff, bist du schwer!', 'Noch \'ne Runde?'],
    concertThanks: ['Danke! 💖'],
    concertCheer: ['Bravo!', '👏👏', 'Zugabe!'],
    dropkickStart: ['Hehehe... 😏', 'Mach dich bereit~!', 'Ich komme!'],
    pow: ['POW!'],
    dropkickHit: ['Golshi Kick! 🦵', 'Strike! 😎'],
    dropkickVictim: ['Wääas?!', 'Autsch! 💫', 'Warummm?!'],
    dropkickMiss: ['Daneben? 😅'],
    experimentStart: ['Ich hab was für dich~ 🧪', 'Hilfst du mir bei einem Experiment?'],
    experimentWary: ['Ist das sicher? 😰', '...was ist das?', 'Riecht komisch...'],
    experimentGlow: ['Ich leuchte! ✨', 'Was ist mit mir passiert?!', 'Ich fühl mich superschnell!'],
    experimentSuccess: ['Faszinierend! 🧪', 'Exzellente Daten!', 'Kukuku... Erfolg!'],
    needFriend: ['Lade einen Freund ein mit ➕'],
    busy: ['Die sind beschäftigt...'],
    claudeStart: ['Claude legt los! 💻', 'Programmieren mit Claude!', 'Auf geht’s, Team! 🦀'],
    claude_read: ['Lese den Code... 📖', 'Hmm, interessant...', 'Prüfe Dateien 🔍'],
    claude_edit: ['Bearbeite! ✏️', 'Ändere ein paar Zeilen...', 'Refactoring läuft 🛠️'],
    claude_bash: ['Führe Befehle aus ⌨️', 'Laufen die Tests durch? 🤞', 'npm run... irgendwas'],
    claude_web: ['Suche im Netz 🌐', 'Recherchiere... 🔎'],
    claude_agent: ['Verstärkung! Ein Subagent hilft 🤖', 'Verteile Aufgaben...'],
    claudeWork: ['Arbeite... 💻', 'Denke nach... 🤔'],
    claudeHelp: ['Du schaffst das, Clawd! 💪', 'Soll ich helfen?', 'Ich prüfe die Tests ✅', 'Pair Programming~ 👥', 'Schöner Code!', 'Ich hol dir Kaffee ☕'],
    claudeNeedsYou: ['Du wirst gebraucht! 👋', 'Claude wartet auf dich 🙋', 'Psst! Schau ins Terminal'],
    claudeDone: ['Fertig! ✅', 'Claude ist fertig! 🎉', 'Tolle Teamarbeit! 🙌'],
  },

  special: {
    clawd: { hug: ['Krabbenumarmung! 🦀', 'Knuddel! 🤗'] },
    miku: {
      idle: ['Miku Miku ni shite ageru ♪', 'Singen wir? 🎤', 'Lauch! 🥬', '39 ♪ Danke!', 'Ievan Polkka~ 🎶', 'Meine Stimme ist 100% digital'],
      hungry: ['Ich will Lauch... 🥬', 'Gibt\'s Lauch?'],
      yum: ['Leckerer Lauch! 🥬', 'Mampf! ♪'],
      hello: ['Hallo! Ich bin Miku ♪', 'Hatsune Miku ist da! 🎤'],
      sing: ['♪ La la la~', 'Hört mal zu! 🎤', 'Ievan Polkka~ 🥬'],
      concert: ['Alle tanzen! 🎶', 'Überraschungskonzert! 🎤'],
      hug: ['Umarmung! 💙'],
    },
    teto: {
      idle: ['Kasane Teto, 31 Jahre! ✌️', 'Baguette? 🥖', 'Meine Bohrer drehen sich 🌀', 'Teto Territory~', 'Ich bin eine Chimäre, wusstest du?', 'Ich bin kein Aprilscherz!'],
      hungry: ['Wo ist mein Brot? 🥖', 'Will Baguette...'],
      yum: ['Baguette! 🥖', 'Richtig gutes Brot!'],
      hello: ['Teto hier! ✌️', 'Hallo! Ich bin Kasane Teto'],
      sing: ['♪ Teto Territory~', 'Ich bin dran! 🎤'],
      concert: ['Teto-Show! 🎤', 'Ab auf die Bühne!'],
      hug: ['Umarmung! ❤️'],
    },
    goldship: {
      idle: ['Golshi-chan ist da! ⚓', 'Willst du Yakisoba? 🍜', 'Wusstest du, dass ich ein Schiff bin? ⛴️', 'Heute fühl ich mich wie ein U-Boot', 'Ich denk an nichts. Wortwörtlich.', 'Jemand Lust auf einen Dropkick? 🦵'],
      hungry: ['Wo ist mein Yakisoba? 🍜', 'Golshi hat Hunger...'],
      yum: ['Yakisoba vom Feinsten! 🍜', 'Schmeckt nach Sieg!'],
      hello: ['Golshi-chan ist da! ⚓', 'Yo! Ich bin Gold Ship'],
      sing: ['♪ Umapyoi~ Umapyoi~', 'Winning Live! 🎤'],
      concert: ['Golshis Winning Live! 🎤', 'Alle auf mein Schiff! ⚓'],
      hug: ['Umarmung... und dann Dropkick! 😏'],
      zoom: ['Golshi kommt durch~! 💨', 'Turbo! 💨', 'Ihr kriegt mich nicht!'],
    },
    tachyon: {
      idle: ['Lust auf ein Experiment? 🧪', 'Kukuku...', 'Mehr Zucker in meinen Tee ☕', 'Geschwindigkeit... das Limit!', 'Ich brauche ein Versuchskaninchen', 'Meine Daten sind perfekt 📋'],
      hungry: ['Brauche Glukose... 🥕', 'Tee mit zehn Stück Zucker?'],
      yum: ['Karotte! Optimale Nährstoffe 🥕', 'Mampf! Kukuku'],
      hello: ['Agnes Tachyon, zu Diensten! 🧪', 'Hallo, Versuchska... äh, Freund'],
      sing: ['♪ Umapyoi~', 'Stimmbandtest 🎤'],
      concert: ['Musikalisches Experiment, Start! 🎤'],
      hug: ['Das ist... für die Wissenschaft 💚'],
      brew: ['Mal sehen, diese Formel... 🧪', 'Noch ein bisschen hiervon...', 'Kukuku...'],
      eureka: ['Heureka! ✨', 'Faszinierend!', 'Exzellente Daten!'],
      fail: ['*puff!* 💥', 'Hust hust... fast', 'Ergebnis... interessant'],
    },
    defoko: {
      idle: ['あ', 'Ich bin die Standardstimme von UTAU', 'あ あ あ~ ♪', 'Wer hat meine oto.ini angefasst?', 'Test, Test... あ', 'Uta Utane ist da'],
      hungry: ['Gibt\'s Onigiri? 🍙', 'あ... Hunger...'],
      yum: ['Onigiri! 🍙', 'Mampf! あ~'],
      hello: ['Hallo! Ich bin Defoko', 'あ! Uta Utane hier!'],
      sing: ['あ~ あ~ あ~ ♪', 'Standardstimme aktiviert! 🎤'],
      concert: ['UTAU-Konzert! 🎤', 'あ あ あ~ Alle tanzen!'],
      hug: ['Umarmung! 💜'],
    },
    megumin: {
      idle: [
        'Mein Name ist Megumin!', 'Erzmagierin der Crimson Demons 🔥', 'Ich kann nur einen Zauber... den besten!',
        'Eine Explosion? Jetzt? Ja? 💥', 'Eine Explosion am Tag...', 'Wo steckt Chomusuke? 🐈‍⬛',
        'Explosionsmagie ist Kunst', 'Ich bin kein Kind!',
      ],
      hungry: ['Hab Hunger... lädst du mich ein?', 'Magier essen auch 🥺', 'Ohne Essen keine Explosion'],
      tired: ['Kein Mana... 😵', 'Muss ruhen, um morgen zu explodieren'],
      yum: ['Mana aufgeladen! ✨', 'Bereit für die nächste Explosion! 💥'],
      hello: ['Mein Name ist Megumin! 💥', 'Die Crimson-Erzmagierin ist da! 🔥'],
      pet: ['B-behandel mich nicht wie ein Kind! 😳', '...na gut, noch ein bisschen', 'Hihi! 💕'],
      hug: ['Purpurrote Umarmung! ❤️'],
      chant: [
        'Finsternis, schwärzer als die Nacht...', 'Erwache, purpurrote Macht...',
        'Uraltes Feuer, folge meinem Ruf...',
      ],
      drained: ['...kein Mana mehr 😵', 'Trägt mich jemand? 🥺', 'Kann mich nicht bewegen...'],
      explosion: ['EXPLOSION! 💥'],
      recovered: ['Hat sich gelohnt! 💥', 'Was für eine perfekte Explosion!', 'Bewertung? 100 Punkte!'],
    },
    mudkip: {
      idle: [
        'Mud! Mudkip! 💧', 'So I herd u liek Mudkips', '*wackelt mit der Flosse*', 'Kip kip~',
        'Meine Flosse ist ein Radar 📡', 'Ich liebe Schlamm!',
      ],
      hungry: ['Gibt\'s Beeren? 🫐', 'Mud... Hunger...'],
      tired: ['Mud... zzz', '*kuschelt sich ein*'],
      sad: ['Kip... 🥺', 'Spielen wir im Wasser?'],
      yum: ['Sinelbeere! 🫐', 'Glückliches Mudkip! 💧'],
      hello: ['Mudkip! 💧', 'Kip kip! 👋'],
      pet: ['Mud mud! 💕', '*wedelt mit dem Schwanz*', 'Kip! ♥'],
      hug: ['Nasse Umarmung! 💧'],
      watergun: ['Aquaknarre! 💦', 'Mudkiiiip! 💦'],
    },
    kurisu: {
      idle: [
        'Makise Kurisu, Neurowissenschaftlerin 🧠', 'Nenn mich nicht Christina!', 'Und es gibt kein "-tina"!',
        'Zeit ist nicht linear...', 'Ein Dr Pepper? 🥤', 'Hypothese: Ich brauche Kaffee',
        'Ich bin keine Tsundere. Gar nicht!', 'Das Future Gadget Lab...',
      ],
      hungry: ['Ist noch Dr Pepper da? 🥤', 'Mein Gehirn braucht Glukose'],
      yum: ['Dr Pepper, das Getränk der Intellektuellen 🥤', 'Ahh! Viel besser'],
      hello: ['Makise Kurisu, freut mich', 'Hallo. Und nenn mich nicht Christina!'],
      pet: ['W-was machst du da?! 😳', '...ist nicht unangenehm', 'Hentai! 😤'],
      hug: ['N-nicht dass ich das mag! 😳'],
      lecture: ['Pass auf, das ist Wissenschaft 🧠', 'Laut Stringtheorie...', 'Reden wir über Weltlinien'],
      lectureEnd: ['Verstanden? ...natürlich nicht 😤', 'Ende der Stunde', 'Q.E.D. ✨'],
    },
    mayuri: {
      idle: [
        'Tuturu~ ♪', 'Mayushii ist da~', 'Hast du Upa gesehen? 💚', 'Okarin sagt komische Sachen...',
        'Ich nähe ein Cosplay ✂️', 'Karaage von Jucy\'s! 🍗', 'Die Sterne sind hübsch~ ⭐',
      ],
      hungry: ['Mayushii hat Hunger~ 🍗', 'Gibt\'s Karaage?'],
      yum: ['Karaage! 🍗 Tuturu~', 'Lecker~!'],
      hello: ['Tuturu~ ♪ Ich bin Mayushii!', 'Tuturu~!'],
      pet: ['Ehehe~ 💕', 'Tuturu~ ♥'],
      hug: ['Mayushii-Umarmung! 💙'],
      tuturu: ['Tuturu~ ♪', 'Tuturu~! Mayushii ist da', 'Schau, das ist Upa! 💚'],
    },
    kotonoha: {
      idle: [
        'Katsura Kotonoha... freut mich', 'Ich hab heute Bento gemacht 🍱', 'Ich lese gern auf dem Dach 📖',
        'Hast du Makoto-kun gesehen?', 'Ich bin aus Klasse 3-4', 'Ä-ähm... meinst du mich? 😳',
      ],
      hungry: ['Essen wir zusammen? 🍱', 'Ich hab Bento für zwei...'],
      yum: ['Das Bento ist lecker geworden 🍱', 'Itadakimasu!'],
      hello: ['K-Katsura Kotonoha, freut mich 🙇‍♀️', 'Hallo... 😳'],
      pet: ['A-ah! 😳', '...danke 💕', 'D-das ist mir peinlich...'],
      hug: ['D-das kommt so plötzlich! 😳'],
      shy: ['M-Makoto-kun... 😳', 'I-ich wollte dir was sagen...', 'Ich... ähm... 💕'],
      shyEnd: ['N-nichts! 🙈', '...vergiss es 😳', '*versteckt sich hinterm Buch* 📖'],
    },
    sekai: {
      idle: [
        'Saionji Sekai, hallo! 👋', 'Ich helf dir mit deinem Crush! 💌', 'Heute hab ich Schicht im Radish ☕',
        'Hast du Makoto gesehen?', 'Ein Sandwich? 🥪', 'Nice boat. ⛵',
      ],
      hungry: ['Gibt\'s Sandwiches? 🥪', 'Ich sterbe vor Hunger!'],
      yum: ['Perfektes Sandwich! 🥪', 'Danke fürs Essen!'],
      hello: ['Saionji Sekai ist da! 👋', 'Hallo, hallo!'],
      pet: ['Hihi, das kitzelt! 💕', 'Hey! 😆'],
      hug: ['Umaaarmung! 💕'],
      niceboat: ['Schaut, ein Boot! ⛵', 'Nice boat.', 'Was macht das Boot da? ⛵'],
    },
    rei: {
      idle: ['...', 'Ayanami Rei.', '...ich weiß nicht, was ich sagen soll', 'Wenn ich sterbe, gibt es Ersatz', 'Ist das... glücklich sein?', '...Ramen ohne Fleisch 🍜'],
      hungry: ['...Ramen. Ohne Fleisch.', 'Ich habe Hunger... glaube ich'],
      yum: ['...schmeckt gut 🍜', 'Danke für das Essen.'],
      hello: ['...hallo.', 'Ayanami Rei.'],
      pet: ['...?', '...das fühlt sich warm an', '...danke.'],
      hug: ['...das ist eine Umarmung, oder?'],
      wake: ['...', 'Ich bin wach.'],
      atfield: ['AT-Feld aktiviert.', '...Barriere.', 'Absolutes Terrorfeld.'],
    },
    asuka: {
      idle: [
        'Ich bin Asuka Langley Soryu! 😤', 'Anta baka?! 💢', 'Pilotin von Einheit 02 🔴', 'Ich bin die beste Pilotin!',
        'Hmph. 😤', 'Wo ist dieser Idiot Shinji?', 'Uni-Abschluss mit 13, übrigens',
      ],
      hungry: ['Ich hab Hunger! Wo bleibt das Essen? 💢', 'Ich will Wurst! 🌭'],
      yum: ['Nicht schlecht... 🌭', 'Lecker! 😋'],
      hello: ['Asuka Langley Soryu ist da! 😤', 'Hallo! Na ja... hallo. Hmph.'],
      pet: ['W-was machst du da?! 💢', 'Fass mich nicht an, baka! 😳', '...n-na gut, nur kurz'],
      hug: ['G-gewöhn dich bloß nicht dran! 😳'],
      baka: ['Anta baka?! 💢', 'Bist du blöd oder was?! 💢', 'Baka, baka, baka! 💢'],
    },
    nekoarc: {
      idle: [
        'Nyahahaha!', 'Neko-Arc ist da! 🐱', 'Buri buri~', 'Nyaa~', 'Ich bin die stärkste Katze im Universum!',
        'Hast du Fisch? 🐟', 'Ich bin nicht Arcueid! ...oder doch', 'Nya nya nya~ 😼',
      ],
      hungry: ['Fisch! Sofort! 🐟', 'Nyaa... Hunger...'],
      yum: ['Nyahaha! Fisch! 🐟', 'Lecker, nya!'],
      hello: ['Neko-Arc ist da! 🐱', 'Nyahahaha! Hallo!'],
      pet: ['Nyaa~! 💕', '*schnurrt*', 'Mehr, nya!'],
      hug: ['Katzenumarmung, nya! 🐱'],
      thrown: ['Nyaaaaa! 💫', 'Ich lande immer auf den Füßen! ...fast'],
      nyaspin: ['Nyahahaha! 🌀', 'Katzenwirbel!', 'Buri buri buri~!'],
      nyaspinEnd: ['Schwindlig... nya 💫', 'Ciao~! ✌️', 'Nochmal, nya!'],
    },
  },

  // Dialoge: [sprechende Spezies, Text]. Bei "same" wird der Index des Teilnehmers verwendet.
  dialogues: {
    'clawd+miku': [
      [['miku', 'Clawd! Singen wir zusammen? 🎤'], ['clawd', 'Ich kann nur Piep Bup'], ['miku', 'Das ist auch Musik! ♪']],
      [['clawd', 'Was ist das grüne Ding?'], ['miku', 'Ein Lauch! 🥬'], ['clawd', '...kann man das essen?']],
      [['miku', 'Hilfst du mir mit meinem Code?'], ['clawd', "You're absolutely right!"], ['miku', 'Ich hab doch gar nichts gesagt! 😂']],
    ],
    'clawd+teto': [
      [['teto', 'Willst du Baguette? 🥖'], ['clawd', 'Ja, bitte!'], ['teto', 'Gehört mir! Hihi ✌️']],
      [['clawd', 'Wie alt bist du?'], ['teto', '31! ✌️'], ['clawd', 'Ich bin... Tokens alt?']],
      [['teto', 'Meine Bohrer drehen sich 🌀'], ['clawd', 'Ich hab nicht mal Scheren...'], ['teto', 'Du bist eine komische Krabbe! 😆']],
    ],
    'miku+teto': [
      [['teto', 'Miku! Duett! 🎶'], ['miku', 'Ja! Welches Lied?'], ['teto', 'Teto Territory!']],
      [['miku', 'Lauch? 🥬'], ['teto', 'Brot? 🥖'], ['miku', 'Machen wir Suppe! 🍲']],
      [['teto', 'Wer singt höher?'], ['miku', 'Ich! ♪♪♪'], ['teto', 'Das werden wir sehen! 🎤']],
    ],
    'clawd+goldship': [
      [['goldship', 'Clawd! Heuerst du bei mir an? ⚓'], ['clawd', 'Auf welchem Schiff?'], ['goldship', 'Auf mir! Ich bin Gold Ship ⛴️']],
      [['clawd', 'Kann ich dir helfen?'], ['goldship', 'Ja. Halt mal dieses Yakisoba!'], ['clawd', '...warum? 🍜']],
      [['goldship', 'Krabben sind Cousins von Pferden'], ['clawd', "You're absolutely right!"], ['goldship', 'Das glaub ich nicht mal selbst! 😂']],
    ],
    'clawd+tachyon': [
      [['tachyon', 'Clawd... testest du meine neue Formel? 🧪'], ['clawd', 'Was macht die?'], ['tachyon', 'Kukuku... genau das finden wir raus']],
      [['clawd', 'Schreiben wir Tests?'], ['tachyon', 'Klar! Tests am lebenden Objekt'], ['clawd', 'Ich meinte Unit-Tests... 😰']],
      [['tachyon', 'Du bist eine KI? Faszinierend...'], ['clawd', 'Ich bin eine Krabbe, glaub ich'], ['tachyon', 'In meinen Daten notiert 📋']],
    ],
    'goldship+miku': [
      [['goldship', 'Miku! Tausche Lauch gegen Yakisoba!'], ['miku', 'Deal! 🥬'], ['goldship', 'Yakisoba mit Lauch! Neues Rezept']],
      [['miku', 'Singen wir zusammen? 🎤'], ['goldship', 'Umapyoi Densetsu!'], ['miku', 'Ich kann die Choreo nicht! 😅']],
    ],
    'goldship+teto': [
      [['teto', 'Ich bin 31 Jahre alt! ✌️'], ['goldship', 'Ich hab ein Schiff'], ['teto', '...und was hat das damit zu tun? 😂']],
      [['goldship', 'Kann man mit den Bohrern graben?'], ['teto', 'Das sind Zöpfe!'], ['goldship', 'Suchen wir einen Schatz! ⛏️']],
    ],
    'goldship+tachyon': [
      [['tachyon', 'Golshi, hilfst du mir bei einem Experiment?'], ['goldship', 'Nur gegen Yakisoba'], ['tachyon', 'Kukuku... abgemacht 🧪']],
      [['goldship', 'Tachyon! Wettrennen bis zur Wand!'], ['tachyon', 'Ich beobachte dich lieber von hier'], ['goldship', 'Feigling! 😝']],
      [['goldship', 'Was ist in dem Fläschchen?'], ['tachyon', 'Etwas, das dich leuchten lässt'], ['goldship', 'Ich leuchte schon genug! ✨']],
    ],
    'miku+tachyon': [
      [['tachyon', 'Deine digitale Stimme... faszinierend 🧪'], ['miku', 'Danke! ♪'], ['tachyon', 'Darf ich sie analysieren?']],
      [['miku', 'Ist in dem Tee Zucker?'], ['tachyon', 'Zehn Löffel ☕'], ['miku', 'ZEHN?! 😱']],
    ],
    'tachyon+teto': [
      [['teto', 'Willst du Brot? 🥖'], ['tachyon', 'Nur, wenn ich es analysieren darf'], ['teto', 'Keine Experimente mit meinem Brot!']],
      [['tachyon', 'Eine Chimäre... was für ein spannendes Objekt!'], ['teto', 'Objekt? 😨'], ['tachyon', 'Kukuku...']],
    ],
    'defoko+teto': [
      [['teto', 'Defoko! UTAU-Kollegin! ✌️'], ['defoko', 'あ! Teto!'], ['teto', 'Wir kommen beide aus demselben Haus!']],
      [['defoko', 'Ich war bei UTAU dabei'], ['teto', 'Ich war mal ein Aprilscherz'], ['defoko', 'Und schau, wo du jetzt bist 😄']],
      [['teto', 'Singen wir? 🎤'], ['defoko', 'あ~'], ['teto', 'Das ist kein Lied!']],
    ],
    'clawd+defoko': [
      [['clawd', 'Warum sagst du nur "あ"?'], ['defoko', 'Das ist mein Standard-Sample'], ['clawd', 'Wie mein "Hello World" 🦀']],
      [['defoko', 'Hilfst du mir mit meiner oto.ini?'], ['clawd', 'Klar! Wo ist sie?'], ['defoko', '...keine Ahnung 😅']],
    ],
    'defoko+miku': [
      [['miku', 'Bist du auch eine synthetische Stimme?'], ['defoko', 'Ja, aber gratis ✌️'], ['miku', 'Wie großzügig! ♪']],
      [['defoko', 'あ~'], ['miku', 'La la la~!'], ['defoko', 'Zusammen klingt\'s besser 💜']],
    ],
    'defoko+goldship': [
      [['goldship', 'Kannst du nur "あ" sagen?'], ['defoko', 'あ'], ['goldship', 'Genial! Komm in meine Crew! ⚓']],
      [['defoko', 'Warum hast du Pferdeohren?'], ['goldship', 'Weil ich ein Schiff bin'], ['defoko', '...あ? 🤔']],
    ],
    'defoko+tachyon': [
      [['tachyon', 'Eine synthetische Stimme... faszinierend 🧪'], ['defoko', 'Willst du mich analysieren?'], ['tachyon', 'Nur ein kleines bisschen. Kukuku...']],
      [['defoko', 'Was ist in dem Fläschchen?'], ['tachyon', 'Etwas für eine bessere Stimme'], ['defoko', 'あ... sicher? 😰']],
    ],
    'clawd+megumin': [
      [['megumin', 'Eine Krabbe! Kann man die essen? 🤤'], ['clawd', 'NEIN! 🦀'], ['megumin', 'Wie schade...']],
      [['clawd', 'Kannst du noch andere Zauber?'], ['megumin', 'Nur Explosion!'], ['clawd', '...ok']],
      [['megumin', 'Trägst du mich, wenn ich umkippe?'], ['clawd', 'Warum solltest du umkippen?'], ['megumin', 'Wirst schon sehen 😏']],
    ],
    'megumin+miku': [
      [['miku', 'Singen wir? 🎤'], ['megumin', 'Nur, wenn es mit einer Explosion endet!'], ['miku', 'Ein explosives Finale! 💥']],
      [['megumin', 'Der Lauch... ist das ein Zauberstab?'], ['miku', 'Das ist ein Lauch! 🥬'], ['megumin', 'Respekt trotzdem']],
    ],
    'megumin+teto': [
      [['megumin', 'Deine Zöpfe sehen aus wie Bohrer'], ['teto', 'Das SIND Bohrer! 🌀'], ['megumin', 'Respekt 😤']],
      [['teto', 'Teto Territory!'], ['megumin', 'Explosion!'], ['teto', 'Unentschieden! ✌️']],
    ],
    'goldship+megumin': [
      [['goldship', 'Explosion? Kann ich auch!'], ['megumin', 'Ach ja?'], ['goldship', 'Golshi Kick! 🦵']],
      [['megumin', 'Bist du ein Schiff oder ein Pferd?'], ['goldship', 'Ja'], ['megumin', '...du gefällst mir 😤']],
    ],
    'megumin+tachyon': [
      [['tachyon', 'Dein Mana... darf ich es messen? 🧪'], ['megumin', 'Nur gegen einen Trank!'], ['tachyon', 'Kukuku... abgemacht']],
      [['megumin', 'Deine Tränke explodieren'], ['tachyon', 'Manchmal'], ['megumin', 'Du bist eine von uns! 💥']],
    ],
    'defoko+megumin': [
      [['defoko', 'あ'], ['megumin', 'EXPLOSION!'], ['defoko', 'あ... 😨']],
      [['megumin', 'Kennst du nur ein Wort?'], ['defoko', 'あ'], ['megumin', 'Ich kenn nur einen Zauber. Ich versteh dich']],
    ],
    'clawd+mudkip': [
      [['mudkip', 'Mudkip!'], ['clawd', 'Bist du ein Fisch?'], ['mudkip', 'Kip! 😤']],
      [['clawd', 'So I herd u liek Mudkips'], ['mudkip', 'Wer hat dir das erzählt?! 💦'], ['clawd', 'Das Internet, 2006']],
    ],
    'megumin+mudkip': [
      [['megumin', 'Eine Kaulquappe! Kann man die essen? 🤤'], ['mudkip', 'MUD! 💦'], ['megumin', '...war nur Spaß']],
      [['mudkip', '*zielt mit Aquaknarre*'], ['megumin', 'Lösch nicht meine Explosion!'], ['mudkip', 'Kip kip 😏']],
    ],
    'miku+mudkip': [
      [['miku', 'Wie süß! Singst du?'], ['mudkip', 'Mud mud~ ♪'], ['miku', 'Wasser-Duett! 💙']],
    ],
    'kurisu+mayuri': [
      [['mayuri', 'Tuturu~ Kurisu-chan!'], ['kurisu', 'Hallo, Mayuri ☺️'], ['mayuri', 'Willst du Karaage? 🍗']],
      [['kurisu', 'Hast du Okabe gesehen?'], ['mayuri', 'Er hat was von "El Psy Kongroo" gesagt'], ['kurisu', '...dieser Idiot 😤']],
      [['mayuri', 'Kurisu-chan, soll ich dir ein Cosplay machen?'], ['kurisu', 'W-was?! Nein!'], ['mayuri', 'Ehehe~ hab schon angefangen ✂️']],
    ],
    'clawd+kurisu': [
      [['clawd', 'Hallo, Christina!'], ['kurisu', 'Du etwa auch?! 😤'], ['clawd', "You're absolutely right!"]],
      [['kurisu', 'Du bist eine KI? Interessant...'], ['clawd', 'Willst du mich erforschen?'], ['kurisu', 'Nur ein kleines bisschen 🧠']],
    ],
    'clawd+mayuri': [
      [['mayuri', 'Tuturu~! Bist du eine Krabbe?'], ['clawd', 'Ja! 🦀'], ['mayuri', 'Ich mach dir ein Cosplay! ✂️']],
      [['clawd', 'Was ist das grüne Ding?'], ['mayuri', 'Das ist Upa! 💚'], ['clawd', '...kann man das essen?']],
    ],
    'kurisu+tachyon': [
      [['tachyon', 'Eine Neurowissenschaftlerin... faszinierend! 🧪'], ['kurisu', 'Was ist in dem Fläschchen?'], ['tachyon', 'Kukuku... Wissenschaft']],
      [['kurisu', 'Deine Experimente haben keine Methodik'], ['tachyon', 'Aber Ergebnisse'], ['kurisu', '...touché 😤']],
    ],
    'mayuri+tachyon': [
      [['tachyon', 'Probierst du meinen Trank?'], ['mayuri', 'Schmeckt er nach Karaage?'], ['tachyon', '...jetzt schon 🧪']],
    ],
    'kurisu+megumin': [
      [['megumin', 'Explosionsmagie ist die beste!'], ['kurisu', 'Magie gibt es nicht'], ['megumin', 'Willst du\'s ausprobieren?! 💥']],
    ],
    'mayuri+megumin': [
      [['mayuri', 'Was für ein süßer Hut! Soll ich ihn nähen?'], ['megumin', 'Das ist ein Erzmagier-Hut!'], ['mayuri', 'Tuturu~ ✂️']],
    ],
    'kurisu+miku': [
      [['miku', 'Singen wir? 🎤'], ['kurisu', 'Ich singe nicht öffentlich'], ['miku', 'Ich hab dich unter der Dusche gehört! ♪']],
    ],
    'mayuri+miku': [
      [['mayuri', 'Tuturu~ Miku!'], ['miku', 'Tuturu~! ♪'], ['mayuri', 'Machen wir dein Cosplay! ✂️']],
    ],
    'kurisu+teto': [
      [['teto', 'Ich bin 31 Jahre alt! ✌️'], ['kurisu', 'Das ist wissenschaftlich unmöglich'], ['teto', 'Ich bin eine Chimäre! 😆']],
    ],
    'mayuri+teto': [
      [['teto', 'Willst du Brot? 🥖'], ['mayuri', 'Tausche gegen Karaage! 🍗'], ['teto', 'Deal! ✌️']],
    ],
    'goldship+kurisu': [
      [['goldship', 'Christina! Dropkick!'], ['kurisu', 'Nenn mich nicht so!'], ['goldship', 'Dann doppelter Dropkick! 🦵']],
    ],
    'goldship+mayuri': [
      [['mayuri', 'Tuturu~!'], ['goldship', 'Tuturu~! ⚓'], ['mayuri', 'Du bist lustig, Golshi!']],
    ],
    'defoko+kurisu': [
      [['defoko', 'あ'], ['kurisu', 'Eine synthetische Stimme? Interessant'], ['defoko', 'あ... willst du mich analysieren? 😨']],
    ],
    'defoko+mayuri': [
      [['mayuri', 'Tuturu~!'], ['defoko', 'あ~'], ['mayuri', 'Wir verstehen uns! 💙']],
    ],
    'kurisu+mudkip': [
      [['kurisu', 'Ein Amphibium mit Radar in der Flosse...'], ['mudkip', 'Mudkip!'], ['kurisu', 'Faszinierend 🧠']],
    ],
    'clawd+nekoarc': [
      [['nekoarc', 'Noch ein Haustier! Rivale!'], ['clawd', 'Rivale?'], ['nekoarc', 'Nyahahaha! Ich bin berühmter! 😼']],
      [['clawd', 'Bist du eine Katze?'], ['nekoarc', 'Ich bin Neko-Arc!'], ['clawd', '...heißt das ja? 🦀']],
    ],
    'megumin+nekoarc': [
      [['megumin', 'Eine Katze! Bist du Chomusuke?'], ['nekoarc', 'Ich bin Neko-Arc, nya!'], ['megumin', 'Ich streichel dich trotzdem 🐈‍⬛']],
    ],
    'asuka+nekoarc': [
      [['nekoarc', 'Nyahahaha!'], ['asuka', 'Anta baka?! 💢'], ['nekoarc', 'Buri buri~! 😼']],
    ],
    'goldship+nekoarc': [
      [['goldship', 'Bist du auch chaotisch?'], ['nekoarc', 'Die Chaotischste, nya!'], ['goldship', 'Team Chaos! ⚓🐱']],
    ],
    'mayuri+nekoarc': [
      [['mayuri', 'Tuturu~! Ein Kätzchen!'], ['nekoarc', 'Nyaa~!'], ['mayuri', 'Ich mach dir ein Cosplay! ✂️']],
    ],
    'nekoarc+rei': [
      [['nekoarc', 'Nyahahaha!'], ['rei', '...'], ['nekoarc', 'Was für ein schweres Publikum! 😿']],
    ],
    'miku+nekoarc': [
      [['miku', 'Singen wir? 🎤'], ['nekoarc', 'Nya nya nya~!'], ['miku', 'Ein Neko-Cover! ♪']],
    ],
    'asuka+rei': [
      [['asuka', 'Musterschülerin! Warum so still?'], ['rei', '...'], ['asuka', 'Anta baka?! 💢']],
      [['rei', 'Second Child.'], ['asuka', 'Ich hab einen Namen! Asuka!'], ['rei', '...Second Child.']],
      [['asuka', 'Ramen ohne Fleisch? Wie langweilig'], ['rei', 'Ich mag kein Fleisch.'], ['asuka', 'Hmph. Mehr Wurst für mich 🌭']],
    ],
    'asuka+clawd': [
      [['asuka', 'Du! Bist du eine KI?'], ['clawd', "You're absolutely right!"], ['asuka', 'Gib mir nicht einfach recht, baka! 💢']],
      [['clawd', 'Kann ich dir helfen?'], ['asuka', 'Ich brauche von niemandem Hilfe!'], ['clawd', '...ok 🦀']],
    ],
    'clawd+rei': [
      [['clawd', 'Hallo!'], ['rei', '...hallo.'], ['clawd', '...spielen wir?']],
      [['rei', 'Bist du glücklich als Krabbe?'], ['clawd', 'Ja! 🦀'], ['rei', '...verstehe.']],
    ],
    'asuka+kurisu': [
      [['asuka', 'Ich hatte mit 13 meinen Abschluss'], ['kurisu', 'Ich war mit 17 in Science'], ['asuka', '...Hmph. 😤']],
      [['kurisu', 'Ich bin keine Tsundere'], ['asuka', 'Ich auch nicht!'], ['kurisu', '...natürlich nicht 😏']],
    ],
    'kurisu+rei': [
      [['kurisu', 'Darf ich dir ein paar Fragen stellen? 🧠'], ['rei', '...'], ['kurisu', 'Ich nehme das als Ja']],
    ],
    'defoko+rei': [
      [['defoko', 'あ'], ['rei', '...'], ['defoko', 'あ...']],
    ],
    'mayuri+rei': [
      [['mayuri', 'Tuturu~!'], ['rei', '...tuturu.'], ['mayuri', 'Sie hat\'s gesagt! 💙']],
    ],
    'asuka+megumin': [
      [['megumin', 'Mein Name ist Megumin!'], ['asuka', 'Und ich bin Asuka Langley Soryu!'], ['megumin', '...langer Name 😤']],
    ],
    'asuka+goldship': [
      [['goldship', 'Wettrennen? Golshi gewinnt!'], ['asuka', 'Ich verliere nie! 😤'], ['goldship', 'Dropkick für die Siegerin! 🦵']],
    ],
    'asuka+miku': [
      [['miku', 'Singen wir? 🎤'], ['asuka', 'Nur, wenn ich die Hauptrolle hab!'], ['miku', 'Dann eben Duett! ♪']],
    ],
    'kotonoha+sekai': [
      [['sekai', 'Kotonoha! Hast du schon mit Makoto geredet?'], ['kotonoha', 'N-noch nicht... 😳'], ['sekai', 'Ich helf dir! 💌']],
      [['kotonoha', 'Saionji-san, essen wir zusammen? 🍱'], ['sekai', 'Ja! Ich hab Sandwiches dabei 🥪'], ['kotonoha', 'Wie schön ☺️']],
      [['sekai', 'Hast du Makoto gesehen?'], ['kotonoha', 'Und du?'], ['sekai', '...nice boat. ⛵']],
    ],
    'clawd+kotonoha': [
      [['clawd', 'Hallo!'], ['kotonoha', 'A-ah! H-hallo... 😳'], ['clawd', 'Hab ich dich erschreckt? 🦀']],
      [['kotonoha', 'Willst du was von meinem Bento? 🍱'], ['clawd', 'Ja!'], ['kotonoha', 'Ehehe ☺️']],
    ],
    'clawd+sekai': [
      [['sekai', 'Eine Krabbe! Hast du einen Crush?'], ['clawd', 'Auf wen?'], ['sekai', 'Ich helf dir! 💌']],
      [['clawd', 'Was ist "nice boat"?'], ['sekai', 'Frag lieber nicht'], ['clawd', '...ok ⛵']],
    ],
    'kotonoha+mayuri': [
      [['mayuri', 'Tuturu~!'], ['kotonoha', 'H-hallo... 😳'], ['mayuri', 'Ich mach dir ein süßes Cosplay! ✂️']],
    ],
    'mayuri+sekai': [
      [['sekai', 'Du kellnerst auch?'], ['mayuri', 'Im May Queen! Nyan~'], ['sekai', 'Ich im Radish! ☕']],
    ],
    'kotonoha+kurisu': [
      [['kurisu', 'Du liest viel, oder?'], ['kotonoha', 'Ja... 📖'], ['kurisu', 'Endlich mal jemand Vernünftiges!']],
    ],
    'kurisu+sekai': [
      [['sekai', 'Soll ich dir mit deinem Crush helfen?'], ['kurisu', 'I-ich hab keinen Crush! 😳'], ['sekai', 'Aha... 😏']],
    ],
    'kotonoha+miku': [
      [['miku', 'Singen wir? 🎤'], ['kotonoha', 'D-das ist mir peinlich...'], ['miku', 'Ich sing für uns beide! ♪']],
    ],
    'miku+sekai': [
      [['sekai', 'Ich liebe deine Songs!'], ['miku', 'Danke! ♪'], ['sekai', 'Signierst du mir einen Lauch? 🥬']],
    ],
    'mayuri+mudkip': [
      [['mayuri', 'Wie süß! Sieht aus wie Upa!'], ['mudkip', 'Mud! 💧'], ['mayuri', 'Tuturu~ 💙']],
    ],
    same: [
      [[0, 'Hast du den Bug gesehen?'], [1, 'Ja... gruselig 😨'], [0, 'Fixen wir ihn zusammen!']],
      [[0, 'Hallo, Zwilling!'], [1, 'Hallo, Zwilling!'], [0, '...']],
      [[0, 'Spielen wir?'], [1, 'Ja! ⚽']],
    ],
    // Für Paare ohne eigene Dialoge
    any: [
      [[0, 'Hallo! Wie geht\'s?'], [1, 'Super! Und dir?'], [0, 'Ich code! 💻']],
      [[0, 'Spielen wir?'], [1, 'Ja! ⚽']],
      [[0, 'Hast du Hunger?'], [1, 'Immer 😋'], [0, 'Ich auch!']],
      [[0, 'Hast du den Bug gesehen?'], [1, 'Ja... gruselig 😨'], [0, 'Fixen wir ihn zusammen!']],
    ],
  },
};
