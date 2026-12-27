<p align="center">
  <img src="media/banner.png" width="100%" alt="GlyphBeat Studio — Beyond the ringtone.">
</p>

<p align="center">
  <a href="README.md">English</a> · <strong>Русский</strong> · <a href="https://youtu.be/kvOtjghzMZU">Редактор за 44 секунды</a> · <a href="CHANGELOG.md#русский">Изменения</a> · <a href="ROADMAP.md#русский">План разработки</a>
</p>

<p align="center">
  <strong>Создайте рингтон для Nothing и настройте глифы в такт музыке.</strong><br>
  Бесплатный редактор открывается с сайта и работает офлайн из ZIP. Музыка остаётся на устройстве.
</p>

<p align="center">
  <a href="https://glyphbeat.com/ru.html?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=web_alpha&amp;utm_content=readme_ru"><strong>Сайт и демо для Nothing Phone</strong></a><br><br>
  <a href="https://glyphbeat.com/editor.html#demo-ru"><strong>Открыть редактор с демо</strong></a><br>
  <a href="https://glyphbeat.com/downloads/GlyphBeat-Studio-Web-Alpha-6.2-public.zip">Скачать ZIP для работы офлайн · 6.2</a> · <a href="CHANGELOG.md">Описание выпуска и SHA-256</a> · <a href="legal/EULA.ru.md">Лицензия</a>
</p>

<p align="center">
  🧡 <a href="https://boosty.to/glyphbeatstudio"><strong>Поддержать разработку на Boosty</strong></a>
</p>

## Web Alpha 6.2 · Holiday Edition

