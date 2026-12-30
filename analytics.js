// Public landing pages and online editor. The downloadable editor contains no tracker.
(() => {
  'use strict';
  const tag = document.currentScript;
  const website = tag.dataset.site;
  const domain = 'glyphbeat.com';
  const landingPaths = ['/', '/index.html', '/en.html', '/ru.html'];
  const section = location.pathname.replace(/^\/ru\//,'/');
  const phone = ["/nothing-phone-2-ringtones/", "/nothing-phone-3-glyph-matrix/", "/nothing-phone-4a-ringtones/", "/nothing-phone-4a-pro-glyph-matrix/"].includes(section);
  const lesson = ["/guides/", "/guides/custom-nothing-phone-ringtone/", "/guides/sync-glyph-lights-to-music/", "/guides/glyph-lights-not-working/", "/guides/glyph-composer-alternatives/", "/guides/create-glyph-matrix-animations/"].includes(section);
  const library = ['/ringtones/', '/ru/ringtones/'].includes(location.pathname);
  const video = /^\/(?:ru\/)?videos\/(?:(make-a-glyph-ringtone|phone-2-incoming-call|compare-glyph-patterns|four-second-ringtone|jingle-bells-phone-2|jingle-bells-three-patterns)\/)?$/.exec(location.pathname);
  const guide = ['/glyph-composer/', '/ru/glyph-composer/'].includes(location.pathname);
  const editor = location.pathname === '/editor.html';
  if (location.origin !== 'https://' + domain || (!editor && !phone && !lesson && !video && !library && !guide && !landingPaths.includes(location.pathname)) || !website ||
      navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;

  // Keep campaign attribution, never arbitrary URL parameters or referral paths.
  const page = new URL(location.pathname, location.origin);
  const search = new URLSearchParams(location.search);
  for (const field of ['utm_source','utm_medium','utm_campaign','utm_content']) {
    const v = search.get(field);
    if (v && /^[a-z0-9_-]{1,64}$/i.test(v)) page.searchParams.set(field, v);
  }
  let origin = '';
  try { origin = new URL(document.referrer).origin; } catch {}
  let viewed = false;
  window.glyphBeatBeforeSend = (type, payload) => {
    if (type !== 'event') return false;
    if (!payload.name) {
      if (viewed) return false;
      viewed = true;
    }
    return {...payload, url:page.href, referrer:origin};
  };

  let queue = [];
  function send(name, data) {
    try { Promise.resolve(window.umami.track(name, data)).catch(() => {}); } catch {}
  }
  function event(name, info = {}) {
    const data = {lang:document.documentElement.lang, ...info};
    if (queue === null) send(name, data);
    else if (queue.length < 24) queue.push([name, data]);
  }
  const tracker = document.createElement('script');
  tracker.src = 'https://cloud.umami.is/script.js';
  tracker.async = true;
  tracker.referrerPolicy = 'no-referrer';
  Object.assign(tracker.dataset, {websiteId:website, domains:domain, doNotTrack:'true',
    excludeHash:'true', beforeSend:'glyphBeatBeforeSend'});
  // Only manual events in the editor. Never inspect form fields, file links or errors.
  if (editor) tracker.dataset.autoTrack = 'false';
  tracker.onload = () => {
    if (editor) send();
    const pending = queue;
    queue = null;
    for (const args of pending) send(...args);
  };
  tracker.onerror = () => { queue = null; };
  document.head.append(tracker);

  if (editor) {
    tag.ready = true;
    const actions = new Set(['editor_open','demo_loaded','audio_loaded','device_selected',
                             'preview_play','export_success','export_error']);
    tag.report = (name, {device, source, lang}) => {
      if (actions.has(name)) event(name, {device, source, lang});
    };

    // Count only focused, visible time. Each report adds new whole seconds only.
    const idleMs = 30000;
    const visible = () => !document.hidden && document.hasFocus();
    let since = null, lastInput = 0, elapsed = 0, sent = 0;
    function tick(now, flush) {
      if (since === null) return;
      const until = Math.min(now, lastInput + idleMs);
      elapsed += Math.max(0, until - since);
      const idle = now >= lastInput + idleMs;
      since = flush || idle ? null : now;
      const total = Math.floor(elapsed / 1000);
      const seconds = total - sent;
      if (seconds > 0 && (flush || idle || seconds >= 60)) {
        sent = total;
        event('editor_engagement', {seconds, total_seconds:total});
      }
    }
    function resume() {
      if (!visible()) return;
      const now = performance.now();
      tick(now, false);
      lastInput = since = now;
    }
    const pause = () => tick(performance.now(), true);
    const sync = () => visible() ? resume() : pause();
    for (const name of ['pointerdown','keydown','input','wheel','scroll','touchstart']) {
      document.addEventListener(name, resume, {capture:true, passive:true});
    }
    window.addEventListener('focus', resume);
    window.addEventListener('blur', pause);
    window.addEventListener('pagehide', pause);
    window.addEventListener('pageshow', sync);
    document.addEventListener('visibilitychange', sync);
    setInterval(() => tick(performance.now(), !visible()), 5000);
    resume();
    return;
  }

  const trackName = url => /\/(Tide|Cycle|Beat|Layers|Phone2-Contrast-6\.1|Phone4a-Bar-6\.1|Phone4aPro-Matrix-6\.1)\.(ogg|mp3)$/i.exec(url)?.[1];
  const clicks = e => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = new URL(link.href);
    if (link.hasAttribute?.('data-library') && link.closest('.actions')) event('library_open_click',{placement:'hero'});
    else if (link.classList.contains('launch')) {
      const name = library && /^#(tide|beat|layers|cycle|make|demo)-(en|ru)$/.exec(href.hash);
      if (phone || lesson) event('editor_open_click',{placement:phone?'model':'article'});
      else if (video) event('editor_open_click', {placement:'videos', clip:video[1] || 'gallery'});
      else if (name) event('editor_open_click', {placement:'library', example:name[1]});
      else event('editor_open_click', {placement:guide?'composer':link.closest('.actions')?'hero':'guide'});
    } else if (link.classList.contains('zip')) {
      event('editor_download_click', {placement:link.closest('.copy')?'hero':'guide'});
    } else if (href.pathname.endsWith('.ogg') && trackName(link.href)) {
      event('ringtone_download_click', {track:trackName(link.href), placement:phone?'model':lesson?'article':library?'library':guide?'composer':link.id==='saveTrack'?'player':'faq'});
    } else if (href.hostname === 'github.com' && href.pathname.startsWith('/AntifrizRr/GlyphBeatStudio')) {
      const target = href.pathname.endsWith('/GlyphBeatStudio')?'repository':
        href.pathname.includes('/releases')?'release':href.pathname.includes('/issues')?'feedback':'license';
      event('github_click',{target});
    } else if (href.hostname === 'boosty.to') event('boosty_click');
    else if (href.hostname === 't.me') event('telegram_click');
    else if (['www.youtube.com','youtu.be'].includes(href.hostname)) event('youtube_click');
  };
  document.addEventListener('click', clicks);
  document.addEventListener('auxclick', e => { if (e.button === 1) clicks(e); });

  if (guide || library || phone || lesson) {
    for (const audio of document.querySelectorAll('audio')) {
      let started = false;
      audio.addEventListener('ended', () => { started = false; });
      audio.addEventListener('playing', () => {
        const track = trackName(audio.src);
        if (track && !started) event('ringtone_play', {track, placement:phone?'model':lesson?'article':library?'library':'composer'});
        started = true;
      });
    }
  }
  // Buffering and resuming a paused clip do not start a new play.
  for (const id of ['audio','film','call']) {
    const media = document.getElementById(id);
    if (!media) continue;
    let started = false;
    const reset = () => { started = false; };
    media.addEventListener('loadstart', reset);
    media.addEventListener('ended', reset);
    media.addEventListener('playing', () => {
      if (started) return;
      started = true;
      if (id === 'audio') event('ringtone_play', {track:trackName(media.src)});
      else event(id === 'film'?'promo_play':'call_play');
    });
  }
})();
