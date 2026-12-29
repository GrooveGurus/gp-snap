// GP-Snap site: pick a version, check the official firmware and build the release in the browser.
// Plain JavaScript, no framework. Patch format 1: see apply.py.
"use strict";

const TEXT = {
  "en": {
    navAbout: "About GP-Snap", navFaq: "FAQ",
    navMidi: "MIDI", navThanks: "Thanks", navEditor: "Editor",
    editorTitle: "SCENE <b>EDITOR</b> · WINDOWS, MACOS AND LINUX",
    editorIntro: "Built your firmware? Next step: edit your scenes on the computer. The scene editor is a version of VLTN Tone Studio, a community open-source editor, that reads and writes GP-Snap's scenes on Windows, macOS and Linux.",
    editorStep1: "Play, tweak, name and delete scenes, with each scene's CTRLs.",
    editorStep2: "Connect the GP-200 with GP-Snap over USB and open the editor: it finds GP-Snap by itself.",
    editorStep3: "Save from the editor: the scenes stay on the pedal, ready to play with your feet.",
    osWindows: "Installer (.exe)", osMacArm: "ARM · M1+ (.dmg)", osMacIntel: "Intel (.dmg)", osAppImage: "AppImage", osDeb: "Debian, Ubuntu (.deb)",
    editorInstall: `Version 1.1.0, 64-bit. The app isn't signed yet, so Windows and macOS warn when you open it: see the <a href="https://github.com/GrooveGurus/VLTN-Tone-Studio#install" target="_blank" rel="noopener">install notes</a> for each system.`,
    editorReleases: "All versions",
    editorCode: "Source code on GitHub",
    editorNote: "Free. A fork of VLTN Tone Studio 1.0.0 (GPL-3.0, by grzmol); not a Valeton app. With a pedal without GP-Snap, it works as the regular editor.",
    thanksTitle: "OUR <b>THANKS</b>",
    thanksIntro: "GP-Snap stands on the work of a community that took the GP-200 and its siblings apart, wrote down what it found and shared it. These are the projects we studied along the way. Thank you to everyone who builds them.",
    thanksNote: "Each project belongs to its authors and has its own license. Know one that should be here? <a href=\"https://github.com/GrooveGurus/gp-snap/issues\" target=\"_blank\" rel=\"noopener\">Tell us on GitHub</a>.",
    thanksFirmware: "Firmware", thanksProtocol: "USB, MIDI and editors", thanksPresets: "Presets", thanksNeighbor: "Other Valeton pedals",
    midiTitle: "MIDI <b>COMMANDS</b> · GP-200LT",
    midiIntro: "The GP-200LT has no A–D footswitches, so in GP-Snap LT the scenes come from a MIDI controller. Each operation has its own CC, on the channel set in GLOBAL → MIDI (Input Ch of the USB or the DIN input). One press is one command, on any controller (momentary, latch or 127 only).",
    midiCc: "CC", midiCommand: "Command",
    midiScenes: "Scene A, B, C, D. In scene mode, plays the scene; the active scene again goes back to the base. Outside scene mode, picks preset A–D of the bank.",
    midiDelete: "Delete scene A, B, C, D. The first asks \"Delete Scene B?\" (Knob 1 deletes, Knob 3 cancels); the second confirms.",
    midiCtrl: "CTRL 1–4. In scene mode, the scene's CTRLs; outside it, the pedal's.",
    midiMode: "Turns scene mode on and off.",
    midiBank: "Bank − and +, at the same A–D position.",
    midiExp: "Expression pedal over MIDI (the pedal's own). Switching scenes keeps its value.",
    midiNote: "To delete by holding a button, set your controller's hold to send the delete CC. Turn scene mode on with CC84 or with a quick double tap on CTRL.",
    badge: "INDEPENDENT PROJECT · NOT AFFILIATED WITH VALETON",
    noticeTitle: "Before you install",
    noticeText: "Every version is tested before it gets here, and its details show where: on the emulator and on the {model}. Since GP-Snap is an independent project, we can't foresee every way the pedal is used, so the choice to install is yours. And you can go back to the official firmware anytime.",
    titleLine1: "Build your", titleLine2: "GP-Snap",
    lead: "Pick a version, add Valeton's official firmware, and your browser prepares the file for your {model}. Nothing is uploaded: it all happens on your computer.",
    sectionTitle: "IN FOUR <b>STEPS</b>",
    sectionSub: "The file you download at the end is identical, byte for byte, to the one the team tested.",
    step0: "Choose your pedal",
    step0Help: "Which Valeton do you have?",
    modelGp200: "8 footswitches and an expression pedal", modelGp200lt: "Compact, with 4 footswitches",
    noVersions: "There's no GP-Snap version for the {model} here yet. Follow the project on <a href=\"https://github.com/GrooveGurus/gp-snap\" target=\"_blank\" rel=\"noopener\">GitHub</a>.",
    step1: "Pick a version",
    step1Help: "Select one of the versions below:",
    step1Patch: "Choose the version's <b>.patch</b> file (gp-snap-….patch)",
    step1NoList: "Opened this page from your computer? Choose the .patch file you downloaded from the release page on GitHub.",
    stable: "RELEASED", prerelease: "TEST BUILD",
    details: "More details", close: "Close", chooseThis: "Choose this version", chosen: "✓ Selected version",
    onEmulator: "Emulator", onPedal: "Pedal",
    pedalYes: "Tested on the {model} by the team.", pedalNo: "Not yet tested on the {model} by the team.",
    step2: "Add the official firmware",
    step2Help: "Download GP-200 firmware V1.8.2 from <a href=\"https://www.valeton.net/download/\" target=\"_blank\" rel=\"noopener\">Valeton's website</a> and choose GP-200_USB_Firmware_V1.8.2.bin, unmodified.",
    step2Drop: "Drop <b>GP-200_USB_Firmware_V1.8.2.bin</b> here or click to choose",
    step2HelpLt: "Download GP-200LT firmware V1.8.0 from <a href=\"https://www.valeton.net/download/\" target=\"_blank\" rel=\"noopener\">Valeton's website</a>, unzip it and choose GP-200LT Firmware V1.8.0.bin, unmodified.",
    step2DropLt: "Drop <b>GP-200LT Firmware V1.8.0.bin</b> here or click to choose",
    step3: "Build and download",
    step3Help: "The result is checked against the version the team tested before you can download it.",
    step3Button: "BUILD MY GP-SNAP",
    checking: "Checking…", building: "BUILDING…",
    firmwareOk: "✓ Official firmware {fw} recognized.",
    firmwareWrong: "✗ This is not the expected official firmware. Download {fw} from Valeton again and use the file unmodified.",
    patchOk: "✓ Ready to build: ", patchError: "✗ Could not read the version: ",
    done: "✓ Done! Identical to the version the team tested.",
    download: "DOWNLOAD",
    flashSteps: ["Turn the {model} off and connect it to the computer over USB.", "Enter update mode, as shown in the install guide.", "Open Valeton's official update program and choose this file.", "Don't disconnect until it finishes. Then GLOBAL → About shows the GP-Snap version."],
    buildError: "✗ Build failed: ",
    goBack: "<strong>Want to go back to stock?</strong> Flash Valeton's official firmware with the same update program. Always keep a copy of it and back up your presets before flashing.",
    legal: "GP-Snap and the other Groove Gurus projects are independent and unofficial, with no affiliation with or support from the manufacturers. Valeton and GP-200 are trademarks of Valeton. Flashing modified firmware is at your own risk, with no warranty (GPL-3.0): always keep the original firmware.",
    signature: "&lt;/&gt; DEVELOPED AND MAINTAINED BY THE", collective: "GROOVE GURUS COLLECTIVE", followUs: "FOLLOW US:",
    pageTitle: "GP-Snap · Build your firmware",
  },
  "pt-BR": {
    navAbout: "O GP-Snap", navFaq: "FAQ",
    navMidi: "MIDI", navThanks: "Agradecimentos", navEditor: "Editor",
    editorTitle: "EDITOR <b>DE CENAS</b> · WINDOWS, MACOS E LINUX",
    editorIntro: "Montou o seu firmware? Próximo passo: edite as cenas pelo computador. O editor de cenas é uma versão do VLTN Tone Studio, editor de código aberto da comunidade, que lê e grava as cenas do GP-Snap no Windows, no macOS e no Linux.",
    editorStep1: "Toque, ajuste, dê nome e apague cenas, com os CTRLs de cada uma.",
    editorStep2: "Ligue a GP-200 com o GP-Snap no computador, pelo cabo USB, e abra o editor: ele reconhece o GP-Snap sozinho.",
    editorStep3: "Grave pelo editor: as cenas ficam no pedal, prontas para tocar com o pé.",
    osWindows: "Instalador (.exe)", osMacArm: "ARM · M1+ (.dmg)", osMacIntel: "Intel (.dmg)", osAppImage: "AppImage", osDeb: "Debian, Ubuntu (.deb)",
    editorInstall: `Versão 1.1.0, 64 bits. O app ainda não é assinado, então o Windows e o macOS mostram um aviso ao abrir: veja as <a href="https://github.com/GrooveGurus/VLTN-Tone-Studio#install" target="_blank" rel="noopener">notas de instalação</a> (em inglês) de cada sistema.`,
    editorReleases: "Todas as versões",
    editorCode: "Código no GitHub",
    editorNote: "Grátis. Fork do VLTN Tone Studio 1.0.0 (GPL-3.0, de grzmol); não é um app da Valeton. Com um pedal sem o GP-Snap, funciona como o editor comum.",
    thanksTitle: "NOSSOS <b>AGRADECIMENTOS</b>",
    thanksIntro: "O GP-Snap se apoia no trabalho de uma comunidade que abriu o GP-200 e os seus irmãos, anotou o que encontrou e compartilhou. Estes são os projetos que estudamos pelo caminho. Obrigado a todo mundo que os constrói.",
    thanksNote: "Cada projeto é dos seus autores e tem a sua própria licença. Conhece um que deveria estar aqui? <a href=\"https://github.com/GrooveGurus/gp-snap/issues\" target=\"_blank\" rel=\"noopener\">Conte pra gente no GitHub</a>.",
    thanksFirmware: "Firmware", thanksProtocol: "USB, MIDI e editores", thanksPresets: "Presets", thanksNeighbor: "Outros pedais da Valeton",
    midiTitle: "COMANDOS <b>MIDI</b> · GP-200LT",
    midiIntro: "A GP-200LT não tem os footswitches A–D, então no GP-Snap LT as cenas vêm de um controlador MIDI. Cada operação tem o seu CC, no canal de GLOBAL → MIDI (o Input Ch da entrada USB ou DIN). Uma pisada é um comando, em qualquer controlador (momentâneo, latch ou só 127).",
    midiCc: "CC", midiCommand: "Comando",
    midiScenes: "Cena A, B, C, D. No modo cena, toca a cena; tocar de novo a cena ativa volta à base. Fora do modo cena, escolhe o preset A–D do banco.",
    midiDelete: "Apagar a cena A, B, C, D. O primeiro abre \"Apagar Cena B?\" (Knob 1 apaga, Knob 3 cancela); o segundo confirma.",
    midiCtrl: "CTRL 1–4. No modo cena, os CTRLs da cena; fora dele, os do pedal.",
    midiMode: "Liga e desliga o modo cena.",
    midiBank: "Banco − e +, na mesma posição A–D.",
    midiExp: "Pedal de expressão por MIDI (o do pedal). A troca de cena mantém o valor dele.",
    midiNote: "Para apagar segurando um botão, configure o hold do controlador para mandar o CC de apagar. Ligue o modo cena com o CC84 ou com dois toques rápidos no CTRL.",
    badge: "PROJETO INDEPENDENTE · SEM VÍNCULO COM A VALETON",
    noticeTitle: "Antes de instalar",
    noticeText: "Cada versão é testada antes de chegar aqui, e os detalhes dela mostram onde: no emulador e na {model}. Como o GP-Snap é um projeto independente, não temos como prever todos os jeitos de usar o pedal, então a decisão de instalar é sua. E dá para voltar ao firmware oficial quando quiser.",
    titleLine1: "Monte o seu", titleLine2: "GP-Snap",
    lead: "Escolha a versão, junte o firmware oficial da Valeton e o seu navegador prepara o arquivo para a sua {model}. Nada é enviado: tudo acontece no seu computador.",
    sectionTitle: "EM QUATRO <b>PASSOS</b>",
    sectionSub: "O arquivo que você baixa no fim é idêntico, byte a byte, ao que a equipe testou.",
    step0: "Escolha o seu pedal",
    step0Help: "Qual Valeton você tem?",
    modelGp200: "8 footswitches e pedal de expressão", modelGp200lt: "Compacta, com 4 footswitches",
    noVersions: "Ainda não há versão do GP-Snap para a {model} aqui. Acompanhe o projeto no <a href=\"https://github.com/GrooveGurus/gp-snap\" target=\"_blank\" rel=\"noopener\">GitHub</a>.",
    step1: "Escolha a versão",
    step1Help: "Selecione dentre as versões abaixo:",
    step1Patch: "Escolha o arquivo <b>.patch</b> da versão (gp-snap-….patch)",
    step1NoList: "Abriu esta página pelo computador? Escolha o arquivo .patch que você baixou da página da release no GitHub.",
    stable: "LANÇADA", prerelease: "VERSÃO DE TESTE",
    details: "Mais detalhes", close: "Fechar", chooseThis: "Escolher esta versão", chosen: "✓ Versão escolhida",
    onEmulator: "No emulador", onPedal: "No pedal",
    pedalYes: "Testada na {model} pela equipe.", pedalNo: "Ainda não testada na {model} pela equipe.",
    step2: "Junte o firmware oficial",
    step2Help: "Baixe o firmware V1.8.2 da GP-200 no <a href=\"https://www.valeton.net/download/\" target=\"_blank\" rel=\"noopener\">site da Valeton</a> e escolha o arquivo GP-200_USB_Firmware_V1.8.2.bin, sem modificar.",
    step2Drop: "Arraste o <b>GP-200_USB_Firmware_V1.8.2.bin</b> para cá ou clique para escolher",
    step2HelpLt: "Baixe o firmware V1.8.0 da GP-200LT no <a href=\"https://www.valeton.net/download/\" target=\"_blank\" rel=\"noopener\">site da Valeton</a>, descompacte o zip e escolha o arquivo GP-200LT Firmware V1.8.0.bin, sem modificar.",
    step2DropLt: "Arraste o <b>GP-200LT Firmware V1.8.0.bin</b> para cá ou clique para escolher",
    step3: "Monte e baixe",
    step3Help: "O resultado é conferido com a versão que a equipe testou antes de você poder baixar.",
    step3Button: "MONTAR MEU GP-SNAP",
    checking: "Conferindo…", building: "MONTANDO…",
    firmwareOk: "✓ Firmware oficial {fw} reconhecido.",
    firmwareWrong: "✗ Este não é o firmware oficial esperado. Baixe a {fw} da Valeton de novo e use o arquivo sem modificar.",
    patchOk: "✓ Pronto para montar: ", patchError: "✗ Não deu para ler a versão: ",
    done: "✓ Pronto! Idêntico à versão testada pela equipe.",
    download: "BAIXAR",
    flashSteps: ["Desligue a {model} e ligue-a ao computador pelo cabo USB.", "Entre no modo de atualização, como mostra o guia de instalação.", "Abra o programa oficial de atualização da Valeton e escolha este arquivo.", "Não desconecte até terminar. Depois, GLOBAL → About mostra a versão do GP-Snap."],
    buildError: "✗ Não deu para montar: ",
    goBack: "<strong>Quer voltar ao original?</strong> Grave o firmware oficial da Valeton pelo mesmo programa de atualização. Guarde sempre uma cópia dele e faça backup dos seus presets antes de gravar.",
    legal: "O GP-Snap e os outros projetos da Groove Gurus são independentes e não oficiais, sem vínculo nem apoio dos fabricantes. Valeton e GP-200 são marcas da Valeton. Gravar firmware modificado é por sua conta e risco, sem garantia (GPL-3.0): guarde sempre o firmware original.",
    signature: "&lt;/&gt; DESENVOLVIDO E MANTIDO PELO", collective: "COLETIVO GROOVE GURUS", followUs: "NOS ACOMPANHE:",
    pageTitle: "GP-Snap · Monte o seu firmware",
  },
};

