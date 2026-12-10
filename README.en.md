# Clawd Pet 🦀

🌐 [Español](README.md) · **English** · [Deutsch](README.de.md)

**A pixel art virtual pet that lives in your VS Code.** It walks, eats, sleeps, dances, codes
with you and reacts to what you do in the editor. Invite some friends and watch them chat, play,
sing... and hand out the occasional dropkick.

> Free, non-profit fan project. It is not official and is not affiliated with any of the brands or
> characters that appear in it (see [Credits](#credits)).

## Getting started

1. Install the extension.
2. Open the **Explorer** (`Ctrl+Shift+E`): the **Clawd** view appears at the bottom.
3. Done! Clawd drops from the sky and starts doing its thing.

View too small? Drag it to the bottom panel or the secondary sidebar and resize it.

## How to play

| Action                | What happens                                     |
| --------------------- | ------------------------------------------------ |
| Click on the pet      | You pet it ❤️                                    |
| Drag and drop         | You pick it up and toss it through the air       |
| Click on the ground   | You throw a ball ⚽ and everyone chases it        |

The view's toolbar has buttons for everything else:

🍪 eat · ⚽ play · 💤 sleep · 💻 code · 🎵 dance · 👋 wave · ✨ special animation ·
🤝 play together · ➕ summon companion · 🗑️ dismiss

Each pet has **food**, **energy** and **happiness**. When sleepy it falls asleep on its own, and when
hungry it asks you for food. Its state is saved between sessions, so they'll be waiting for you.

## Characters

Use ➕ to summon companions. Each one has its own food, phrases and special animation: click a pet
to select it (its name shows at the top) and press ✨.

| Character                   | Eats          | Special                                                  |
| --------------------------- | ------------- | -------------------------------------------------------- |
| 🦀 **Clawd** (8 colors)     | 🍪 cookies     | Dances and codes with you                                |
| 🎤 **Hatsune Miku**         | 🥬 leeks       | Sings while spinning her leek                            |
| 🥖 **Kasane Teto**          | 🥖 baguettes   | Sings while spinning her baguette                        |
| 🍙 **Defoko** (Uta Utane)   | 🍙 onigiri     | Sings into her headset... only "あ"                       |
| ⚓ **Gold Ship**            | 🍜 yakisoba    | Dashes across the screen at full speed 💨                |
| 🧪 **Agnes Tachyon**        | 🥕 carrots     | Brews potions that work... or explode 💥                  |
| 💥 **Megumin**              | 🧪 mana        | Recites her chant, casts **EXPLOSION!** and faints        |
| 💧 **Mudkip**               | 🫐 Oran Berries | Uses **Water Gun** 💦 and soaks whoever is in front     |
| 🧠 **Kurisu Makise**        | 🥤 Dr Pepper   | Gives a science lecture (don't call her Christina!)      |
| 🍗 **Mayuri Shiina**        | 🍗 karaage     | "Tuturu~ ♪" and shows you her Upa 💚                     |
| 📖 **Kotonoha Katsura**     | 🍱 bento       | Blushes and tries to confess... then backs out 😳        |
| ⛵ **Sekai Saionji**        | 🥪 sandwiches  | Points at a passing boat: "Nice boat."                   |
| 🔵 **Rei Ayanami**          | 🍜 ramen, no meat | Deploys her **AT Field** 🔶                           |
| 🐱 **Neko-Arc**             | 🐟 fish        | Spins like crazy laughing "Nyahahaha!" 🌀                |
| 🔴 **Asuka Langley Soryu**  | 🌭 Wurst       | "Anta baka?!" 💢 ...and on Thursdays, **¡Feliz jueves!** 🎉 |

## Better together

With two or more pets, they play with each other on their own (or when you press 🤝):

| Interaction      | What happens                                                     |
| ---------------- | ---------------------------------------------------------------- |
| Conversation     | Unique dialogues for each pair of characters                     |
| High five        | They jump together and slap hands ✋                             |
| Hug              | Hearts and blushing cheeks 💕                                    |
| Tag              | One chases the other; when caught, they switch roles             |
| Ride             | Someone hops on Clawd's back and they go for a spin 🦀           |
| Concert          | The singers take center stage and the rest dance around 🎶       |
| Dropkick         | Gold Ship takes a run-up and sends her partner flying 🦵         |
| Experiment       | Tachyon gives someone a potion and they glow rainbow ✨          |

## Reacts to your code

| What you do            | What they do                         |
| ---------------------- | ------------------------------------ |
| Save a file            | Jump for joy 💾                      |
| A new error appears    | Start thinking 🤔                    |
| Down to 0 errors       | Party! Everyone dances and sings 🎉  |
| Type code              | Pull out their laptops and code with you |

## Commands

Open the palette (`Ctrl+Shift+P`) and type **Clawd**: Give a cookie, Throw the ball, Summon a
companion, Play together, Special animation (selected pet), Send to sleep, Start coding, Dance,
Wave, Dismiss a pet and Change background.

## Settings

| Option                   | Description                                    | Values                                           |
| ------------------------ | ---------------------------------------------- | ------------------------------------------------ |
| `clawdPet.size`          | Size of the pets                               | `small`, `medium`, `large`                       |
| `clawdPet.background`    | View background                                | `none`, `night`, `beach`, `grass`, `terminal`    |
| `clawdPet.showToolbar`   | Show the status bar and buttons                | `true` / `false`                                 |
| `clawdPet.speechBubbles` | Speech bubbles                                 | `true` / `false`                                 |
| `clawdPet.reactToEditor` | React to saves, errors and typing              | `true` / `false`                                 |
| `clawdPet.language`      | Language of the pets and menus (`auto` follows VS Code) | `auto`, `es`, `en`, `de`                |

## Ideas and bugs

Found a bug or want to suggest a character? Open an issue or a pull request on
[GitHub](https://github.com/SecretChrisNoodles/clawd-pet).

## Credits

Made with love by ChrisNoodles and friends. All sprites are original pixel art fan art.

Unofficial, non-profit fan project, not affiliated with Anthropic, Crypton Future Media,
TWINDRILL, Cygames, Kadokawa, Nintendo, Game Freak, The Pokémon Company, MAGES., Nitroplus, Overflow, khara or TYPE-MOON. Clawd and Claude belong to
Anthropic; Hatsune Miku to Crypton Future Media; Kasane Teto to TWINDRILL; Defoko (Uta Utane) to UTAU;
Gold Ship and Agnes Tachyon (Uma Musume Pretty Derby) to Cygames; Megumin (KonoSuba) to Kadokawa; Mudkip
(Pokémon) to Nintendo, Game Freak and The Pokémon Company; Kurisu Makise and Mayuri Shiina (Steins;Gate) to
MAGES. and Nitroplus; Kotonoha Katsura and Sekai Saionji (School Days) to Overflow; Rei Ayanami and Asuka Langley Soryu (Evangelion) to khara; Neko-Arc (Melty Blood) to TYPE-MOON. If you hold any of these rights and
want a character removed, open an issue and we'll take care of it.

The code is licensed under [MIT](LICENSE).
