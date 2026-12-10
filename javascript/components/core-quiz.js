/* Mayes Core – Quiz v1.0.2
 * A quote quiz is a native Webflow Form in steps. Webflow does the form: fields, validation messages, submission,
 * the success and error states. This file manages steps and opt-in native radio name normalization.
 *
 * Markup (Webflow component Form / Quote Quiz):
 *   <form data-quiz>
 *     <div data-quiz-progress hidden>  <div data-quiz-count>Step 1 of 4</div>  <div><div data-quiz-bar></div></div>  </div>
 *     <fieldset data-quiz-step> <legend>Question</legend> radio cards (Webflow Radio Buttons) </fieldset>
 *     … more steps; the last step holds name and phone …
 *     <button type="button" data-quiz-back hidden>Back</button>
 *     <button type="button" data-quiz-next hidden>Next</button>
 *     <input type="submit" value="Get my quote">
 *   </form>
 *
 * With the script:  one step shows at a time; Next checks the step's required answers first; tapping an answer on a
 *                   step with a single radio group moves on by itself after pointer activation; keyboard and assistive activation retain Next; Enter in a field goes to the next step; Back goes
 *                   back; Submit shows on the last step only; the bar and "Step X of N" follow along; the chosen
 *                   answer's label gets the is-selected combo (style .quiz_option.is-selected in Webflow).
 * Without it:       every step shows and it is a normal form. Progress, Back and Next stay hidden.
 * Two quizzes on one page (the Quote page has the inline quiz and the quote sheet): the second one's ids get a suffix
 *                   so each label still points at its own field.
 *
 * Public API: window.CoreQuiz — init(root?), version
 */
