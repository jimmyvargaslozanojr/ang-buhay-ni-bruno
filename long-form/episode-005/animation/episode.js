// Kapihan ni Bruno, Ep. 5 "Trabaho Ba o Bitag?" (fake abroad job offers that lead to military recruitment): data only; the kit builds the rest.
// The recruiter is not named. Oscar's chat is a made-up example of the red flags, not a real message.
import { createPodcast } from '../../kit/podcast-kit.js';

const card = (k, h, p = '', src = '', big = false) => `<div class="k">${k}</div><div class="h${big ? ' big' : ''}">${h}</div>${p ? `<div class="p">${p}</div>` : ''}${src ? `<div class="src">${src}</div>` : ''}`;
const count = (to, dec = 0, suf = '', pre = '') => `<b class="count" data-to="${to}" data-dec="${dec}" data-suf="${suf}" data-pre="${pre}"></b>`;
const flag = (n, h, p = '') => card(`RED FLAG #${n}`, h, p);

await createPodcast({
  code: 'bp05', ep: 5, props: { chips: true },
  chapters: [['NGAYONG EPISODE', 'Trabaho Ba o Bitag?'], ['ANG BALITA', 'Ang nangyari'], ['ANG BALITA', 'Paano sila napunta roon?'],
    ['RED FLAGS', 'Mga red flag'], ['PAANO', 'Paano mag-verify?'], ['PAMILYA', 'Para sa pamilya'], ['RECAP', 'Ang natutunan natin']],
  hold: { '1.1': 0.8, '1.4': 0.4, '1.7': 0.5, '2.4': 0.5, '2.7': 0.6, '3.6': 0.4, '3.8': 0.6, '4.5': 0.4, '4.9': 0.6, '4.10': 0.5,
    '5.6': 0.3, '5.7': 0.6, '6.5': 0.7, '7.9': 0.6 },
  act: {
    '1.1': ['neutral', 'cup'], '1.2': ['neutral', 'present'], '1.3': ['happy', 'salute'], '1.4': ['excited', 'phone'], '1.5': ['worried', 'present'],
    '1.6': ['neutral', 'present'], '1.7': ['surprised', 'panic'], '1.8': ['deadpan', 'raise-cup'],
    '2.1': ['thinking', 'think'], '2.2': ['neutral', 'present'], '2.3': ['worried', 'present'], '2.4': ['sad', 'defeated'], '2.5': ['neutral', 'present'],
    '2.6': ['neutral', 'present'], '2.7': ['sad', 'cup'], '2.8': ['sad', 'idle'],
    '3.1': ['thinking', 'think'], '3.2': ['neutral', 'present'], '3.3': ['confident', 'present'], '3.4': ['surprised', 'point'], '3.5': ['deadpan', 'point'],
    '3.6': ['annoyed', 'crossed'], '3.7': ['neutral', 'present'], '3.8': ['thinking', 'cup'],
    '4.1': ['thinking', 'idle'], '4.2': ['confident', 'present'], '4.3': ['confident', 'present'], '4.4': ['confident', 'point'], '4.5': ['surprised', 'phone'],
    '4.6': ['confident', 'present'], '4.7': ['confident', 'present'], '4.8': ['confident', 'point'], '4.9': ['deadpan', 'cup-shrug'], '4.10': ['happy', 'thumbs-up'],
    '5.1': ['thinking', 'idle'], '5.2': ['neutral', 'present'], '5.3': ['neutral', 'present'], '5.4': ['confident', 'present'], '5.5': ['confident', 'point'],
    '5.6': ['excited', 'celebrate'], '5.7': ['deadpan', 'sip'],
    '6.1': ['worried', 'shrug'], '6.2': ['neutral', 'present'], '6.3': ['confident', 'present'], '6.4': ['sad', 'cup'], '6.5': ['neutral', 'cup-tired'], '6.6': ['sad', 'idle'],
    '7.1': ['neutral', 'present'], '7.2': ['excited', 'thumbs-up'], '7.3': ['confident', 'point'], '7.4': ['confident', 'present'], '7.5': ['happy', 'raise-cup'],
    '7.6': ['neutral', 'present'], '7.7': ['happy', 'point'], '7.8': ['happy', 'wave'], '7.9': ['happy', 'raise-cup'],
  },
  react: {
    '1.4': { vince: ['worried', 'crossed'], bruno: ['surprised', 'cup'] }, '1.7': { kevin: ['surprised', 'idle'] }, '2.4': { kevin: ['sad', 'idle'], bruno: ['sad', 'cup'] },
    '3.5': { kevin: ['annoyed', 'idle'] }, '3.6': { oscar: ['happy', 'idle'] }, '4.5': { vince: ['worried', 'crossed'], kevin: ['surprised', 'idle'] },
    '4.10': { vince: ['happy', 'thumbs-up'] }, '5.7': { kevin: ['sad', 'idle'], oscar: ['happy', 'idle'] }, '6.6': { oscar: ['sad', 'idle'] },
    '7.9': { kevin: ['happy', 'wave'], oscar: ['happy', 'wave'], vince: ['happy', 'thumbs-up'] },
  },
  phone: { at: '1.4', until: '1.5', name: 'Hiring Abroad PH', av: 'H', msgs: [
    { text: 'Driver po sa abroad! Malaki sweldo, libre ticket.', time: '9:12 PM' },
    { text: 'Bayad lang muna for processing, GCash po.', time: '9:13 PM' },
    { text: 'Tourist visa lang, kami na bahala.', time: '9:13 PM' }] },
  cards: {
    '1.6': `<div class="k">ANG PANGAKO vs. ANG NANGYARI</div><div class="flow"><span>TRABAHONG SIBILYAN</span><i>➜</i><span>MILITARY TRAINING</span></div><div class="src">DMW · DFA, Nov–Dec 2026</div>`,
    '2.2': `<div class="k">IPINANGAKONG TRABAHO (AYON SA MGA ULAT)</div><div class="list"><div><b>1</b>Construction at cleaning</div><div><b>2</b>Driver</div><div><b>3</b>Security o warehouse</div></div><div class="src">Philstar · DND, DMW, Nov 29, 2026</div>`,
    '2.5': `<div class="k">DMW · NGAYONG LINGGO</div><div class="h big">${count(36)} natukoy</div><div class="list"><div><span class="tag">11</span>nasa training pa</div><div><span class="tag">51+</span>sinisiyasat pa</div></div><div class="src">The Filipino Times · SunStar, Dec 1, 2026</div>`,
    '2.6': card('AYON SA DMW', 'Buhay ang lahat ng 36 na natukoy', 'Kinakausap na ang mga pamilya · kumikilos ang DFA at embahada sa Moscow', 'Filipino Times · GMA, Dec 1, 2026'),
    '3.2': card('ANG RECRUITER (AYON SA DMW)', 'May kaso na ng illegal recruitment at estafa', 'Nag-o-operate daw mula sa Dubai · itinuturing nang pugante', 'Philstar · Inquirer, Dec 1, 2026'),
    '3.3': card('DMW SEC. HANS LEO CACDAC', 'Hindi dumaan sa DMW = illegal recruitment', 'Kahit ano pa ang posisyon', 'Philstar, Nov 29, 2026'),
    '3.7': card('BUREAU OF IMMIGRATION', `${count(86)} Pilipino`, 'napigilang umalis dahil sa pekeng job offer papunta sa lugar na may giyera', 'Philstar, Nov 29, 2026', true),
    '4.2': flag(1, 'Hindi dumaan sa DMW', 'Walang lisensyadong agency, walang approved na job order'),
    '4.3': flag(2, 'Sa chat o social media lang', 'Walang opisina, walang interview'),
    '4.4': flag(3, 'Bayad muna sa personal na account', 'o e-wallet, "para ma-reserve ang slot"'),
    '4.6': flag(4, 'Sobrang taas ng sweldo, sigurado agad', 'Walang tanong, walang rejection'),
    '4.7': flag(5, 'Tourist visa, pero para magtrabaho'),
    '4.8': flag(6, '"Magdala ka pa ng kasama"', 'para raw mas mabilis ang alis'),
    '5.2': card('HAKBANG 1', 'Hanapin ang agency sa DMW', 'listahan ng lisensyadong agency sa dmw.gov.ph'),
    '5.3': card('HAKBANG 2', 'I-check ang job order', 'Minsan totoo ang agency, pero peke ang trabaho.'),
    '5.4': card('HAKBANG 3', 'Awtorisadong tao lang, sa rehistradong opisina', 'Hindi sa kung sinong nag-message sa iyo.'),
    '5.5': card('DMW HOTLINE', '1348', 'Kapag may duda, tumawag muna.', 'PIA advisory', true),
    '6.2': `<div class="k">KUNG MAY KAMAG-ANAK NA NALOKO</div><div class="list"><div><b>1</b>DMW</div><div><b>2</b>DFA at embahada ng Pilipinas</div><div><b>3</b>Ibigay: pangalan, lugar, huling contact</div></div>`,
    '6.3': card('MAY NAG-RECRUIT DITO?', 'I-report sa DMW', 'Para hindi na madagdagan ang biktima.'),
    '7.7': card('IKAW?', 'May natanggap ka bang kahina-hinalang job offer?', 'I-share sa comments, para may matuto ang iba.'),
  },
  cardClass: { '2.5': 'dark', '3.7': 'dark', '5.5': 'dark' },
  recap: { at: '7.2', until: '7.6', items: [['7.2', 'Hindi dumaan sa DMW = illegal recruitment'], ['7.3', 'Bayad muna + chat lang = red flag'],
    ['7.4', 'I-check sa DMW, o tumawag sa 1348'], ['7.5', 'Kape muna, bago pirma']] },
  snd: [['1.1', 0.2, 'tap'], ['1.4', 0.3, 'ping'], ['1.7', 0.2, 'alarm'], ['3.6', 0.1, 'boing'], ['3.7', 0.4, 'hit'], ['4.2', 0, 'buzz'], ['4.5', 0.3, 'ping'],
    ['4.9', 2.2, 'rimshot'], ['5.5', 0.3, 'sparkle'], ['5.7', 1.0, 'rimshot'], ['7.9', 2.4, 'sparkle']],
  music: [[1, 'warm'], [2, 'dip'], [3, 'tense'], [4, 'playful'], [5, 'warm'], [6, 'dip'], [7, 'playful']],
});
