// Hook de Claude Code para Clawd Pet: anota qué está haciendo Claude (evento, herramienta y carpeta)
// en ~/.clawd-pet/claude.json para que las mascotas reaccionen. No guarda código ni mensajes.
// No escribe nada en la salida: en algunos eventos Claude la leería como contexto.
const fs = require('fs');
const os = require('os');
const path = require('path');

let raw = '';
process.stdin.on('data', (d) => (raw += d));
process.stdin.on('end', () => {
  try {
    let input = {};
    try { input = JSON.parse(raw); } catch {}
    const dir = path.join(os.homedir(), '.clawd-pet');
    fs.mkdirSync(dir, { recursive: true });
    const status = {
      t: Date.now(),
      event: input.hook_event_name || process.argv[2] || '',
      tool: input.tool_name || null,
      cwd: input.cwd || process.cwd(),
    };
    // Escribir y renombrar: así la extensión nunca lee un archivo a medias
    const tmp = path.join(dir, `claude.${process.pid}.tmp`);
    fs.writeFileSync(tmp, JSON.stringify(status));
    fs.renameSync(tmp, path.join(dir, 'claude.json'));
  } catch {}
  process.exit(0);
});
