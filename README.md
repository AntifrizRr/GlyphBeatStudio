<p align="center">
  <img src="media/banner.png" width="100%" alt="GlyphBeat Studio — Beyond the ringtone.">
</p>

<p align="center">
  <strong>English</strong> · <a href="README.ru.md">Русский</a> · <a href="https://youtu.be/kvOtjghzMZU">Watch the 44-second demo</a> · <a href="CHANGELOG.md#english">Changelog</a> · <a href="ROADMAP.md#english">Roadmap</a>
</p>

<p align="center">
  <strong>Turn a few seconds of music into a Glyph ringtone for your Nothing phone.</strong><br>
  Try it in your browser or use the free offline ZIP. Your music stays on your device.
</p>

<p align="center">
  <a href="https://glyphbeat.com/?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=web_alpha&amp;utm_content=readme_en"><strong>Website and Nothing Phone demos</strong></a><br><br>
  <a href="https://glyphbeat.com/editor.html#demo-en"><strong>Open the editor with a demo</strong></a><br>
  <a href="https://glyphbeat.com/downloads/GlyphBeat-Studio-Web-Alpha-6.2-public.zip">Download the offline ZIP · 6.2</a> · <a href="CHANGELOG.md">Release notes &amp; SHA-256</a> · <a href="legal/EULA.en.md">License</a>
</p>

<p align="center">
  🧡 <a href="https://boosty.to/glyphbeatstudio"><strong>Support development on Boosty</strong></a>
</p>

## Web Alpha 6.2 · Holiday Edition

[Open Quick Create](https://glyphbeat.com/editor.html#demo-en), choose your phone and try **8, 15 or 30 seconds**. Pick **Snowfall**, **Holiday Pulse** or **Christmas Lights** and press **Play**. Switch to **Studio** to edit the same clip on the timeline.

On Phone (3) and Phone (4a) Pro, try **Tree, Snowflake, Snowfall, Countdown, 2027** or **Fireworks** in the Glyph Matrix preview. The snowflake in the header toggles the decorations without changing your ringtone.

## An incoming call on Nothing Phone (2)

<p align="center">
  <a href="https://github.com/AntifrizRr/GlyphBeatStudio/raw/refs/heads/main/media/phone-2-call.mp4"><img src="media/phone-2-call.webp" width="500" alt="The Glyph lights on a real Phone (2) flash in time with the ringtone during an incoming call."></a><br>
  <a href="https://github.com/AntifrizRr/GlyphBeatStudio/raw/refs/heads/main/media/phone-2-call.mp4">Download the recording with sound · MP4 · 14 s</a><br>
  <sub>The silent preview is from an Alpha 5.1 test.</sub>
</p>

We tested **Web Alpha 6.2** on Nothing Phone (2) with real incoming calls. Sound and lights worked with six exported ringtones, including Wave, Pulse, Alternate and Cascade.

In **Web Alpha 6.1**, we imported the Contrast sample and a custom export on Phone (2). Both played with sound and lights in Glyph Composer and during incoming calls with the screen locked.

## Try an eight-second OGG for your model

- [Phone (2) · Contrast](https://glyphbeat.com/downloads/Phone2-Contrast-6.1.ogg) — cameras, diagonal, ring, USB strip and dot. Four passes get brighter. Copy the OGG to `Ringtones/Compositions` and open the Glyph Composer library.
- [Phone (4a) · Bar](https://glyphbeat.com/downloads/Phone4a-Bar-6.1.ogg) — top, middle and bottom pairs, then all six segments.
- [Phone (4a) Pro · Matrix](https://glyphbeat.com/downloads/Phone4aPro-Matrix-6.1.ogg) — four seconds of Heart followed by four seconds of Rings.

Both (4a) profiles are experimental. Try the system ringtone picker. For Phone (3), select that model and export a separate OGG. We checked the preview and export of all eight Matrix patterns in the editor. Physical Glyph Matrix playback still needs verification.

## Make the eight-second Tide ringtone

[Open Tide in the editor](https://glyphbeat.com/editor.html#tide-en) or follow the steps below.

1. Read the [license agreement](legal/EULA.en.md). [Open the editor](https://glyphbeat.com/editor.html#demo-en) or extract the ZIP and open `GlyphBeat Studio.html` in a browser. Use Chrome on Android. Google Drive preview may only show instructions.
2. Choose **Nothing Phone (2)**, click **Load demo** and select the first **8 seconds**.
3. Select **Studio → Auto → Tide**. Set **120 BPM** and a grid offset of **0 ms**. Press **Play**. The wave turns into a fill at 4 seconds and a mirror effect at 6 seconds.
4. Click **Download OGG** and copy the exported file to `Ringtones/Compositions` on Phone (2).

## Give each Glyph group its own rhythm

With the **Three Signals** preset for Phone (2), the camera lights follow the bass, the ring responds to high frequencies and the USB strip marks the beat. The diagonal and USB dot stay dark.

<p align="center">
  <img src="media/mixer-en.png" width="640" alt="Three Signals mixer diagram. Camera, bass at 100%. Ring, highs at 80%. USB strip, beats at 60%.">
</p>

Open [Three Signals for Phone (2)](examples/Phone2-Three-Signals.glyphbeat-preset.json) and click **Download raw file**. In the editor, select **Phone (2)**, load the demo and choose **Studio → Auto → Preset library → Open JSON**. Select the saved file and press **Play**. The preset contains only lighting settings, so you can try it with your own music too.

### Explore the editor

- Zoom in and boost faint flashes on screen without changing brightness in the OGG.
- Loop a clip and detect its tempo or tap along to set it by ear.
- Start with any of nine presets per profile and change effects by bar.
- Add manual flashes to automatic lighting using the timeline or the 4/4 step sequencer.
- Save your project as JSON and keep the original audio to reopen it later. Export the finished ringtone as Ogg/Opus.

[View the editor full size](media/editor.jpg) · [See a manual pattern on Phone (2)](media/phone-2.jpg)

## Does it work on your Nothing phone?

Profiles for Phone (1), (2a), (2a) Plus, (3a), (3a) Pro, (3), (4a) and (4a) Pro are experimental. Import and playback may vary with Nothing OS.

[Share a device test](https://github.com/AntifrizRr/GlyphBeatStudio/issues/new?template=device-test.yml) and select **I have a result**. Include your model and Nothing OS version if known. Tell us whether the audio and lights worked in the preview and during a call. Reports are public. Leave out personal details and music files. [Report security issues privately](SECURITY.md).

---

The editor is available in English and Russian. An [Android app is planned](ROADMAP.md#english).

[Telegram](https://t.me/GlyphBeatStudio) · [YouTube](https://www.youtube.com/@GlyphBeatStudio) · [Boosty](https://boosty.to/glyphbeatstudio)

GlyphBeat Studio is an independent project with no affiliation to Nothing. The free edition is [proprietary](legal/LICENSE.md). [Third-party notices](legal/THIRD_PARTY_NOTICES.md)
