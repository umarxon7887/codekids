// 5-eshik «Qurilmani asrash: o'chirish, zaryad va tozalik» mavzusini bazaga yozadi (o'zbekcha): Kibi dialogi,
// saytdagi video, yordamchi karta, 6 ta savol va yakun. Yangi rasmlar scripts/assets/5-eshik/ da,
// oldingi eshiklar rasmlari ham ishlatiladi. Mavzu 1-eshik turgan bo'limga, 4-eshikdan keyin qo'yiladi
// (bo'lim 0..n qayta raqamlanadi). Takroriy ishlatsa ham xavfsiz.
//
// Foydalanish (backend papkasida):
//   node --env-file=.env scripts/seed-5-eshik.mjs                    -> qoralama
//   node --env-file=.env scripts/seed-5-eshik.mjs --publish          -> darhol chop etadi
//   node --env-file=.env scripts/seed-5-eshik.mjs --section <uuid>   -> shu bo'limga qo'yadi
//   node --env-file=.env scripts/seed-5-eshik.mjs --remove           -> mavzuni o'chiradi
import crypto from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { lessonContentSchema } from '../src/schemas/it.js';
import { withImages, LESSON_ID as LESSON_1 } from './seed-1-eshik.mjs';
import { LESSON_ID as LESSON_2 } from './seed-2-eshik.mjs';
import { LESSON_ID as LESSON_3 } from './seed-3-eshik.mjs';
import { imageIds as imageIds4, placeAfter, LESSON_ID as LESSON_4 } from './seed-4-eshik.mjs';

export const LESSON_ID = '00000000-0000-4000-8000-00000001e009';
const ASSETS = new URL('./assets/5-eshik/', import.meta.url);
const VIDEO = 'it/video/5-eshik.mp4';
const hasVideo = (file) => existsSync(new URL(`../../frontend/public/${file}`, import.meta.url));

// 5-eshikning yangi rasmlari: nom -> o'lcham.
export const IMAGES5 = {
  ochirish: [294, 245],
  qotgan: [327, 278],
  kutish: [227, 261],
  'quvvat-tugma': [293, 345],
  dispetcher: [459, 129],
  quyosh: [368, 306],
  chang: [548, 296],
  sharbat: [383, 287],
  kattalar: [364, 298],
  zaryad: [326, 168],
  'zaryad-yaxshi': [327, 193],
  salqin: [640, 357],
  issiq: [287, 301],
};

const img = (name) => `@${name}`;

async function putImage5(run, name) {
  const buf = await readFile(new URL(`${name}.webp`, ASSETS));
  const sha = crypto.createHash('sha256').update(buf).digest('hex');
  const [w, h] = IMAGES5[name];
  const { rows } = await run(
    `INSERT INTO it_images (author_id, mime, width, height, bytes, sha256, data)
     VALUES (NULL, 'image/webp', $1, $2, $3, $4, decode($5, 'base64'))
     ON CONFLICT (sha256) DO UPDATE SET sha256 = EXCLUDED.sha256
     RETURNING id`,
    [w, h, buf.length, sha, buf.toString('base64')]
  );
  return rows[0].id;
}

export async function imageIds(run) {
  const ids = await imageIds4(run);
  for (const n of Object.keys(IMAGES5)) ids[n] = await putImage5(run, n);
  return ids;
}

export const AFTER = [LESSON_4, LESSON_3, LESSON_2, LESSON_1];

