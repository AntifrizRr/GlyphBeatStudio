<p align="center">
  <img src="media/banner.png" width="100%" alt="GlyphBeat Studio — Beyond the ringtone.">
</p>

<p align="center">
  <a href="README.md">English</a> · <strong>Русский</strong> · <a href="https://youtu.be/kvOtjghzMZU">Редактор за 44 секунды</a> · <a href="ROADMAP.md#русский">План разработки</a>
</p>

<p align="center">
  <strong>Создайте рингтон для Nothing и настройте глифы в такт музыке.</strong><br>
  Бесплатный редактор работает офлайн в браузере. Музыка остаётся на устройстве.
</p>

<p align="center">
  <a href="https://antifrizrr.github.io/GlyphBeatStudio/?lang=ru&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=web_alpha&amp;utm_content=readme_ru"><strong>Сайт и примеры рингтонов</strong></a><br><br>
  <a href="https://github.com/AntifrizRr/GlyphBeatStudio/releases/download/v3.0-alpha.6.0.1/GlyphBeat-Studio-Web-Alpha-6.0.1-public.zip"><img src="media/download-ru.png" width="330" alt="Скачать редактор · Web Alpha 6.0.1 · ZIP"></a><br>
  <a href="https://github.com/AntifrizRr/GlyphBeatStudio/releases/download/v3.0-alpha.6.0.1/GlyphBeat-Studio-Web-Alpha-6.0.1-public.zip">Web Alpha 6.0.1 · ZIP</a> · <a href="https://github.com/AntifrizRr/GlyphBeatStudio/releases/tag/v3.0-alpha.6.0.1">Описание выпуска и SHA-256</a> · <a href="legal/EULA.ru.md">Лицензия</a>
</p>

<p align="center">
  🧡 <a href="https://boosty.to/glyphbeatstudio"><strong>Поддержать разработку на Boosty</strong></a>
</p>

## Входящий звонок на Nothing Phone (2)

<p align="center">
  <a href="https://github.com/AntifrizRr/GlyphBeatStudio/raw/refs/heads/main/media/phone-2-call.mp4"><img src="media/phone-2-call.webp" width="500" alt="Входящий звонок на реальном Phone (2). Глифы на задней панели загораются в такт рингтону."></a><br>
  <a href="https://github.com/AntifrizRr/GlyphBeatStudio/raw/refs/heads/main/media/phone-2-call.mp4">Скачать запись со звуком · MP4 · 14 с</a><br>
  <sub>Фрагмент без звука из теста Alpha 5.1.</sub>
</p>

На Phone (2) мы проверили **«Прилив»** из архива и собственный рингтон. У обоих работали звук и подсветка в Glyph Composer и при входящем звонке на заблокированный телефон.

## Попробуйте рингтон без запуска редактора

На **Phone (2)** распакуйте архив с редактором и скопируйте файл `demo/Phone2-Tide-6.ogg` в папку `Ringtones/Compositions` во внутренней памяти. Откройте библиотеку Glyph Composer и включите рингтон.

## Как собрать тот же восьмисекундный рингтон

1. Прочитайте [лицензионное соглашение](legal/EULA.ru.md) и откройте распакованный файл `GlyphBeat Studio.html` в браузере. На Android используйте Chrome. В предпросмотре Google Диска может появиться только инструкция.
2. Выберите **Nothing Phone (2)**, нажмите **«Загрузить демо»** и выделите первые **8 секунд**.
3. Выберите **«Авто» → «Прилив»**. Задайте **120 BPM** и сдвиг сетки **0 мс**. Нажмите **«Слушать»**. Через четыре секунды волну сменит заполнение, а ещё через две появится зеркальный эффект.
4. Нажмите **«Скачать OGG»** и скопируйте готовый файл в ту же папку на телефоне.

## Задайте каждой группе глифов свой ритм

В пресете **Three Signals** для Phone (2) глифы у камер реагируют на бас, кольцо — на высокие частоты, а полоска у USB отмечает удары. Диагональ и точка USB остаются выключенными.

<p align="center">
  <img src="media/mixer-ru.png" width="640" alt="Схема микшера Three Signals. Камера — бас 100%, кольцо — высокие 80%, полоска USB — удары 60%.">
</p>

Откройте [Three Signals для Phone (2)](examples/Phone2-Three-Signals.glyphbeat-preset.json) и нажмите **Download raw file**. В редакторе выберите **Phone (2)**, загрузите демо и откройте **«Авто» → «Библиотека пресетов» → «Открыть JSON»**. Укажите скачанный файл и нажмите **«Слушать»**. Пресет содержит только настройки подсветки, поэтому его можно попробовать и со своей музыкой.

### Что ещё можно сделать в редакторе

- Зациклить фрагмент и определить темп автоматически или настучать его в такт музыке.
- Выбрать один из шести пресетов для своей модели и настроить смену эффектов по тактам.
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