const $ = (id) => document.getElementById(id);
// English by default; Portuguese when the browser (or a previous choice) says so.
let lang = (localStorage.getItem("gpsnap-lang") || navigator.language || "en").toLowerCase().startsWith("pt") ? "pt-BR" : "en";
// One catalog per pedal model, each with its official firmware (step 2) and the suffix of the file it builds.
const MODELS = [
  { id: "gp-200", name: "GP-200", catalog: "versions.json", image: "assets/model-gp-200.svg", about: "modelGp200",
    step2Help: "step2Help", step2Drop: "step2Drop", suffix: "V182", fw: "V1.8.2" },
  { id: "gp-200lt", name: "GP-200LT", catalog: "versions-gp-200lt.json", image: "assets/model-gp-200lt.svg", about: "modelGp200lt",
    step2Help: "step2HelpLt", step2Drop: "step2DropLt", suffix: "LT180", fw: "V1.8.0" },
];
// Community projects we studied, by group.
const THANKS = [
  { group: "thanksFirmware", items: [
    { name: "GP-200 Reverse Engineering", by: "gp200-reversing.hashnode.dev", url: "https://gp200-reversing.hashnode.dev/",
      en: "The deep dive into the GP-200 firmware: updater, flash, front panel, DSP load and record store. Much of what we know started here.",
      "pt-BR": "O mergulho no firmware do GP-200: updater, flash, painel, carga do DSP e record store. Muito do que sabemos começou aqui." },
    { name: "GP-200 Patcher", by: "tntexplosivesltd", url: "https://github.com/tntexplosivesltd/gp200-patcher",
      en: "Firmware mods for tap tempo, fast patch switching, labels, languages and more.",
      "pt-BR": "Mods de firmware para tap tempo, troca rápida de patch, rótulos, idiomas e mais." },
    { name: "GP-200 Firmware Mods", by: "Goaltoday", url: "https://github.com/Goaltoday/GP-200-FIRMWARE-MODS",
      en: "Custom firmware with NAM, Dual Chain, scenes, trails and DSP load: proof of how far the pedal can go.",
      "pt-BR": "Firmware Custom com NAM, Dual Chain, cenas, trails e carga do DSP: a prova de até onde o pedal vai." },
    { name: "GP-200 Firmware Mods", by: "smallbutfine", url: "https://github.com/smallbutfine/GP-200-FIRMWARE-MODS",
      en: "Where the Custom firmware configurator began.",
      "pt-BR": "Onde nasceu o configurador do firmware Custom." },
    { name: "GP-200 English Patch", by: "lshug", url: "https://github.com/lshug/valeton-gp200-english-patch",
      en: "English text for the Chinese firmware of the GP-200, LT and JR, and how the string tables fit.",
      "pt-BR": "Textos em inglês para o firmware chinês do GP-200, LT e JR, e como as tabelas de strings cabem." },
  ] },
  { group: "thanksProtocol", items: [
    { name: "gp200-linux", by: "geordyd", url: "https://github.com/geordyd/gp200-linux",
      en: "Editor and firmware updater for Linux, in Rust, with the updater and editor protocols written down.",
      "pt-BR": "Editor e atualizador de firmware para Linux, em Rust, com os protocolos do updater e do editor documentados." },
    { name: "VLTN Tone Studio", by: "grzmol", url: "https://github.com/grzmol/VLTN-Tone-Studio",
      en: "Editor over USB MIDI: the editor's SysEx commands and live preset reading and writing.",
      "pt-BR": "Editor por USB MIDI: os comandos SysEx do editor e a leitura e gravação de presets ao vivo." },
    { name: "GP-200 Studio", by: "kabir0st", url: "https://github.com/kabir0st/gp200-studio",
      en: "Editor and looper in the browser, over Web MIDI.",
      "pt-BR": "Editor e looper no navegador, por Web MIDI." },
    { name: "GP200 NAM Data Analysis", by: "dax99993", url: "https://github.com/dax99993/GP200-NAM-Data-analysis",
      en: "How the GP-200 imports NAM captures (SnapTone).",
      "pt-BR": "Como o GP-200 importa capturas NAM (SnapTone)." },
    { name: "Valeton Unlocker", by: "flameshikari", url: "https://github.com/flameshikari/valeton-unlocker",
      en: "Language unlock over USB and Bluetooth, without reflashing.",
      "pt-BR": "Liberação de idioma por USB e Bluetooth, sem regravar o firmware." },
    { name: "Valeton Unlocker", by: "Hykni", url: "https://github.com/Hykni/valeton-unlocker",
      en: "Another take on the language unlock.",
      "pt-BR": "Outra implementação da liberação de idioma." },
  ] },
  { group: "thanksPresets", items: [
    { name: "PRSTDecoder", by: "mikeliddle", url: "https://github.com/mikeliddle/PRSTDecoder",
      en: "Decoder for the .prst preset format.",
      "pt-BR": "Decodificador do formato de preset .prst." },
    { name: "gp200-toolkit", by: "fisgonone", url: "https://github.com/fisgonone/gp200-toolkit",
      en: "YAML ⇄ .prst, with all 305 effects and their parameters.",
      "pt-BR": "YAML ⇄ .prst, com os 305 efeitos e os seus parâmetros." },
  ] },
  { group: "thanksNeighbor", items: [
    { name: "OpenGP5", by: "OpenGP5", url: "https://github.com/OpenGP5/OpenGP5",
      en: "Open firmware for the GP-5, with ideas on simulation, fonts and flashing from the browser.",
      "pt-BR": "Firmware aberto do GP-5, com ideias de simulação, fontes e gravação pelo navegador." },
    { name: "NAM Loader", by: "OpenGP5", url: "https://github.com/OpenGP5/NAM-Loader",
      en: "Native NAM A2 Lite on the GP-5.",
      "pt-BR": "NAM A2 Lite nativo no GP-5." },
    { name: "Valeton English Patch", by: "kosmo-sys", url: "https://github.com/kosmo-sys/valeton-english-patch",
      en: "Translation of Valeton firmware: GP-50, and the GP-200 as an experiment.",
      "pt-BR": "Tradução de firmware da Valeton: GP-50, e o GP-200 como experimento." },
  ] },
];
let model = MODELS.find((m) => m.id === localStorage.getItem("gpsnap-model")) || MODELS[0];
let catalog = null;      // the chosen model's versions.json
let selected = null;     // the chosen entry of catalog.versions
let patch = null;        // {header, body, start} of the loaded patch
let firmware = null;     // ArrayBuffer of the checked official firmware
let downloadUrl = null;
let shown = null;        // the entry shown in the "More details" dialog

