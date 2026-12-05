# Michelangelo

**[Italiano](#italiano)** · **[English](#english)**

---

## Italiano

Simulatore di una macchina a 16 bit che mostra perché ogni istruzione cambia un registro. Si usa nel browser: 26 istruzioni, 6 registri (R0–R5), 64 KB di memoria, uno schermo e un piccolo ambiente di confronto tra linguaggi.

Questo archivio contiene solo la versione già compilata (HTML, CSS e JavaScript). Non include i sorgenti React.

Il manuale in italiano è il file [`Manuale.pdf`](Manuale.pdf). Se non è presente nel repository, va aggiunto a parte.

### Come avviarlo

Serve [Node.js](https://nodejs.org/). Dalla cartella del progetto:

```
node avvia.mjs
```

Si apre nel browser su http://127.0.0.1:4173. In alternativa puoi aprire `desktop.html` con un server locale (non come file `file://`, altrimenti alcuni moduli potrebbero non caricarsi).

Scorciatoie: **F5** esegue, **F10** fa un passo, **Ctrl+Invio** compila. Nella versione a finestra, **F1** apre il manuale.

### Copyright

Copyright (c) 2026 Nicho98asr. Tutti i diritti riservati / All rights reserved.

Non è concessa alcuna autorizzazione a copiare, modificare o distribuire questo software senza consenso scritto. Vedi il file [`LICENSE`](LICENSE).

---

## English

A 16-bit machine simulator that shows why every instruction changes a register. It runs in the browser: 26 instructions, 6 registers (R0–R5), 64 KB of memory, a screen, and a small environment for comparing languages.

This repository contains only the compiled build (HTML, CSS, and JavaScript). It does not include the React source.

The Italian user manual is [`Manuale.pdf`](Manuale.pdf). If that file is not in the repository yet, it has to be added separately.

### How to run it

You need [Node.js](https://nodejs.org/). From the project folder:

```
node avvia.mjs
```

It opens in the browser at http://127.0.0.1:4173. Alternatively, you can serve `desktop.html` from a local server (do not open it as a `file://` URL, or some modules may fail to load).

Shortcuts: **F5** runs the program, **F10** steps once, **Ctrl+Enter** compiles. In the windowed version, **F1** opens the manual.

### Copyright

Copyright (c) 2026 Nicho98asr. Tutti i diritti riservati / All rights reserved.

No permission is granted to copy, modify, or distribute this software without written consent. See the [`LICENSE`](LICENSE) file.
