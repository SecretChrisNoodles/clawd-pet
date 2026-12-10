const vscode = require('vscode');
const STRINGS = require('./strings');

const STATE_KEY = 'clawdPet.state';

class ClawdViewProvider {
  constructor(context) {
    this.context = context;
    this.view = null;
    this.ready = false;
    this.queue = [];
  }

  resolveWebviewView(view) {
    this.view = view;
    this.ready = false;
    const mediaUri = vscode.Uri.joinPath(this.context.extensionUri, 'media');
    view.webview.options = { enableScripts: true, localResourceRoots: [mediaUri] };
    view.webview.html = this.getHtml(view.webview, mediaUri);

    view.webview.onDidReceiveMessage((msg) => {
      switch (msg.type) {
        case 'ready':
          this.ready = true;
          view.webview.postMessage({
            type: 'init',
            state: this.context.globalState.get(STATE_KEY),
            config: readConfig(),
          });
          this.queue.splice(0).forEach((m) => view.webview.postMessage(m));
          break;
        case 'save':
          this.context.globalState.update(STATE_KEY, msg.state);
          break;
        case 'spawnRequest':
          vscode.commands.executeCommand('clawdPet.spawn');
          break;
        case 'removeRequest':
          pickPetToRemove(msg.pets, msg.selected).then((id) => {
            if (id != null) this.post({ type: 'action', action: 'remove', id });
          });
          break;
      }
    });

    view.onDidDispose(() => {
      this.view = null;
      this.ready = false;
    });
  }

  post(msg) {
    if (this.view && this.ready) {
      this.view.webview.postMessage(msg);
    } else {
      this.queue.push(msg);
    }
  }

  getHtml(webview, mediaUri) {
    const nonce = makeNonce();
    const script = webview.asWebviewUri(vscode.Uri.joinPath(mediaUri, 'pet.js'));
    const langs = Object.keys(STRINGS)
      .map((l) => `<script nonce="${nonce}" src="${webview.asWebviewUri(vscode.Uri.joinPath(mediaUri, 'lang', l + '.js'))}"></script>`)
      .join('\n  ');
    const style = webview.asWebviewUri(vscode.Uri.joinPath(mediaUri, 'pet.css'));
    return `<!DOCTYPE html>
<html lang="${lang()}">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource}; img-src ${webview.cspSource} data:; script-src 'nonce-${nonce}';">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="${style}" rel="stylesheet">
  <title>Clawd</title>
</head>
<body>
  <div id="hud">
    <div id="stats"></div>
    <div id="toolbar">
      <button data-action="feed">🍪</button>
      <button data-action="play">⚽</button>
      <button data-action="sleep">💤</button>
      <button data-action="code">💻</button>
      <button data-action="dance">🎵</button>
      <button data-action="wave">👋</button>
      <button data-action="special">✨</button>
      <button data-action="social">🤝</button>
      <button data-action="spawn">➕</button>
      <button data-action="remove">🗑️</button>
    </div>
  </div>
  <canvas id="stage"></canvas>
  ${langs}
  <script nonce="${nonce}" src="${script}"></script>
</body>
</html>`;
  }
}

// Idioma elegido; 'auto' sigue al de VS Code y, si no lo tenemos, usa inglés
function lang() {
  const l = vscode.workspace.getConfiguration('clawdPet').get('language', 'auto');
  const code = l === 'auto' ? vscode.env.language.slice(0, 2) : l;
  return STRINGS[code] ? code : 'en';
}
const t = () => STRINGS[lang()];

function readConfig() {
  const c = vscode.workspace.getConfiguration('clawdPet');
  return {
    size: c.get('size', 'medium'),
    background: c.get('background', 'none'),
    showToolbar: c.get('showToolbar', true),
    speechBubbles: c.get('speechBubbles', true),
    language: lang(),
  };
}

const SPECIES_ICONS = { clawd: '🦀', miku: '🎤', teto: '🥖', goldship: '⚓', tachyon: '🧪', defoko: '🍙', megumin: '💥', mudkip: '💧', kurisu: '🧠', mayuri: '🍗', kotonoha: '📖', sekai: '⛵', rei: '🔵', asuka: '🔴', nekoarc: '🐱' };

async function pickPetToRemove(pets, selectedId) {
  if (!pets.length) {
    vscode.window.showInformationMessage(t().noPets);
    return null;
  }
  const items = pets.map((p) => ({
    label: `${SPECIES_ICONS[p.species] || '🐾'} ${p.name}`,
    description: p.id === selectedId ? t().selected : '',
    id: p.id,
  }));
  if (pets.length > 1) items.push({ label: `🗑️ ${t().removeAll}`, id: 'all' });
  const pick = await vscode.window.showQuickPick(items, { placeHolder: t().whichRemove });
  return pick ? pick.id : null;
}

function makeNonce() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let s = '';
  for (let i = 0; i < 32; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
  return s;
}

function countErrors() {
  let n = 0;
  for (const [, diags] of vscode.languages.getDiagnostics()) {
    for (const d of diags) if (d.severity === vscode.DiagnosticSeverity.Error) n++;
  }
  return n;
}

