<template>
  <div class="coffee-terminal" aria-hidden="true">
    <div class="coffee-header">
      <span class="dot red"></span>
      <span class="dot yellow"></span>
      <span class="dot green"></span>
      <span class="coffee-file">cafecito.sh</span>
    </div>
    <div class="coffee-screen">
      <div v-for="(line, i) in lines" :key="i" class="coffee-line">
        <span v-for="(segment, j) in line" :key="j" :class="segment.color">{{ segment.text }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onUnmounted, ref, watch } from 'vue';
import { useLanguage } from '@/composables/useLanguage';

const props = defineProps<{ playing: boolean }>();
const { t } = useLanguage();

type Color = 'green' | 'white' | 'yellow' | 'pink';
type Segment = { text: string; color: Color };
type Line = Segment[];

// Poses del programador del script cafecito.sh: 8 líneas de 22 caracteres.
const POSES: Record<string, string[]> = {
  TYPE_A: [
    String.raw`                 (    `,
    String.raw`     .---.        )   `,
    String.raw`    | o o |      (    `,
    String.raw`    |  -  |     .-.   `,
    String.raw`     '---'      | |]  `,
    String.raw`    /|   |\     '-'   `,
    String.raw`   o |___| o          `,
    String.raw`  [=========]_________`,
  ],
  TYPE_B: [
    String.raw`                  )   `,
    String.raw`     .---.       (    `,
    String.raw`    | o o |       )   `,
    String.raw`    |  -  |     .-.   `,
    String.raw`     '---'      | |]  `,
    String.raw`    /|   |\     '-'   `,
    String.raw`    o|___|o           `,
    String.raw`  [=========]_________`,
  ],
  SIP: [
    String.raw`            (         `,
    String.raw`     .---.   )        `,
    String.raw`    | - - | (         `,
    String.raw`    |  o .-.          `,
    String.raw`     '---| |]         `,
    String.raw`    /|   '-'/         `,
    String.raw`   o |___|_/          `,
    String.raw`  [=========]_________`,
  ],
  AHH: [
    String.raw`                      `,
    String.raw`     .---.     ahh~   `,
    String.raw`    | ^ ^ |           `,
    String.raw`    | \_/ |     .-.   `,
    String.raw`     '---'      | |]  `,
    String.raw`    /|   |\     '-'   `,
    String.raw`   / |___| \          `,
    String.raw`  [=========]_________`,
  ],
};

const CAFE = 'CAFE CAFE CAFE CAFE';
// Guion: pose, pantalla 1, pantalla 2, pantalla 3, milisegundos.
const SCRIPT: [string, string, string, string, number][] = [
  ['TYPE_A', '10 PRINT "C_', '', '', 300],
  ['TYPE_B', '10 PRINT "CAFE"_', '', '', 300],
  ['TYPE_A', '10 PRINT "CAFE"', '20 GOTO_', '', 300],
  ['TYPE_B', '10 PRINT "CAFE"', '20 GOTO 10_', '', 300],
  ['TYPE_A', '10 PRINT "CAFE"', '20 GOTO 10', 'RUN_', 400],
  ['SIP', CAFE, CAFE, CAFE, 800],
  ['AHH', CAFE, CAFE, 'BREAK IN 10', 900],
  ['TYPE_B', 'READY.', '>_', '', 500],
];

function scene(pose: string, line1: string, line2: string, line3: string): Line[] {
  const border = '-'.repeat(26);
  const screen = (text: string) => `| ${text.padEnd(24)} |`;
  const monitor = [
    `.${border}.`,
    screen(line1),
    screen(line2),
    screen(line3),
    `'${border}'`,
    '         |________|',
    '',
    '_'.repeat(30),
  ];
  return (POSES[pose] ?? []).map((row, i) => [
    { text: row, color: 'green' },
    { text: monitor[i] ?? '', color: 'yellow' },
  ]);
}

