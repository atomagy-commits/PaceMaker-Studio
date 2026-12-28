# Open-Higgsfield — два независимых инструмента PaceMaker

Проверено 28 декабря 2026 года в временной облачной среде Linux. Это **два разных проекта**, а не бесплатный доступ к закрытым моделям Higgsfield. Исходники установлены раздельно; их копии, ключи, библиотека результатов и веса моделей в этот репозиторий не добавляются. При смене среды инструменты восстанавливаются по закреплённым коммитам.

## 1. wide-trace/open-higgsfield — планирование генерации

[Исходник на проверенном коммите](https://github.com/wide-trace/open-higgsfield/tree/b16a0efe4d7e2707b56f8ccb02387fd2a9d2eddf) · Next.js / React / TypeScript. Проверенные Node.js 24.24.0 и pnpm 11.25.0.

```bash
git clone https://github.com/wide-trace/open-higgsfield.git open-higgsfield-wide
cd open-higgsfield-wide
git checkout --detach b16a0efe4d7e2707b56f8ccb02387fd2a9d2eddf
pnpm install --frozen-lockfile
pnpm dev --hostname 127.0.0.1
# в соседнем терминале:
curl -I http://127.0.0.1:3000/
```

Главная страница вернула HTTP 200. Интерфейс и каталог доступны локально; генерация облачными моделями требует ключа/доступа к платформе. Платформа может выставлять плату. Не добавлять ключи или токены в GitHub, не отправлять материалы наружу без разрешения Артёма.

Без ключей можно подготовить и проверить параметры запроса, не запуская его. Этот тест исходных функций `parseSettings` и `toPlatform` прошёл (38 моделей в каталоге, Seedance 2.5, 5 с, 9:16, 720p, без звука):

```bash
# из open-higgsfield-wide:
out="$(mktemp -d)"
pnpm exec tsc src/generation/catalog/index.ts src/generation/to-platform.ts \
  --outDir "$out" --rootDir src/generation --module commonjs \
  --moduleResolution node --target es2022 --skipLibCheck
OUT="$out" node <<'JS'
const { MODELS, getModel, parseSettings } = require(process.env.OUT + '/catalog');
const { toPlatform } = require(process.env.OUT + '/to-platform');
const model = getModel('seedance-2.5');
const settings = parseSettings(model, {
  aspectRatio: '9:16', duration: 5, resolution: '720p',
  generateAudio: false, outputFormat: 'mp4',
});
const request = toPlatform({
  model: model.id, prompt: {text: 'Graphite stadium runner, continuous running cycle, moving lane lines, no audio.'},
  media: {}, settings,
});
console.log(JSON.stringify({modelCount: MODELS.length, ...request, submitted: false}, null, 2));
JS
```

Ожидаемый путь: `bytedance/seedance-2.5/text-to-video`; в теле `aspect_ratio: "9:16"`, `duration: 5`, `resolution: "720p"`, `generate_audio: false`, `output_format: "mp4"`. Это только офлайн-проверка схемы, не подтверждение доступности модели и не сгенерированный ей клип. Не запускать API-запрос без отдельного согласия.

## 2. synvia-corp/Open-Higgsfield — локальная студия и Vibe Motion

[Исходник на проверенном коммите](https://github.com/synvia-corp/Open-Higgsfield/tree/6f5c753d4f740fb81f98de7092d2922c468866bf) · Python / FastAPI / Canvas. Проверенные Python 3.12.16 и FFmpeg 7.1.6.

```bash
git clone https://github.com/synvia-corp/Open-Higgsfield.git open-higgsfield-synvia
cd open-higgsfield-synvia
git checkout --detach 6f5c753d4f740fb81f98de7092d2922c468866bf
uv venv .venv --python 3.12
uv pip install --python .venv/bin/python -r requirements.txt
HOST=127.0.0.1 PORT=8787 .venv/bin/python app.py
# в соседнем терминале:
curl -sL -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8787/
```

Установка базовых зависимостей прошла. Корень ответил HTTP 307 (перенаправление), переход на /studio подтвердил HTTP 200. Нативные маршруты `POST /studio/api/vibe/write` и `POST /studio/api/vibe/render` требуют ключа и без него возвращают 401. Не обходить авторизацию. Генерация через облачного провайдера не проверена и может стоить денег. Локальные модели требуют отдельного движка/весов и совместимого оборудования; NVIDIA GPU в проверенной среде отсутствовал, локальная генерация диффузионными видеомоделями не проверялась.

### Проверенный офлайн-рендер собственной анимации

Vibe Motion использует Canvas-функцию `draw(ctx, t, W, H, D)`. Нативный UI на выбранном коммите рендерит 30 FPS (9:16 — 720×1280); для PaceMaker опробован отдельный локальный рендер 1080×1920 при 60 FPS:

1. Написать собственную детерминированную функцию `draw` по [стандарту анимации](../docs/motion-standard.md). Не отправлять голос и видео пользователя внешним моделям.
2. Установить браузер для локального кадрового захвата (например, Playwright и Chromium; в тесте использовался установленный Playwright и `@sparticuz/chromium@158.0.1`).
3. Из проверенного checkout брать нативный runner по пути `web/js/vibe-motion.js`, выделяя определение `runner` между объявлениями `function runner(` и `function srcdoc(`. Не копировать код стороннего проекта в PaceMaker. Запустить runner с собственной функцией draw, W=1080, H=1920, D=5 внутри sandboxed iframe с отключённой сетью (CSP `default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'`). Отслеживать сообщения `vb: ready` и `vb: error`.
4. Для i от 0 до 299 посылать в iframe `{vb: "frame", i, t: i/60}`, дождаться соответствующего сообщения `vb: "frame"` с JPEG blob и сохранить как `frames/f00000.jpg` … `frames/f00299.jpg`. Каждый кадр рисуется отдельно по собственному времени — не дублировать 30 FPS. Нужен изолированный каталог кадров на каждый тест.
5. Собрать MP4 локальным FFmpeg; в проведённом тесте команда выполнялась через функцию `clipping._run` исходного проекта:

```bash
ffmpeg -v error -nostdin -y -framerate 60 -i frames/f%05d.jpg \
  -frames:v 300 -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p \
  -movflags +faststart PaceMaker_OpenHiggsfield_Test.mp4
ffprobe -v error -select_streams v:0 \
  -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames:format=duration \
  -of json PaceMaker_OpenHiggsfield_Test.mp4
ffmpeg -v error -i PaceMaker_OpenHiggsfield_Test.mp4 -f null -
```

Проверенный демонстрационный клип: 5.000 с, 1080×1920, H.264, 300 независимо отрисованных кадров при 60 FPS, полное декодирование без ошибок. Сцену нарисовали собственным кодом через runner проекта, а не с помощью облачной генеративной видеомодели. Клиенту отправлен файл теста. Никаких ключей не использовали, платных API-вызовов не делали. Для роликов применяй этот путь к графике, если она подходит по смыслу, не выдавая результат за работу модели Seedance или иного провайдера.

Оба checkout нужны только при конкретной работе. Не хранить внешние зависимости, кэш, ключи, модели и пользовательские материалы в GitHub; условия лицензий исходников и моделей проверять отдельно.