(function(){
  if(window.CoreQuiz) return;

  var SELECTED = 'is-selected';
  var ADVANCE_MS = 220;
  var forms = [];

  function q(root, sel){ return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function fields(step){ return q(step, 'input, select, textarea').filter(function(f){ return f.type !== 'hidden' && !f.disabled; }); }
  function onlyChoices(step){
    var f = fields(step);
    return f.length > 0 && f.every(function(x){ return x.type === 'radio'; });
  }
  function autoStep(step){
    if(!onlyChoices(step)) return false;
    var f = fields(step), name = f[0].name;
    return !!name && f.every(function(r){return r.name === name && r.required;});
  }
  function choiceLabel(input){ return input.closest('label') || input.parentElement; }

  /* Explicit single-question contract. Do not infer groups from field order.
     Preserve native validity, choice values and existing correctly named groups. */
  function normalizeGroups(form, steps){
    var used = Object.create(null);
    steps.forEach(function(step){
      var name = (step.getAttribute('data-quiz-radio-group') || '').trim();
      if(!name || !/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(name)) return;
      used[name] = (used[name] || 0) + 1;
    });
    steps.forEach(function(step){
      var name = (step.getAttribute('data-quiz-radio-group') || '').trim();
      if(used[name] !== 1) return;
      var radios = q(step, 'input[type="radio"]').filter(function(r){return r.form === form;});
      if(radios.length < 2 || !onlyChoices(step)) return;
      if(q(form, 'input,select,textarea').some(function(r){return r.name === name && radios.indexOf(r) === -1;})) return;
      if(radios.every(function(r){return r.name === name;})) return;
      var selected = radios.find(function(r){return r.checked && !r.disabled;});
      radios.forEach(function(r){r.name = name;});
      radios.forEach(function(r){r.checked = r === selected;});
    });
  }

  function uniqueIds(form, n){
    if(n === 0) return;
    [form].concat(q(form, '[id]')).forEach(function(el){
      var old = el.id, neu = old + '-' + (n + 1);
      if(document.querySelectorAll('[id="' + old.replace(/"/g, '\\"') + '"]').length < 2) return;
      el.id = neu;
      q(form, 'label[for="' + old.replace(/"/g, '\\"') + '"]').forEach(function(l){ l.setAttribute('for', neu); });
    });
  }

  function setup(form){
    if(form.__coreQuiz) return;
    var steps = q(form, '[data-quiz-step]');
    if(steps.length < 2) return;
    form.__coreQuiz = true;
    uniqueIds(form, forms.length);
    forms.push(form);
    normalizeGroups(form, steps);

    var progress = form.querySelector('[data-quiz-progress]');
    var count = form.querySelector('[data-quiz-count]');
    var bar = form.querySelector('[data-quiz-bar]');
    var back = form.querySelector('[data-quiz-back]');
    var next = form.querySelector('[data-quiz-next]');
    var submits = q(form, '[type="submit"]');
    var at = 0, timer = null, pointerMode = matchMedia('(pointer: coarse)').matches;

    function navState(){
      if(next) next.hidden = at === steps.length - 1 || (pointerMode && autoStep(steps[at]));
    }

    function show(i, moveFocus){
      at = Math.max(0, Math.min(i, steps.length - 1));
      var last = at === steps.length - 1;
      steps.forEach(function(s, k){ s.hidden = k !== at; });
      if(back) back.hidden = at === 0;
      navState();
      submits.forEach(function(b){ b.hidden = !last; });
      if(count) count.textContent = 'Step ' + (at + 1) + ' of ' + steps.length;
      if(bar) bar.style.width = Math.round((at + 1) / steps.length * 100) + '%';
      form.setAttribute('data-quiz-at', String(at + 1));
      if(moveFocus){
        var head = steps[at].querySelector('legend, [data-quiz-question]') || steps[at];
        if(!head.hasAttribute('tabindex')) head.setAttribute('tabindex', '-1');
        head.focus({ preventScroll: true });
        var top = form.getBoundingClientRect().top;
        if(top < 0) form.scrollIntoView({ block: 'start' });
      }
    }

    function stepValid(step){
      var bad = fields(step).filter(function(f){ return !f.checkValidity(); })[0];
      if(!bad) return true;
      if(bad.reportValidity) bad.reportValidity(); else bad.focus();
      return false;
    }

    function go(dir){
      clearTimeout(timer);
      if(dir > 0 && !stepValid(steps[at])) return;
      show(at + dir, true);
    }

    function mark(input){
      if(input.type !== 'radio' || !input.name) return;
      q(form, 'input[type="radio"]').forEach(function(r){
        if(r.name !== input.name) return;
        var l = choiceLabel(r);
        if(l) l.classList.toggle(SELECTED, r.checked);
      });
    }

    if(progress) progress.hidden = false;
    if(next) next.addEventListener('click', function(){ go(1); });
    if(back) back.addEventListener('click', function(){ go(-1); });

    form.addEventListener('change', function(e){
      var t = e.target;
      if(t.type !== 'radio') return;
      mark(t);
    });

    /* Pointer clicks, including reselecting an already checked answer after Back,
       advance only a valid single-group step. Keyboard changes never advance. */
    form.addEventListener('pointerdown', function(e){
      if(e.isPrimary === false) return;
      pointerMode = true;
      navState();
    });
    form.addEventListener('click', function(e){
      var t = e.target;
      if(!t || t.type !== 'radio' || !t.checked) return;
      mark(t);
      if(!e.isTrusted || e.detail === 0){
        pointerMode = false;
        clearTimeout(timer);
        navState();
        return;
      }
      var step = t.closest('[data-quiz-step]');
      if(step !== steps[at] || at === steps.length - 1 || !autoStep(step)) return;
      clearTimeout(timer);
      timer = setTimeout(function(){ if(steps[at] === step && fields(step).every(function(f){ return f.checkValidity(); })) go(1); }, ADVANCE_MS);
    });
    form.addEventListener('keydown', function(e){
      if(e.key === 'Shift' || e.key === 'Control' || e.key === 'Alt' || e.key === 'Meta') return;
      pointerMode = false;
      clearTimeout(timer);
      navState();
    }, true);
    /* A Tab into the form may originate outside it. Reveal manual Next on
       keyboard focus without changing pointer behavior on touch. */
    form.addEventListener('focusin', function(e){
      if(e.target.matches && e.target.matches(':focus-visible') && e.target.type === 'radio'){
        pointerMode = false;
        clearTimeout(timer);
        navState();
      }
    });

    /* Enter in a field before the last step goes to the next step. It is caught on keydown because the browser checks
       every required field of the form, the later hidden steps' too, before it would fire submit. */
    form.addEventListener('keydown', function(e){
      if(e.key !== 'Enter' || e.isComposing || at === steps.length - 1) return;
      var t = e.target;
      if(!t.matches || !t.matches('input') || /^(submit|button|reset|image|checkbox|radio|file)$/.test(t.type)) return;
      e.preventDefault();
      go(1);
    });

    /* A submit before the last step (from script, or a browser that skips the check) goes to the next step instead.
       This runs on the form, before Webflow's form handler on the document, so a blocked submit never reaches it. */
    form.addEventListener('submit', function(e){
      if(at === steps.length - 1) return;
      e.preventDefault();
      e.stopPropagation();
      go(1);
    });

    q(form, 'input[type="radio"]').forEach(mark);
    show(0, false);
  }

  function init(root){ q(root || document, 'form[data-quiz], [data-quiz] form').forEach(setup); }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ init(); }); else init();

  window.CoreQuiz = { version: '1.0.2', init: init };
})();
