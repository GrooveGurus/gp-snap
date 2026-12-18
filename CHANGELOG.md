# GP-Snap changelog

<p align="center"><a href="#portugues">Português</a> | <a href="#english">English</a></p>

The version appears in GLOBAL → About ("GP-Snap 1.0.0 V1.8.2"). Every GP-Snap version is built from the official
GP-200 firmware V1.8.2; GP-Snap LT versions ("LT …") from the official GP-200LT firmware V1.8.0.

---

<a id="portugues"></a>

## Português

### LT 0.1.5a1 · 2026-12-18 · GP-200LT (alpha)

Correções. About: "GP-Snap LT 0.1.5a1 V1.8.0". Alpha: rodou só no emulador.

- **Corrigido:** com um controlador que alterna 127 e 0 a cada pisada (latch, como a Chocolate Plus), voltar à base
  pelos CC80–83 levava até quatro toques. O GP-Snap LT agora reconhece o tipo do controlador (momentâneo, latch ou só
  127): um toque chama a cena e o seguinte volta à base, sem configurar nada.
- **Corrigido:** com o pedal num idioma que não é o inglês, o monitor do DSP mostrava só o quadro azul, sem "DSP" e a
  carga. Os rótulos "PRE 2", "ON" e "OFF" também sumiam. Agora usam a fonte do GP-Snap, igual em todos os idiomas.
- Obrigado a **@gabrieloliv3_** e **@gadielbmlima** pelo feedback que levou a estas correções.
- O resto é igual à 0.1.4a1.

### LT 0.1.4a1 · 2026-12-13 · GP-200LT (alpha)

Correção. About: "GP-Snap LT 0.1.4a1 V1.8.0". Alpha: rodou só no emulador.

- **Corrigido:** no modo cena, com uma cena ativa, trocar o efeito do PRE na lista ou ligá-lo (pelo botão ou pelo
  controlador MIDI) congelava o pedal. Na GP-200LT, a reserva do PRE ficava num espaço da memória que o firmware ainda
  usa; agora fica num espaço livre. Obrigado ao **@vallsantos_ofc**, que achou, detalhou e reportou o bug.
- O resto é igual à 0.1.3a1.

### LT 0.1.3a1 · 2026-12-12 · GP-200LT (alpha)

Primeira versão do **GP-Snap LT**, para a GP-200LT (firmware oficial V1.8.0). É uma **alpha**: rodou só no emulador
e ainda não foi testada numa GP-200LT. About: "GP-Snap LT 0.1.3a1 V1.8.0".

- **Cenas pelo controlador MIDI:** a GP-200LT não tem A–D, então CC80–83 tocam as cenas A–D e CC87–90 as apagam (o
  primeiro pergunta, o segundo confirma).
- **MIDI para o resto:** CTRL 1–4 da cena (CC69–72), modo cena (CC84) e banco − e + (CC85 e CC86).
- **No pedal:** PATCH−, PATCH+, CTRL e TAP viram os CTRL 1–4 da cena; dois toques no CTRL ligam o modo cena.
- **Tudo do GP-Snap 1.0.0:** reserva do PRE, do AMP e do CAB, PRE 2, efeitos convidados, visor das cenas, tap tempo,
  afinador de ±1,5 cent e a animação de boot.
- **EXP por MIDI (CC11):** a troca de cena mantém o valor do último CC11.

### 1.0.0 · 2026-11-27

Primeira versão com o nome GP-Snap, feita pelo coletivo Groove Gurus. Testada no emulador e gravada e conferida na
GP-200.

**Funções**
- **Cenas:** quatro cenas por preset nos footswitches A–D, mais a base: cinco sons por preset. Dois toques no CTRL
  ligam o modo cena; segurar o PARA grava, segurar A–D apaga. Cada cena tem a sua cor.
- **Troca sem silêncio, com cauda:** o delay e o reverb que a cena desliga saem em fade.
- **Reserva do PRE, do AMP e do CAB:** um efeito diferente por cena nesses módulos.
- **CTRL por cena:** BANK−, BANK+ e CTRL viram três CTRLs de cada cena, e o TAP pode ser o quarto.
- **Nome do efeito nos footswitches:** "Boost" no lugar de "CTRL 1", no Display Mode "Footswitch".
- **Visor das cenas:** nomes das cenas, fileira dos CTRLs, medidor de volume estéreo com o pico em dB e a carga do DSP.
- **Tap tempo global:** o tempo batido continua valendo ao trocar de preset.
- **Efeitos convidados:** efeitos de um módulo na lista de outro bloco.
- **PRE 2 (experimental):** um segundo efeito de PRE tocando junto.
- **SnapTone nas cenas**, **afinador mais preciso** (±1,5 cent) e **serviço para o editor de PC**.
- **Boot do GP-Snap:** a animação do logo com "powered by Groove Gurus".