function activate(context) {
  const provider = new ClawdViewProvider(context);

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider('clawdPet.view', provider, {
      webviewOptions: { retainContextWhenHidden: true },
    })
  );

  async function reveal() {
    if (provider.view) {
      provider.view.show(true);
    } else {
      await vscode.commands.executeCommand('clawdPet.view.focus');
    }
  }

  const sendAction = (action, extra = {}) => async () => {
    await reveal();
    provider.post({ type: 'action', action, ...extra });
  };

  for (const action of ['feed', 'play', 'sleep', 'code', 'dance', 'wave', 'special', 'social', 'remove']) {
    context.subscriptions.push(vscode.commands.registerCommand(`clawdPet.${action}`, sendAction(action)));
  }

  context.subscriptions.push(
    vscode.commands.registerCommand('clawdPet.spawn', async () => {
      const T = t();
      const characters = [
        { label: '🦀 Clawd', description: T.chars.clawd, value: 'clawd' },
        { label: '🎤 Hatsune Miku', description: T.chars.miku, value: 'miku' },
        { label: '🥖 Kasane Teto', description: T.chars.teto, value: 'teto' },
        { label: '⚓ Gold Ship', description: T.chars.goldship, value: 'goldship', name: 'Gold Ship' },
        { label: '🧪 Agnes Tachyon', description: T.chars.tachyon, value: 'tachyon', name: 'Tachyon' },
        { label: '🍙 Defoko (Uta Utane)', description: T.chars.defoko, value: 'defoko', name: 'Defoko' },
        { label: '💥 Megumin', description: T.chars.megumin, value: 'megumin', name: 'Megumin' },
        { label: '💧 Mudkip', description: T.chars.mudkip, value: 'mudkip', name: 'Mudkip' },
        { label: '🧠 Kurisu Makise', description: T.chars.kurisu, value: 'kurisu', name: 'Kurisu' },
        { label: '🍗 Mayuri Shiina', description: T.chars.mayuri, value: 'mayuri', name: 'Mayuri' },
        { label: '📖 Kotonoha Katsura', description: T.chars.kotonoha, value: 'kotonoha', name: 'Kotonoha' },
        { label: '⛵ Sekai Saionji', description: T.chars.sekai, value: 'sekai', name: 'Sekai' },
        { label: '🔵 Rei Ayanami', description: T.chars.rei, value: 'rei', name: 'Rei' },
        { label: '🔴 Asuka Langley', description: T.chars.asuka, value: 'asuka', name: 'Asuka' },
        { label: '🐱 Neko-Arc', description: T.chars.nekoarc, value: 'nekoarc', name: 'Neko-Arc' },
      ];
      const character = await vscode.window.showQuickPick(characters, { placeHolder: T.who });
      if (!character) return;
      if (character.value !== 'clawd') {
        const placeHolder = character.name || (character.value === 'miku' ? 'Miku' : 'Teto');
        const name = await vscode.window.showInputBox({ prompt: T.nameOptional, placeHolder });
        if (name === undefined) return;
        await sendAction('spawn', { species: character.value, name: name.trim() || undefined })();
        return;
      }

      const colors = [
        { label: `🟠 ${T.colors.orange}`, description: T.colors.orangeNote, value: 'orange' },
        { label: `🔵 ${T.colors.blue}`, value: 'blue' },
        { label: `🟢 ${T.colors.green}`, value: 'green' },
        { label: `🩷 ${T.colors.pink}`, value: 'pink' },
        { label: `🟣 ${T.colors.purple}`, value: 'purple' },
        { label: `🟡 ${T.colors.gold}`, value: 'gold' },
        { label: `⚪ ${T.colors.ghost}`, value: 'ghost' },
        { label: `⚫ ${T.colors.black}`, description: T.colors.blackNote, value: 'black' },
      ];
      const color = await vscode.window.showQuickPick(colors, { placeHolder: T.pickColor });
      if (!color) return;
      const name = await vscode.window.showInputBox({ prompt: T.clawdName, placeHolder: 'Clawd' });
      if (name === undefined) return;
      await sendAction('spawn', { species: 'clawd', color: color.value, name: name.trim() || undefined })();
    }),

    vscode.commands.registerCommand('clawdPet.background', async () => {
      const B = t().backgrounds;
      const options = [
        { label: B.none, value: 'none' },
        { label: `🌙 ${B.night}`, value: 'night' },
        { label: `🏖️ ${B.beach}`, value: 'beach' },
        { label: `🌿 ${B.grass}`, value: 'grass' },
        { label: `⌨️ ${B.terminal}`, value: 'terminal' },
      ];
      const pick = await vscode.window.showQuickPick(options, { placeHolder: t().pickBackground });
      if (pick) {
        await vscode.workspace
          .getConfiguration('clawdPet')
          .update('background', pick.value, vscode.ConfigurationTarget.Global);
      }
    }),

    vscode.workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration('clawdPet')) provider.post({ type: 'config', config: readConfig() });
    })
  );

  // Reacciones al editor
  const reacts = () => vscode.workspace.getConfiguration('clawdPet').get('reactToEditor', true);
  const sendEvent = (event) => {
    if (reacts() && provider.view && provider.ready) provider.view.webview.postMessage({ type: 'event', event });
  };

  let lastSave = 0;
  let lastTyping = 0;
  let lastErrors = countErrors();
  let diagTimer = null;

  context.subscriptions.push(
    vscode.workspace.onDidSaveTextDocument(() => {
      const now = Date.now();
      if (now - lastSave > 4000) {
        lastSave = now;
        sendEvent('save');
      }
    }),

    vscode.workspace.onDidChangeTextDocument((e) => {
      if (e.document.uri.scheme !== 'file' || e.contentChanges.length === 0) return;
      const now = Date.now();
      if (now - lastTyping > 45000) {
        lastTyping = now;
        sendEvent('typing');
      }
    }),

    vscode.languages.onDidChangeDiagnostics(() => {
      clearTimeout(diagTimer);
      diagTimer = setTimeout(() => {
        const n = countErrors();
        if (n > lastErrors) sendEvent('error');
        else if (lastErrors > 0 && n === 0) sendEvent('fixed');
        lastErrors = n;
      }, 1500);
    }),

    { dispose: () => clearTimeout(diagTimer) }
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
