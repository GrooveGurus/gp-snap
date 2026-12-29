# GP-Snap user guide

<p align="center"><a href="#portugues">Português</a> | <a href="#english">English</a></p>

This guide covers **GP-Snap 1.0.0**. GLOBAL → About shows the version installed on your pedal.

---

<a id="portugues"></a>

## Português

- [Modo cena](#modo-cena)
- [Tocar as cenas](#tocar-as-cenas)
- [Gravar uma cena](#gravar-uma-cena)
- [Apagar uma cena](#apagar-uma-cena)
- [Um efeito diferente em cada cena](#um-efeito-diferente-em-cada-cena)
- [CTRLs de cada cena](#ctrls-de-cada-cena)
- [O que aparece na tela](#o-que-aparece-na-tela)
- [Tap tempo](#tap-tempo)
- [PRE 2 (experimental)](#pre-2-experimental)
- [Efeitos convidados](#efeitos-convidados)
- [Afinador](#afinador)
- [Editor de cenas no computador](#editor-de-cenas-no-computador)
- [Limites](#limites)

<a id="modo-cena"></a>

### Modo cena

Cada preset ganha **quatro cenas**, nos footswitches A–D. Uma cena é uma variação do preset salvo (a **base**): quais
blocos estão ligados, os parâmetros, o volume e o BPM. Com a base, são cinco sons por preset.

**Dois toques rápidos no CTRL** (o footswitch com "CTRL" na carcaça; nas configurações do pedal, o CTRL 3) ligam e desligam o modo cena. Com ele desligado, o pedal funciona como o original, e
ao ligar o pedal o modo começa sempre desligado.

<a id="tocar-as-cenas"></a>

### Tocar as cenas

- **Pise em A–D** para tocar a cena: a base mais as diferenças dela, na hora do pisão.
- **Pise de novo na cena que está tocando** para voltar à base (nenhum A–D aceso). Mais um pisão volta à cena.
- Uma posição sem cena toca a base.
- A troca leva o tempo de um CTRL do pedal, sem silêncio. Um delay ou reverb que a cena desliga sai em fade (cerca de
  1,5 s), sem cortar a cauda.
- Cada cena tem a sua cor: **A ciano, B magenta, C amarelo, D verde**. Só o LED da cena que está tocando acende.
- Trocar de preset (PARA, BANK) entra na base. O **SAVE** salva a base; as cenas continuam por cima dela.

<a id="gravar-uma-cena"></a>

### Gravar uma cena

1. Pise na posição (A–D) e ajuste o som: blocos, knobs, volume, BPM.
2. **Segure o PARA por cerca de 1,5 s.** O som fica guardado nesse momento, e abre o editor de nome do pedal (o mesmo
   do SAVE): Knob 1 troca a letra, Knob 2 move o cursor, Knob 3 apaga.
3. **SAVE** grava a cena com o nome (vazio fica "CENA B"). **BACK** cancela e nada muda.

Gravar uma cena igual à base apaga a cena. Sem cena escolhida, o pedal pede "Escolha A, B, C ou D". O toque curto no
PARA continua abrindo a tela da cadeia.

<a id="apagar-uma-cena"></a>

### Apagar uma cena

**Segure A–D por cerca de 1,5 s.** O pedal pergunta "Apagar CENA B?" e o LED da posição pisca em vermelho. **Knob 1**
apaga; **Knob 3**, o **BACK**, qualquer footswitch ou 5 s sem resposta cancelam. O som que está tocando não muda.

<a id="um-efeito-diferente-em-cada-cena"></a>

### Um efeito diferente em cada cena

- **PRE, AMP e CAB:** com uma cena pisada, escolher outro efeito nesses módulos coloca o efeito novo na **reserva** do
  módulo. Ele soa na hora, sem silêncio, e fica na cena quando você segura o PARA. Cada módulo tem uma reserva: um
  terceiro efeito (nem o da base nem o que outra cena já usa) é recusado com "Bloco ocupado, adicione em um bloco
  convidado".
- **Os outros blocos** (DST, WAH, NR, EQ, MOD, DLY, RVB, VOL) não têm reserva: trocar o efeito muda a base. Se outra
  cena gravada usa aquele bloco, a troca é recusada com o mesmo aviso.
- **SnapTone numa cena:** o pedal pergunta se ele vai para a base.

<a id="ctrls-de-cada-cena"></a>

### CTRLs de cada cena

No modo cena, **BANK−, BANK+ e CTRL** viram os **CTRL 1, 2 e 3 da cena**. Os blocos de cada um vêm de Patch
Settings → CTRL Settings e ficam na cena quando você segura o PARA.

- LED amarelo: CTRL ligado; vermelho: desligado; apagado: CTRL sem blocos.
- A cada troca de cena, os CTRLs começam desligados.
- **Duas pisadas rápidas no BANK−/BANK+** (ou segurar) abrem a lista do banco, como no pedal original.
- O **TAP** vira o CTRL 4 com o Tap Tempo em "Disabled" (veja abaixo).

<a id="o-que-aparece-na-tela"></a>

### O que aparece na tela

- **Display Mode "Patch"** (GLOBAL → Display), com o modo cena ligado: o nome do preset (na cor da cena que está
  tocando), a fileira dos CTRL 1–4 com o efeito de cada um e as quatro cenas com o nome (cheia: tocando; contorno:
  gravada; cinza: vazia).
- **No topo:** medidor de volume estéreo com o pico em dB e a carga do DSP em %.
- **Display Mode "Footswitch":** a caixa de cada footswitch que liga um CTRL mostra o nome do efeito ("Boost" no
  lugar de "CTRL 1"); com mais de um bloco, "CTRL n".
- **Mensagens:** uma caixa com ícone e borda na cor do tipo (azul aviso, magenta alerta, vermelho erro).
- **Ao ligar o pedal:** a animação do GP-Snap. GLOBAL → About mostra "GP-Snap 1.0.0 V1.8.2".

<a id="tap-tempo"></a>

### Tap tempo

GLOBAL → Footswitch, Knob 3:

- **Patch** (padrão): como no pedal original.
- **Global:** o tempo batido no TAP continua valendo ao trocar de preset. Uma cena com BPM gravado usa o dela.
- **Disabled:** o TAP vira o CTRL 4 no modo cena.

<a id="pre-2-experimental"></a>

### PRE 2 (experimental)

Um segundo efeito de PRE tocando junto com o primeiro. **Segure o botão PRE** para criar o PRE 2 (na primeira vez) e
trocar o bloco em primeiro plano entre PRE 1 e PRE 2. As cenas só o ligam e desligam; o efeito e os parâmetros são os
do preset.

Na 1.0.0, houve relatos de travamento ao trocar o efeito do PRE 1 com o PRE 2 ligado, e ao ligar o PRE 2 na base e
pisar numa cena. Se acontecer, desligue o PRE 2 nesse preset.

<a id="efeitos-convidados"></a>

### Efeitos convidados

Na edição do PRE, DST, EQ, MOD, DLY e RVB, a lista de efeitos continua depois dos efeitos do módulo com efeitos de
outros módulos, com a origem na frente ("DST Green OD"). O convidado funciona como um efeito do bloco para tudo:
knobs, SAVE, cenas. Se a carga do DSP ficar alta, o pedal avisa "Limitação de DSP", sem bloquear. Para os delays e
reverbs caberem em qualquer bloco, o looper grava até cerca de 20 s.

<a id="afinador"></a>

### Afinador

A seta de afinado só acende com a nota a até **±1,5 cent** (no original, ±5). Entre 1,5 e 5 cents, a caixa do meio
fica verde, mas a seta continua apagada.

<a id="editor-de-cenas-no-computador"></a>

### Editor de cenas no computador

No Windows, no macOS e no Linux, uma versão do [VLTN Tone
Studio](https://github.com/GrooveGurus/VLTN-Tone-Studio/releases/latest), editor de código aberto da comunidade, lê
e grava as cenas, os CTRLs de cada cena e os ajustes do GP-Snap. O editor de PC da Valeton continua reconhecendo o
pedal; com uma cena tocando, ele mostra o efeito da cena.

<a id="limites"></a>

### Limites

- Até **42 presets** com cenas ou com PRE 2.
- Um registro de cenas danificado é ignorado, nunca apagado: aquele preset fica sem cenas até você gravar uma.
- As mensagens na tela da 1.0.0 são em português.

<a id="gp-snap-lt"></a>

### GP-Snap LT (GP-200LT, alpha)

A GP-200LT não tem os footswitches A–D. No GP-Snap LT, as cenas vêm de um **controlador MIDI**, no canal da
GLOBAL → MIDI (o Input Ch da entrada USB ou DIN). Cada operação tem o seu CC:

| CC | Comando |
|---|---|
| 80, 81, 82, 83 | Cena A, B, C, D. No modo cena, toca a cena; tocar de novo a cena ativa volta à base. Fora do modo cena, escolhe o preset A–D do banco. |
| 87, 88, 89, 90 | Apagar a cena A, B, C, D. O primeiro abre "Apagar Cena B?" (Knob 1 apaga, Knob 3 cancela); o segundo confirma. |
| 69, 70, 71, 72 | CTRL 1–4. No modo cena, os CTRLs da cena; fora dele, os do pedal. |
| 84 | Liga e desliga o modo cena. |
| 85, 86 | Banco − e +, na mesma posição A–D. |
| 11 | Pedal de expressão por MIDI (o do pedal). A troca de cena mantém o valor dele. |

Uma pisada é um comando, em qualquer controlador: o GP-Snap LT reconhece se ele manda 127 ao apertar e 0 ao soltar
(momentâneo), se alterna 127 e 0 a cada pisada (latch) ou se manda só 127. Para apagar segurando,
configure o hold do controlador para mandar o CC de apagar.

No pedal, PATCH−, PATCH+, CTRL e TAP viram os CTRL 1–4 da cena no modo cena, e dois toques rápidos no CTRL ligam e
desligam o modo cena. Gravar é igual: segure o PARA na cena. Como a GP-200LT não tem os LEDs de A–D, a cena ativa
aparece no visor das cenas (GLOBAL → Display → Display Mode "Patch").

> **Alpha, ainda não testada numa GP-200LT.** Se algo der errado, grave o firmware oficial V1.8.0.

<p align="right"><a href="#portugues">↑ Português</a> | <a href="#english">English</a></p>

---

<a id="english"></a>

## English

- [Scene mode](#scene-mode)
- [Playing scenes](#playing-scenes)
- [Saving a scene](#saving-a-scene)
- [Deleting a scene](#deleting-a-scene)
- [A different effect in each scene](#a-different-effect-in-each-scene)
- [CTRLs per scene](#ctrls-per-scene)
- [What the screen shows](#what-the-screen-shows)
- [Tap tempo](#tap-tempo-en)
- [PRE 2 (experimental)](#pre-2-en)
- [Guest effects](#guest-effects)
- [Tuner](#tuner)
- [Scene editor on your computer](#scene-editor)
- [Limits](#limits)

<a id="scene-mode"></a>

### Scene mode

Each preset gets **four scenes**, on footswitches A–D. A scene is a variation of the saved preset (the **base**): which
blocks are on, the parameters, the volume and the BPM. With the base, that's five sounds per preset.

**Double-tap CTRL** (the footswitch labeled "CTRL" on the case; CTRL 3 in the pedal's settings) to turn scene mode on and off. With it off, the pedal works like stock, and scene mode is always
off when the pedal powers on.

<a id="playing-scenes"></a>

### Playing scenes

- **Step on A–D** to play a scene: the base plus that scene's differences, right on the step.
- **Step again on the scene that is playing** to go back to the base (no A–D lit). One more step brings the scene back.
- An empty position plays the base.
- Switching takes as long as one of the pedal's CTRLs, with no gap. A delay or reverb the scene turns off fades out
  (about 1.5 s), so the tail is not cut.
- Each scene has its color: **A cyan, B magenta, C yellow, D green**. Only the LED of the playing scene lights up.
- Changing presets (PARA, BANK) starts on the base. **SAVE** saves the base; scenes keep playing on top of it.

<a id="saving-a-scene"></a>

### Saving a scene

1. Step on the position (A–D) and dial in the sound: blocks, knobs, volume, BPM.
2. **Hold PARA for about 1.5 s.** The sound is captured at that moment, and the pedal's name editor opens (the same
   one SAVE uses): Knob 1 changes the letter, Knob 2 moves the cursor, Knob 3 deletes.
3. **SAVE** stores the scene with its name (empty becomes "CENA B"). **BACK** cancels and nothing changes.

Saving a scene identical to the base deletes the scene. With no scene chosen, the pedal asks you to pick A, B, C or D
("Escolha A, B, C ou D"). A short press on PARA still opens the chain screen.

<a id="deleting-a-scene"></a>

### Deleting a scene

**Hold A–D for about 1.5 s.** The pedal asks "Apagar CENA B?" (delete scene B?) and the position's LED blinks red.
**Knob 1** deletes; **Knob 3**, **BACK**, any footswitch or 5 s without an answer cancel. The sound playing does not
change.

<a id="a-different-effect-in-each-scene"></a>

### A different effect in each scene

- **PRE, AMP and CAB:** with a scene selected, picking another effect in these modules puts the new effect in the
  module's **reserve**. It plays right away, with no gap, and stays in the scene when you hold PARA. Each module has
  one reserve: a third effect (neither the base's nor the one another scene already uses) is refused with "Bloco
  ocupado, adicione em um bloco convidado" (block in use, add it to a guest block).
- **The other blocks** (DST, WAH, NR, EQ, MOD, DLY, RVB, VOL) have no reserve: changing the effect changes the base.
  If another saved scene uses that block, the change is refused with the same message.
- **SnapTone in a scene:** the pedal asks whether it should go to the base.

<a id="ctrls-per-scene"></a>

### CTRLs per scene

In scene mode, **BANK−, BANK+ and CTRL** become the scene's **CTRL 1, 2 and 3**. Each one's blocks come from Patch
Settings → CTRL Settings and are stored in the scene when you hold PARA.

- Yellow LED: CTRL on; red: off; dark: CTRL with no blocks.
- On every scene change, the CTRLs start off.
- **Double-tap BANK−/BANK+** (or hold it) to open the bank list, as on the stock pedal.
- **TAP** becomes CTRL 4 when Tap Tempo is set to "Disabled" (see below).

<a id="what-the-screen-shows"></a>

### What the screen shows

- **Display Mode "Patch"** (GLOBAL → Display), with scene mode on: the preset name (in the playing scene's color), the
  CTRL 1–4 row with each one's effect, and the four scenes with their names (filled: playing; outline: saved; gray:
  empty).
- **At the top:** a stereo level meter with the peak in dB, and the DSP load in %.
- **Display Mode "Footswitch":** each footswitch box that turns on a CTRL shows the effect name ("Boost" instead of
  "CTRL 1"); with more than one block, "CTRL n".
- **Messages:** a box with an icon and a border in the type's color (blue notice, magenta alert, red error).
- **At power-on:** the GP-Snap animation. GLOBAL → About shows "GP-Snap 1.0.0 V1.8.2".

<a id="tap-tempo-en"></a>

### Tap tempo

GLOBAL → Footswitch, Knob 3:

- **Patch** (default): as on the stock pedal.
- **Global:** the tempo tapped on TAP carries over when you change presets. A scene with a saved BPM uses its own.
- **Disabled:** TAP becomes CTRL 4 in scene mode.

<a id="pre-2-en"></a>

### PRE 2 (experimental)

A second PRE effect playing together with the first. **Hold the PRE button** to create PRE 2 (the first time) and
switch the block in focus between PRE 1 and PRE 2. Scenes only turn it on and off; the effect and parameters belong to
the preset.

In 1.0.0, freezes were reported when changing the PRE 1 effect with PRE 2 on, and when turning PRE 2 on in the base
and stepping on a scene. If it happens, turn PRE 2 off in that preset.

<a id="guest-effects"></a>

### Guest effects

When editing PRE, DST, EQ, MOD, DLY and RVB, the effect list continues past the module's own effects with effects from
other modules, prefixed by their origin ("DST Green OD"). A guest works as one of the block's effects for everything:
knobs, SAVE, scenes. If the DSP load gets high, the pedal shows "Limitação de DSP" (DSP limit) without blocking. To fit
delays and reverbs in any block, the looper records up to about 20 s.

<a id="tuner"></a>

### Tuner

The in-tune arrow lights up only within **±1.5 cents** of the note (stock: ±5). Between 1.5 and 5 cents, the middle
box turns green but the arrow stays off.

<a id="scene-editor"></a>

### Scene editor on your computer

On Windows, macOS and Linux, a version of [VLTN Tone
Studio](https://github.com/GrooveGurus/VLTN-Tone-Studio/releases/latest), an open-source community editor, reads and
writes the scenes, each scene's CTRLs and GP-Snap's settings. Valeton's PC editor still recognizes the pedal; with a
scene playing, it shows the scene's effect.

<a id="limits"></a>

### Limits

- Up to **42 presets** with scenes or PRE 2.
- A damaged scene record is ignored, never deleted: that preset has no scenes until you save one.
- The on-screen messages in 1.0.0 are in Portuguese.

<a id="gp-snap-lt-en"></a>

### GP-Snap LT (GP-200LT, alpha)

The GP-200LT has no A–D footswitches. In GP-Snap LT, the scenes come from a **MIDI controller**, on the channel set in
GLOBAL → MIDI (Input Ch of the USB or the DIN input). Each operation has its own CC:

| CC | Command |
|---|---|
| 80, 81, 82, 83 | Scene A, B, C, D. In scene mode, plays the scene; the active scene again goes back to the base. Outside scene mode, picks preset A–D of the bank. |
| 87, 88, 89, 90 | Delete scene A, B, C, D. The first asks "Delete Scene B?" (Knob 1 deletes, Knob 3 cancels); the second confirms. |
| 69, 70, 71, 72 | CTRL 1–4. In scene mode, the scene's CTRLs; outside it, the pedal's. |
| 84 | Turns scene mode on and off. |
| 85, 86 | Bank − and +, at the same A–D position. |
| 11 | Expression pedal over MIDI (the pedal's own). Switching scenes keeps its value. |

One press is one command, on any controller: GP-Snap LT detects whether it sends 127 on press and 0 on release
(momentary), alternates 127 and 0 on each press (latch) or sends 127 only. To delete by
holding, set your controller's hold to send the delete CC.

On the pedal, PATCH−, PATCH+, CTRL and TAP become the scene's CTRL 1–4 in scene mode, and a quick double tap on
CTRL turns scene mode on and off. Saving works the same: hold PARA on the scene. Since the GP-200LT has no A–D LEDs,
the active scene shows on the scene display (GLOBAL → Display → Display Mode "Patch").

> **Alpha, not tested on a GP-200LT yet.** If anything goes wrong, flash the official firmware V1.8.0.

<p align="right"><a href="#portugues">Português</a> | <a href="#english">↑ English</a></p>
