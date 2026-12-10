// Textos en español (idioma base: si falta una frase en otro idioma, se usa la de aquí)
(window.CLAWD_LANG = window.CLAWD_LANG || {}).es = {
  // Textos de la interfaz del panel
  ui: {
    hunger: 'Comida', energy: 'Energía', happy: 'Felicidad', empty: 'Invoca una mascota con ➕',
    buttons: {
      feed: 'Dar una galleta', play: 'Lanzar la pelota (o haz clic en el suelo)', sleep: 'Dormir', code: 'Programar',
      dance: 'Bailar', wave: 'Saludar', special: 'Animación especial de la mascota seleccionada (haz clic en una para elegirla)',
      social: 'Jugar juntos', spawn: 'Invocar un compañero', remove: 'Despedir a una mascota',
    },
  },
  phrases: {
    idle: [
      "You're absolutely right!", '¿Refactorizamos algo?', 'Leyendo el README...', '¿Un café? ☕',
      'Pensando... 🤔', '*clic clic clic*', '¡Todo compila! 🎉', 'Hola 👋', 'git commit -m "magia"',
      '¿Y si agregamos tests?', 'Mmm, buen código', 'Puedo ayudarte con eso',
    ],
    hungry: ['Tengo hambre... 🍪', '¿Hay galletas?', 'Necesito tokens... digo, comida'],
    tired: ['Qué sueño... 😴', 'Necesito una siesta', '*bosteza*'],
    sad: ['¿Jugamos? ⚽', 'Me siento solito...', 'Acaríciame 🥺'],
    pet: ['¡Jeje! 💕', '¡Me encanta!', '♥', '¡Otra vez!', '*feliz*'],
    save: ['¡Guardado! 💾', 'Ctrl+S, mi favorito', '¡Bien hecho!', '✨ Nice ✨'],
    error: ['Hmm... ¿un bug? 🐛', 'Algo se rompió...', 'Veamos ese error 🔍', 'Rojo... 😬'],
    fixed: ['¡Bug aplastado! ✨', '¡Sin errores! 🎉', '¡Lo logramos!'],
    typing: ['¡Te ayudo!', 'Programemos juntos', 'Yo también 💻'],
    codeDone: ['¡Listo! Tests en verde ✅', 'Push a producción 🚀', 'Refactor completo', 'LGTM 👍', '¡Funciona en mi máquina!'],
    yum: ['¡Ñam ñam! 😋', '¡Delicioso!', 'Más galletas, porfa'],
    wake: ['¡Como nuevo! ☀️', '¡A programar!', '*se estira*'],
    grumpy: ['5 minutitos más...', 'Zzz... ¿eh?'],
    ball: ['¡Gol! ⚽', '¡Wiii!', '¡Otra vez!'],
    thrown: ['¡Uf!', '¡Wiii!', 'Mareado... 💫'],
    hello: ['¡Hola! 👋', '¡Hey!', '¡Hola, humano!'],
    hug: ['¡Abracito! 🤗'],
    sing: ['♪ La la la~'],
    concert: ['¡Concierto! 🎤'],
    wet: ['¡Me mojaste! 💦', '¡Agua fría! 🥶', '¡Oye! 💦'],
    bakaVictim: ['¿E-eh? 😰', '¿Yo qué hice?', '...'],
    highfive: ['¡Choca esos cinco! ✋'],
    clap: ['¡Clap!'],
    tagStart: ['¡A pillarte! 🏃'],
    tagCaught: ['¡Te pillé!', '¡Pillado! 😆'],
    rideAsk: ['¡Súbeme, Clawd!', '¡Llévame! 🦀'],
    rideWee: ['¡Wiii! 🎉'],
    rideEnd: ['¡Uf, pesas!', '¿Otra vuelta?'],
    concertThanks: ['¡Gracias! 💖'],
    concertCheer: ['¡Bravo!', '👏👏', '¡Otra!'],
    dropkickStart: ['Jejeje... 😏', '¡Prepárate~!', '¡Ahí voy!'],
    pow: ['¡POW!'],
    dropkickHit: ['¡Golshi Kick! 🦵', '¡Strike! 😎'],
    dropkickVictim: ['¡¿Eeeh?!', '¡Auch! 💫', '¡¿Por quéee?!'],
    dropkickMiss: ['¿Fallé? 😅'],
    experimentStart: ['Tengo algo para ti~ 🧪', '¿Me ayudas con un experimento?'],
    experimentWary: ['¿Es seguro? 😰', '...¿qué es esto?', 'Huele raro...'],
    experimentGlow: ['¡Estoy brillando! ✨', '¿¡Qué me pasó!?', '¡Me siento rapidísimo!'],
    experimentSuccess: ['¡Fascinante! 🧪', '¡Datos excelentes!', 'Kukuku... ¡éxito!'],
    needFriend: ['Invita a un amigo con ➕'],
    busy: ['Están ocupados...'],
    claudeStart: ['¡Claude se puso a trabajar! 💻', '¡A programar con Claude!', '¡Vamos, equipo! 🦀'],
    claude_read: ['Leyendo el código... 📖', 'Mmm, interesante...', 'Revisando archivos 🔍'],
    claude_edit: ['¡Editando! ✏️', 'Cambiando unas líneas...', 'Refactor en curso 🛠️'],
    claude_bash: ['Ejecutando comandos ⌨️', '¿Pasarán los tests? 🤞', 'npm run... algo'],
    claude_web: ['Buscando en internet 🌐', 'Investigando... 🔎'],
    claude_agent: ['¡Refuerzos! Llamé a un subagente 🤖', 'Delegando tareas...'],
    claudeWork: ['Trabajando... 💻', 'Pensando... 🤔'],
    claudeHelp: ['¡Tú puedes, Clawd! 💪', '¿Te ayudo con eso?', 'Yo reviso los tests ✅', 'Pair programming~ 👥', '¡Qué buen código!', 'Te traigo café ☕'],
    claudeNeedsYou: ['¡Te necesitan! 👋', 'Claude te espera 🙋', '¡Psst! Mira la terminal'],
    claudeDone: ['¡Listo! ✅', '¡Claude terminó! 🎉', '¡Buen trabajo en equipo! 🙌'],
  },

  special: {
    clawd: { hug: ['¡Abrazo de cangrejo! 🦀', '¡Abracito! 🤗'] },
    miku: {
      idle: ['Miku Miku ni shite ageru ♪', '¿Cantamos? 🎤', '¡Puerros! 🥬', '39 ♪ ¡Gracias!', 'Ievan Polkka~ 🎶', 'Mi voz es 100% digital'],
      hungry: ['Quiero un puerro... 🥬', '¿Hay puerros?'],
      yum: ['¡Puerro delicioso! 🥬', '¡Ñam! ♪'],
      hello: ['¡Hola! Soy Miku ♪', '¡Hatsune Miku, presente! 🎤'],
      sing: ['♪ La la la~', '¡Escuchen esto! 🎤', 'Ievan Polkka~ 🥬'],
      concert: ['¡Todos a bailar! 🎶', '¡Concierto sorpresa! 🎤'],
      hug: ['¡Abrazo! 💙'],
    },
    teto: {
      idle: ['¡Kasane Teto, 31 años! ✌️', '¿Pan francés? 🥖', 'Mis taladros giran 🌀', 'Teto Territory~', 'Soy una quimera, ¿sabías?', '¡No soy una broma de abril!'],
      hungry: ['¿Y mi pan? 🥖', 'Quiero baguette...'],
      yum: ['¡Baguette! 🥖', '¡Pan del bueno!'],
      hello: ['¡Teto aquí! ✌️', '¡Hola! Soy Kasane Teto'],
      sing: ['♪ Teto Territory~', '¡Mi turno! 🎤'],
      concert: ['¡Show de Teto! 🎤', '¡Al escenario!'],
      hug: ['¡Abrazo! ❤️'],
    },
    goldship: {
      idle: ['¡Golshi-chan ha llegado! ⚓', '¿Quieres yakisoba? 🍜', '¿Sabías que soy un barco? ⛴️', 'Hoy me siento como un submarino', 'Estoy pensando en nada. Literalmente.', '¿Alguien quiere un dropkick? 🦵'],
      hungry: ['¿Y mi yakisoba? 🍜', 'Golshi tiene hambre...'],
      yum: ['¡Yakisoba de la buena! 🍜', '¡Sabe a victoria!'],
      hello: ['¡Golshi-chan ha llegado! ⚓', '¡Yo! Soy Gold Ship'],
      sing: ['♪ Umapyoi~ Umapyoi~', '¡Winning Live! 🎤'],
      concert: ['¡Winning Live de Golshi! 🎤', '¡Todos a mi barco! ⚓'],
      hug: ['¡Abrazo... y luego dropkick! 😏'],
      zoom: ['¡Golshi pasa~! 💨', '¡Turbo! 💨', '¡No me alcanzan!'],
    },
    tachyon: {
      idle: ['¿Te interesa un experimento? 🧪', 'Kukuku...', 'Más azúcar en mi té ☕', 'La velocidad... ¡el límite!', 'Necesito un conejillo de indias', 'Mis datos son perfectos 📋'],
      hungry: ['Necesito glucosa... 🥕', '¿Hay té con diez de azúcar?'],
      yum: ['¡Zanahoria! Nutrientes óptimos 🥕', '¡Ñam! Kukuku'],
      hello: ['¡Agnes Tachyon, a tu servicio! 🧪', 'Hola, conejillo... digo, amigo'],
      sing: ['♪ Umapyoi~', 'Prueba de cuerdas vocales 🎤'],
      concert: ['Experimento musical, ¡comienza! 🎤'],
      hug: ['Esto es... por la ciencia 💚'],
      brew: ['Veamos esta fórmula... 🧪', 'Un poquito más de esto...', 'Kukuku...'],
      eureka: ['¡Eureka! ✨', '¡Fascinante!', '¡Datos excelentes!'],
      fail: ['*¡puf!* 💥', 'Cof cof... casi', 'Resultado... interesante'],
    },
    defoko: {
      idle: ['あ', 'Soy la voz por defecto de UTAU', 'あ あ あ~ ♪', '¿Quién tocó mi oto.ini?', 'Probando, probando... あ', 'Uta Utane, presente'],
      hungry: ['¿Hay onigiri? 🍙', 'あ... hambre...'],
      yum: ['¡Onigiri! 🍙', '¡Ñam! あ~'],
      hello: ['¡Hola! Soy Defoko', 'あ! ¡Uta Utane aquí!'],
      sing: ['あ~ あ~ あ~ ♪', '¡Voz por defecto, activada! 🎤'],
      concert: ['¡Concierto UTAU! 🎤', 'あ あ あ~ ¡a bailar!'],
      hug: ['¡Abrazo! 💜'],
    },
    megumin: {
      idle: [
        '¡Mi nombre es Megumin!', 'Archimaga de los Demonios Carmesí 🔥', 'Solo sé un hechizo... ¡el mejor!',
        '¿Una explosión? ¿Ahora? ¿Sí? 💥', 'Una explosión al día...', '¿Dónde se metió Chomusuke? 🐈‍⬛',
        'La magia de explosión es arte', '¡No soy una niña!',
      ],
      hungry: ['Tengo hambre... ¿me invitas?', 'Los magos también comen 🥺', 'Sin comida no hay explosión'],
      tired: ['Sin maná... 😵', 'Necesito descansar para explotar mañana'],
      yum: ['¡Maná recargado! ✨', '¡Lista para otra explosión! 💥'],
      hello: ['¡Mi nombre es Megumin! 💥', '¡Archimaga carmesí, presente! 🔥'],
      pet: ['¡N-no me trates como niña! 😳', '...bueno, un poquito más', '¡Jeje! 💕'],
      hug: ['¡Abrazo carmesí! ❤️'],
      chant: [
        'Oscuridad más negra que la noche...', 'Que el poder carmesí despierte...',
        'Fuego ancestral, responde a mi llamado...',
      ],
      drained: ['...no me queda maná 😵', '¿Alguien me carga? 🥺', 'No puedo moverme...'],
      explosion: ['¡EXPLOSIÓN! 💥'],
      recovered: ['¡Valió la pena! 💥', '¡Qué explosión tan perfecta!', '¿Le pongo nota? ¡100 puntos!'],
    },
    mudkip: {
      idle: [
        '¡Mud! ¡Mudkip! 💧', 'So I herd u liek Mudkips', '*mueve la aleta*', 'Kip kip~',
        'Mi aleta es un radar 📡', '¡Me encanta el barro!',
      ],
      hungry: ['¿Hay bayas? 🫐', 'Mud... hambre...'],
      tired: ['Mud... zzz', '*se acurruca*'],
      sad: ['Kip... 🥺', '¿Jugamos en el agua?'],
      yum: ['¡Baya Aranja! 🫐', '¡Mudkip feliz! 💧'],
      hello: ['¡Mudkip! 💧', '¡Kip kip! 👋'],
      pet: ['¡Mud mud! 💕', '*agita la cola*', '¡Kip! ♥'],
      hug: ['¡Abrazo mojado! 💧'],
      watergun: ['¡Pistola Agua! 💦', '¡Mudkiiiip! 💦'],
    },
    kurisu: {
      idle: [
        'Makise Kurisu, neurocientífica 🧠', '¡No me llames Christina!', '¡Y no hay "-tina"!',
        'El tiempo no es lineal...', '¿Un Dr Pepper? 🥤', 'Hipótesis: necesito café',
        'No soy tsundere. ¡Para nada!', 'El Laboratorio de Gadgets del Futuro...',
      ],
      hungry: ['¿Queda Dr Pepper? 🥤', 'Mi cerebro necesita glucosa'],
      yum: ['Dr Pepper, la bebida intelectual 🥤', '¡Ahh! Mucho mejor'],
      hello: ['Makise Kurisu, mucho gusto', 'Hola. ¡Y no me digas Christina!'],
      pet: ['¡¿Q-qué haces?! 😳', '...no me desagrada', '¡Hentai! 😤'],
      hug: ['¡N-no es que me guste! 😳'],
      lecture: ['Presta atención, esto es ciencia 🧠', 'Según la teoría de cuerdas...', 'Hablemos de líneas de mundo'],
      lectureEnd: ['¿Entendiste? ...claro que no 😤', 'Fin de la clase', 'Q.E.D. ✨'],
    },
    mayuri: {
      idle: [
        'Tuturu~ ♪', 'Mayushii está aquí~', '¿Has visto a Upa? 💚', 'Okarin dice cosas raras...',
        'Estoy cosiendo un cosplay ✂️', '¡Karaage de Jucy\'s! 🍗', 'Las estrellas son bonitas~ ⭐',
      ],
      hungry: ['Mayushii tiene hambre~ 🍗', '¿Hay karaage?'],
      yum: ['¡Karaage! 🍗 Tuturu~', '¡Delicioso~!'],
      hello: ['Tuturu~ ♪ ¡Soy Mayushii!', '¡Tuturu~!'],
      pet: ['Ehehe~ 💕', 'Tuturu~ ♥'],
      hug: ['¡Abrazo de Mayushii! 💙'],
      tuturu: ['Tuturu~ ♪', '¡Tuturu~! Mayushii está aquí', '¡Mira, es Upa! 💚'],
    },
    kotonoha: {
      idle: [
        'Katsura Kotonoha... mucho gusto', 'Hoy hice un bento 🍱', 'Me gusta leer en la azotea 📖',
        '¿Ha visto a Makoto-kun?', 'Soy de la clase 3-4', 'E-este... ¿me hablabas a mí? 😳',
      ],
      hungry: ['¿Comemos juntos? 🍱', 'Traje bento para dos...'],
      yum: ['Me quedó rico el bento 🍱', '¡Itadakimasu!'],
      hello: ['K-Katsura Kotonoha, mucho gusto 🙇‍♀️', 'Hola... 😳'],
      pet: ['¡A-ah! 😳', '...gracias 💕', 'M-me da vergüenza...'],
      hug: ['¡E-esto es muy repentino! 😳'],
      shy: ['M-Makoto-kun... 😳', 'Q-quería decirte algo...', 'Yo... este... 💕'],
      shyEnd: ['¡N-no es nada! 🙈', '...olvídalo 😳', '*se esconde detrás del libro* 📖'],
    },
    sekai: {
      idle: [
        'Saionji Sekai, ¡hola! 👋', '¡Te ayudo con tu crush! 💌', 'Hoy tengo turno en Radish ☕',
        '¿Viste a Makoto?', '¿Un sándwich? 🥪', 'Nice boat. ⛵',
      ],
      hungry: ['¿Hay sándwiches? 🥪', '¡Me muero de hambre!'],
      yum: ['¡Sándwich perfecto! 🥪', '¡Gracias por la comida!'],
      hello: ['¡Saionji Sekai, presente! 👋', '¡Hola, hola!'],
      pet: ['¡Jeje, cosquillas! 💕', '¡Oye! 😆'],
      hug: ['¡Abrazooo! 💕'],
      niceboat: ['¡Miren, un barco! ⛵', 'Nice boat.', '¿Y ese barco? ⛵'],
    },
    rei: {
      idle: ['...', 'Ayanami Rei.', '...no sé qué decir', 'Si me muero, hay reemplazo', '¿Esto es estar feliz?', '...ramen sin carne 🍜'],
      hungry: ['...ramen. Sin carne.', 'Tengo hambre... creo'],
      yum: ['...está rico 🍜', 'Gracias por la comida.'],
      hello: ['...hola.', 'Ayanami Rei.'],
      pet: ['...?', '...esto se siente cálido', '...gracias.'],
      hug: ['...esto es un abrazo, ¿verdad?'],
      wake: ['...', 'Ya desperté.'],
      atfield: ['AT Field, desplegado.', '...barrera.', 'Campo de terror absoluto.'],
    },
    asuka: {
      idle: [
        '¡Soy Asuka Langley Soryu! 😤', '¡¿Anta baka?! 💢', 'Piloto de la Unidad 02 🔴', '¡Soy la mejor piloto!',
        'Hmph. 😤', '¿Dónde está el tonto de Shinji?', 'Graduada de universidad a los 13 años, por cierto',
      ],
      hungry: ['¡Tengo hambre! ¿Y la comida? 💢', '¡Quiero Wurst! 🌭'],
      yum: ['Nada mal... 🌭', '¡Lecker! 😋'],
      hello: ['¡Asuka Langley Soryu, presente! 😤', '¡Hola! Bueno... hola. Hmph.'],
      pet: ['¡¿Q-qué haces?! 💢', '¡No me toques, baka! 😳', '...b-bueno, solo un poco'],
      hug: ['¡N-no te acostumbres! 😳'],
      baka: ['¡¿Anta baka?! 💢', '¡¿Eres tonto o qué?! 💢', '¡Baka, baka, baka! 💢'],
      // Solo los jueves: el meme "Feliz jueves". Nació en español: los otros idiomas no lo traducen
      juevesBanner: ['¡FELIZ JUEVES!'],
      jueves: ['¡Feliz jueves! 🎉', '¡FELIZ JUEVES! 😤', 'Hoy es jueves. ¡Feliz jueves! 🎉', 'Que tengas un feliz jueves 😤'],
    },
    nekoarc: {
      idle: [
        '¡Nyahahaha!', '¡Neko-Arc ha llegado! 🐱', 'Buri buri~', 'Nyaa~', '¡Soy la gata más fuerte del universo!',
        '¿Tienes pescado? 🐟', '¡No soy Arcueid! ...o sí', 'Nya nya nya~ 😼',
      ],
      hungry: ['¡Pescado! ¡Ahora! 🐟', 'Nyaa... hambre...'],
      yum: ['¡Nyahaha! ¡Pescado! 🐟', '¡Delicioso, nya!'],
      hello: ['¡Neko-Arc ha llegado! 🐱', '¡Nyahahaha! ¡Hola!'],
      pet: ['¡Nyaa~! 💕', '*ronronea*', '¡Más, nya!'],
      hug: ['¡Abrazo gatuno, nya! 🐱'],
      thrown: ['¡Nyaaaaa! 💫', '¡Siempre caigo de pie! ...casi'],
      nyaspin: ['¡Nyahahaha! 🌀', '¡Giro gatuno!', '¡Buri buri buri~!'],
      nyaspinEnd: ['Mareada... nya 💫', '¡Ciao~! ✌️', '¡Otra vez, nya!'],
    },
  },

  // Diálogos: [especie que habla, texto]. En "same" se usa el índice del participante.
  dialogues: {
    'clawd+miku': [
      [['miku', '¡Clawd! ¿Cantamos juntos? 🎤'], ['clawd', 'Solo sé hacer beep boop'], ['miku', '¡Eso también es música! ♪']],
      [['clawd', '¿Qué es eso verde?'], ['miku', '¡Un puerro! 🥬'], ['clawd', '...¿se come?']],
      [['miku', '¿Me ayudas con mi código?'], ['clawd', "You're absolutely right!"], ['miku', '¡Pero si no dije nada! 😂']],
    ],
    'clawd+teto': [
      [['teto', '¿Quieres pan francés? 🥖'], ['clawd', '¡Sí, por favor!'], ['teto', '¡Es mío! Jeje ✌️']],
      [['clawd', '¿Cuántos años tienes?'], ['teto', '¡31! ✌️'], ['clawd', 'Yo tengo... ¿tokens?']],
      [['teto', 'Mis taladros giran 🌀'], ['clawd', 'Yo no tengo pinzas...'], ['teto', '¡Eres un cangrejo raro! 😆']],
    ],
    'miku+teto': [
      [['teto', '¡Miku! ¡Dueto! 🎶'], ['miku', '¡Sí! ¿Cuál canción?'], ['teto', '¡Teto Territory!']],
      [['miku', '¿Puerro? 🥬'], ['teto', '¿Pan? 🥖'], ['miku', '¡Hagamos sopa! 🍲']],
      [['teto', '¿Quién canta más agudo?'], ['miku', '¡Yo! ♪♪♪'], ['teto', '¡Ya veremos! 🎤']],
    ],
    'clawd+goldship': [
      [['goldship', '¡Clawd! ¿Te unes a mi tripulación? ⚓'], ['clawd', '¿De qué barco?'], ['goldship', '¡De mí! Soy Gold Ship ⛴️']],
      [['clawd', '¿Te ayudo con algo?'], ['goldship', 'Sí. ¡Sostén esta yakisoba!'], ['clawd', '...¿por qué? 🍜']],
      [['goldship', 'Los cangrejos son primos de los caballos'], ['clawd', "You're absolutely right!"], ['goldship', '¡Ni yo me lo creí! 😂']],
    ],
    'clawd+tachyon': [
      [['tachyon', 'Clawd... ¿pruebas mi nueva fórmula? 🧪'], ['clawd', '¿Qué hace?'], ['tachyon', 'Kukuku... eso queremos averiguar']],
      [['clawd', '¿Escribimos tests?'], ['tachyon', '¡Claro! Tests en sujetos vivos'], ['clawd', 'Yo decía unit tests... 😰']],
      [['tachyon', '¿Eres una IA? Fascinante...'], ['clawd', 'Soy un cangrejo, creo'], ['tachyon', 'Anotado en mis datos 📋']],
    ],
    'goldship+miku': [
      [['goldship', '¡Miku! ¡Cambio puerro por yakisoba!'], ['miku', '¡Trato! 🥬'], ['goldship', '¡Yakisoba con puerro! Nueva receta']],
      [['miku', '¿Cantamos juntas? 🎤'], ['goldship', '¡Umapyoi Densetsu!'], ['miku', '¡No me sé la coreografía! 😅']],
    ],
    'goldship+teto': [
      [['teto', '¡Tengo 31 años! ✌️'], ['goldship', 'Yo tengo un barco'], ['teto', '...¿y eso qué tiene que ver? 😂']],
      [['goldship', '¿Esos taladros sirven para excavar?'], ['teto', '¡Son coletas!'], ['goldship', '¡Busquemos un tesoro! ⛏️']],
    ],
    'goldship+tachyon': [
      [['tachyon', 'Golshi, ¿me ayudas con un experimento?'], ['goldship', 'Solo si me das yakisoba'], ['tachyon', 'Kukuku... trato hecho 🧪']],
      [['goldship', '¡Tachyon! ¡Carrera hasta la pared!'], ['tachyon', 'Prefiero observarte desde aquí'], ['goldship', '¡Cobarde! 😝']],
      [['goldship', '¿Qué hay en ese frasco?'], ['tachyon', 'Algo que te hará brillar'], ['goldship', '¡Ya brillo bastante! ✨']],
    ],
    'miku+tachyon': [
      [['tachyon', 'Tu voz digital... fascinante 🧪'], ['miku', '¡Gracias! ♪'], ['tachyon', '¿Me dejas analizarla?']],
      [['miku', '¿Ese té tiene azúcar?'], ['tachyon', 'Diez cucharadas ☕'], ['miku', '¡¿Diez?! 😱']],
    ],
    'tachyon+teto': [
      [['teto', '¿Quieres pan? 🥖'], ['tachyon', 'Solo si puedo analizarlo'], ['teto', '¡No experimentes con mi pan!']],
      [['tachyon', 'Una quimera... ¡qué sujeto tan interesante!'], ['teto', '¿Sujeto? 😨'], ['tachyon', 'Kukuku...']],
    ],
    'defoko+teto': [
      [['teto', '¡Defoko! ¡Compañera de UTAU! ✌️'], ['defoko', 'あ! ¡Teto!'], ['teto', '¡Las dos venimos de la misma casa!']],
      [['defoko', 'Yo vine incluida con UTAU'], ['teto', 'Yo empecé como broma de abril'], ['defoko', 'Y mira dónde estás ahora 😄']],
      [['teto', '¿Cantamos? 🎤'], ['defoko', 'あ~'], ['teto', '¡Eso no es una canción!']],
    ],
    'clawd+defoko': [
      [['clawd', '¿Por qué solo dices "あ"?'], ['defoko', 'Es mi muestra por defecto'], ['clawd', 'Como mi "Hello World" 🦀']],
      [['defoko', '¿Me ayudas a configurar mi oto.ini?'], ['clawd', '¡Claro! ¿Dónde está?'], ['defoko', '...no sé 😅']],
    ],
    'defoko+miku': [
      [['miku', '¿Tú también eres una voz sintética?'], ['defoko', 'Sí, pero gratis ✌️'], ['miku', '¡Qué generosa! ♪']],
      [['defoko', 'あ~'], ['miku', '¡La la la~!'], ['defoko', 'Suena mejor juntas 💜']],
    ],
    'defoko+goldship': [
      [['goldship', '¿Solo sabes decir "あ"?'], ['defoko', 'あ'], ['goldship', '¡Genial! ¡Únete a mi tripulación! ⚓']],
      [['defoko', '¿Por qué tienes orejas de caballo?'], ['goldship', 'Porque soy un barco'], ['defoko', '...あ? 🤔']],
    ],
    'defoko+tachyon': [
      [['tachyon', 'Una voz sintetizada... fascinante 🧪'], ['defoko', '¿Me vas a analizar?'], ['tachyon', 'Solo un poquito. Kukuku...']],
      [['defoko', '¿Qué hay en ese frasco?'], ['tachyon', 'Algo que mejora la voz'], ['defoko', 'あ... ¿seguro? 😰']],
    ],
    'clawd+megumin': [
      [['megumin', '¡Un cangrejo! ¿Se come? 🤤'], ['clawd', '¡NO! 🦀'], ['megumin', 'Qué lástima...']],
      [['clawd', '¿Sabes otros hechizos?'], ['megumin', '¡Solo Explosión!'], ['clawd', '...ok']],
      [['megumin', '¿Me cargarás si me desmayo?'], ['clawd', '¿Por qué te desmayarías?'], ['megumin', 'Ya verás 😏']],
    ],
    'megumin+miku': [
      [['miku', '¿Cantamos? 🎤'], ['megumin', '¡Solo si termina en explosión!'], ['miku', '¡Un final explosivo! 💥']],
      [['megumin', 'Ese puerro... ¿es un báculo?'], ['miku', '¡Es un puerro! 🥬'], ['megumin', 'Igual lo respeto']],
    ],
    'megumin+teto': [
      [['megumin', 'Tus coletas parecen taladros'], ['teto', '¡Son taladros! 🌀'], ['megumin', 'Respeto 😤']],
      [['teto', '¡Teto Territory!'], ['megumin', '¡Explosión!'], ['teto', '¡Empate! ✌️']],
    ],
    'goldship+megumin': [
      [['goldship', '¿Explosión? ¡Yo también sé!'], ['megumin', '¿Ah, sí?'], ['goldship', '¡Golshi Kick! 🦵']],
      [['megumin', '¿Eres un barco o un caballo?'], ['goldship', 'Sí'], ['megumin', '...me caes bien 😤']],
    ],
    'megumin+tachyon': [
      [['tachyon', 'Tu maná... ¿puedo medirlo? 🧪'], ['megumin', '¡Solo si me das una poción!'], ['tachyon', 'Kukuku... trato hecho']],
      [['megumin', 'Tus pócimas explotan'], ['tachyon', 'A veces'], ['megumin', '¡Eres de las mías! 💥']],
    ],
    'defoko+megumin': [
      [['defoko', 'あ'], ['megumin', '¡EXPLOSIÓN!'], ['defoko', 'あ... 😨']],
      [['megumin', '¿Solo sabes una palabra?'], ['defoko', 'あ'], ['megumin', 'Yo solo sé un hechizo. Te entiendo']],
    ],
    'clawd+mudkip': [
      [['mudkip', '¡Mudkip!'], ['clawd', '¿Eres un pez?'], ['mudkip', '¡Kip! 😤']],
      [['clawd', 'So I herd u liek Mudkips'], ['mudkip', '¡¿Quién te dijo?! 💦'], ['clawd', 'Internet, 2006']],
    ],
    'megumin+mudkip': [
      [['megumin', '¡Un renacuajo! ¿Se come? 🤤'], ['mudkip', '¡MUD! 💦'], ['megumin', '...era broma']],
      [['mudkip', '*apunta su Pistola Agua*'], ['megumin', '¡No apagues mi explosión!'], ['mudkip', 'Kip kip 😏']],
    ],
    'miku+mudkip': [
      [['miku', '¡Qué lindo! ¿Cantas?'], ['mudkip', 'Mud mud~ ♪'], ['miku', '¡Dueto acuático! 💙']],
    ],
    'kurisu+mayuri': [
      [['mayuri', '¡Tuturu~ Kurisu-chan!'], ['kurisu', 'Hola, Mayuri ☺️'], ['mayuri', '¿Quieres karaage? 🍗']],
      [['kurisu', '¿Has visto a Okabe?'], ['mayuri', 'Dijo algo de "El Psy Kongroo"'], ['kurisu', '...ese idiota 😤']],
      [['mayuri', 'Kurisu-chan, ¿te hago un cosplay?'], ['kurisu', '¡¿Q-qué?! ¡No!'], ['mayuri', 'Ehehe~ ya lo empecé ✂️']],
    ],
    'clawd+kurisu': [
      [['clawd', '¡Hola, Christina!'], ['kurisu', '¡¿Tú también?! 😤'], ['clawd', "You're absolutely right!"]],
      [['kurisu', '¿Eres una IA? Interesante...'], ['clawd', '¿Me vas a estudiar?'], ['kurisu', 'Solo un poquito 🧠']],
    ],
    'clawd+mayuri': [
      [['mayuri', '¡Tuturu~! ¿Eres un cangrejo?'], ['clawd', '¡Sí! 🦀'], ['mayuri', '¡Te haré un cosplay! ✂️']],
      [['clawd', '¿Qué es eso verde?'], ['mayuri', '¡Es Upa! 💚'], ['clawd', '...¿se come?']],
    ],
    'kurisu+tachyon': [
      [['tachyon', 'Una neurocientífica... ¡fascinante! 🧪'], ['kurisu', '¿Qué hay en ese frasco?'], ['tachyon', 'Kukuku... ciencia']],
      [['kurisu', 'Tus experimentos no tienen método'], ['tachyon', 'Pero sí resultados'], ['kurisu', '...touché 😤']],
    ],
    'mayuri+tachyon': [
      [['tachyon', '¿Probarías mi pócima?'], ['mayuri', '¿Sabe a karaage?'], ['tachyon', '...ahora sí 🧪']],
    ],
    'kurisu+megumin': [
      [['megumin', '¡La magia de explosión es lo mejor!'], ['kurisu', 'La magia no existe'], ['megumin', '¡¿Quieres comprobarlo?! 💥']],
    ],
    'mayuri+megumin': [
      [['mayuri', '¡Qué lindo sombrero! ¿Lo coso?'], ['megumin', '¡Es un sombrero de archimaga!'], ['mayuri', 'Tuturu~ ✂️']],
    ],
    'kurisu+miku': [
      [['miku', '¿Cantamos? 🎤'], ['kurisu', 'No canto en público'], ['miku', '¡Te escuché en la ducha! ♪']],
    ],
    'mayuri+miku': [
      [['mayuri', '¡Tuturu~ Miku!'], ['miku', '¡Tuturu~! ♪'], ['mayuri', '¡Hagamos tu cosplay! ✂️']],
    ],
    'kurisu+teto': [
      [['teto', '¡Tengo 31 años! ✌️'], ['kurisu', 'Eso es científicamente imposible'], ['teto', '¡Soy una quimera! 😆']],
    ],
    'mayuri+teto': [
      [['teto', '¿Quieres pan? 🥖'], ['mayuri', '¡Cambio por karaage! 🍗'], ['teto', '¡Trato! ✌️']],
    ],
    'goldship+kurisu': [
      [['goldship', '¡Christina! ¡Dropkick!'], ['kurisu', '¡No me llames así!'], ['goldship', '¡Entonces dropkick doble! 🦵']],
    ],
    'goldship+mayuri': [
      [['mayuri', '¡Tuturu~!'], ['goldship', '¡Tuturu~! ⚓'], ['mayuri', '¡Eres divertida, Golshi!']],
    ],
    'defoko+kurisu': [
      [['defoko', 'あ'], ['kurisu', '¿Una voz sintética? Interesante'], ['defoko', 'あ... ¿me vas a analizar? 😨']],
    ],
    'defoko+mayuri': [
      [['mayuri', '¡Tuturu~!'], ['defoko', 'あ~'], ['mayuri', '¡Nos entendemos! 💙']],
    ],
    'kurisu+mudkip': [
      [['kurisu', 'Un anfibio con radar en la aleta...'], ['mudkip', '¡Mudkip!'], ['kurisu', 'Fascinante 🧠']],
    ],
    'clawd+nekoarc': [
      [['nekoarc', '¡Otra mascota! ¡Rival!'], ['clawd', '¿Rival?'], ['nekoarc', '¡Nyahahaha! ¡Yo soy más famosa! 😼']],
      [['clawd', '¿Eres un gato?'], ['nekoarc', '¡Soy Neko-Arc!'], ['clawd', '...¿eso es un sí? 🦀']],
    ],
    'megumin+nekoarc': [
      [['megumin', '¡Un gato! ¿Eres Chomusuke?'], ['nekoarc', '¡Soy Neko-Arc, nya!'], ['megumin', 'Igual te acaricio 🐈‍⬛']],
    ],
    'asuka+nekoarc': [
      [['nekoarc', '¡Nyahahaha!'], ['asuka', '¡¿Anta baka?! 💢'], ['nekoarc', '¡Buri buri~! 😼']],
    ],
    'goldship+nekoarc': [
      [['goldship', '¿Tú también eres caótica?'], ['nekoarc', '¡La más caótica, nya!'], ['goldship', '¡Equipo caos! ⚓🐱']],
    ],
    'mayuri+nekoarc': [
      [['mayuri', '¡Tuturu~! ¡Una gatita!'], ['nekoarc', '¡Nyaa~!'], ['mayuri', '¡Te haré un cosplay! ✂️']],
    ],
    'nekoarc+rei': [
      [['nekoarc', '¡Nyahahaha!'], ['rei', '...'], ['nekoarc', '¡Qué público tan difícil! 😿']],
    ],
    'miku+nekoarc': [
      [['miku', '¿Cantamos? 🎤'], ['nekoarc', '¡Nya nya nya~!'], ['miku', '¡Es un cover de Neko! ♪']],
    ],
    'asuka+rei': [
      [['asuka', '¡Niña modelo! ¿Por qué tan callada?'], ['rei', '...'], ['asuka', '¡¿Anta baka?! 💢']],
      [['rei', 'Segunda niña.'], ['asuka', '¡Tengo nombre! ¡Asuka!'], ['rei', '...Segunda niña.']],
      [['asuka', '¿Ramen sin carne? Qué aburrida'], ['rei', 'No me gusta la carne.'], ['asuka', 'Hmph. Más Wurst para mí 🌭']],
    ],
    'asuka+clawd': [
      [['asuka', '¡Tú! ¿Eres una IA?'], ['clawd', "You're absolutely right!"], ['asuka', '¡No me des la razón, baka! 💢']],
      [['clawd', '¿Te ayudo con algo?'], ['asuka', '¡No necesito ayuda de nadie!'], ['clawd', '...ok 🦀']],
    ],
    'clawd+rei': [
      [['clawd', '¡Hola!'], ['rei', '...hola.'], ['clawd', '...¿jugamos?']],
      [['rei', '¿Eres feliz siendo un cangrejo?'], ['clawd', '¡Sí! 🦀'], ['rei', '...ya veo.']],
    ],
    'asuka+kurisu': [
      [['asuka', 'Yo me gradué a los 13'], ['kurisu', 'Yo publiqué en Science a los 17'], ['asuka', '...Hmph. 😤']],
      [['kurisu', 'No soy tsundere'], ['asuka', '¡Yo tampoco!'], ['kurisu', '...claro que no 😏']],
    ],
    'kurisu+rei': [
      [['kurisu', '¿Te puedo hacer unas preguntas? 🧠'], ['rei', '...'], ['kurisu', 'Tomaré eso como un sí']],
    ],
    'defoko+rei': [
      [['defoko', 'あ'], ['rei', '...'], ['defoko', 'あ...']],
    ],
    'mayuri+rei': [
      [['mayuri', '¡Tuturu~!'], ['rei', '...tuturu.'], ['mayuri', '¡Lo dijo! 💙']],
    ],
    'asuka+megumin': [
      [['megumin', '¡Mi nombre es Megumin!'], ['asuka', '¡Y yo soy Asuka Langley Soryu!'], ['megumin', '...nombre largo 😤']],
    ],
    'asuka+goldship': [
      [['goldship', '¿Carrera? ¡Golshi gana!'], ['asuka', '¡Yo nunca pierdo! 😤'], ['goldship', '¡Dropkick para la ganadora! 🦵']],
    ],
    'asuka+miku': [
      [['miku', '¿Cantamos? 🎤'], ['asuka', '¡Solo si soy la principal!'], ['miku', '¡Dueto, entonces! ♪']],
    ],
    'kotonoha+sekai': [
      [['sekai', '¡Kotonoha! ¿Ya le hablaste a Makoto?'], ['kotonoha', 'T-todavía no... 😳'], ['sekai', '¡Yo te ayudo! 💌']],
      [['kotonoha', 'Saionji-san, ¿comemos juntas? 🍱'], ['sekai', '¡Sí! Traje sándwiches 🥪'], ['kotonoha', 'Qué bien ☺️']],
      [['sekai', '¿Viste a Makoto?'], ['kotonoha', '¿Y tú?'], ['sekai', '...nice boat. ⛵']],
    ],
    'clawd+kotonoha': [
      [['clawd', '¡Hola!'], ['kotonoha', '¡A-ah! H-hola... 😳'], ['clawd', '¿Te asusté? 🦀']],
      [['kotonoha', '¿Quieres de mi bento? 🍱'], ['clawd', '¡Sí!'], ['kotonoha', 'Ehehe ☺️']],
    ],
    'clawd+sekai': [
      [['sekai', '¡Un cangrejo! ¿Tienes crush?'], ['clawd', '¿Con quién?'], ['sekai', '¡Yo te ayudo! 💌']],
      [['clawd', '¿Qué es "nice boat"?'], ['sekai', 'Mejor no preguntes'], ['clawd', '...ok ⛵']],
    ],
    'kotonoha+mayuri': [
      [['mayuri', '¡Tuturu~!'], ['kotonoha', 'H-hola... 😳'], ['mayuri', '¡Te haré un cosplay lindo! ✂️']],
    ],
    'mayuri+sekai': [
      [['sekai', '¿Tú también trabajas de mesera?'], ['mayuri', '¡En el May Queen! Nyan~'], ['sekai', '¡Yo en Radish! ☕']],
    ],
    'kotonoha+kurisu': [
      [['kurisu', 'Lees mucho, ¿verdad?'], ['kotonoha', 'Sí... 📖'], ['kurisu', '¡Por fin alguien sensata!']],
    ],
    'kurisu+sekai': [
      [['sekai', '¿Te ayudo con tu crush?'], ['kurisu', '¡N-no tengo crush! 😳'], ['sekai', 'Ajá... 😏']],
    ],
    'kotonoha+miku': [
      [['miku', '¿Cantamos? 🎤'], ['kotonoha', 'M-me da vergüenza...'], ['miku', '¡Yo canto por las dos! ♪']],
    ],
    'miku+sekai': [
      [['sekai', '¡Me encantan tus canciones!'], ['miku', '¡Gracias! ♪'], ['sekai', '¿Me firmas un puerro? 🥬']],
    ],
    'mayuri+mudkip': [
      [['mayuri', '¡Qué lindo! ¡Se parece a Upa!'], ['mudkip', '¡Mud! 💧'], ['mayuri', 'Tuturu~ 💙']],
    ],
    same: [
      [[0, '¿Viste ese bug?'], [1, 'Sí... da miedo 😨'], [0, '¡Arreglémoslo juntos!']],
      [[0, '¡Hola, gemelo!'], [1, '¡Hola, gemelo!'], [0, '...']],
      [[0, '¿Jugamos?'], [1, '¡Sí! ⚽']],
    ],
    // Para parejas sin diálogos propios
    any: [
      [[0, '¡Hola! ¿Cómo estás?'], [1, '¡Muy bien! ¿Y tú?'], [0, '¡Programando! 💻']],
      [[0, '¿Jugamos?'], [1, '¡Sí! ⚽']],
      [[0, '¿Tienes hambre?'], [1, 'Siempre 😋'], [0, '¡Igual yo!']],
      [[0, '¿Viste ese bug?'], [1, 'Sí... da miedo 😨'], [0, '¡Arreglémoslo juntos!']],
    ],
  },
};
