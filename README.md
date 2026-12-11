<p align="center"><img src="assets/gpsnap-boot.gif" alt="GP-Snap: the boot screen on the GP-200" width="480"></p>

<p align="center"><a href="#portugues">Português</a> | <a href="#english">English</a></p>

---

<a id="portugues"></a>

## Português

Cenas e mais para a **Valeton GP-200**, do coletivo Groove Gurus.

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

### Licença

O aplicador e o código: GPL-3.0 (veja [LICENSE](LICENSE)), sem garantia. Os textos (README, guia, CHANGELOG,
CONTRIBUTING) e as imagens: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br). A fonte Plus
Jakarta Sans: SIL OFL 1.1. Mais sobre o projeto:
[groovegurus.com.br/gp-snap](https://groovegurus.com.br/gp-snap).

<p align="right"><a href="#portugues">↑ Português</a> | <a href="#english">English</a></p>

---

<a id="english"></a>

## English

Scenes and more for the **Valeton GP-200**, by the Groove Gurus collective.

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

### License

The applier and the code: GPL-3.0 (see [LICENSE](LICENSE)), with no warranty. The texts (README, guide,
CHANGELOG, CONTRIBUTING) and images: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The Plus
Jakarta Sans typeface: SIL OFL 1.1. More about the project:
[groovegurus.com.br/gp-snap](https://groovegurus.com.br/gp-snap).

<p align="right"><a href="#portugues">Português</a> | <a href="#english">↑ English</a></p>
