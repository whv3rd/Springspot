/* Screen switching, modals, HUD and toast helpers shared by every game. */
window.BF = window.BF || {};

BF.ui = (function () {
  var $ = function (id) { return document.getElementById(id); };
  var current = null;
  var toastTimer = 0;

  function show(name) {
    document.querySelectorAll('.screen').forEach(function (s) { s.classList.remove('active'); });
    var el = $('screen-' + name);
    if (el) el.classList.add('active');
    current = name;
    document.dispatchEvent(new CustomEvent('bf:screen', { detail: name }));
  }

  function openModal(id) { $(id).classList.add('active'); }
  function closeModal(id) { $(id).classList.remove('active'); }

  function message(title, body, buttonText) {
    return new Promise(function (resolve) {
      $('msg-title').textContent = title;
      $('msg-body').textContent = body || '';
      var btn = $('msg-btn');
      btn.textContent = buttonText || 'OK';
      btn.onclick = function () { BF.audio.play('tap'); closeModal('modal-message'); resolve(); };
      openModal('modal-message');
    });
  }

  function toast(text, ms) {
    var t = $('toast');
    t.textContent = text;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, ms || 1100);
  }

  function setHearts(left, max) {
    var h = '';
    for (var i = 0; i < max; i++) h += '<span class="heart' + (i < left ? '' : ' empty') + '">\u2665</span>';
    $('hud-hearts').innerHTML = h;
  }

  function setHud(label, progress01) {
    $('hud-label').textContent = label;
    $('hud-progress').style.width = Math.round(Math.max(0, Math.min(1, progress01)) * 100) + '%';
  }

  function stars(n, max) {
    var s = '';
    for (var i = 0; i < max; i++) s += '<span class="star' + (i < n ? '' : ' empty') + '">\u2605</span>';
    return s;
  }

  return { $: $, show: show, current: function () { return current; }, openModal: openModal, closeModal: closeModal, message: message, toast: toast, setHearts: setHearts, setHud: setHud, stars: stars };
})();
