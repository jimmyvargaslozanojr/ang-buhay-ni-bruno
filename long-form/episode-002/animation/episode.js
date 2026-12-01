// Kapihan ni Bruno, Ep. 2 "Sweldo vs. Grocery": data only; the kit builds the studio, camera, cards and outro.
import { createPodcast } from '../../kit/podcast-kit.js';

const PSA = 'PSA, via GMA · Trading Economics, Nov 5–6, 2026';
const GDP = 'PSA, via GMA · Interaksyon · NST, Nov 9, 2026';
const card = (k, h, p = '', src = '', big = false) => `<div class="k">${k}</div><div class="h${big ? ' big' : ''}">${h}</div>${p ? `<div class="p">${p}</div>` : ''}${src ? `<div class="src">${src}</div>` : ''}`;
const count = (to, dec = 1, suf = '%', pre = '') => `<b class="count" data-to="${to}" data-dec="${dec}" data-suf="${suf}" data-pre="${pre}"></b>`;

await createPodcast({
  code: 'bp02', ep: 2,
  chapters: [['NGAYONG EPISODE', 'Sweldo vs. Grocery'], ['PRESYO', 'Bakit ang mahal?'], ['PRESYO', 'Ang bigas'], ['EKONOMIYA', 'Stagflation?'],
    ['PASKO', 'Ang 13th month'], ['PASKO', 'Ang Noche Buena'], ['ABANGAN', 'Hanggang kailan?'], ['RECAP', 'Ang natutunan natin']],
  hold: { '1.1': 0.8, '1.8': 0.6, '2.2': 0.4, '2.6': 0.5, '2.11': 0.3, '2.12': 0.6, '3.3': 0.3, '3.5': 0.7, '3.9': 0.6, '4.3': 0.4, '4.7': 0.4, '4.11': 0.6,
    '5.2': 0.3, '5.7': 0.6, '5.8': 0.3, '6.3': 0.4, '6.7': 0.3, '6.8': 0.7, '7.7': 0.3, '7.8': 0.6, '8.9': 0.6 },
  act: {
    '1.1': ['neutral', 'cup'], '1.2': ['happy', 'present'], '1.3': ['excited', 'celebrate'], '1.4': ['happy', 'wave'], '1.5': ['confident', 'crossed'],
    '1.6': ['neutral', 'present'], '1.8': ['deadpan', 'raise-cup'],
    '2.1': ['worried', 'shrug'], '2.2': ['deadpan', 'sip'], '2.4': ['thinking', 'think'], '2.6': ['sad', 'cup-tired'], '2.8': ['surprised', 'point'],
    '2.11': ['happy', 'point'], '2.12': ['deadpan', 'crossed'],
    '3.1': ['surprised', 'panic'], '3.3': ['deadpan', 'raise-cup'], '3.4': ['happy', 'point'], '3.5': ['annoyed', 'cup'], '3.6': ['thinking', 'present'],
    '3.7': ['thinking', 'think'], '3.9': ['worried', 'cup'],
    '4.1': ['thinking', 'think'], '4.2': ['confident', 'idle'], '4.3': ['excited', 'celebrate'], '4.7': ['deadpan', 'cup-shrug'], '4.9': ['worried', 'panic'],
    '4.11': ['deadpan', 'cup'],
    '5.1': ['excited', 'celebrate'], '5.2': ['excited', 'phone'], '5.3': ['confident', 'present'], '5.4': ['confident', 'point'], '5.5': ['surprised', 'point'],
    '5.6': ['neutral', 'present'], '5.7': ['sad', 'cup-tired'], '5.8': ['happy', 'thumbs-up'], '5.9': ['sad', 'defeated'], '5.10': ['neutral', 'shrug'],
    '6.1': ['thinking', 'think'], '6.3': ['surprised', 'panic'], '6.6': ['neutral', 'present'], '6.7': ['confident', 'point'], '6.8': ['deadpan', 'sip'],
    '7.1': ['worried', 'shrug'], '7.5': ['sad', 'cup'], '7.6': ['excited', 'point'], '7.7': ['happy', 'celebrate'], '7.8': ['happy', 'raise-cup'],
    '8.1': ['neutral', 'present'], '8.2': ['excited', 'thumbs-up'], '8.3': ['happy', 'point'], '8.4': ['confident', 'present'], '8.5': ['neutral', 'cup'],
    '8.7': ['happy', 'point'], '8.8': ['excited', 'point'], '8.9': ['happy', 'raise-cup'],
  },
  react: {
    '2.1': { bruno: ['deadpan', 'cup'] }, '2.3': { kevin: ['surprised', 'idle'], oscar: ['worried', 'idle'] }, '2.11': { vince: ['deadpan', 'crossed'] },
    '3.2': { kevin: ['surprised', 'idle'], bruno: ['surprised', 'cup'] }, '3.4': { kevin: ['happy', 'idle'] }, '3.5': { oscar: ['happy', 'clap'] },
    '4.3': { vince: ['deadpan', 'crossed'] }, '4.10': { bruno: ['worried', 'cup'], kevin: ['worried', 'idle'] }, '4.11': { kevin: ['happy', 'idle'] },
    '5.1': { oscar: ['excited', 'clap'] }, '5.7': { kevin: ['happy', 'thumbs-up'] }, '6.3': { bruno: ['happy', 'cup'] }, '6.7': { vince: ['deadpan', 'crossed'] },
    '7.7': { bruno: ['happy', 'raise-cup'] }, '8.9': { kevin: ['happy', 'wave'], oscar: ['happy', 'wave'], vince: ['happy', 'thumbs-up'] },
  },
  cards: {
    '2.3': card('INFLATION · OCTOBER 2026', count(7.8), 'mula 7.2% noong September', PSA, true),
    '2.5': `<div class="k">HALIMBAWA SA 7.8%</div><div class="row"><span class="tag">₱100 noong isang taon</span><i style="font-style:normal">➜</i><span class="tag live">mga ₱108 ngayon</span></div>`,
    '2.7': card('PINAKAMABILIS', 'mula pa noong February 2023', '', 'Context.ph · Trading Economics, Nov 2026'),
    '2.9': card('PANGUNAHING DAHILAN', 'Presyo ng langis', 'Gulo sa Middle East ➜ mas mahal na gasolina at diesel', 'Khaleej Times · Manila Times, Nov 2026'),
    '2.10': `<div class="k">KAPAG TUMAAS ANG KRUDO</div><div class="flow"><span>KRUDO</span><i>➜</i><span>PAMASAHE</span><i>➜</i><span>PRESYO NG PAGKAIN</span></div>`,
    '3.2': card('RICE INFLATION · OCTOBER 2026', count(20.7), 'mula 20.3% noong September · year-on-year', PSA, true),
    '3.6': `<div class="k">BAKIT MAHAL ANG BIGAS? (MGA ULAT NGAYONG 2026)</div><div class="list"><div><b>1</b>Mahal na fuel at fertilizer</div><div><b>2</b>Tagtuyot at El Niño</div><div><b>3</b>Mahinang piso, mahal ang import</div></div><div class="src">Philstar · Manila Bulletin · Inquirer, Feb–Jun 2026</div>`,
    '3.8': card('FOOD INFLATION · OCTOBER', count(6.4), 'mula 6.8%: bumagal ang isda at gulay', PSA, true),
    '4.4': `<div class="k">STAGFLATION</div><div class="flow"><span>MATAAS NA PRESYO</span><i>+</i><span>MABAGAL NA EKONOMIYA</span></div>`,
    '4.5': card('GDP GROWTH · Q3 2026', count(2.1), 'inaasahan ng mga ekonomista: 3.0%', GDP, true),
    '4.6': `<div class="k">Q3 2026</div><div class="list"><div><span class="tag">2.4%</span>Gastos ng mga pamilya</div><div><span class="tag red">−15.1%</span>Gastos sa imprastraktura</div></div><div class="src">${GDP}</div>`,
    '4.8': card('STAGFLATION?', 'May senyales, ayon sa ilang analyst', 'Pinagtatalunan pa. Hindi opisyal na tawag.', 'SCMP, Nov 2026'),
    '4.10': card('UNEMPLOYMENT · SEPTEMBER 2026', count(5.4), 'mga 2.86 milyong Pilipino ang walang trabaho', 'PSA, via GMA, Nov 6, 2026', true),
    '5.3': card('13TH MONTH PAY · SA BATAS', 'Hindi bababa sa 1/12 ng basic salary sa buong taon', 'Para sa rank-and-file na empleyado', 'Presidential Decree 851'),
    '5.4': card('DEADLINE', 'On or before DEC 24', '', 'Presidential Decree 851', true),
    '5.6': card('MANAGERIAL?', 'Hindi sakop ng batas', 'Pero maraming kompanya, nagbibigay pa rin sa lahat.'),
    '6.2': card('2025 · DTI', '₱500 Noche Buena', 'para sa pamilyang apat, "simpleng handa" · maraming umalma', 'GMA · Inquirer, Nov–Dec 2025'),
    '6.4': card('2026 PRICE GUIDE NG DTI', 'Wala pa', 'sa huling check namin (Dec 1, 2026)'),
    '6.5': card('PAALALA', 'Price guide = gabay', 'Hindi price ceiling. Gamitin sa paghahambing.', 'SunStar · GMA, 2025'),
    '7.2': card('POLL NG 22 EKONOMISTA', 'November inflation ≈ 7.6%', 'bahagyang baba, dahil sa mas murang langis', 'BusinessWorld, Nov 30, 2026'),
    '7.3': card('ABANGAN', 'Opisyal na numero ng PSA', 'unang linggo ng December'),
    '7.4': card('RCBC ECONOMIST MICHAEL RICAFORT', '7–8% hanggang mga Feb 2027', 'posibleng manatili ang inflation', 'Manila Times, Nov 2026'),
    '8.7': card('IKAW?', 'Saan mapupunta ang 13th month mo?', 'I-comment mo sa baba.'),
  },
  cardClass: { '2.3': 'dark', '3.2': 'dark', '4.5': 'dark', '4.10': 'dark' },
  recap: { at: '8.2', until: '8.6', items: [['8.2', 'Inflation: 7.8% (Oct), langis ang dahilan'], ['8.3', 'Bigas: +20.7%'], ['8.4', 'GDP Q3: 2.1% lang'], ['8.5', '13th month: on or before Dec 24']] },
  snd: [['1.1', 0.2, 'tap'], ['2.2', 0.2, 'fail'], ['2.8', 0, 'alarm'], ['2.11', 0.8, 'crunch'], ['3.3', 1.0, 'rimshot'], ['3.5', 1.2, 'trombone'],
    ['4.3', 0.6, 'boing'], ['5.1', 0.1, 'jingle'], ['5.2', 0.2, 'sparkle'], ['5.7', 1.4, 'trombone'], ['6.3', 0.2, 'scratch'], ['6.8', 0.3, 'rimshot'],
    ['7.7', 0.6, 'tap'], ['8.9', 2.4, 'sparkle']],
  music: [[1, 'warm'], [2, 'tense'], [4, 'dip'], [5, 'playful'], [7, 'warm'], [8, 'playful']],
});