const lines = ref<Line[]>([]);
let run = 0;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function play(id: number) {
  const output: Line[] = [];
  const render = () => {
    lines.value = output.map((line) => line.map((segment) => ({ ...segment })));
  };
  const alive = () => id === run;
  const typeInto = async (segment: Segment, text: string, delay: number) => {
    for (const char of text) {
      if (!alive()) return false;
      segment.text += char;
      render();
      await sleep(delay);
    }
    return alive();
  };

  const command: Segment = { text: '', color: 'white' };
  const password: Segment = { text: '', color: 'yellow' };
  const bar: Segment = { text: '', color: 'yellow' };
  const done: Segment = { text: '', color: 'green' };
  const ready: Line = [
    { text: `> ${t('about.coffee.ready')} = `, color: 'green' },
    { text: t('about.coffee.temp'), color: 'pink' },
    { text: '°C█', color: 'green' },
  ];
  output.push(
    [{ text: '# ♪ "Un cafecito"', color: 'green' }],
    [{ text: '$ ', color: 'green' }, command],
  );

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    command.text = 'sudo make cafecito';
    password.text = '******';
    bar.text = '[################]';
    done.text = ` 100% ${t('about.coffee.grinding')}`;
    output.push(
      [
        { text: '[sudo]', color: 'white' },
        { text: ` ${t('about.coffee.password')}: `, color: 'green' },
        password,
      ],
      [bar, done],
      [],
      ...scene('TYPE_B', 'READY.', '>_', ''),
      ready,
    );
    render();
    return;
  }

  render();
  if (!(await typeInto(command, 'sudo make cafecito', 30))) return;
  await sleep(400);
  if (!alive()) return;
  output.push([
    { text: '[sudo]', color: 'white' },
    { text: ` ${t('about.coffee.password')}: `, color: 'green' },
    password,
  ]);
  if (!(await typeInto(password, '******', 120))) return;
  await sleep(500);
  if (!alive()) return;
  output.push([bar, done]);
  bar.text = '[';
  if (!(await typeInto(bar, '################]', 80))) return;
  done.text = ` 100% ${t('about.coffee.grinding')}`;
  output.push([]);
  const sceneStart = output.length;
  output.push(...scene('TYPE_A', '', '', ''), ready);
  render();

  while (alive()) {
    for (const [pose, line1, line2, line3, wait] of SCRIPT) {
      output.splice(sceneStart, 8, ...scene(pose, line1, line2, line3));
      render();
      await sleep(wait);
      if (!alive()) return;
    }
  }
}

watch(
  () => props.playing,
  (playing) => {
    run++;
    if (playing) void play(run);
  },
  { immediate: true },
);

onUnmounted(() => run++);
</script>

<style scoped lang="scss">
.coffee-terminal {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  border: 2px solid rgba(4, 249, 30, 0.272);
  background: #0d1117;
  overflow: hidden;
  container-type: inline-size;
}

.coffee-header {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 0.9rem;
  background: rgba(22, 27, 34, 0.9);
  border-bottom: 1px solid rgba(4, 249, 30, 0.15);

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;

    &.red {
      background: #ff5f56;
    }
    &.yellow {
      background: #ffbd2e;
    }
    &.green {
      background: #27c93f;
    }
  }

  .coffee-file {
    margin-left: 0.5rem;
    color: rgba(230, 237, 243, 0.6);
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.75rem;
  }
}

.coffee-screen {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 4cqi;
  font-family: 'JetBrains Mono', monospace;
  // 52 columnas de la escena caben en el ancho de la tarjeta.
  font-size: calc(92cqi / 31.5);
  line-height: 1.3;
}

.coffee-line {
  min-height: 1.3em;
  white-space: pre;
}

.green {
  color: #04f91e;
}
.white {
  color: #ffffff;
  font-weight: 700;
}
.yellow {
  color: #f9f871;
}
.pink {
  color: #ff6ad5;
}
</style>
