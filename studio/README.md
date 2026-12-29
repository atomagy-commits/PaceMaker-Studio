# Инструменты
В каждой папке со своим package-lock.json устанавливай зависимости отдельно через npm ci. Перед запуском проверь доступность Node.js и браузера. Версии закреплены в манифестах. Архивы не устанавливаются автоматически.

- Remotion 4.0.552 — карточки Strava, субтитры, счётчики. Вычисляй прогресс по кадру и fps через useCurrentFrame и interpolate или spring. Не используй системное время. Для старта в remotion выполни npm ci и npx remotion render story.jsx Story story.mp4. В story.jsx замени демонстрационные значения на данные одного забега. Установи Oswald Bold с кириллицей для точного начертания. Архив remotion-skills.zip содержит правила из https://github.com/remotion-dev/skills на f5a5c35113cc558a1cadb5c2c1201adbdba368e3.
- Motion Canvas 3.17.2 — постепенная рисовка профиля, линии и маркера. Создай проект с конфигурацией Vite. Для одновременного появления используй all, для пауз waitFor. Привязывай точки к словам. Экспортируй при 60 fps. https://github.com/motion-canvas/motion-canvas
- Revideo 0.11.0 — серии однотипных видео. Отделяй данные выпуска от сцены, проверяй длительность речи для каждого рендера. https://github.com/redotvideo/revideo
- Liquid Glass Kit — распакуй отдельно, см. README и LICENSE внутри. Это React/WebGL2. Проверяй реальный рендер стекла на целевой машине.
- AI Motion Studio — справочный архив https://github.com/gmidave/ai-motion-studio на 713d7abe76ff566b5427765aaaa4c214c10ee9be. Дополнительный источник для раскадровки [Motion Video Director](https://github.com/Miftahul-Islam-Efaz/Motion-graphics-skill). Проверяй лицензии и инструкции перед применением.
- OpenMontage — [официальный проект и условия работы](openmontage.md). Установка и тестирование отдельно; не использовать платные провайдеры по умолчанию.
- Исторический эксперимент pace.jsx, mix.py и make.sh сохранён для разбора. Переход на рисованного бегуна Артём не одобрил. Для этого старого эксперимента нужны отдельные исходники source/Strava_220_v2.mp4, public/b.ttf и отрендеренный pace.mp4. Не используй его как шаблон по умолчанию.

- Новый [видеотулкит PaceMaker](toolkit/README.md): пять выбранных пакетов, локальный FFmpeg и Whisper Small, 3D и motion graphics. Используй по нужде, не заменяя утверждённые эталоны.