[Откройте «Быстрый старт»](https://glyphbeat.com/editor.html#demo-ru), выберите модель и длину фрагмента **8, 15 или 30 секунд**. Попробуйте **«Снегопад»**, **«Праздничный пульс»** или **«Гирлянду»** и нажмите **«Слушать»**. Для точной настройки перейдите в **«Студию»**. Выбранный отрезок сохранится.

На Phone (3) и Phone (4a) Pro откройте предпросмотр Glyph Matrix и выберите **«Ёлку», «Снежинку», «Снегопад», «Обратный отсчёт», «2027»** или **«Фейерверк»**. Снежинка в шапке отключает оформление редактора. Рингтон останется прежним.

## Входящий звонок на Nothing Phone (2)

<p align="center">
  <a href="https://github.com/AntifrizRr/GlyphBeatStudio/raw/refs/heads/main/media/phone-2-call.mp4"><img src="media/phone-2-call.webp" width="500" alt="Входящий звонок на реальном Phone (2). Глифы на задней панели загораются в такт рингтону."></a><br>
  <a href="https://github.com/AntifrizRr/GlyphBeatStudio/raw/refs/heads/main/media/phone-2-call.mp4">Скачать запись со звуком · MP4 · 14 с</a><br>
  <sub>Фрагмент без звука из теста Alpha 5.1.</sub>
</p>

На Nothing Phone (2) проверили шесть рингтонов из **Web Alpha 6.2** во время реальных входящих звонков. Звук и подсветка работали с волной, пульсом, перекличкой и каскадом.

В **Web Alpha 6.1** на Phone (2) проверили импорт контрольного рингтона «Контраст» и собственного экспорта. Оба воспроизводились со звуком и подсветкой в Glyph Composer и при звонке на заблокированный телефон.

## Выберите восьмисекундный OGG для своей модели

- [Phone (2) · Контраст](https://glyphbeat.com/downloads/Phone2-Contrast-6.1.ogg) — камеры, диагональ, кольцо, полоска и точка USB. Четыре повтора с нарастанием яркости. Перенесите OGG в `Ringtones/Compositions` и откройте библиотеку Glyph Composer.
- [Phone (4a) · Полоска](https://glyphbeat.com/downloads/Phone4a-Bar-6.1.ogg) — верхняя, средняя и нижняя пары, затем все шесть сегментов.
- [Phone (4a) Pro · Матрица](https://glyphbeat.com/downloads/Phone4aPro-Matrix-6.1.ogg) — четыре секунды сердца и четыре секунды колец.

Оба варианта (4a) экспериментальные. Попробуйте системный выбор мелодии. Для Phone (3) выберите его в редакторе и экспортируйте отдельный OGG. В редакторе проверили предпросмотр и экспорт всех восьми рисунков Matrix. Проверка на физических устройствах с Glyph Matrix пока открыта.

## Как собрать «Прилив» на восемь секунд

[Открыть готовый пример в редакторе](https://glyphbeat.com/editor.html#tide-ru) или собрать вручную по шагам.

1. Прочитайте [лицензионное соглашение](legal/EULA.ru.md). [Открыть редактор](https://glyphbeat.com/editor.html#demo-ru) можно прямо на сайте. Для работы офлайн распакуйте ZIP и откройте `GlyphBeat Studio.html` в браузере. На Android выберите Chrome. В предпросмотре Google Диска может появиться только инструкция.
2. Выберите **Nothing Phone (2)**, нажмите **«Загрузить демо»** и выделите первые **8 секунд**.
3. Выберите **«Студия» → «Авто» → «Прилив»**. Задайте **120 BPM** и сдвиг сетки **0 мс**. Нажмите **«Слушать»**. Через четыре секунды волну сменит заполнение, а ещё через две появится зеркальный эффект.
4. Нажмите **«Скачать OGG»** и скопируйте готовый файл в `Ringtones/Compositions` на Phone (2).

## Задайте каждой группе глифов свой ритм

В пресете **Three Signals** для Phone (2) глифы у камер реагируют на бас, кольцо — на высокие частоты, а полоска у USB отмечает удары. Диагональ и точка USB остаются выключенными.

<p align="center">
  <img src="media/mixer-ru.png" width="640" alt="Схема микшера Three Signals. Камера — бас 100%, кольцо — высокие 80%, полоска USB — удары 60%.">
</p>

Откройте [Three Signals для Phone (2)](examples/Phone2-Three-Signals.glyphbeat-preset.json) и нажмите **Download raw file**. В редакторе выберите **Phone (2)**, загрузите демо и откройте **«Студия» → «Авто» → «Библиотека пресетов» → «Открыть JSON»**. Укажите скачанный файл и нажмите **«Слушать»**. Пресет содержит только настройки подсветки, поэтому его можно попробовать и со своей музыкой.

### Что ещё можно сделать в редакторе

- Приблизить схему и усилить слабые вспышки на экране. Яркость в OGG останется прежней.
- Зациклить фрагмент и определить темп автоматически или настучать его в такт музыке.
- Выбрать один из девяти пресетов для своей модели и настроить смену эффектов по тактам.
- Добавить к автоматической подсветке ручные вспышки на таймлайне или в секвенсоре 4/4.
- Сохранить проект в JSON и оставить исходное аудио для следующего сеанса. Готовый рингтон можно экспортировать в Ogg/Opus.

[Снимок редактора в полном размере](media/editor.jpg) · [Пример ручной настройки на Phone (2)](media/phone-2.jpg)

## Совместимость с другими моделями Nothing

Профили Phone (1), (2a), (2a) Plus, (3a), (3a) Pro, (3), (4a) и (4a) Pro экспериментальные. Импорт и воспроизведение могут зависеть от версии Nothing OS.

Откройте [форму проверки](https://github.com/AntifrizRr/GlyphBeatStudio/issues/new?template=device-test.yml) и выберите **«Есть результат»**. Укажите модель и версию Nothing OS, если она известна. Расскажите, работали ли звук и свет в предпросмотре и при звонке. Ответы публичны. Не прикладывайте личные данные и музыку. [Как сообщить об уязвимости приватно](SECURITY.md).

---

Редактор доступен на русском и английском языках. [Приложение для Android в планах](ROADMAP.md#русский).

[Telegram](https://t.me/GlyphBeatStudio) · [YouTube](https://www.youtube.com/@GlyphBeatStudio) · [Boosty](https://boosty.to/glyphbeatstudio)

GlyphBeat Studio — независимый проект без официальной связи с Nothing. [Условия бесплатной редакции](legal/LICENSE.md) · [Сторонние компоненты](legal/THIRD_PARTY_NOTICES.md)
