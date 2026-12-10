// English texts (if a phrase is missing here, the Spanish one is used)
(window.CLAWD_LANG = window.CLAWD_LANG || {}).en = {
  // Panel UI texts
  ui: {
    hunger: 'Food', energy: 'Energy', happy: 'Happiness', empty: 'Summon a pet with ➕',
    buttons: {
      feed: 'Give a cookie', play: 'Throw the ball (or click the ground)', sleep: 'Sleep', code: 'Code',
      dance: 'Dance', wave: 'Wave', special: 'Special animation of the selected pet (click one to select it)',
      social: 'Play together', spawn: 'Summon a companion', remove: 'Dismiss a pet',
    },
  },
  phrases: {
    idle: [
      "You're absolutely right!", 'Shall we refactor something?', 'Reading the README...', 'Coffee? ☕',
      'Thinking... 🤔', '*click click click*', 'Everything compiles! 🎉', 'Hi 👋', 'git commit -m "magic"',
      'What if we add tests?', 'Mmm, nice code', 'I can help you with that',
    ],
    hungry: ["I'm hungry... 🍪", 'Any cookies?', 'Need tokens... I mean, food'],
    tired: ['So sleepy... 😴', 'I need a nap', '*yawns*'],
    sad: ['Wanna play? ⚽', 'I feel lonely...', 'Pet me 🥺'],
    pet: ['Hehe! 💕', 'I love it!', '♥', 'Again!', '*happy*'],
    save: ['Saved! 💾', 'Ctrl+S, my favorite', 'Well done!', '✨ Nice ✨'],
    error: ['Hmm... a bug? 🐛', 'Something broke...', "Let's check that error 🔍", 'Red... 😬'],
    fixed: ['Bug squashed! ✨', 'No errors! 🎉', 'We did it!'],
    typing: ["I'll help!", "Let's code together", 'Me too 💻'],
    codeDone: ['Done! Tests are green ✅', 'Push to production 🚀', 'Refactor complete', 'LGTM 👍', 'Works on my machine!'],
    yum: ['Nom nom! 😋', 'Delicious!', 'More cookies, please'],
    wake: ['Good as new! ☀️', "Let's code!", '*stretches*'],
    grumpy: ['5 more minutes...', 'Zzz... huh?'],
    ball: ['Goal! ⚽', 'Wheee!', 'Again!'],
    thrown: ['Oof!', 'Wheee!', 'Dizzy... 💫'],
    hello: ['Hi! 👋', 'Hey!', 'Hello, human!'],
    hug: ['Hug! 🤗'],
    sing: ['♪ La la la~'],
    concert: ['Concert! 🎤'],
    wet: ['You got me wet! 💦', 'Cold water! 🥶', 'Hey! 💦'],
    bakaVictim: ['W-what? 😰', 'What did I do?', '...'],
    highfive: ['High five! ✋'],
    clap: ['Clap!'],
    tagStart: ["Tag, you're it! 🏃"],
    tagCaught: ['Got you!', 'Caught! 😆'],
    rideAsk: ['Give me a ride, Clawd!', 'Take me! 🦀'],
    rideWee: ['Wheee! 🎉'],
    rideEnd: ["Phew, you're heavy!", 'Another lap?'],
    concertThanks: ['Thank you! 💖'],
    concertCheer: ['Bravo!', '👏👏', 'Encore!'],
    dropkickStart: ['Hehehe... 😏', 'Get ready~!', 'Here I come!'],
    pow: ['POW!'],
    dropkickHit: ['Golshi Kick! 🦵', 'Strike! 😎'],
    dropkickVictim: ['Whaaat?!', 'Ouch! 💫', 'Whyyy?!'],
    dropkickMiss: ['Did I miss? 😅'],
    experimentStart: ['I have something for you~ 🧪', 'Help me with an experiment?'],
    experimentWary: ['Is it safe? 😰', '...what is this?', 'Smells weird...'],
    experimentGlow: ["I'm glowing! ✨", 'What happened to me?!', 'I feel super fast!'],
    experimentSuccess: ['Fascinating! 🧪', 'Excellent data!', 'Kukuku... success!'],
    needFriend: ['Invite a friend with ➕'],
    busy: ["They're busy..."],
    claudeStart: ['Claude got to work! 💻', "Let's code with Claude!", "Let's go, team! 🦀"],
    claude_read: ['Reading the code... 📖', 'Hmm, interesting...', 'Checking files 🔍'],
    claude_edit: ['Editing! ✏️', 'Changing a few lines...', 'Refactor in progress 🛠️'],
    claude_bash: ['Running commands ⌨️', 'Will the tests pass? 🤞', 'npm run... something'],
    claude_web: ['Searching the web 🌐', 'Researching... 🔎'],
    claude_agent: ['Backup! I called a subagent 🤖', 'Delegating tasks...'],
    claudeWork: ['Working... 💻', 'Thinking... 🤔'],
    claudeHelp: ['You got this, Clawd! 💪', 'Need a hand?', "I'll check the tests ✅", 'Pair programming~ 👥', 'Nice code!', "I'll get you coffee ☕"],
    claudeNeedsYou: ["You're needed! 👋", 'Claude is waiting for you 🙋', 'Psst! Check the terminal'],
    claudeDone: ['Done! ✅', 'Claude finished! 🎉', 'Great teamwork! 🙌'],
  },

  special: {
    clawd: { hug: ['Crab hug! 🦀', 'Hug! 🤗'] },
    miku: {
      idle: ['Miku Miku ni shite ageru ♪', 'Shall we sing? 🎤', 'Leeks! 🥬', '39 ♪ Thank you!', 'Ievan Polkka~ 🎶', 'My voice is 100% digital'],
      hungry: ['I want a leek... 🥬', 'Any leeks?'],
      yum: ['Delicious leek! 🥬', 'Nom! ♪'],
      hello: ["Hi! I'm Miku ♪", 'Hatsune Miku, here! 🎤'],
      sing: ['♪ La la la~', 'Listen to this! 🎤', 'Ievan Polkka~ 🥬'],
      concert: ["Everybody dance! 🎶", 'Surprise concert! 🎤'],
      hug: ['Hug! 💙'],
    },
    teto: {
      idle: ['Kasane Teto, 31 years old! ✌️', 'French bread? 🥖', 'My drills are spinning 🌀', 'Teto Territory~', "I'm a chimera, did you know?", "I'm not an April Fools' joke!"],
      hungry: ['Where is my bread? 🥖', 'I want a baguette...'],
      yum: ['Baguette! 🥖', 'Good bread!'],
      hello: ['Teto here! ✌️', "Hi! I'm Kasane Teto"],
      sing: ['♪ Teto Territory~', 'My turn! 🎤'],
      concert: ['Teto show! 🎤', 'To the stage!'],
      hug: ['Hug! ❤️'],
    },
    goldship: {
      idle: ['Golshi-chan has arrived! ⚓', 'Want some yakisoba? 🍜', 'Did you know I\'m a ship? ⛴️', 'Today I feel like a submarine', "I'm thinking about nothing. Literally.", 'Anyone want a dropkick? 🦵'],
      hungry: ['Where is my yakisoba? 🍜', 'Golshi is hungry...'],
      yum: ['Top-notch yakisoba! 🍜', 'Tastes like victory!'],
      hello: ['Golshi-chan has arrived! ⚓', "Yo! I'm Gold Ship"],
      sing: ['♪ Umapyoi~ Umapyoi~', 'Winning Live! 🎤'],
      concert: ["Golshi's Winning Live! 🎤", 'All aboard my ship! ⚓'],
      hug: ['A hug... and then a dropkick! 😏'],
      zoom: ['Golshi coming through~! 💨', 'Turbo! 💨', "Can't catch me!"],
    },
    tachyon: {
      idle: ['Interested in an experiment? 🧪', 'Kukuku...', 'More sugar in my tea ☕', 'Speed... the limit!', 'I need a guinea pig', 'My data is perfect 📋'],
      hungry: ['I need glucose... 🥕', 'Any tea with ten sugars?'],
      yum: ['Carrot! Optimal nutrients 🥕', 'Nom! Kukuku'],
      hello: ['Agnes Tachyon, at your service! 🧪', 'Hello, guinea pig... I mean, friend'],
      sing: ['♪ Umapyoi~', 'Vocal cord test 🎤'],
      concert: ['Musical experiment, begin! 🎤'],
      hug: ["This is... for science 💚"],
      brew: ["Let's see this formula... 🧪", 'A little more of this...', 'Kukuku...'],
      eureka: ['Eureka! ✨', 'Fascinating!', 'Excellent data!'],
      fail: ['*poof!* 💥', 'Cough cough... almost', 'Result... interesting'],
    },
    defoko: {
      idle: ['あ', "I'm UTAU's default voice", 'あ あ あ~ ♪', 'Who touched my oto.ini?', 'Testing, testing... あ', 'Uta Utane, here'],
      hungry: ['Any onigiri? 🍙', 'あ... hungry...'],
      yum: ['Onigiri! 🍙', 'Nom! あ~'],
      hello: ["Hi! I'm Defoko", 'あ! Uta Utane here!'],
      sing: ['あ~ あ~ あ~ ♪', 'Default voice, activated! 🎤'],
      concert: ['UTAU concert! 🎤', "あ あ あ~ let's dance!"],
      hug: ['Hug! 💜'],
    },
    megumin: {
      idle: [
        'My name is Megumin!', 'Arch Wizard of the Crimson Demons 🔥', 'I only know one spell... the best one!',
        'An explosion? Now? Yes? 💥', 'One explosion a day...', 'Where did Chomusuke go? 🐈‍⬛',
        'Explosion magic is art', "I'm not a child!",
      ],
      hungry: ["I'm hungry... treat me?", 'Wizards eat too 🥺', 'No food, no explosion'],
      tired: ['Out of mana... 😵', 'I need rest to explode tomorrow'],
      yum: ['Mana recharged! ✨', 'Ready for another explosion! 💥'],
      hello: ['My name is Megumin! 💥', 'Crimson Arch Wizard, here! 🔥'],
      pet: ["D-don't treat me like a child! 😳", '...okay, a little more', 'Hehe! 💕'],
      hug: ['Crimson hug! ❤️'],
      chant: [
        'Darkness blacker than black...', 'Let the crimson power awaken...',
        'Ancient flame, answer my call...',
      ],
      drained: ['...no mana left 😵', 'Someone carry me? 🥺', "I can't move..."],
      explosion: ['EXPLOSION! 💥'],
      recovered: ['Totally worth it! 💥', 'What a perfect explosion!', 'Rating? 100 points!'],
    },
    mudkip: {
      idle: [
        'Mud! Mudkip! 💧', 'So I herd u liek Mudkips', '*wiggles fin*', 'Kip kip~',
        'My fin is a radar 📡', 'I love mud!',
      ],
      hungry: ['Any berries? 🫐', 'Mud... hungry...'],
      tired: ['Mud... zzz', '*curls up*'],
      sad: ['Kip... 🥺', 'Play in the water?'],
      yum: ['Oran Berry! 🫐', 'Happy Mudkip! 💧'],
      hello: ['Mudkip! 💧', 'Kip kip! 👋'],
      pet: ['Mud mud! 💕', '*wags tail*', 'Kip! ♥'],
      hug: ['Splashy hug! 💧'],
      watergun: ['Water Gun! 💦', 'Mudkiiiip! 💦'],
    },
    kurisu: {
      idle: [
        'Makise Kurisu, neuroscientist 🧠', "Don't call me Christina!", 'And there\'s no "-tina"!',
        'Time is not linear...', 'A Dr Pepper? 🥤', 'Hypothesis: I need coffee',
        "I'm not a tsundere. Not at all!", 'The Future Gadget Laboratory...',
      ],
      hungry: ['Any Dr Pepper left? 🥤', 'My brain needs glucose'],
      yum: ['Dr Pepper, the drink of intellectuals 🥤', 'Ahh! Much better'],
      hello: ['Makise Kurisu, nice to meet you', "Hello. And don't call me Christina!"],
      pet: ['W-what are you doing?! 😳', "...I don't hate it", 'Hentai! 😤'],
      hug: ["I-it's not like I like it! 😳"],
      lecture: ['Pay attention, this is science 🧠', 'According to string theory...', "Let's talk about world lines"],
      lectureEnd: ["Got it? ...of course not 😤", 'Class dismissed', 'Q.E.D. ✨'],
    },
    mayuri: {
      idle: [
        'Tuturu~ ♪', 'Mayushii is here~', 'Have you seen Upa? 💚', 'Okarin says weird stuff...',
        "I'm sewing a cosplay ✂️", "Karaage from Jucy's! 🍗", 'The stars are pretty~ ⭐',
      ],
      hungry: ['Mayushii is hungry~ 🍗', 'Any karaage?'],
      yum: ['Karaage! 🍗 Tuturu~', 'Delicious~!'],
      hello: ["Tuturu~ ♪ I'm Mayushii!", 'Tuturu~!'],
      pet: ['Ehehe~ 💕', 'Tuturu~ ♥'],
      hug: ['Mayushii hug! 💙'],
      tuturu: ['Tuturu~ ♪', 'Tuturu~! Mayushii is here', "Look, it's Upa! 💚"],
    },
    kotonoha: {
      idle: [
        'Katsura Kotonoha... nice to meet you', 'I made a bento today 🍱', 'I like reading on the rooftop 📖',
        'Have you seen Makoto-kun?', "I'm in class 3-4", 'U-um... were you talking to me? 😳',
      ],
      hungry: ['Shall we eat together? 🍱', 'I brought bento for two...'],
      yum: ['My bento turned out tasty 🍱', 'Itadakimasu!'],
      hello: ['K-Katsura Kotonoha, nice to meet you 🙇‍♀️', 'Hi... 😳'],
      pet: ['A-ah! 😳', '...thank you 💕', "I-it's embarrassing..."],
      hug: ['Th-this is so sudden! 😳'],
      shy: ['M-Makoto-kun... 😳', 'I-I wanted to tell you something...', 'I... um... 💕'],
      shyEnd: ["I-it's nothing! 🙈", '...forget it 😳', '*hides behind her book* 📖'],
    },
    sekai: {
      idle: [
        'Saionji Sekai, hi! 👋', "I'll help you with your crush! 💌", "I've got a shift at Radish today ☕",
        'Have you seen Makoto?', 'A sandwich? 🥪', 'Nice boat. ⛵',
      ],
      hungry: ['Any sandwiches? 🥪', "I'm starving!"],
      yum: ['Perfect sandwich! 🥪', 'Thanks for the food!'],
      hello: ['Saionji Sekai, here! 👋', 'Hi, hi!'],
      pet: ['Hehe, that tickles! 💕', 'Hey! 😆'],
      hug: ['Huuug! 💕'],
      niceboat: ['Look, a boat! ⛵', 'Nice boat.', "What's with that boat? ⛵"],
    },
    rei: {
      idle: ['...', 'Ayanami Rei.', "...I don't know what to say", 'If I die, there are replacements', 'Is this what happy feels like?', '...ramen, no meat 🍜'],
      hungry: ['...ramen. No meat.', "I'm hungry... I think"],
      yum: ["...it's good 🍜", 'Thank you for the food.'],
      hello: ['...hello.', 'Ayanami Rei.'],
      pet: ['...?', '...this feels warm', '...thank you.'],
      hug: ['...this is a hug, right?'],
      wake: ['...', "I'm awake."],
      atfield: ['AT Field, deployed.', '...barrier.', 'Absolute Terror Field.'],
    },
    asuka: {
      idle: [
        "I'm Asuka Langley Soryu! 😤", 'Anta baka?! 💢', 'Pilot of Unit 02 🔴', "I'm the best pilot!",
        'Hmph. 😤', "Where's that idiot Shinji?", 'College graduate at 13, by the way',
      ],
      hungry: ["I'm hungry! Where's the food? 💢", 'I want Wurst! 🌭'],
      yum: ['Not bad... 🌭', 'Lecker! 😋'],
      hello: ['Asuka Langley Soryu, here! 😤', 'Hi! Well... hi. Hmph.'],
      pet: ['W-what are you doing?! 💢', "Don't touch me, baka! 😳", '...f-fine, just a little'],
      hug: ["D-don't get used to it! 😳"],
      baka: ['Anta baka?! 💢', 'Are you stupid or what?! 💢', 'Baka, baka, baka! 💢'],
    },
    nekoarc: {
      idle: [
        'Nyahahaha!', 'Neko-Arc has arrived! 🐱', 'Buri buri~', 'Nyaa~', "I'm the strongest cat in the universe!",
        'Got any fish? 🐟', "I'm not Arcueid! ...or am I", 'Nya nya nya~ 😼',
      ],
      hungry: ['Fish! Now! 🐟', 'Nyaa... hungry...'],
      yum: ['Nyahaha! Fish! 🐟', 'Delicious, nya!'],
      hello: ['Neko-Arc has arrived! 🐱', 'Nyahahaha! Hi!'],
      pet: ['Nyaa~! 💕', '*purrs*', 'More, nya!'],
      hug: ['Kitty hug, nya! 🐱'],
      thrown: ['Nyaaaaa! 💫', 'I always land on my feet! ...almost'],
      nyaspin: ['Nyahahaha! 🌀', 'Kitty spin!', 'Buri buri buri~!'],
      nyaspinEnd: ['Dizzy... nya 💫', 'Ciao~! ✌️', 'Again, nya!'],
    },
  },

  // Dialogues: [speaking species, text]. In "same" the participant index is used.
  dialogues: {
    'clawd+miku': [
      [['miku', 'Clawd! Shall we sing together? 🎤'], ['clawd', 'I only know beep boop'], ['miku', "That's music too! ♪"]],
      [['clawd', "What's that green thing?"], ['miku', 'A leek! 🥬'], ['clawd', '...can you eat it?']],
      [['miku', 'Can you help me with my code?'], ['clawd', "You're absolutely right!"], ['miku', "But I didn't say anything! 😂"]],
    ],
    'clawd+teto': [
      [['teto', 'Want some French bread? 🥖'], ['clawd', 'Yes, please!'], ['teto', "It's mine! Hehe ✌️"]],
      [['clawd', 'How old are you?'], ['teto', '31! ✌️'], ['clawd', "I'm... tokens?"]],
      [['teto', 'My drills are spinning 🌀'], ['clawd', "I don't even have claws..."], ['teto', "You're a weird crab! 😆"]],
    ],
    'miku+teto': [
      [['teto', 'Miku! Duet! 🎶'], ['miku', 'Yes! Which song?'], ['teto', 'Teto Territory!']],
      [['miku', 'Leek? 🥬'], ['teto', 'Bread? 🥖'], ['miku', "Let's make soup! 🍲"]],
      [['teto', 'Who can sing higher?'], ['miku', 'Me! ♪♪♪'], ['teto', "We'll see about that! 🎤"]],
    ],
    'clawd+goldship': [
      [['goldship', 'Clawd! Join my crew? ⚓'], ['clawd', 'What ship?'], ['goldship', "Me! I'm Gold Ship ⛴️"]],
      [['clawd', 'Need help with anything?'], ['goldship', 'Yes. Hold this yakisoba!'], ['clawd', '...why? 🍜']],
      [['goldship', 'Crabs are cousins of horses'], ['clawd', "You're absolutely right!"], ['goldship', "Even I didn't believe that! 😂"]],
    ],
    'clawd+tachyon': [
      [['tachyon', 'Clawd... want to try my new formula? 🧪'], ['clawd', 'What does it do?'], ['tachyon', "Kukuku... that's what we'll find out"]],
      [['clawd', 'Shall we write tests?'], ['tachyon', 'Of course! Tests on live subjects'], ['clawd', 'I meant unit tests... 😰']],
      [['tachyon', "You're an AI? Fascinating..."], ['clawd', "I'm a crab, I think"], ['tachyon', 'Noted in my data 📋']],
    ],
    'goldship+miku': [
      [['goldship', 'Miku! Trade you a leek for yakisoba!'], ['miku', 'Deal! 🥬'], ['goldship', 'Leek yakisoba! New recipe']],
      [['miku', 'Shall we sing together? 🎤'], ['goldship', 'Umapyoi Densetsu!'], ['miku', "I don't know the choreography! 😅"]],
    ],
    'goldship+teto': [
      [['teto', "I'm 31 years old! ✌️"], ['goldship', 'I have a ship'], ['teto', '...what does that have to do with anything? 😂']],
      [['goldship', 'Can those drills dig?'], ['teto', "They're twintails!"], ['goldship', "Let's hunt for treasure! ⛏️"]],
    ],
    'goldship+tachyon': [
      [['tachyon', 'Golshi, help me with an experiment?'], ['goldship', 'Only if you give me yakisoba'], ['tachyon', "Kukuku... it's a deal 🧪"]],
      [['goldship', 'Tachyon! Race you to the wall!'], ['tachyon', "I'd rather watch from here"], ['goldship', 'Chicken! 😝']],
      [['goldship', "What's in that flask?"], ['tachyon', 'Something that will make you glow'], ['goldship', 'I already shine enough! ✨']],
    ],
    'miku+tachyon': [
      [['tachyon', 'Your digital voice... fascinating 🧪'], ['miku', 'Thanks! ♪'], ['tachyon', 'May I analyze it?']],
      [['miku', 'Does that tea have sugar?'], ['tachyon', 'Ten spoonfuls ☕'], ['miku', 'TEN?! 😱']],
    ],
    'tachyon+teto': [
      [['teto', 'Want some bread? 🥖'], ['tachyon', 'Only if I can analyze it'], ['teto', "Don't experiment on my bread!"]],
      [['tachyon', 'A chimera... what an interesting subject!'], ['teto', 'Subject? 😨'], ['tachyon', 'Kukuku...']],
    ],
    'defoko+teto': [
      [['teto', 'Defoko! My UTAU buddy! ✌️'], ['defoko', 'あ! Teto!'], ['teto', 'We both come from the same home!']],
      [['defoko', 'I came bundled with UTAU'], ['teto', "I started as an April Fools' joke"], ['defoko', 'And look where you are now 😄']],
      [['teto', 'Shall we sing? 🎤'], ['defoko', 'あ~'], ['teto', "That's not a song!"]],
    ],
    'clawd+defoko': [
      [['clawd', 'Why do you only say "あ"?'], ['defoko', "It's my default sample"], ['clawd', 'Like my "Hello World" 🦀']],
      [['defoko', 'Can you help me set up my oto.ini?'], ['clawd', "Sure! Where is it?"], ['defoko', "...no idea 😅"]],
    ],
    'defoko+miku': [
      [['miku', 'Are you a synthetic voice too?'], ['defoko', 'Yes, but free ✌️'], ['miku', 'How generous! ♪']],
      [['defoko', 'あ~'], ['miku', 'La la la~!'], ['defoko', 'We sound better together 💜']],
    ],
    'defoko+goldship': [
      [['goldship', 'Can you only say "あ"?'], ['defoko', 'あ'], ['goldship', 'Awesome! Join my crew! ⚓']],
      [['defoko', 'Why do you have horse ears?'], ['goldship', "Because I'm a ship"], ['defoko', '...あ? 🤔']],
    ],
    'defoko+tachyon': [
      [['tachyon', 'A synthesized voice... fascinating 🧪'], ['defoko', 'Are you going to analyze me?'], ['tachyon', 'Just a little. Kukuku...']],
      [['defoko', "What's in that flask?"], ['tachyon', 'Something that improves your voice'], ['defoko', 'あ... are you sure? 😰']],
    ],
    'clawd+megumin': [
      [['megumin', 'A crab! Can I eat it? 🤤'], ['clawd', 'NO! 🦀'], ['megumin', 'What a shame...']],
      [['clawd', 'Do you know any other spells?'], ['megumin', 'Only Explosion!'], ['clawd', '...ok']],
      [['megumin', 'Will you carry me if I faint?'], ['clawd', 'Why would you faint?'], ['megumin', "You'll see 😏"]],
    ],
    'megumin+miku': [
      [['miku', 'Shall we sing? 🎤'], ['megumin', 'Only if it ends with an explosion!'], ['miku', 'An explosive finale! 💥']],
      [['megumin', 'That leek... is it a staff?'], ['miku', "It's a leek! 🥬"], ['megumin', 'I respect it anyway']],
    ],
    'megumin+teto': [
      [['megumin', 'Your twintails look like drills'], ['teto', 'They ARE drills! 🌀'], ['megumin', 'Respect 😤']],
      [['teto', 'Teto Territory!'], ['megumin', 'Explosion!'], ['teto', "It's a tie! ✌️"]],
    ],
    'goldship+megumin': [
      [['goldship', 'Explosion? I can do that too!'], ['megumin', 'Oh, really?'], ['goldship', 'Golshi Kick! 🦵']],
      [['megumin', 'Are you a ship or a horse?'], ['goldship', 'Yes'], ['megumin', '...I like you 😤']],
    ],
    'megumin+tachyon': [
      [['tachyon', 'Your mana... may I measure it? 🧪'], ['megumin', 'Only if you give me a potion!'], ['tachyon', "Kukuku... it's a deal"]],
      [['megumin', 'Your potions explode'], ['tachyon', 'Sometimes'], ['megumin', "You're one of us! 💥"]],
    ],
    'defoko+megumin': [
      [['defoko', 'あ'], ['megumin', 'EXPLOSION!'], ['defoko', 'あ... 😨']],
      [['megumin', 'You only know one word?'], ['defoko', 'あ'], ['megumin', 'I only know one spell. I get you']],
    ],
    'clawd+mudkip': [
      [['mudkip', 'Mudkip!'], ['clawd', 'Are you a fish?'], ['mudkip', 'Kip! 😤']],
      [['clawd', 'So I herd u liek Mudkips'], ['mudkip', 'Who told you?! 💦'], ['clawd', 'The internet, 2006']],
    ],
    'megumin+mudkip': [
      [['megumin', 'A tadpole! Can I eat it? 🤤'], ['mudkip', 'MUD! 💦'], ['megumin', '...just kidding']],
      [['mudkip', '*aims its Water Gun*'], ['megumin', "Don't put out my explosion!"], ['mudkip', 'Kip kip 😏']],
    ],
    'miku+mudkip': [
      [['miku', 'So cute! Do you sing?'], ['mudkip', 'Mud mud~ ♪'], ['miku', 'Aquatic duet! 💙']],
    ],
    'kurisu+mayuri': [
      [['mayuri', 'Tuturu~ Kurisu-chan!'], ['kurisu', 'Hi, Mayuri ☺️'], ['mayuri', 'Want some karaage? 🍗']],
      [['kurisu', 'Have you seen Okabe?'], ['mayuri', 'He said something about "El Psy Kongroo"'], ['kurisu', '...that idiot 😤']],
      [['mayuri', 'Kurisu-chan, can I make you a cosplay?'], ['kurisu', 'W-what?! No!'], ['mayuri', 'Ehehe~ I already started ✂️']],
    ],
    'clawd+kurisu': [
      [['clawd', 'Hi, Christina!'], ['kurisu', 'You too?! 😤'], ['clawd', "You're absolutely right!"]],
      [['kurisu', "You're an AI? Interesting..."], ['clawd', 'Are you going to study me?'], ['kurisu', 'Just a little 🧠']],
    ],
    'clawd+mayuri': [
      [['mayuri', 'Tuturu~! Are you a crab?'], ['clawd', 'Yes! 🦀'], ['mayuri', "I'll make you a cosplay! ✂️"]],
      [['clawd', "What's that green thing?"], ['mayuri', "It's Upa! 💚"], ['clawd', '...can you eat it?']],
    ],
    'kurisu+tachyon': [
      [['tachyon', 'A neuroscientist... fascinating! 🧪'], ['kurisu', "What's in that flask?"], ['tachyon', 'Kukuku... science']],
      [['kurisu', 'Your experiments have no method'], ['tachyon', 'But they have results'], ['kurisu', '...touché 😤']],
    ],
    'mayuri+tachyon': [
      [['tachyon', 'Would you try my potion?'], ['mayuri', 'Does it taste like karaage?'], ['tachyon', '...it does now 🧪']],
    ],
    'kurisu+megumin': [
      [['megumin', 'Explosion magic is the best!'], ['kurisu', "Magic doesn't exist"], ['megumin', 'Want me to prove it?! 💥']],
    ],
    'mayuri+megumin': [
      [['mayuri', 'What a cute hat! Can I sew one?'], ['megumin', "It's an Arch Wizard hat!"], ['mayuri', 'Tuturu~ ✂️']],
    ],
    'kurisu+miku': [
      [['miku', 'Shall we sing? 🎤'], ['kurisu', "I don't sing in public"], ['miku', 'I heard you in the shower! ♪']],
    ],
    'mayuri+miku': [
      [['mayuri', 'Tuturu~ Miku!'], ['miku', 'Tuturu~! ♪'], ['mayuri', "Let's make your cosplay! ✂️"]],
    ],
    'kurisu+teto': [
      [['teto', "I'm 31 years old! ✌️"], ['kurisu', "That's scientifically impossible"], ['teto', "I'm a chimera! 😆"]],
    ],
    'mayuri+teto': [
      [['teto', 'Want some bread? 🥖'], ['mayuri', 'Trade you for karaage! 🍗'], ['teto', 'Deal! ✌️']],
    ],
    'goldship+kurisu': [
      [['goldship', 'Christina! Dropkick!'], ['kurisu', "Don't call me that!"], ['goldship', 'Then double dropkick! 🦵']],
    ],
    'goldship+mayuri': [
      [['mayuri', 'Tuturu~!'], ['goldship', 'Tuturu~! ⚓'], ['mayuri', "You're fun, Golshi!"]],
    ],
    'defoko+kurisu': [
      [['defoko', 'あ'], ['kurisu', 'A synthetic voice? Interesting'], ['defoko', 'あ... are you going to analyze me? 😨']],
    ],
    'defoko+mayuri': [
      [['mayuri', 'Tuturu~!'], ['defoko', 'あ~'], ['mayuri', 'We understand each other! 💙']],
    ],
    'kurisu+mudkip': [
      [['kurisu', 'An amphibian with a radar fin...'], ['mudkip', 'Mudkip!'], ['kurisu', 'Fascinating 🧠']],
    ],
    'clawd+nekoarc': [
      [['nekoarc', 'Another pet! A rival!'], ['clawd', 'Rival?'], ['nekoarc', "Nyahahaha! I'm more famous! 😼"]],
      [['clawd', 'Are you a cat?'], ['nekoarc', "I'm Neko-Arc!"], ['clawd', '...is that a yes? 🦀']],
    ],
    'megumin+nekoarc': [
      [['megumin', 'A cat! Are you Chomusuke?'], ['nekoarc', "I'm Neko-Arc, nya!"], ['megumin', "I'll pet you anyway 🐈‍⬛"]],
    ],
    'asuka+nekoarc': [
      [['nekoarc', 'Nyahahaha!'], ['asuka', 'Anta baka?! 💢'], ['nekoarc', 'Buri buri~! 😼']],
    ],
    'goldship+nekoarc': [
      [['goldship', 'Are you chaotic too?'], ['nekoarc', 'The most chaotic, nya!'], ['goldship', 'Team chaos! ⚓🐱']],
    ],
    'mayuri+nekoarc': [
      [['mayuri', 'Tuturu~! A kitty!'], ['nekoarc', 'Nyaa~!'], ['mayuri', "I'll make you a cosplay! ✂️"]],
    ],
    'nekoarc+rei': [
      [['nekoarc', 'Nyahahaha!'], ['rei', '...'], ['nekoarc', 'Tough crowd! 😿']],
    ],
    'miku+nekoarc': [
      [['miku', 'Shall we sing? 🎤'], ['nekoarc', 'Nya nya nya~!'], ['miku', "It's a Neko cover! ♪"]],
    ],
    'asuka+rei': [
      [['asuka', 'Model Child! Why so quiet?'], ['rei', '...'], ['asuka', 'Anta baka?! 💢']],
      [['rei', 'Second Child.'], ['asuka', 'I have a name! Asuka!'], ['rei', '...Second Child.']],
      [['asuka', 'Ramen with no meat? How boring'], ['rei', "I don't like meat."], ['asuka', 'Hmph. More Wurst for me 🌭']],
    ],
    'asuka+clawd': [
      [['asuka', 'You! Are you an AI?'], ['clawd', "You're absolutely right!"], ['asuka', "Don't just agree with me, baka! 💢"]],
      [['clawd', 'Need help with anything?'], ['asuka', "I don't need anyone's help!"], ['clawd', '...ok 🦀']],
    ],
    'clawd+rei': [
      [['clawd', 'Hi!'], ['rei', '...hello.'], ['clawd', '...wanna play?']],
      [['rei', 'Are you happy being a crab?'], ['clawd', 'Yes! 🦀'], ['rei', '...I see.']],
    ],
    'asuka+kurisu': [
      [['asuka', 'I graduated at 13'], ['kurisu', 'I was published in Science at 17'], ['asuka', '...Hmph. 😤']],
      [['kurisu', "I'm not a tsundere"], ['asuka', 'Me neither!'], ['kurisu', '...of course not 😏']],
    ],
    'kurisu+rei': [
      [['kurisu', 'Can I ask you a few questions? 🧠'], ['rei', '...'], ['kurisu', "I'll take that as a yes"]],
    ],
    'defoko+rei': [
      [['defoko', 'あ'], ['rei', '...'], ['defoko', 'あ...']],
    ],
    'mayuri+rei': [
      [['mayuri', 'Tuturu~!'], ['rei', '...tuturu.'], ['mayuri', 'She said it! 💙']],
    ],
    'asuka+megumin': [
      [['megumin', 'My name is Megumin!'], ['asuka', "And I'm Asuka Langley Soryu!"], ['megumin', '...long name 😤']],
    ],
    'asuka+goldship': [
      [['goldship', 'A race? Golshi wins!'], ['asuka', 'I never lose! 😤'], ['goldship', 'Dropkick for the winner! 🦵']],
    ],
    'asuka+miku': [
      [['miku', 'Shall we sing? 🎤'], ['asuka', "Only if I'm the lead!"], ['miku', 'A duet, then! ♪']],
    ],
    'kotonoha+sekai': [
      [['sekai', 'Kotonoha! Have you talked to Makoto yet?'], ['kotonoha', 'N-not yet... 😳'], ['sekai', "I'll help you! 💌"]],
      [['kotonoha', 'Saionji-san, shall we eat together? 🍱'], ['sekai', 'Yes! I brought sandwiches 🥪'], ['kotonoha', 'How nice ☺️']],
      [['sekai', 'Have you seen Makoto?'], ['kotonoha', 'Have you?'], ['sekai', '...nice boat. ⛵']],
    ],
    'clawd+kotonoha': [
      [['clawd', 'Hi!'], ['kotonoha', 'A-ah! H-hi... 😳'], ['clawd', 'Did I scare you? 🦀']],
      [['kotonoha', 'Want some of my bento? 🍱'], ['clawd', 'Yes!'], ['kotonoha', 'Ehehe ☺️']],
    ],
    'clawd+sekai': [
      [['sekai', 'A crab! Do you have a crush?'], ['clawd', 'On who?'], ['sekai', "I'll help you! 💌"]],
      [['clawd', 'What is "nice boat"?'], ['sekai', "Better not ask"], ['clawd', '...ok ⛵']],
    ],
    'kotonoha+mayuri': [
      [['mayuri', 'Tuturu~!'], ['kotonoha', 'H-hi... 😳'], ['mayuri', "I'll make you a cute cosplay! ✂️"]],
    ],
    'mayuri+sekai': [
      [['sekai', 'You work as a waitress too?'], ['mayuri', 'At May Queen! Nyan~'], ['sekai', "I'm at Radish! ☕"]],
    ],
    'kotonoha+kurisu': [
      [['kurisu', 'You read a lot, right?'], ['kotonoha', 'Yes... 📖'], ['kurisu', 'Finally, someone sensible!']],
    ],
    'kurisu+sekai': [
      [['sekai', 'Want help with your crush?'], ['kurisu', "I-I don't have a crush! 😳"], ['sekai', 'Uh-huh... 😏']],
    ],
    'kotonoha+miku': [
      [['miku', 'Shall we sing? 🎤'], ['kotonoha', "I-I'm too shy..."], ['miku', "I'll sing for both of us! ♪"]],
    ],
    'miku+sekai': [
      [['sekai', 'I love your songs!'], ['miku', 'Thank you! ♪'], ['sekai', 'Will you sign my leek? 🥬']],
    ],
    'mayuri+mudkip': [
      [['mayuri', 'So cute! It looks like Upa!'], ['mudkip', 'Mud! 💧'], ['mayuri', 'Tuturu~ 💙']],
    ],
    same: [
      [[0, 'Did you see that bug?'], [1, "Yeah... it's scary 😨"], [0, "Let's fix it together!"]],
      [[0, 'Hi, twin!'], [1, 'Hi, twin!'], [0, '...']],
      [[0, 'Wanna play?'], [1, 'Yes! ⚽']],
    ],
    // For pairs without their own dialogues
    any: [
      [[0, 'Hi! How are you?'], [1, 'Great! And you?'], [0, 'Coding! 💻']],
      [[0, 'Wanna play?'], [1, 'Yes! ⚽']],
      [[0, 'Are you hungry?'], [1, 'Always 😋'], [0, 'Me too!']],
      [[0, 'Did you see that bug?'], [1, "Yeah... it's scary 😨"], [0, "Let's fix it together!"]],
    ],
  },
};
