/* learningPath — makes the home page's Learning Path an accessible tab list.
   Click a step, or use the arrow, Home and End keys, to show its details.
   The current step (data-current) is selected on load. Works without JS too:
   the HTML already shows the current step. */
function learningPath(root) {
  if (!root || root.__lp) return;
  root.__lp = true;
  var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
  var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));
  function select(i, focus) {
    tabs.forEach(function (t, j) {
      var on = j === i;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      if (panels[j]) panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i, false); });
    t.addEventListener('keydown', function (e) {
      var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (step) { select((i + step + tabs.length) % tabs.length, true); e.preventDefault(); }
      else if (e.key === 'Home') { select(0, true); e.preventDefault(); }
      else if (e.key === 'End') { select(tabs.length - 1, true); e.preventDefault(); }
    });
  });
  var cur = -1;
  tabs.forEach(function (t, i) { if (t.hasAttribute('data-current')) cur = i; });
  select(cur < 0 ? 0 : cur, false);
}