export const LESSON = {
  title: "Qurilmani asrash: o'chirish, zaryad va tozalik",
  term: "To'g'ri o'chirish + batareya + tozalik",
  minutes: 8,
  xp: 20,
  content: {
    dialog: {
      welcome_back: '',
      lines: [
        { pose: 'salom', text: "Yana xush kelibsan, {ism}! Kompyuter, noutbuk, planshet va telefonni bilib olding. Endi ularni qanday asrashni o'rganamiz.",
          buttons: [{ label: 'Davom', reply: '' }] },
        { pose: 'oylash', text: 'Tasavvur qil: kompyuter qotib qoldi, hech narsa bosilmayapti. Nima qilasan?',
          buttons: [
            { label: "Rozetkadan sug'uraman", reply: "Shoshma, {ism}! Bunday qilsang, saqlanmagan ishing yo'qolishi mumkin. Yaxshiroq yo'li bor.", reply_pose: 'dalda' },
            { label: 'Biroz kutaman', reply: "Barakalla, {ism}! Kutish eng birinchi qadam. Undan keyin nima qilishni ham bilib olamiz.", reply_pose: 'maqtash' },
          ] },
        { pose: 'tushuntirish', text: "Qurilma ham charchaydi, isiydi, changlanadi. Kel, uni qanday asrashni ko'ramiz!",
          buttons: [{ label: 'Ketdik!', reply: '' }] },
      ],
    },
    story: '',
    helper: {
      title: 'Qurilmani asrash qoidalari',
      text: [
        "O'chirish: Pusk → O'chirish. Rozetkadan sug'urma.",
        'Qotib qoldi: kut → Ctrl + Shift + Esc → quvvat tugmasini 10 soniya bos.',
        "Batareya: salqin joy, 20–80% zaryad, o'z zaryadlovchisi.",
        "Ichimlik to'kildi: o'chir va zaryaddan uz → ag'dar → kattalarga ayt.",
        "Chang ko'rsang: qurilmani o'chirib, kattalar bilan quruq mato yoki mo'yqalam bilan tozalanglar.",
      ].join('\n'),
      image: img('ochirish'),
    },
    exercises: [
      { type: 'choice', kind: 'general', image: img('ochirish'),
        prompt: "Kompyuterni to'g'ri o'chirish qaysi?",
        options: ["Pusk → O'chirish", "Vilkani rozetkadan sug'urish", "Faqat monitorni o'chirish"], answer: 0,
        option_images: [img('ochirish'), img('rozetka'), img('monitor')],
        explain: "«O'chirish» bossang, kompyuter dasturlarni yopadi, fayllarni joyiga yozadi va keyin o'zi o'chadi. Monitorni o'chirsang, kompyuter ishlashda davom etadi.",
        hint: "Kompyuter o'chishdan oldin ishlarini tartibga keltirishi kerak. Qaysi yo'l unga vaqt beradi?" },
      { type: 'order', prompt: "Kompyuter qotib qoldi, hech narsa bosilmayapti. Nima qilasan? Tartibga qo'y",
        items: ['10–20 soniya kutaman', 'Ctrl + Shift + Esc bilan qotgan dasturni yopaman', "Bo'lmasa, quvvat tugmasini 10 soniya bosib turaman", 'Biroz kutib, qayta yoqaman'],
        item_images: [img('kutish'), img('dispetcher'), img('quvvat-tugma'), img('ochirish')],
        explain: "Avval eng yumshoq yo'l: kutish. Keyin faqat qotgan dasturni yopamiz. Majburan o'chirish eng oxirida, chunki saqlanmagan ish yo'qoladi.",
        hint: 'Yumshoqdan qattiqqa: kutish birinchi, tugmani uzoq bosish oxirroqda.' },
      { type: 'sort', prompt: 'Batareya uchun foydalimi yoki zararlimi?',
        groups: ['Foydali', 'Zararli'],
        items: ["O'z zaryadlovchisi", "20–80% oralig'ida", 'Salqin xona', 'Quyoshda qoldirish', "Ko'rpa ustida zaryadlash", "Har kuni 0% gacha o'tirib qolish"],
        item_images: [img('zaryadlovchi'), img('zaryad-yaxshi'), img('salqin'), img('quyosh'), img('korpa'), img('zaryad')],
        item_groups: [0, 0, 0, 1, 1, 1],
        explain: "Batareyaning eng katta dushmani issiq. Salqin joy, o'z zaryadlovchisi va 20–80% oraliq uni uzoq yashatadi.",
        hint: 'Batareya issiqni yoqtirmaydi. Qaysilari uni qizitadi?' },
      { type: 'match', prompt: "Muammoni to'g'ri harakat bilan juftla",
        pairs: [["Ichimlik to'kildi", "Darhol o'chiraman va zaryaddan uzaman"], ['Qotib qoldi', 'Biroz kutaman'], ['Teshiklarda chang', 'Kattalar bilan tozalaymiz'], ['Batareya 10%', "Zaryadga qo'yaman"]],
        pair_images: [[img('sharbat'), null], [img('qotgan'), null], [img('chang'), null], [img('zaryad'), null]],
        explain: "Har bir muammoning o'z yechimi bor. Eng muhimi: suv tegsa, birinchi ish o'chirish va tokdan uzish.",
        hint: "Suv va tok birga xavfli. Ichimlik to'kilganda birinchi nima qilinadi?" },
      { type: 'choice', kind: 'predict', image: img('rozetka'),
        prompt: "Nega kompyuterni rozetkadan sug'urib o'chirish yaxshi emas?",
        options: ["Saqlanmagan ish yo'qoladi, fayllar buzilishi mumkin", "Rozetka xafa bo'ladi", 'Keyingi safar internet ishlamaydi'], answer: 0,
        explain: "O'chish paytida kompyuter fayllarni diskka yozib tugatadi. Tok birdan uzilsa, yozuv yarim qoladi va fayl buziladi.",
        hint: "Rasm chizib, saqlamasdan tok o'chsa, rasm nima bo'ladi?" },
      { type: 'choice', kind: 'predict', image: img('chang'),
        prompt: 'Kompyuter qizib ketyapti, sovutgich qattiq shovqin qiladi va sekin ishlayapti. Nega?',
        options: ["Teshiklarga chang to'lib, ichidagi issiq chiqolmayapti", 'Internet tugab qoldi', 'Klaviatura charchab qoldi'], answer: 0,
        explain: "Sovutgich havoni teshiklar orqali haydaydi. Chang to'lsa, havo o'tmaydi: protsessor qiziydi va o'zini himoya qilib sekinlashadi.",
        hint: 'Sovutgich nima uchun kerak edi? Unga nima xalaqit beradi?' },
    ],
    term_text: "Barakalla, {ism}! Endi bilasan: qurilmani to'g'ri o'chirasan, qotsa shoshmay kutasan, batareyani issiqdan asraysan va toza tutasan. U senga uzoq xizmat qiladi!",
    term_image: img('zaryad-yaxshi'),
  },
};

