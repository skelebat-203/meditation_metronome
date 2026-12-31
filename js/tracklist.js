'use strict';

// Settings track picker: a list that stays open while tracks are tried (0002 § Settings screen).
// Picking a track plays it until another pick, a second tap on it, or closing the list. The list closes
// on an outside tap, Esc, Tab or Back. It owns one history entry, so Android Back closes it first.

const TrackList = (function () {
  const form = document.getElementById('settings-form');
  const pickBtn = document.getElementById('track-pick');
  const valueEl = document.getElementById('track-value');
  const list = document.getElementById('track-list');
  const backdrop = document.getElementById('track-backdrop');
  let playingId = null;
  let closing = false; // history.back() requested, popstate not yet received

  function options() { return Array.prototype.slice.call(list.querySelectorAll('[role="option"]')); }

  function isOpen() { return !list.hidden; }

  // Shows the chosen track on the button and marks the chosen and playing rows.
  function render() {
    const chosen = form.elements.track.value;
    options().forEach(function (el) {
      const id = el.dataset.id;
      const mark = el.lastChild;
      el.setAttribute('aria-selected', String(id === chosen));
      el.tabIndex = id === chosen ? 0 : -1;
      if (id === chosen) valueEl.textContent = el.firstChild.textContent;
      mark.textContent = id === playingId ? '♪' : '';
      if (id === playingId) {
        mark.setAttribute('role', 'img');
        mark.setAttribute('aria-label', T('playing'));
      } else {
        mark.removeAttribute('role');
        mark.removeAttribute('aria-label');
      }
    });
  }

  function row(id, title) {
    const el = document.createElement('div');
    el.className = 'track-option';
    el.setAttribute('role', 'option');
    el.dataset.id = id;
    const name = document.createElement('span');
    name.textContent = title;
    const mark = document.createElement('span');
    mark.className = 'track-mark';
    el.append(name, mark);
    el.addEventListener('click', function () { choose(el); });
    return el;
  }

  // Random, the built-in tracks, then the user's own under an "Uploaded" group.
  function setTracks(tracks) {
    list.textContent = '';
    list.appendChild(row(APP.MUSIC.RANDOM, APP.MUSIC.RANDOM_LABEL));
    const own = document.createElement('div');
    own.setAttribute('role', 'group');
    own.setAttribute('aria-label', APP.OWN_MEDIA.UPLOADED_LABEL);
    const heading = document.createElement('div');
    heading.className = 'track-group';
    heading.setAttribute('aria-hidden', 'true');
    heading.textContent = APP.OWN_MEDIA.UPLOADED_LABEL;
    own.appendChild(heading);
    tracks.forEach(function (t) { (t.own ? own : list).appendChild(row(t.id, t.title)); });
    if (own.children.length > 1) list.appendChild(own);
    render();
  }

  function stopSound() {
    playingId = null;
    Music.stopPreview();
    render();
  }

  // Random has no single track to hear, so picking it only stops the sound.
  function choose(el) {
    const id = el.dataset.id;
    const again = id === playingId;
    form.elements.track.value = id;
    stopSound();
    if (!again && id !== APP.MUSIC.RANDOM) {
      playingId = id;
      Music.preview(id, Number(form.elements.musicVolume.value) / 100);
    }
    render();
    el.focus();
  }

  function open() {
    list.hidden = backdrop.hidden = false;
    pickBtn.setAttribute('aria-expanded', 'true');
    history.pushState({ screen: APP.SCREEN_IDS.SETTINGS, list: true }, '');
    render();
    const chosen = options().filter(function (el) { return el.tabIndex === 0; })[0];
    if (chosen) chosen.focus();
  }

  // Closes without touching history: for popstate and for leaving the screen.
  function shut() {
    closing = false;
    if (!isOpen()) return;
    list.hidden = backdrop.hidden = true;
    pickBtn.setAttribute('aria-expanded', 'false');
    stopSound();
    pickBtn.focus();
  }

  function close() {
    if (!isOpen() || closing) return;
    closing = true;
    history.back();
  }

  pickBtn.addEventListener('click', function () { if (isOpen()) close(); else open(); });
  backdrop.addEventListener('click', close);

  list.addEventListener('keydown', function (e) {
    const items = options();
    const at = items.indexOf(document.activeElement);
    const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: items.length - 1 }[e.key];
    if (to !== undefined) {
      e.preventDefault();
      if (items[to]) items[to].focus();
    } else if ((e.key === 'Enter' || e.key === ' ') && at !== -1) {
      e.preventDefault();
      choose(items[at]);
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      e.preventDefault();
      close();
    }
  });

  // The app keeps running in the background; a track being tried must not.
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden' && playingId !== null) stopSound();
  });

  return Object.freeze({ setTracks: setTracks, render: render, isOpen: isOpen, shut: shut });
})();
