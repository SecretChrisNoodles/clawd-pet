# Clawd Pet 🦀

🌐 [English](README.md) · **Español** · [Deutsch](README.de.md)

**Una mascota virtual en pixel art que vive en tu VS Code.** Camina, come, duerme, baila, programa
contigo y reacciona a lo que haces en el editor. Invítale amigos y los verás conversar, jugar,
cantar... y repartir uno que otro dropkick.

> Proyecto de fans, gratuito y sin fines de lucro. No es oficial ni está afiliado a ninguna de las
> marcas o personajes que aparecen (ver [Créditos](#créditos)).

## Primeros pasos

1. Instala la extensión.
2. Abre el **Explorador** (`Ctrl+Shift+E`): abajo aparece la ventana **Clawd**.
3. ¡Listo! Clawd cae del cielo y empieza a hacer lo suyo.

¿Te queda chica la ventana? Arrástrala al panel inferior o a la barra lateral secundaria y cámbiale
el tamaño.

## Cómo jugar

| Acción                | Qué pasa                                         |
| --------------------- | ------------------------------------------------ |
| Clic sobre la mascota | La acaricias ❤️                                  |
| Arrastrar y soltar    | La levantas y la lanzas por los aires            |
| Clic en el suelo      | Lanzas una pelota ⚽ y todos la persiguen         |

La barra de la ventana tiene botones para todo lo demás:

🍪 comer · ⚽ jugar · 💤 dormir · 💻 programar · 🎵 bailar · 👋 saludar · ✨ animación especial ·
🤝 jugar juntos · ➕ invocar compañero · 🗑️ despedir

Cada mascota tiene **comida**, **energía** y **felicidad**. Si tiene sueño se duerme sola y si tiene
hambre te lo pide. Su estado se guarda entre sesiones, así que te estarán esperando.

## Personajes

Con ➕ invocas compañeros. Cada uno tiene su comida, sus frases y su animación especial: haz clic en
una mascota para seleccionarla (su nombre sale arriba) y pulsa ✨.

| Personaje                   | Come          | Especial                                                 |
| --------------------------- | ------------- | -------------------------------------------------------- |
| 🦀 **Clawd** (8 colores)    | 🍪 galletas    | Baila y programa contigo                                 |
| 🎤 **Hatsune Miku**         | 🥬 puerros     | Canta girando su puerro                                  |
| 🥖 **Kasane Teto**          | 🥖 baguettes   | Canta girando su baguette                                |
| 🍙 **Defoko** (Uta Utane)   | 🍙 onigiri     | Canta por su auricular... solo "あ"                       |
| ⚓ **Gold Ship**            | 🍜 yakisoba    | Cruza la pantalla a toda velocidad 💨                    |
| 🧪 **Agnes Tachyon**        | 🥕 zanahorias  | Prepara pócimas que salen bien... o explotan 💥           |
| 💥 **Megumin**              | 🧪 maná        | Recita su conjuro, lanza **¡EXPLOSIÓN!** y se desmaya     |
| 💧 **Mudkip**               | 🫐 bayas Aranja | Usa **Pistola Agua** 💦 y moja a quien tenga enfrente    |
| 🧠 **Kurisu Makise**        | 🥤 Dr Pepper   | Da una clase de ciencia (¡no la llames Christina!)       |
| 🍗 **Mayuri Shiina**        | 🍗 karaage     | "Tuturu~ ♪" y te muestra su Upa 💚                       |
| 📖 **Kotonoha Katsura**     | 🍱 bento       | Se sonroja e intenta confesarse... y se arrepiente 😳    |
| ⛵ **Sekai Saionji**        | 🥪 sándwiches  | Señala un barquito que pasa: "Nice boat."                |
| 🔵 **Rei Ayanami**          | 🍜 ramen sin carne | Despliega su **AT Field** 🔶                         |
| 🐱 **Neko-Arc**             | 🐟 pescado     | Gira como loca riendo "¡Nyahahaha!" 🌀                   |
| 🔴 **Asuka Langley Soryu**  | 🌭 Wurst       | "¡¿Anta baka?!" 💢 ...y los jueves, **¡feliz jueves!** 🎉 |

## Juntos es mejor

Con dos o más mascotas, juegan entre ellas por su cuenta (o cuando pulsas 🤝):

| Interacción      | Qué pasa                                                         |
| ---------------- | ---------------------------------------------------------------- |
| Conversación     | Diálogos propios para cada pareja de personajes                  |
| Choca esos cinco | Saltan juntos y chocan las manos ✋                              |
| Abrazo           | Corazones y mejillas sonrojadas 💕                               |
| Pillarse         | Uno persigue al otro; al pillarlo cambian los papeles            |
| Paseo            | Alguien se sube al lomo de Clawd y dan una vuelta 🦀             |
| Concierto        | Las cantantes al centro y los demás bailando alrededor 🎶        |
| Dropkick         | Gold Ship toma carrerilla y manda a volar a su compañero 🦵      |
| Experimento      | Tachyon le da una pócima a otro, que brilla en arcoíris ✨       |

## Reacciona a tu código

| Lo que haces           | Lo que hacen                       |
| ---------------------- | ---------------------------------- |
| Guardas un archivo     | Saltan de alegría 💾               |
| Aparece un error nuevo | Se ponen a pensar 🤔               |
| Quedan 0 errores       | ¡Fiesta! Todos bailan y cantan 🎉  |
| Escribes código        | Sacan su laptop y programan contigo |

## Programa con Claude 🤖

Si usas [Claude Code](https://claude.com/claude-code), las mascotas pueden programar contigo mientras
Claude trabaja. Ejecuta **Clawd: Conectar con Claude Code** (necesitas Node.js) y listo:

| Lo que hace Claude            | Lo que hacen                                                   |
| ----------------------------- | -------------------------------------------------------------- |
| Empieza a trabajar            | Todas sacan su laptop y programan juntas 💻                    |
| Lee, edita o ejecuta comandos | Clawd cuenta lo que pasa y los demás le dan ánimos 💪          |
| Te pide permiso o te espera   | Clawd te saluda para avisarte 👋                               |
| Termina                       | ¡Celebran el trabajo en equipo! 🎉                             |

El comando agrega unos hooks a `~/.claude/settings.json` (guarda una copia en
`settings.json.clawd-pet.bak`). Solo anotan el evento, la herramienta y la carpeta en `~/.clawd-pet`;
nunca tu código ni tus mensajes. Cada ventana de VS Code solo reacciona a su propia carpeta. Para
quitarlos: **Clawd: Desconectar de Claude Code**.

## Comandos

Abre la paleta (`Ctrl+Shift+P`) y escribe **Clawd**: dar una galleta, lanzar la pelota, invocar
compañero, jugar juntos, animación especial, mandar a dormir, ponerse a programar, bailar, saludar,
despedir a una mascota y cambiar fondo.

## Configuración

| Opción                   | Descripción                                    | Valores                                          |
| ------------------------ | ---------------------------------------------- | ------------------------------------------------ |
| `clawdPet.size`          | Tamaño de las mascotas                         | `small`, `medium`, `large`                       |
| `clawdPet.background`    | Fondo de la ventana                            | `none`, `night`, `beach`, `grass`, `terminal`    |
| `clawdPet.showToolbar`   | Mostrar la barra de estado y botones           | `true` / `false`                                 |
| `clawdPet.speechBubbles` | Globos de texto                                | `true` / `false`                                 |
| `clawdPet.reactToEditor` | Reaccionar a guardados, errores y escritura    | `true` / `false`                                 |
| `clawdPet.language`      | Idioma de las mascotas y menús (`auto` sigue a VS Code) | `auto`, `es`, `en`, `de`                |
| `clawdPet.claudeCode`    | Programar junto a Claude Code (ver arriba)     | `true` / `false`                                 |

## Ideas y errores

¿Encontraste un bug o quieres proponer un personaje? Abre un issue o un pull request en
[GitHub](https://github.com/SecretChrisNoodles/clawd-pet).

## Créditos

Hecho con cariño por ChrisNoodles y amigos. Todos los sprites son fan art propio en pixel art.

Proyecto de fans no oficial, sin fines de lucro, sin relación con Anthropic, Crypton Future Media,
TWINDRILL, Cygames, Kadokawa, Nintendo, Game Freak, The Pokémon Company, MAGES., Nitroplus, Overflow, khara ni TYPE-MOON. Clawd y Claude pertenecen a
Anthropic; Hatsune Miku a Crypton Future Media; Kasane Teto a TWINDRILL; Defoko (Uta Utane) a UTAU;
Gold Ship y Agnes Tachyon (Uma Musume Pretty Derby) a Cygames; Megumin (KonoSuba) a Kadokawa; Mudkip
(Pokémon) a Nintendo, Game Freak y The Pokémon Company; Kurisu Makise y Mayuri Shiina (Steins;Gate) a
MAGES. y Nitroplus; Kotonoha Katsura y Sekai Saionji (School Days) a Overflow; Rei Ayanami y Asuka Langley Soryu (Evangelion) a khara; Neko-Arc (Melty Blood) a TYPE-MOON. Si eres titular de alguno de estos derechos y
quieres que se retire un personaje, abre un issue y lo atenderemos.

El código está bajo licencia [MIT](LICENSE).
