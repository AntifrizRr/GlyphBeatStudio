<p align="center"><img src="media/glyphbeat.png" width="78" alt="GlyphBeat Studio"></p>

# GlyphBeat Studio

**English** · [Русский](README.ru.md) · [Roadmap](ROADMAP.md#english) · [Telegram](https://t.me/GlyphBeatStudio) · [YouTube](https://www.youtube.com/@GlyphBeatStudio) · [Boosty](https://boosty.to/glyphbeatstudio)

Create a music-synced Glyph ringtone for your **Nothing phone**. Pick a clip, set the beat and choose when each group of lights flashes. The editor runs offline in a browser and keeps your audio on your device.

**[Download Web Alpha 6.0.1 · ZIP](https://github.com/AntifrizRr/GlyphBeatStudio/releases/download/v3.0-alpha.6.0.1/GlyphBeat-Studio-Web-Alpha-6.0.1-public.zip)** · [Release notes & SHA-256](https://github.com/AntifrizRr/GlyphBeatStudio/releases/tag/v3.0-alpha.6.0.1) · [License agreement](legal/EULA.en.md)

## Try an eight-second ringtone

1. Extract the ZIP, read the license agreement and open `GlyphBeat Studio.html`. On Android, open the extracted HTML in Chrome. Google Drive preview may only show instructions.
2. Select **Nothing Phone (2)** and **Load demo**. Set the clip to **0–8 seconds**, choose **Auto → Tide** and set **120 BPM** with **0 ms** grid offset. Press **Play**. Watch the wave turn into a fill at 4 seconds and a mirror effect at 6 seconds.
3. Export the OGG. On Phone (2), copy it to `Ringtones/Compositions` in internal storage and open the Glyph Composer library. You can also try `demo/Phone2-Tide-6.ogg` from the ZIP.

**Tested on Nothing Phone (2)** · The Tide sample and a custom export both played with sound and Glyph lights in the Glyph Composer preview and during incoming calls with the screen locked.

## Make it your own

![Waveform selection, light controls and the Phone (2) preview](media/editor.jpg)

- Loop part of a track, estimate its tempo or tap along to set the beat.
- Try six presets per phone profile, change effects by bar and save your own combinations.
- Layer automatic lighting with manual flashes on a timeline or a 4/4 step sequencer.
- Save the project as JSON and keep the original audio to reopen it later. Export your ringtone as Ogg/Opus.

![Four frames from a real Phone (2) showing the camera lights, the centre ring, the USB strip and a pause](media/phone-2.jpg)

*Earlier manual pattern test on Phone (2), Alpha 4.2.1. The lights move from the cameras to the ring and USB strip, then pause while the sound continues.*

## Test your phone

Profiles for Phone (1), (2a), (2a) Plus, (3a), (3a) Pro, (3), (4a) and (4a) Pro are experimental. Import and playback may vary with Nothing OS. The web editor supports English and Russian. An Android app is planned.

[Share a device test](https://github.com/AntifrizRr/GlyphBeatStudio/issues/new?template=device-test.yml) and select **I have a result**. Include your model, Nothing OS version if known and whether the audio and lights worked in preview or during a call. Issues are public. Leave out phone numbers and music files. [Report security issues privately](SECURITY.md).

GlyphBeat Studio is an independent project with no affiliation to Nothing. The free edition is [proprietary](legal/LICENSE.md). [Third-party notices](legal/THIRD_PARTY_NOTICES.md) · [Support development on Boosty](https://boosty.to/glyphbeatstudio)
