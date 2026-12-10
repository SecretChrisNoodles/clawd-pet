# Clawd Pet 🦀

🌐 **English** · [Español](README.es.md) · [Deutsch](README.de.md)

**A pixel art virtual pet that lives in your VS Code.** It walks, eats, sleeps, dances, codes
with you and reacts to what you do in the editor. Invite some friends and watch them chat, play,
sing... and hand out the occasional dropkick.

- 🦀 15 characters, each with their own food, phrases and special animation
- 🤖 **Codes along with [Claude Code](#code-with-claude-)** while Claude works on your project
- 🌐 Speaks **English, Español and Deutsch**

> Free, non-profit fan project. It is not official and is not affiliated with any of the brands or
> characters that appear in it (see [Credits](#credits)).

## Getting started

1. Install the extension (see below).
2. Open the **Explorer** (`Ctrl+Shift+E`): the **Clawd** view appears at the bottom.
3. Done! Clawd drops from the sky and starts doing its thing.

**Installing from a `.vsix` file**

- **Windows, the easy way:** put `instalar.bat` in the same folder as `clawd-pet-<version>.vsix`
  and double-click it. Then reload VS Code (`Ctrl+Shift+P` → **Developer: Reload Window**).
- **Any system:** in VS Code open Extensions (`Ctrl+Shift+X`) → **⋯** menu → **Install from VSIX...**
  and pick the file. Or from a terminal: `code --install-extension clawd-pet-<version>.vsix`.
- **Building it yourself** (Windows, no Node or `vsce` needed):
  `powershell -ExecutionPolicy Bypass -File build-vsix.ps1` creates the `.vsix` in the project folder.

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

## Speaks your language 🌐

Pets, menus and settings are available in **English**, **Español** and **Deutsch**. By default
(`clawdPet.language: auto`) they follow VS Code's display language, and fall back to English for any
other language. To pick one yourself, open Settings (`Ctrl+,`), search for `clawdPet.language` and
choose `en`, `es` or `de`: the pets switch instantly, no reload needed.

> Command and setting names in VS Code's menus always follow VS Code's own display language
> (`Ctrl+Shift+P` → **Configure Display Language**).
>
> One exception, on purpose: Asuka always says **"¡Feliz jueves!"** in Spanish. The meme was born
> in Spanish, so it stays that way.

## Code with Claude 🤖

If you use [Claude Code](https://claude.com/claude-code), your pets can code along while Claude
works on your project:

| What Claude does              | What the pets do                                               |
| ----------------------------- | -------------------------------------------------------------- |
| Starts working                | Everyone pulls out their laptop and codes together 💻          |
| Reads, edits or runs commands | Clawd narrates ("Reading the code... 📖") and the others cheer 💪 |
| Asks for permission or waits  | Clawd waves at you: "You're needed! 👋"                        |
| Finishes                      | They celebrate the teamwork! 🎉                                |
| Goes quiet for 2 minutes      | Everyone goes back to what they were doing                     |

### Setup tutorial

**What you need**

- Clawd Pet **0.4.0** or newer.
- [Claude Code](https://claude.com/claude-code): the CLI in a terminal, or the Claude Code extension
  for VS Code. Both read the same settings, so both work.
- [Node.js](https://nodejs.org) installed, with the `node` command on your `PATH`. Check it by
  running `node -v` in a terminal.

**Steps**

1. In VS Code, open the folder of the project you'll work on with Claude.
2. Open the command palette (`Ctrl+Shift+P`), type **Clawd: Connect to Claude Code** and press Enter.
3. Read the confirmation and click **Connect**. You should see
   *"Connected! Your pets will code along next time Claude works 🦀"*.
4. **Restart Claude Code** if it was already running: hooks are loaded when a session starts.
5. Start Claude Code **in that same folder** and ask it anything. The pets get to work as soon as
   you send the message.

You only need to do this once: the connection stays for every project and every session.

**Check that it works**

Every time Claude does something, the file `~/.clawd-pet/claude.json` is updated. Right after
sending Claude a message it should look like this:

```json
{"t":1796929135606,"event":"PreToolUse","tool":"Bash","cwd":"C:\\Users\\you\\my-project"}
```

**What the command changes**

It copies a small script to `~/.clawd-pet/hook.js` and adds four hooks (`UserPromptSubmit`,
`PreToolUse`, `Notification` and `Stop`) to `~/.claude/settings.json`, each one running:

```json
{ "type": "command", "command": "node \"/home/you/.clawd-pet/hook.js\"" }
```

- Your existing settings and hooks are kept, and running the command twice adds nothing new.
- Before the first change, a copy of your file is saved as `settings.json.clawd-pet.bak`.
- If `settings.json` isn't valid JSON, nothing is changed and you get an error instead.
- The hook only records **the event, the tool name and the folder**. It never stores your code or
  your messages, prints nothing, and never blocks Claude, even if it fails.

**Troubleshooting**

| Problem | Fix |
| ------- | --- |
| *"Clawd Pet needs Node.js"* | Install Node.js, make sure `node -v` works, then restart VS Code. |
| *"Could not read ~/.claude/settings.json"* | The file has a JSON error. Fix it (or restore it from a backup) and try again. |
| `~/.clawd-pet/claude.json` doesn't exist | The connection didn't happen, or Claude Code wasn't restarted afterwards. |
| The file updates but the pets don't react | Claude must run in the folder that's open in this VS Code window (or a subfolder of it). Also check that `clawdPet.claudeCode` is on. |
| Several VS Code windows | That's fine: each window only reacts to Claude sessions in its own folder. |

**Disconnecting**

Run **Clawd: Disconnect from Claude Code**: it removes only the hooks it added. To pause the
reactions without removing anything, turn off the `clawdPet.claudeCode` setting.

## Commands

Open the palette (`Ctrl+Shift+P`) and type **Clawd**: Give a cookie, Throw the ball, Summon a
companion, Play together, Special animation (selected pet), Send to sleep, Start coding, Dance,
Wave, Dismiss a pet, Change background, Connect to Claude Code and Disconnect from Claude Code.

## Settings

| Option                   | Description                                    | Values                                           |
| ------------------------ | ---------------------------------------------- | ------------------------------------------------ |
| `clawdPet.size`          | Size of the pets                               | `small`, `medium`, `large`                       |
| `clawdPet.background`    | View background                                | `none`, `night`, `beach`, `grass`, `terminal`    |
| `clawdPet.showToolbar`   | Show the status bar and buttons                | `true` / `false`                                 |
| `clawdPet.speechBubbles` | Speech bubbles                                 | `true` / `false`                                 |
| `clawdPet.reactToEditor` | React to saves, errors and typing              | `true` / `false`                                 |
| `clawdPet.language`      | Language of the pets and menus (`auto` follows VS Code) | `auto`, `es`, `en`, `de`                |
| `clawdPet.claudeCode`    | Code along with Claude Code (see above)        | `true` / `false`                                 |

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