// {model} and {fw} in a text are the chosen pedal and its official firmware version.
const fill = (v) => (Array.isArray(v) ? v.map(fill)
  : typeof v === "string" ? v.replaceAll("{model}", model.name).replaceAll("{fw}", model.fw) : v);
const t = (key) => fill(TEXT[lang][key]);
const localized = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] || v.en || v["pt-BR"] : v);
const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(lang, { day: "numeric", month: "long", year: "numeric" });
}

function applyLanguage() {
  document.documentElement.lang = lang;
  document.title = t("pageTitle");
  document.querySelectorAll("[data-t]").forEach((el) => { el.innerHTML = t(el.dataset.t); });
  applyModelTexts();
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  renderModels();
  renderVersions();
  renderThanks();
  if (!$("versions-empty").hidden) showNoVersions();
  if (patch) setStatus("patch-status", "ok", t("patchOk") + escapeHtml(patch.header.about || patch.header.version));
  if (firmware) setStatus("firmware-status", "ok", t("firmwareOk"));
}

// Step 2 names the chosen model's official firmware.
function applyModelTexts() {
  document.querySelectorAll("[data-t]").forEach((el) => { el.innerHTML = t(el.dataset.t); });
  document.querySelectorAll('[data-t="step2Help"]').forEach((el) => { el.innerHTML = t(model.step2Help); });
  document.querySelectorAll('[data-t="step2Drop"]').forEach((el) => { el.innerHTML = t(model.step2Drop); });
}

