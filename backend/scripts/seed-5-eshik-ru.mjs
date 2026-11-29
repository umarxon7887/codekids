// 5-eshikning ruscha nusxasi «Береги устройство: выключение, заряд и чистота»: ruscha bo'lim (1-eshik-ru bilan bir xil),
// 4-eshikdan keyin (bo'lim 0..n qayta raqamlanadi). Rasmlar o'zbekcha nusxa bilan bir xil.
// Video: frontend/public/it/video/5-eshik-ru.mp4 bo'lsa qo'shiladi.
//
// Foydalanish (backend papkasida):
//   node --env-file=.env scripts/seed-5-eshik-ru.mjs              -> qoralama
//   node --env-file=.env scripts/seed-5-eshik-ru.mjs --publish    -> chop etadi
//   node --env-file=.env scripts/seed-5-eshik-ru.mjs --remove     -> mavzuni o'chiradi
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { lessonContentSchema } from '../src/schemas/it.js';
import { withImages } from './seed-1-eshik.mjs';
import { SECTION_ID, LESSON_ID as LESSON_1 } from './seed-1-eshik-ru.mjs';
import { LESSON_ID as LESSON_2 } from './seed-2-eshik-ru.mjs';
import { LESSON_ID as LESSON_3 } from './seed-3-eshik-ru.mjs';
import { LESSON_ID as LESSON_4 } from './seed-4-eshik-ru.mjs';
import { placeAfter } from './seed-4-eshik.mjs';
import { imageIds } from './seed-5-eshik.mjs';

export const LESSON_ID = '00000000-0000-4000-8000-00000001e00a';
const VIDEO = 'it/video/5-eshik-ru.mp4';
const hasVideo = () => existsSync(new URL(`../../frontend/public/${VIDEO}`, import.meta.url));
const img = (name) => `@${name}`;

export const LESSON = {
  title: 'Береги устройство: выключение, заряд и чистота',
  term: 'Правильное выключение + батарея + чистота',
  minutes: 8,
  xp: 20,
  content: {
    dialog: {
      welcome_back: '',
      lines: [
        { pose: 'salom', text: 'С возвращением, {ism}! Ты уже знаешь компьютер, ноутбук, планшет и телефон. Теперь научимся их беречь.',
          buttons: [{ label: 'Дальше', reply: '' }] },
        { pose: 'oylash', text: 'Представь: компьютер завис, ничего не нажимается. Что будешь делать?',
          buttons: [
            { label: 'Выдерну из розетки', reply: 'Не спеши, {ism}! Так можно потерять несохранённую работу. Есть способ лучше.', reply_pose: 'dalda' },
            { label: 'Немного подожду', reply: 'Молодец, {ism}! Подождать — первый шаг. А что делать дальше, сейчас узнаем.', reply_pose: 'maqtash' },
          ] },
        { pose: 'tushuntirish', text: 'Устройство тоже устаёт, греется и пылится. Давай посмотрим, как о нём заботиться!',
          buttons: [{ label: 'Поехали!', reply: '' }] },
      ],
    },
    story: '',
    helper: {
      title: 'Правила заботы об устройстве',
      text: [
        'Выключение: Пуск → Завершение работы. Не выдёргивай вилку.',
        'Зависло: жди → Ctrl + Shift + Esc → держи кнопку питания 10 секунд.',
        'Батарея: прохлада, заряд 20–80%, родная зарядка.',
        'Пролил напиток: выключи и отключи зарядку → переверни → скажи взрослым.',
        'Видишь пыль: выключите устройство и вместе со взрослыми почистите сухой тряпочкой или кисточкой.',
      ].join('\n'),
      image: img('ochirish'),
    },
    exercises: [
      { type: 'choice', kind: 'general', image: img('ochirish'),
        prompt: 'Как правильно выключить компьютер?',
        options: ['Пуск → Завершение работы', 'Выдернуть вилку из розетки', 'Выключить только монитор'], answer: 0,
        option_images: [img('ochirish'), img('rozetka'), img('monitor')],
        explain: 'По «Завершению работы» компьютер закрывает программы, дописывает файлы и сам гаснет. Если выключить монитор, компьютер продолжит работать.',
        hint: 'Перед выключением компьютер должен навести порядок. Какой способ даёт ему время?' },
      { type: 'order', prompt: 'Компьютер завис, ничего не нажимается. Что делать? Расставь по порядку',
        items: ['Жду 10–20 секунд', 'Закрываю зависшую программу: Ctrl + Shift + Esc', 'Не помогло — держу кнопку питания 10 секунд', 'Немного жду и включаю снова'],
        item_images: [img('kutish'), img('dispetcher'), img('quvvat-tugma'), img('ochirish')],
        explain: 'Сначала самый мягкий способ: подождать. Потом закрываем только зависшую программу. Принудительное выключение в самом конце: несохранённое пропадёт.',
        hint: 'От мягкого к жёсткому: ждать первым, держать кнопку ближе к концу.' },
      { type: 'sort', prompt: 'Для батареи полезно или вредно?',
        groups: ['Полезно', 'Вредно'],
        items: ['Родная зарядка', 'Между 20 и 80%', 'Прохладная комната', 'Оставить на солнце', 'Заряжать на одеяле', 'Каждый день до 0%'],
        item_images: [img('zaryadlovchi'), img('zaryad-yaxshi'), img('salqin'), img('quyosh'), img('korpa'), img('zaryad')],
        item_groups: [0, 0, 0, 1, 1, 1],
        explain: 'Главный враг батареи — жара. Прохлада, родная зарядка и диапазон 20–80% продлевают ей жизнь.',
        hint: 'Батарея не любит жару. Что из этого её нагревает?' },
      { type: 'match', prompt: 'Соедини проблему с правильным действием',
        pairs: [['Пролил напиток', 'Сразу выключаю и отключаю зарядку'], ['Зависло', 'Немного жду'], ['Пыль в отверстиях', 'Чистим вместе со взрослыми'], ['Батарея 10%', 'Ставлю на зарядку']],
        pair_images: [[img('sharbat'), null], [img('qotgan'), null], [img('chang'), null], [img('zaryad'), null]],
        explain: 'У каждой проблемы своё решение. Самое важное: если попала вода, первым делом выключить и отключить от тока.',
        hint: 'Вода и ток вместе опасны. Что делать первым, если пролил напиток?' },
      { type: 'choice', kind: 'predict', image: img('rozetka'),
        prompt: 'Почему плохо выключать компьютер, выдёргивая вилку?',
        options: ['Несохранённая работа пропадёт, файлы могут испортиться', 'Розетка обидится', 'В следующий раз не будет интернета'], answer: 0,
        explain: 'При выключении компьютер дописывает файлы на диск. Если ток пропал внезапно, запись обрывается, и файл портится.',
        hint: 'Если рисовал и не сохранил, а ток пропал, что будет с рисунком?' },
      { type: 'choice', kind: 'predict', image: img('chang'),
        prompt: 'Компьютер горячий, кулер громко шумит, всё тормозит. Почему?',
        options: ['Отверстия забиты пылью, и тепло не выходит', 'Закончился интернет', 'Клавиатура устала'], answer: 0,
        explain: 'Кулер гонит воздух через отверстия. Пыль мешает воздуху: процессор перегревается и, защищаясь, замедляется.',
        hint: 'Зачем нужен кулер? Что ему мешает?' },
    ],
    term_text: 'Молодец, {ism}! Теперь ты знаешь: выключай правильно, при зависании не спеши, береги батарею от жары и держи устройство в чистоте. Оно прослужит тебе долго!',
    term_image: img('zaryad-yaxshi'),
  },
};