export async function seed(run, { section, publish = false } = {}) {
  const ids = await imageIds(run);
  const raw = { ...LESSON.content };
  if (hasVideo(VIDEO)) raw.video = { file: VIDEO, title: LESSON.title, check: true };
  const content = lessonContentSchema.parse(withImages(raw, ids));

  // Bo'lim: --section, bo'lmasa avvalgi joyi, bo'lmasa 1-eshik turgan bo'lim
  let sec = section;
  if (!sec) {
    const { rows: [old] } = await run('SELECT section_id FROM it_lessons WHERE id = $1', [LESSON_ID]);
    const { rows: [first] } = await run('SELECT section_id FROM it_lessons WHERE id = $1', [LESSON_1]);
    sec = old?.section_id || first?.section_id;
  }
  if (!sec) throw new Error("1-eshik topilmadi: avval seed-1-eshik.mjs ni ishga tushiring yoki --section bering");
  const { rows: [s] } = await run('SELECT id, title FROM it_sections WHERE id = $1', [sec]);
  if (!s) throw new Error(`Bo'lim topilmadi: ${sec}`);

  await run(
    `INSERT INTO it_lessons (id, section_id, position, kind, title, term, tool_id, minutes, xp, content, is_published)
     VALUES ($1, $2, 4, 'lesson', $3, $4, NULL, $5, $6, $7::jsonb, $8)
     ON CONFLICT (id) DO UPDATE SET section_id = EXCLUDED.section_id, title = EXCLUDED.title, term = EXCLUDED.term,
       minutes = EXCLUDED.minutes, xp = EXCLUDED.xp, content = EXCLUDED.content,
       is_published = it_lessons.is_published OR EXCLUDED.is_published`,
    [LESSON_ID, s.id, LESSON.title, LESSON.term, LESSON.minutes, LESSON.xp, JSON.stringify(content), publish]
  );
  const position = await placeAfter(run, s.id, LESSON_ID, AFTER);
  return { section: s, video: !!raw.video, exercises: content.exercises.length, position };
}

export async function remove(run) {
  await run('DELETE FROM it_lessons WHERE id = $1', [LESSON_ID]);
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const URL_ = process.env.DATABASE_URL;
  if (!URL_) { console.error('DATABASE_URL kerak'); process.exit(1); }
  const arg = (name) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : undefined; };
  const { default: pg } = await import('pg');
  const client = new pg.Client({ connectionString: URL_ });
  await client.connect();
  try {
    const run = (text, params) => client.query(text, params);
    if (process.argv.includes('--remove')) {
      await remove(run);
      console.log("5-eshik mavzusi o'chirildi.");
    } else {
      await client.query('BEGIN');
      const r = await seed(run, { section: arg('--section'), publish: process.argv.includes('--publish') });
      await client.query('COMMIT');
      console.log(`5-eshik yozildi: bo'lim «${r.section.title}», ${r.position + 1}-o'rin, ${r.exercises} ta savol, video: ${r.video ? 'bor' : "yo'q"}.`);
      console.log(process.argv.includes('--publish') ? 'Mavzu chop etildi.' : "Mavzu qoralama: muharrirda ko'rib, «Chop etish» ni bosing.");
    }
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error(e.message);
    process.exitCode = 1;
  } finally {
    await client.end();
  }
}