async function sha256(buf) {
  const h = await crypto.subtle.digest("SHA-256", buf);
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function setStatus(id, kind, html) {
  const el = $(id);
  el.hidden = false;
  el.className = "status " + (kind || "");
  el.innerHTML = html;
}

async function readPatch(buf) {
  const stream = new Blob([buf]).stream().pipeThrough(new DecompressionStream("deflate"));
  const body = new Uint8Array(await new Response(stream).arrayBuffer());
  if (String.fromCharCode(...body.slice(0, 4)) !== "GSP1") throw new Error("not a GP-Snap patch");
  const n = new DataView(body.buffer).getUint32(4, true);
  const header = JSON.parse(new TextDecoder().decode(body.slice(8, 8 + n)));
  if (header.format !== 1) throw new Error("format " + header.format);
  return { header, body, start: 8 + n };
}

// COPY (0): bytes from the official firmware · DATA (1): new bytes from the patch.
function buildRelease(p, official) {
  const out = new Uint8Array(p.header.package.size);
  const src = new Uint8Array(official);
  const view = new DataView(p.body.buffer);
  let i = p.start, w = 0;
  while (i < p.body.length) {
    const op = p.body[i];
    if (op === 0) {
      const from = view.getUint32(i + 1, true), n = view.getUint32(i + 5, true);
      out.set(src.subarray(from, from + n), w); w += n; i += 9;
    } else if (op === 1) {
      const n = view.getUint32(i + 1, true);
      out.set(p.body.subarray(i + 5, i + 5 + n), w); w += n; i += 5 + n;
    } else throw new Error("op " + op);
  }
  if (w !== out.length) throw new Error("size " + w);
  return out;
}

// The thanks section: one block per group, one card per project.
function renderThanks() {
  $("thanks-groups").innerHTML = THANKS.map((g) => `<div class="thanks-group">
    <h3>${t(g.group)}</h3>
    <ul>${g.items.map((p) => `<li><a href="${p.url}" target="_blank" rel="noopener">${escapeHtml(p.name)}</a>
      <span class="thanks-by">${escapeHtml(p.by)}</span>
      <span class="thanks-about">${escapeHtml(localized(p))}</span></li>`).join("")}</ul>
  </div>`).join("");
}

function renderModels() {
  const box = $("models");
  box.innerHTML = "";
  for (const m of MODELS) {
    const card = document.createElement("label");
    card.className = "model";
    card.innerHTML = `<input type="radio" name="model" value="${m.id}">
      <img src="${m.image}" alt="" width="320" height="170">
      <span class="model-name">${m.name}</span>
      <span class="model-about">${t(m.about)}</span>`;
    const input = card.querySelector("input");
    input.checked = m.id === model.id;
    input.addEventListener("change", () => selectModel(m));
    box.appendChild(card);
  }
}

function renderVersions() {
  if (!catalog) return;
  const box = $("versions");
  box.innerHTML = "";
  for (const v of catalog.versions) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<label class="pick">
        <input type="radio" name="version" value="${escapeHtml(v.version)}">
        <span class="radio" aria-hidden="true"></span>
        <span class="pick-main">
          <span class="version">${escapeHtml(v.version)}</span>
          ${localized(v.title) ? `<span class="title">${escapeHtml(localized(v.title))}</span>` : ""}
          ${localized(v.notice) ? `<span class="version-notice">⚠ ${escapeHtml(localized(v.notice))}</span>` : ""}
        </span>
        <span class="pick-meta">
          <span class="tag ${v.prerelease ? "pre" : "stable"}">${t(v.prerelease ? "prerelease" : "stable")}</span>
          <span class="date">${formatDate(v.date)}</span>
        </span>
      </label>
      <button type="button" class="details">${t("details")}</button>`;
    const input = card.querySelector("input");
    if (selected && selected.version === v.version) input.checked = true;
    input.addEventListener("change", () => selectVersion(v));
    card.querySelector(".details").addEventListener("click", () => openDetails(v));
    box.appendChild(card);
  }
  if ($("version-dialog").open && shown) renderDetails(shown);
}

// "More details": the version's notes and where it was tested, in a modal.
function renderDetails(v) {
  const highlights = localized(v.highlights) || [];
  const isSelected = selected && selected.version === v.version;
  $("version-dialog").innerHTML = `<form method="dialog">
      <div class="dialog-head">
        <span class="version">GP-Snap ${model.id === "gp-200lt" ? "LT " : ""}${escapeHtml(v.version)}${v.name ? " · " + escapeHtml(v.name) : ""}</span>
        <span class="tag ${v.prerelease ? "pre" : "stable"}">${t(v.prerelease ? "prerelease" : "stable")}</span>
        <button class="close" value="close" aria-label="${t("close")}">×</button>
      </div>
      <p class="date">${formatDate(v.date)}</p>
      ${localized(v.title) ? `<h4>${escapeHtml(localized(v.title))}</h4>` : ""}
      ${localized(v.notice) ? `<p class="version-notice">⚠ ${escapeHtml(localized(v.notice))}</p>` : ""}
      ${highlights.length ? `<ul>${highlights.map((h) => `<li><img src="assets/topic-icon.svg" alt=""><span>${escapeHtml(h)}</span></li>`).join("")}</ul>` : ""}
      <dl>
        <div><dt>${t("onEmulator")}</dt><dd>${escapeHtml(localized(v.emulator) || "—")}</dd></div>
        <div><dt>${t("onPedal")}</dt><dd class="${v.pedal ? "ok" : "pending"}">${t(v.pedal ? "pedalYes" : "pedalNo").replace("{model}", model.name)}</dd></div>
      </dl>
      <div class="dialog-actions">
        <button class="btn-secondary" value="close">${t("close")}</button>
        <button class="btn-primary" value="choose" ${isSelected ? "disabled" : ""}>${t(isSelected ? "chosen" : "chooseThis")}</button>
      </div>
    </form>`;
}

function openDetails(v) {
  shown = v;
  renderDetails(v);
  $("version-dialog").returnValue = "";
  $("version-dialog").showModal();
}

function updateSteps() {
  $("step-firmware").classList.toggle("disabled", !patch);
  $("step-build").classList.toggle("disabled", !(patch && firmware));
  $("build").disabled = !(patch && firmware);
}

function clearResult() {
  $("result").hidden = true;
  if (downloadUrl) { URL.revokeObjectURL(downloadUrl); downloadUrl = null; }
}

async function usePatch(buf, expectedSha) {
  patch = null; clearResult(); updateSteps();
  setStatus("patch-status", "", t("checking"));
  try {
    if (expectedSha && (await sha256(buf)) !== expectedSha) throw new Error("sha256");
    patch = await readPatch(buf);
    setStatus("patch-status", "ok", t("patchOk") + escapeHtml(patch.header.about || patch.header.version));
    if (firmware && (await sha256(firmware)) !== patch.header.original.sha256) {
      firmware = null;
      setStatus("firmware-status", "error", t("firmwareWrong"));
    }
  } catch (e) {
    setStatus("patch-status", "error", t("patchError") + escapeHtml(e.message));
  }
  updateSteps();
}

async function selectVersion(v) {
  selected = v;
  try {
    const r = await fetch(v.patch, { cache: "no-cache" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const buf = await r.arrayBuffer();
    if (selected !== v) return;              // another version or model was picked meanwhile
    await usePatch(buf, v.patch_sha256);
  } catch (e) {
    setStatus("patch-status", "error", t("patchError") + escapeHtml(e.message));
  }
}

async function useFirmware(file) {
  firmware = null; clearResult(); updateSteps();
  setStatus("firmware-status", "", t("checking"));
  const buf = await file.arrayBuffer();
  const h = await sha256(buf);
  const expected = patch ? patch.header.original.sha256 : catalog && catalog.original.sha256;
  if (h === expected) {
    firmware = buf;
    setStatus("firmware-status", "ok", t("firmwareOk"));
  } else {
    setStatus("firmware-status", "error", `${t("firmwareWrong")}<code>sha256 ${h}</code>`);
  }
  updateSteps();
}

function dropzone(zoneId, inputId, onFile) {
  const zone = $(zoneId), input = $(inputId);
  input.addEventListener("change", () => input.files[0] && onFile(input.files[0]));
  zone.addEventListener("dragover", (e) => { e.preventDefault(); zone.classList.add("dragging"); });
  zone.addEventListener("dragleave", () => zone.classList.remove("dragging"));
  zone.addEventListener("drop", (e) => {
    e.preventDefault(); zone.classList.remove("dragging");
    e.dataTransfer.files[0] && onFile(e.dataTransfer.files[0]);
  });
}

$("build").addEventListener("click", async () => {
  const button = $("build"), result = $("result");
  button.disabled = true; button.textContent = t("building"); clearResult();
  try {
    const out = buildRelease(patch, firmware);
    if ((await sha256(out)) !== patch.header.package.sha256) throw new Error("sha256");
    const name = `${patch.header.mod || "gp-snap"}-${patch.header.version}-${model.suffix}.bin`;
    downloadUrl = URL.createObjectURL(new Blob([out], { type: "application/octet-stream" }));
    result.innerHTML = `<div class="status ok">${t("done")}</div>
      <a class="btn-primary download" href="${downloadUrl}" download="${escapeHtml(name)}">${t("download")} ${escapeHtml(name)}</a>
      <ol>${t("flashSteps").map((s) => `<li>${s}</li>`).join("")}</ol>`;
  } catch (e) {
    result.innerHTML = `<div class="status error">${t("buildError")}${escapeHtml(e.message)}</div>`;
  }
  result.hidden = false;
  button.textContent = t("step3Button"); button.disabled = false;
});

document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => {
  lang = b.dataset.lang; localStorage.setItem("gpsnap-lang", lang); applyLanguage();
}));
$("version-dialog").addEventListener("close", () => {
  if ($("version-dialog").returnValue === "choose" && shown) { selectVersion(shown); renderVersions(); }
});
$("version-dialog").addEventListener("click", (e) => {   // a click on the backdrop closes it
  if (e.target === $("version-dialog")) $("version-dialog").close();
});
dropzone("firmware-drop", "firmware-file", useFirmware);
dropzone("patch-drop", "patch-file", async (f) => { selected = null; await usePatch(await f.arrayBuffer(), null); });

let catalogFailed = false;
function showNoVersions() {
  setStatus("versions-empty", "", t("noVersions").replace("{model}", model.name));
}

function resetSteps() {
  selected = null; patch = null; shown = null;
  clearResult();
  ["patch-status", "versions-empty"].forEach((id) => { $(id).hidden = true; });
  $("versions").innerHTML = "";
  $("no-list").hidden = true;
  updateSteps();
}

// Loads the chosen model's catalog; the newest released version comes preselected.
async function selectModel(m) {
  model = m; localStorage.setItem("gpsnap-model", m.id);
  applyModelTexts();
  catalog = null; catalogFailed = false;
  resetSteps();
  try {
    const r = await fetch(m.catalog, { cache: "no-cache" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const c = await r.json();
    if (model !== m) return;                 // another model was picked meanwhile
    if (!c.versions.length) throw new Error("empty");
    catalog = c;
    selected = catalog.versions.find((v) => !v.prerelease) || catalog.versions[0];
    renderVersions(); selectVersion(selected);
  } catch {
    if (model !== m) return;
    catalogFailed = true;
    if (m === MODELS[0]) {        // no catalog (page opened from disk): the .patch comes by hand
      $("no-list").hidden = false;
      setStatus("patch-status", "", t("step1NoList"));
    } else showNoVersions();
  }
}

applyLanguage();
selectModel(model);
