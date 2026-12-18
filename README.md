<p align="center"><img src="assets/gpsnap-boot.gif" alt="GP-Snap: the boot screen on the GP-200" width="480"></p>

<p align="center"><a href="#portugues">Português</a> | <a href="#english">English</a></p>

---

<a id="portugues"></a>

## Português

Cenas e mais para a **Valeton GP-200** e, em alpha, a **GP-200LT**, do coletivo Groove Gurus.

> Projeto independente, sem vínculo com a Valeton. Valeton e GP-200 são marcas da Valeton.

### Monte o seu firmware

**→ [groovegurus.github.io/gp-snap](https://groovegurus.github.io/gp-snap/)**

1. Escolha a versão do GP-Snap.
2. Junte o firmware oficial V1.8.2 da GP-200 (`GP-200_USB_Firmware_V1.8.2.bin`), baixado do
   [site da Valeton](https://www.valeton.net/download/), sem modificar. O sha256 esperado é
   `c368618773097b07c556c951eb10792f9d57be929323366648eb6e083d0d23af`.
3. O navegador monta o arquivo e confere que ele é idêntico, byte a byte, à versão que a equipe testou.

Nada é enviado: tudo acontece no seu computador. Este repositório nunca tem o firmware da Valeton, só o patch do
GP-Snap de cada versão (`patches/`).

### GP-200LT (alpha)

O **GP-Snap LT** leva as cenas à GP-200LT. Como ela não tem os footswitches A–D, as cenas vêm de um **controlador
MIDI**. No site, escolha **GP-200LT** no primeiro passo.

> **Alpha, ainda não testada numa GP-200LT.** Ela só rodou no emulador. Grave por sua conta e risco, faça backup
> dos presets e guarde o firmware oficial para voltar.

- **O original:** o firmware V1.8.0 da GP-200LT, do [site da Valeton](https://www.valeton.net/download/). Ele vem
  num `.zip`: descompacte e use o `GP-200LT Firmware V1.8.0.bin` de dentro, sem modificar. O sha256 esperado é
  `8f43322dbce7ba08eabca362011b957f496929eaae82ff26e83a43d6d2b6408a`.
- **Pela linha de comando:**

  ```bash
  python3 apply.py ~/Downloads/"GP-200LT Firmware V1.8.0.bin" patches/gp-200lt/0.1.5a1/gp-snap-lt-0.1.5a1-LT180.patch
  ```
- **Os comandos MIDI**, no canal da GLOBAL → MIDI (o Input Ch da entrada USB ou DIN). Uma pisada é um comando, em
  qualquer controlador (momentâneo, latch ou só 127):

  | CC | Comando |
  |---|---|
  | 80, 81, 82, 83 | Cena A, B, C, D. No modo cena, toca a cena; tocar de novo a cena ativa volta à base. Fora do modo cena, escolhe o preset A–D do banco. |
  | 87, 88, 89, 90 | Apagar a cena A, B, C, D. O primeiro abre "Apagar Cena B?" (Knob 1 apaga, Knob 3 cancela); o segundo confirma. |
  | 69, 70, 71, 72 | CTRL 1–4. No modo cena, os CTRLs da cena; fora dele, os do pedal. |
  | 84 | Liga e desliga o modo cena. |
  | 85, 86 | Banco − e +, na mesma posição A–D. |
  | 11 | Pedal de expressão por MIDI (o do pedal). A troca de cena mantém o valor dele. |

  Para apagar segurando um botão, configure o hold do controlador para mandar o CC de apagar. Mais detalhes no
  [guia de uso](GUIDE.md#gp-snap-lt).

### Pela linha de comando

Precisa só do Python 3 (biblioteca padrão, sem instalar nada). Baixe o repositório:

```bash
git clone https://github.com/GrooveGurus/gp-snap.git
cd gp-snap
```

Monte a versão escolhida a partir do firmware oficial (troque `1.0.0` pela versão que você quer, de `patches/`):

```bash
python3 apply.py ~/Downloads/GP-200_USB_Firmware_V1.8.2.bin patches/1.0.0/gp-snap-1.0.0-V182.patch
```

O arquivo sai ao lado do patch e só é gravado se for idêntico à versão testada:

```text
GP-Snap 1.0.0 V1.8.2: patches/1.0.0/gp-snap-1.0.0-V182.bin (6610560 bytes, sha256 ok)
Flash it with Valeton's official update program.
```

No Windows, use `py` no lugar de `python3`.

### Gravar e voltar ao original

Grave o resultado pelo programa oficial de atualização da Valeton. Para voltar, grave o firmware oficial do mesmo
jeito. Depois de instalar, GLOBAL → About mostra a versão do GP-Snap e a animação do topo aparece ao ligar o pedal.

### Como usar

Cenas, CTRLs de cada cena, efeitos convidados e o resto, função por função: [guia de uso](GUIDE.md#portugues). O que
mudou em cada versão: [CHANGELOG](CHANGELOG.md#portugues).

### Antes de instalar

Cada versão é testada antes de chegar aqui, e o site mostra onde: no emulador e na GP-200. Como o GP-Snap é um
projeto independente, não temos como prever todos os jeitos de usar o pedal, então a decisão de instalar é sua. Faça
backup dos seus presets antes.

### Bugs e ideias

Abra uma [issue](https://github.com/GrooveGurus/gp-snap/issues/new/choose) com a versão que aparece em GLOBAL → About,
o preset e os passos para repetir. Este repositório é gerado a partir do repositório principal do projeto, então pull
requests não entram. Como reportar e sugerir: [CONTRIBUTING](CONTRIBUTING.md#portugues).

### Agradecimentos

O GP-Snap se apoia no trabalho de uma comunidade que abriu o GP-200 e os seus irmãos, anotou o que encontrou e
compartilhou. Estes são os projetos que estudamos pelo caminho. Obrigado a todo mundo que os constrói.

**Firmware**

- [GP-200 Reverse Engineering](https://gp200-reversing.hashnode.dev/) (gp200-reversing.hashnode.dev): o mergulho no firmware do GP-200: updater, flash, painel, carga do DSP e record store. Muito do que sabemos começou aqui.
- [GP-200 Patcher](https://github.com/tntexplosivesltd/gp200-patcher) (tntexplosivesltd): mods de firmware para tap tempo, troca rápida de patch, rótulos, idiomas e mais.
- [GP-200 Firmware Mods](https://github.com/Goaltoday/GP-200-FIRMWARE-MODS) (Goaltoday): firmware Custom com NAM, Dual Chain, cenas, trails e carga do DSP: a prova de até onde o pedal vai.
- [GP-200 Firmware Mods](https://github.com/smallbutfine/GP-200-FIRMWARE-MODS) (smallbutfine): onde nasceu o configurador do firmware Custom.
- [GP-200 English Patch](https://github.com/lshug/valeton-gp200-english-patch) (lshug): textos em inglês para o firmware chinês do GP-200, LT e JR, e como as tabelas de strings cabem.

**USB, MIDI e editores**

- [gp200-linux](https://github.com/geordyd/gp200-linux) (geordyd): editor e atualizador de firmware para Linux, em Rust, com os protocolos do updater e do editor documentados.
- [VLTN Tone Studio](https://github.com/grzmol/VLTN-Tone-Studio) (grzmol): editor por USB MIDI: os comandos SysEx do editor e a leitura e gravação de presets ao vivo.
- [GP-200 Studio](https://github.com/kabir0st/gp200-studio) (kabir0st): editor e looper no navegador, por Web MIDI.
- [GP200 NAM Data Analysis](https://github.com/dax99993/GP200-NAM-Data-analysis) (dax99993): como o GP-200 importa capturas NAM (SnapTone).
- [Valeton Unlocker](https://github.com/flameshikari/valeton-unlocker) (flameshikari): liberação de idioma por USB e Bluetooth, sem regravar o firmware.
- [Valeton Unlocker](https://github.com/Hykni/valeton-unlocker) (Hykni): outra implementação da liberação de idioma.

**Presets**

- [PRSTDecoder](https://github.com/mikeliddle/PRSTDecoder) (mikeliddle): decodificador do formato de preset .prst.
- [gp200-toolkit](https://github.com/fisgonone/gp200-toolkit) (fisgonone): YAML ⇄ .prst, com os 305 efeitos e os seus parâmetros.

**Outros pedais da Valeton**

- [OpenGP5](https://github.com/OpenGP5/OpenGP5) (OpenGP5): firmware aberto do GP-5, com ideias de simulação, fontes e gravação pelo navegador.
- [NAM Loader](https://github.com/OpenGP5/NAM-Loader) (OpenGP5): NAM A2 Lite nativo no GP-5.
- [Valeton English Patch](https://github.com/kosmo-sys/valeton-english-patch) (kosmo-sys): tradução de firmware da Valeton: GP-50, e o GP-200 como experimento.

Cada projeto é dos seus autores e tem a sua própria licença. Conhece um que deveria estar aqui? Abra uma
[issue](https://github.com/GrooveGurus/gp-snap/issues/new/choose).

### Licença

O aplicador e o código: GPL-3.0 (veja [LICENSE](LICENSE)), sem garantia. Os textos (README, guia, CHANGELOG,
CONTRIBUTING) e as imagens: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br). A fonte Plus
Jakarta Sans: SIL OFL 1.1. Mais sobre o projeto:
[groovegurus.com.br/gp-snap](https://groovegurus.com.br/gp-snap).

<p align="right"><a href="#portugues">↑ Português</a> | <a href="#english">English</a></p>

---

<a id="english"></a>

## English

Scenes and more for the **Valeton GP-200** and, in alpha, the **GP-200LT**, by the Groove Gurus collective.

> Independent project, not affiliated with Valeton. Valeton and GP-200 are trademarks of Valeton.

### Build your firmware

**→ [groovegurus.github.io/gp-snap](https://groovegurus.github.io/gp-snap/)**

1. Pick a GP-Snap version.
2. Add the official GP-200 firmware V1.8.2 (`GP-200_USB_Firmware_V1.8.2.bin`), downloaded from
   [Valeton's website](https://www.valeton.net/download/), unmodified. Its expected sha256 is
   `c368618773097b07c556c951eb10792f9d57be929323366648eb6e083d0d23af`.
3. Your browser builds the file and checks it is identical, byte for byte, to the version the team tested.

Nothing is uploaded: everything runs on your computer. This repository never contains Valeton's firmware, only the
GP-Snap patch for each version (`patches/`).

### GP-200LT (alpha)

**GP-Snap LT** brings scenes to the GP-200LT. Since it has no A–D footswitches, the scenes come from a **MIDI
controller**. On the site, pick **GP-200LT** in the first step.

> **Alpha, not tested on a GP-200LT yet.** It only ran on the emulator. Flash it at your own risk, back up your
> presets and keep the official firmware to go back.

- **The original:** GP-200LT firmware V1.8.0, from [Valeton's website](https://www.valeton.net/download/). It comes
  in a `.zip`: unzip it and use the `GP-200LT Firmware V1.8.0.bin` inside, unmodified. Its expected sha256 is
  `8f43322dbce7ba08eabca362011b957f496929eaae82ff26e83a43d6d2b6408a`.
- **From the command line:**

  ```bash
  python3 apply.py ~/Downloads/"GP-200LT Firmware V1.8.0.bin" patches/gp-200lt/0.1.5a1/gp-snap-lt-0.1.5a1-LT180.patch
  ```
- **The MIDI commands**, on the channel set in GLOBAL → MIDI (Input Ch of the USB or the DIN input). One press is one
  command, on any controller (momentary, latch or 127 only):

  | CC | Command |
  |---|---|
  | 80, 81, 82, 83 | Scene A, B, C, D. In scene mode, plays the scene; the active scene again goes back to the base. Outside scene mode, picks preset A–D of the bank. |
  | 87, 88, 89, 90 | Delete scene A, B, C, D. The first asks "Delete Scene B?" (Knob 1 deletes, Knob 3 cancels); the second confirms. |
  | 69, 70, 71, 72 | CTRL 1–4. In scene mode, the scene's CTRLs; outside it, the pedal's. |
  | 84 | Turns scene mode on and off. |
  | 85, 86 | Bank − and +, at the same A–D position. |
  | 11 | Expression pedal over MIDI (the pedal's own). Switching scenes keeps its value. |

  To delete by holding a button, set your controller's hold to send the delete CC. More in the
  [user guide](GUIDE.md#gp-snap-lt-en).

### From the command line

All you need is Python 3 (standard library, nothing to install). Get the repository:

```bash
git clone https://github.com/GrooveGurus/gp-snap.git
cd gp-snap
```

Build the version you want from the official firmware (replace `1.0.0` with any version in `patches/`):

```bash
python3 apply.py ~/Downloads/GP-200_USB_Firmware_V1.8.2.bin patches/1.0.0/gp-snap-1.0.0-V182.patch
```

The file is written next to the patch, and only if it is identical to the tested version:

```text
GP-Snap 1.0.0 V1.8.2: patches/1.0.0/gp-snap-1.0.0-V182.bin (6610560 bytes, sha256 ok)
Flash it with Valeton's official update program.
```

On Windows, use `py` instead of `python3`.

### Flash and go back to stock

Flash the result with Valeton's official update program. To go back, flash the official firmware the same way. Once
installed, GLOBAL → About shows the GP-Snap version and the animation at the top plays when the pedal powers on.

### How to use it

Scenes, CTRLs per scene, guest effects and the rest, feature by feature: [user guide](GUIDE.md#english). What changed
in each version: [CHANGELOG](CHANGELOG.md#english).

### Before you install

Every version is tested before it gets here, and the site shows where: on the emulator and on the GP-200. Since
GP-Snap is an independent project, we can't foresee every way the pedal is used, so the choice to install is yours.
Back up your presets first.

### Bugs and ideas

Open an [issue](https://github.com/GrooveGurus/gp-snap/issues/new/choose) with the version shown in GLOBAL → About,
the preset, and the steps to reproduce. This repository is generated from the project's main repository, so pull
requests are not merged. How to report and suggest: [CONTRIBUTING](CONTRIBUTING.md#english).

### Thanks

GP-Snap stands on the work of a community that took the GP-200 and its siblings apart, wrote down what it found
and shared it. These are the projects we studied along the way. Thank you to everyone who builds them.

**Firmware**

- [GP-200 Reverse Engineering](https://gp200-reversing.hashnode.dev/) (gp200-reversing.hashnode.dev): the deep dive into the GP-200 firmware: updater, flash, front panel, DSP load and record store. Much of what we know started here.
- [GP-200 Patcher](https://github.com/tntexplosivesltd/gp200-patcher) (tntexplosivesltd): firmware mods for tap tempo, fast patch switching, labels, languages and more.
- [GP-200 Firmware Mods](https://github.com/Goaltoday/GP-200-FIRMWARE-MODS) (Goaltoday): custom firmware with NAM, Dual Chain, scenes, trails and DSP load: proof of how far the pedal can go.
- [GP-200 Firmware Mods](https://github.com/smallbutfine/GP-200-FIRMWARE-MODS) (smallbutfine): where the Custom firmware configurator began.
- [GP-200 English Patch](https://github.com/lshug/valeton-gp200-english-patch) (lshug): english text for the Chinese firmware of the GP-200, LT and JR, and how the string tables fit.

**USB, MIDI and editors**

- [gp200-linux](https://github.com/geordyd/gp200-linux) (geordyd): editor and firmware updater for Linux, in Rust, with the updater and editor protocols written down.
- [VLTN Tone Studio](https://github.com/grzmol/VLTN-Tone-Studio) (grzmol): editor over USB MIDI: the editor's SysEx commands and live preset reading and writing.
- [GP-200 Studio](https://github.com/kabir0st/gp200-studio) (kabir0st): editor and looper in the browser, over Web MIDI.
- [GP200 NAM Data Analysis](https://github.com/dax99993/GP200-NAM-Data-analysis) (dax99993): how the GP-200 imports NAM captures (SnapTone).
- [Valeton Unlocker](https://github.com/flameshikari/valeton-unlocker) (flameshikari): language unlock over USB and Bluetooth, without reflashing.
- [Valeton Unlocker](https://github.com/Hykni/valeton-unlocker) (Hykni): another take on the language unlock.

**Presets**

- [PRSTDecoder](https://github.com/mikeliddle/PRSTDecoder) (mikeliddle): decoder for the .prst preset format.
- [gp200-toolkit](https://github.com/fisgonone/gp200-toolkit) (fisgonone): YAML ⇄ .prst, with all 305 effects and their parameters.

**Other Valeton pedals**

- [OpenGP5](https://github.com/OpenGP5/OpenGP5) (OpenGP5): open firmware for the GP-5, with ideas on simulation, fonts and flashing from the browser.
- [NAM Loader](https://github.com/OpenGP5/NAM-Loader) (OpenGP5): native NAM A2 Lite on the GP-5.
- [Valeton English Patch](https://github.com/kosmo-sys/valeton-english-patch) (kosmo-sys): translation of Valeton firmware: GP-50, and the GP-200 as an experiment.

Each project belongs to its authors and has its own license. Know one that should be here? Open an
[issue](https://github.com/GrooveGurus/gp-snap/issues/new/choose).

### License

The applier and the code: GPL-3.0 (see [LICENSE](LICENSE)), with no warranty. The texts (README, guide,
CHANGELOG, CONTRIBUTING) and images: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The Plus
Jakarta Sans typeface: SIL OFL 1.1. More about the project:
[groovegurus.com.br/gp-snap](https://groovegurus.com.br/gp-snap).

<p align="right"><a href="#portugues">Português</a> | <a href="#english">↑ English</a></p>