**Para quem vem da versão "cenas" 0.8.x:** as cenas e os ajustes gravados continuam valendo.

**Conhecido:** dois travamentos relatados com o PRE 2 (ao trocar o efeito do PRE 1 com o PRE 2 ligado, e ao ligar o
PRE 2 na base e pisar numa cena). Se acontecer, desligue o PRE 2 nesse preset.

<p align="right"><a href="#portugues">↑ Português</a> | <a href="#english">English</a></p>

---

<a id="english"></a>

## English

### LT 0.1.5a1 · 2026-12-18 · GP-200LT (alpha)

Fixes. About: "GP-Snap LT 0.1.5a1 V1.8.0". Alpha: it only ran on the emulator.

- **Fixed:** with a controller that alternates 127 and 0 on each press (latch, like the Chocolate Plus), going back to
  the base with CC80–83 took up to four taps. GP-Snap LT now detects the controller type (momentary, latch or 127
  only): one tap plays the scene and the next goes back to the base, with nothing to set up.
- **Fixed:** with the pedal in a language other than English, the DSP monitor showed only the blue box, without
  "DSP" and the load. The "PRE 2", "ON" and "OFF" labels went missing too. They now use the GP-Snap font, the same in
  every language.
- Thanks to **@gabrieloliv3_** and **@gadielbmlima** for the feedback behind these fixes.
- Everything else is the same as 0.1.4a1.

### LT 0.1.4a1 · 2026-12-13 · GP-200LT (alpha)

A fix. About: "GP-Snap LT 0.1.4a1 V1.8.0". Alpha: it only ran on the emulator.

- **Fixed:** in scene mode, with a scene active, switching the PRE effect in the list or turning it on (by button or
  MIDI controller) froze the pedal. On the GP-200LT, the PRE reserve sat in a memory area the firmware still uses; it
  now sits in a free one. Thanks to **@vallsantos_ofc**, who found, described and reported the bug.
- Everything else is the same as 0.1.3a1.

### LT 0.1.3a1 · 2026-12-12 · GP-200LT (alpha)

The first version of **GP-Snap LT**, for the GP-200LT (official firmware V1.8.0). It is an **alpha**: it only ran
on the emulator and hasn't been tested on a GP-200LT yet. About: "GP-Snap LT 0.1.3a1 V1.8.0".

- **Scenes from a MIDI controller:** the GP-200LT has no A–D, so CC80–83 play scenes A–D and CC87–90 delete them
  (the first asks, the second confirms).
- **MIDI for the rest:** the scene's CTRL 1–4 (CC69–72), scene mode (CC84) and bank − and + (CC85 and CC86).
- **On the pedal:** PATCH−, PATCH+, CTRL and TAP become the scene's CTRL 1–4; a double tap on CTRL turns scene mode
  on.
- **Everything from GP-Snap 1.0.0:** PRE, AMP and CAB reserve, PRE 2, guest effects, the scene display, tap tempo,
  the ±1.5-cent tuner and the boot animation.
- **EXP over MIDI (CC11):** switching scenes keeps the value of the last CC11.

### 1.0.0 · 2026-11-27

The first version named GP-Snap, by the Groove Gurus collective. Tested on the emulator, then flashed and checked on
the GP-200.

**Features**
- **Scenes:** four scenes per preset on footswitches A–D, plus the base: five sounds per preset. Double-tap CTRL to
  turn scene mode on; hold PARA to save, hold A–D to delete. Each scene has its color.
- **Gapless switching, with tails:** a delay or reverb the scene turns off fades out.
- **PRE, AMP and CAB reserve:** a different effect per scene in these modules.
- **CTRL per scene:** BANK−, BANK+ and CTRL become three CTRLs for each scene, and TAP can be the fourth.
- **Effect names on the footswitches:** "Boost" instead of "CTRL 1", in Display Mode "Footswitch".
- **Scene display:** scene names, the CTRL row, a stereo level meter with the peak in dB, and the DSP load.
- **Global tap tempo:** the tapped tempo carries over when you change presets.
- **Guest effects:** one module's effects in another block's list.
- **PRE 2 (experimental):** a second PRE effect playing together.
- **SnapTone in scenes**, a **more precise tuner** (±1.5 cents) and a **service for the PC editor**.
- **GP-Snap boot:** the logo animation with "powered by Groove Gurus".

**Coming from the "cenas" 0.8.x version:** your saved scenes and settings keep working.

**Known:** two freezes reported with PRE 2 (changing the PRE 1 effect with PRE 2 on, and turning PRE 2 on in the base
and stepping on a scene). If it happens, turn PRE 2 off in that preset.

<p align="right"><a href="#portugues">Português</a> | <a href="#english">↑ English</a></p>
