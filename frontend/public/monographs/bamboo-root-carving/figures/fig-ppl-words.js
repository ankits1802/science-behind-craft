BP.figure('fig-ppl-words', function (fig, kit) {
  'use strict';
  var bar = fig.querySelector('.wd-keys');
  var synth = window.speechSynthesis;
  if (!bar || !synth || typeof window.SpeechSynthesisUtterance !== 'function') return;
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var playing = null;

  function voiceOf(button) {
    return fig.querySelector('.wd-v[data-voice="' + button.getAttribute('data-v') + '"]');
  }

  function nameOf(button) {
    var voice = voiceOf(button);
    return voice ? voice.getAttribute('data-name') : button.textContent;
  }

  function reset() {
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', 'false');
      var voice = voiceOf(button);
      if (voice) voice.classList.remove('on');
    });
    playing = null;
  }

  function stop(say) {
    var was = playing;
    try { synth.cancel(); } catch (error) { }
    reset();
    if (say && was) kit.say('Stopped: ' + nameOf(was) + '.');
  }

  function play(button) {
    var voice = voiceOf(button);
    var words = voice && voice.querySelector('.wd-q');
    if (!words) return;
    stop(false);
    var clean = words.cloneNode(true);
    Array.prototype.forEach.call(clean.querySelectorAll('button, .vh'), function (node) { node.parentNode.removeChild(node); });
    var utterance = new window.SpeechSynthesisUtterance(clean.textContent.replace(/\s+/g, ' ').trim());
    utterance.lang = 'en-IN';
    utterance.onend = function () {
      if (playing !== button) return;
      reset();
      kit.say('Read: ' + nameOf(button) + '.');
    };
    utterance.onerror = function () {
      if (playing !== button) return;
      reset();
    };
    playing = button;
    button.setAttribute('aria-pressed', 'true');
    voice.classList.add('on');
    kit.say('Reading: ' + nameOf(button) + '.');
    try { synth.speak(utterance); } catch (error) { reset(); }
  }

  function focusable(target) {
    buttons.forEach(function (button) { button.tabIndex = button === target ? 0 : -1; });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      focusable(button);
      if (playing === button) stop(true);
      else play(button);
    });
  });

  bar.addEventListener('keydown', function (event) {
    var at = buttons.indexOf(document.activeElement);
    if (at < 0) return;
    var to = at;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') to = (at + 1) % buttons.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') to = (at - 1 + buttons.length) % buttons.length;
    else if (event.key === 'Home') to = 0;
    else if (event.key === 'End') to = buttons.length - 1;
    else if (event.key === 'Escape') { stop(true); return; }
    else return;
    event.preventDefault();
    focusable(buttons[to]);
    buttons[to].focus();
  });

  kit.seen(function (visible) { if (!visible && playing) stop(false); });

  focusable(buttons[0]);
  bar.hidden = false;
});