export async function seed(run, { publish = false } = {}) {
  const ids = await imageIds(run);
  const raw = { ...LESSON.content };
  if (hasVideo()) raw.video = { file: VIDEO, title: LESSON.title, check: true };
  const content = lessonContentSchema.parse(withImages(raw, ids));
  const { rows: [s] } = await run('SELECT id FROM it_sections WHERE id = $1', [SECTION_ID]);
  if (!s) throw new Error('Ruscha bo\'lim topilmadi: avval seed-1-eshik-ru.mjs ni ishga tushiring');
  await run(
    `INSERT INTO it_lessons (id, section_id, position, kind, title, term, tool_id, minutes, xp, content, is_published)
     VALUES ($1, $2, 4, 'lesson', $3, $4, NULL, $5, $6, $7::jsonb, $8)
     ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, term = EXCLUDED.term,
       minutes = EXCLUDED.minutes, xp = EXCLUDED.xp, content = EXCLUDED.content,
       is_published = it_lessons.is_published OR EXCLUDED.is_published`,
    [LESSON_ID, SECTION_ID, LESSON.title, LESSON.term, LESSON.minutes, LESSON.xp, JSON.stringify(content), publish]
  );
  const position = await placeAfter(run, SECTION_ID, LESSON_ID, [LESSON_4, LESSON_3, LESSON_2, LESSON_1]);
  return { video: !!raw.video, exercises: content.exercises.length, position };
}

export async function remove(run) {
  await run('DELETE FROM it_lessons WHERE id = $1', [LESSON_ID]);
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const URL_ = process.env.DATABASE_URL;
  if (!URL_) { console.error('DATABASE_URL kerak'); process.exit(1); }
  const { default: pg } = await import('pg');
  const client = new pg.Client({ connectionString: URL_ });
  await client.connect();
  try {
    const run = (text, params) => client.query(text, params);
    if (process.argv.includes('--remove')) {
      await remove(run);
      console.log("Ruscha 5-eshik o'chirildi.");
    } else {
      await client.query('BEGIN');
      const r = await seed(run, { publish: process.argv.includes('--publish') });
      await client.query('COMMIT');
      console.log(`Ruscha 5-eshik yozildi: ${r.position + 1}-o'rin, ${r.exercises} ta savol, video: ${r.video ? 'bor' : "yo'q"}.`);
      console.log(process.argv.includes('--publish') ? 'Mavzu chop etildi.' : "Qoralama: muharrirda ko'rib, chop eting.");
    }
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error(e.message);
    process.exitCode = 1;
  } finally {
    await client.end();
  }
}
