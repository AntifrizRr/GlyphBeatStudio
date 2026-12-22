// Landing page only. The downloadable editor contains no tracker.
(() => {
  'use strict';
  const tag = document.currentScript;
  const website = tag.dataset.site;
  const domain = 'glyphbeat.com';
  const landingPaths = ['/', '/index.html', '/en.html', '/ru.html'];
  if (location.hostname !== domain || !landingPaths.includes(location.pathname) || !website ||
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
  tracker.onload = () => {
    const pending = queue;
    queue = null;
    for (const args of pending) send(...args);
  };
  tracker.onerror = () => { queue = null; };
  document.head.append(tracker);

  const trackName = url => /\/(Tide|Cycle|Beat|Layers|Phone2-Contrast-6\.1|Phone4a-Bar-6\.1|Phone4aPro-Matrix-6\.1)\.(ogg|mp3)$/i.exec(url)?.[1];
  const clicks = e => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = new URL(link.href);
    if (link.classList.contains('launch')) {
      event('editor_open_click', {placement: link.closest('.actions')?'hero':'guide'});
    } else if (link.classList.contains('zip')) {
      event('editor_download_click', {placement:link.closest('.actions')?'hero':'guide'});
    } else if (href.pathname.endsWith('.ogg') && trackName(link.href)) {
      event('ringtone_download_click', {track:trackName(link.href), placement:link.id==='saveTrack'?'player':'faq'});
    } else if (href.hostname === 'github.com') {
      const target = href.pathname.endsWith('/GlyphBeatStudio')?'repository':
        href.pathname.includes('/releases')?'release':href.pathname.includes('/issues')?'feedback':'license';
      event('github_click',{target});
    } else if (href.hostname === 'boosty.to') event('boosty_click');
    else if (href.hostname === 't.me') event('telegram_click');
    else if (['www.youtube.com','youtu.be'].includes(href.hostname)) event('youtube_click');
  };
  document.addEventListener('click', clicks);
  document.addEventListener('auxclick', e => { if (e.button === 1) clicks(e); });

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
