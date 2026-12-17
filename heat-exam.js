(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const make = (el, text, classes) => {
    const x = document.createElement(el);
    if (text !== undefined) x.textContent = text;
    if (classes) x.className = classes;
    return x;
  };
  function notation(el, text, cls) {
    const node = make(el, undefined, cls);
    const pattern = /([A-Za-zμρνℓσ][″̇]?)_([a-zA-Z]+(?:,[a-zA-Z]+)?)(\*)?/g;
    let prev = 0;
    for (const m of text.matchAll(pattern)) {
      node.append(text.slice(prev, m.index));
      const v = make('span', m[1], 'hx-exam-symbol');
      v.append(make('sub', m[2]));
      if (m[3]) v.append(make('sup', m[3]));
      node.append(v);
      prev = m.index + m[0].length;
    }
    node.append(text.slice(prev));
    if (text.includes('\n')) node.classList.add('hx-exam-lines');
    return node;
  }
  const qs = new URLSearchParams(location.search);
  const lect = qs.get('lecture');
  const lesson = Number(qs.get('lesson'));
  const source = window.heatExamData;
  const info = (lect === '1' || lect === '2') && source?.lectures[lect];
  const full = qs.get('scope') === 'lecture' && !qs.has('lesson');
  const patterns = {
    '1': [
      [[1,2,6],[3],[4],[5]],
      [[1,2,5],[3],[4],[6,7]],
      [[1,2,4],[3,5],[6,7,8],[9,10]],
      [[1,2,3],[4,5,6,7,8],[9],[10,11]],
      [[1,2],[3],[4],[5,6]]
    ],
    '2': [
      [[1,3],[2,4],[5],[6,7]],
      [[1,2],[3],[4],[5,6]],
      [[1,5],[2,3],[4,8],[6,7]],
      [[1,3],[2],[4,5,9],[6,7,8]],
      [[1,4,5,6],[2,3],[7,8],[9,10]]
    ]
  };
  function form(seed) {
    let x = seed >>> 0;
    const pick = (size) => {
      x = (x + 0x6D2B79F5) >>> 0;
      let t = Math.imul(x ^ (x >>> 15), x | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return Math.floor(((t ^ (t >>> 14)) >>> 0) / 4294967296 * size);
    };
    const selected = patterns[lect].flatMap((slots,i) => slots.map(slot => { const id = `${i+1}.${slot[pick(slot.length)]}`; return info.sets[i].items.find(q => q.id === id); }));
    for (let i=selected.length-1;i>0;i--) { const j=pick(i+1); [selected[i],selected[j]]=[selected[j],selected[i]]; }
    return selected;
  }
  const set = info && (full ? { title: `Full Lecture ${lect}: ${info.title}`, mins: 45, items: form(0) } : Number.isInteger(lesson) && info.sets.find(x => x.n === lesson));
  if (!set) { $('exam-intro').hidden = true; $('exam-unavailable').hidden = false; return; }
  let items = set.items;
  const N = items.length, ABC = 'ABCD';
  const timer = $('exam-clock'), dlg = $('exam-confirm');
  const bank = `lecture-${lect}-questions.html`;
  const bankLink = full ? bank : `${bank}#lesson-${lesson}`;
  const lectureLink = `lecture-${lect}.html`;
  const readLink = `lecture-${lect}-lesson-${lesson}.html`;
  const record = `m37-exam:${source.version}:${lect}:${full ? 'full-v1' : lesson}`;
  const newSeed = () => { const buf = new Uint32Array(1); return window.crypto?.getRandomValues ? window.crypto.getRandomValues(buf)[0] : Math.floor(Math.random() * 4294967296); };
  const seedOk = (n) => Number.isInteger(n) && n >= 0 && n <= 4294967295;
  let interval, active, milestones = new Set(), paletteFilter = 'all';
  const solutionPending = new Map(), solutions = new Map();
  const zoomDialog = $('exam-figure-dialog'), zoomImg = $('exam-zoom-img');
  const link = (text, href) => { const a = make('a', text); a.href = href; return a; };
  $('exam-kicker').textContent = `LECTURE ${lect} · ${full ? "ALL FIVE LESSONS" : `LESSON ${lesson}`} · TIMED PRACTICE`;
  $('exam-title').textContent = set.title;
  document.title = `${set.title} | Timed Practice | Mechanics 37`;
  $('exam-stats').textContent = `${N} questions · ${set.mins} minutes · One best answer per question`;
  if (full) $('exam-coverage').hidden = false;
  $('exam-links').append(link('Lecture dashboard', lectureLink));
  if (!full) $('exam-links').append(link('Read lesson', readLink));
  $('exam-links').append(link('Arabic worked bank', bankLink));
  const unused = (mode) => ({ phase: 'active', mode, deadline: mode === 'untimed' ? null : Date.now() + 60000 * set.mins, index: 0, answers: Array(N).fill(null), flags: Array(N).fill(false), opened: [], reviewY: 0 });
  const valid = (s) => s && (!full || seedOk(s.seed)) && ['active','finished'].includes(s.phase) && (s.mode === 'untimed' ? s.deadline === null : s.mode === 'timed' && Number.isFinite(s.deadline)) && Array.isArray(s.flags) && s.flags.length === N && Number.isInteger(s.index) && s.index >= 0 && s.index < N && Array.isArray(s.answers) && s.answers.length === N && s.answers.every((a, i) => a === null || (Number.isInteger(a) && a >= 0 && a < items[i].opts.length));
  try {
    const raw = sessionStorage.getItem(record);
    if (raw) { const s = JSON.parse(raw); if (full && seedOk(s.seed)) items = form(s.seed); if (valid(s)) active = s; }
    sessionStorage.setItem(`${record}:ok`, '1');
    sessionStorage.removeItem(`${record}:ok`);
  } catch (_) { $('exam-save-note').textContent = 'This browser may not keep answers if you refresh or close the tab.'; }
  function save() { try { sessionStorage.setItem(record, JSON.stringify(active)); } catch (_) {} }
  function answered() { return active.answers.filter(x => x !== null).length; }
  function focus(x) { x.focus({ preventScroll: true }); x.scrollIntoView({ behavior: 'instant', block: 'nearest' }); }
  function switchTo(id) {
    for (const el of ['exam-intro', 'exam-active', 'exam-results']) $(el).hidden = el !== id;
    $('exam-links').hidden = id !== 'exam-intro';
    document.body.dataset.examState = id;
  }
  function tick() {
    if (active?.phase !== 'active') return false;
    if (active.mode === 'untimed') { timer.textContent = 'Untimed'; timer.parentElement.dataset.low = 'false'; return true; }
    const left = Math.max(0, Math.ceil((active.deadline - Date.now()) / 1000));
    timer.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
    timer.parentElement.dataset.low = String(left <= 60);
    for (const limit of [60, 10]) if (left <= limit && left > limit - 2 && !milestones.has(limit)) {
      milestones.add(limit); $('exam-alert').textContent = limit === 60 ? 'One minute remaining.' : 'Ten seconds remaining.';
    }
    if (!left) { finish('timeout'); return false; }
    return true;
  }
  function addSupport(box, q) {
    if (q.shared) {
      const a = make('aside', undefined, 'hx-exam-givens');
      a.append(make('strong', q.shared[0]), notation('p', q.shared[1])); box.append(a);
    }
    if (q.figure) {
      const [src, alt, caption] = q.figure;
      const f = make('figure', undefined, 'hx-exam-figure'), image = make('img');
      image.src = src; image.alt = alt; image.decoding = 'async';
      const c = make('figcaption', caption), big = make('button', 'Enlarge figure', 'hx-soft'); big.type = 'button';
      big.addEventListener('click', () => { if (active.phase === 'active' && !tick()) return; zoomImg.src = src; zoomImg.alt = alt; zoomImg.dataset.zoom = 'fit'; zoomDialog.showModal(); });
      c.append(make('br'), big); f.append(image, c); box.append(f);
    }
    if (q.table) {
      const t = make('table', undefined, 'hx-exam-table'); t.append(notation('caption', q.table[0]));
      const h = make('thead'), b = make('tbody');
      q.table[1].forEach((cs, ri) => { const tr = make('tr'); cs.forEach(c => { const td = notation(ri ? 'td' : 'th', c); if (!ri) td.scope = 'col'; tr.append(td); }); (ri ? b : h).append(tr); });
      t.append(h, b); box.append(t);
    }
  }
  $('exam-zoom-in').addEventListener('click', () => { zoomImg.dataset.zoom = 'large'; });
  $('exam-zoom-fit').addEventListener('click', () => { zoomImg.dataset.zoom = 'fit'; zoomImg.parentElement.scrollLeft = 0; });
  const palette = $('exam-numbers');
  const filterButtons = [...$('exam-filters').querySelectorAll('button')];
  for (const f of filterButtons) f.addEventListener('click', () => { paletteFilter = f.dataset.filter; updateControls(); });
  for (let i = 0; i < N; i++) {
    const b = make('button', i + 1, 'hx-soft'); b.type = 'button'; b.addEventListener('click', () => goto(i)); palette.append(b);
  }
  function updateControls() {
    const i = active.index;
    $('exam-position').textContent = `Question ${i + 1} of ${N}`;
    $('exam-answered').textContent = `${answered()} answered`;
    $('exam-prev').disabled = i === 0;
    $('exam-next').disabled = i === N - 1;
    let visible = 0;
    for (const f of filterButtons) f.setAttribute('aria-pressed', f.dataset.filter === paletteFilter);
    for (const [j, b] of [...palette.children].entries()) {
      const filled = active.answers[j] !== null;
      b.dataset.answered = filled;
      const flagged = active.flags[j];
      b.setAttribute('aria-label', `Question ${j + 1}, ${filled ? 'answered' : 'unanswered'}${flagged ? ', flagged' : ''}`);
      b.textContent = `${j + 1}${filled ? ' ✓' : ''}${flagged ? ' ⚑' : ''}`;
      b.hidden = paletteFilter === 'flagged' ? !flagged : paletteFilter === 'unanswered' ? filled : false;
      if (!b.hidden) visible++;
      if (j === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    }
    const empty=$('exam-filter-empty'); empty.hidden=visible>0; empty.textContent=paletteFilter==='flagged'?'No flagged questions.':'No unanswered questions.';
  }
  function drawQuestion(moveFocus) {
    const i = active.index, item = items[i], panel = $('exam-question');
    panel.replaceChildren();
    const stem = notation('h2', item.stem, 'hx-exam-stem'); stem.id = 'exam-stem'; stem.tabIndex = -1;
    panel.append(stem);
    addSupport(panel, item);
    const field = make('fieldset', undefined, 'hx-exam-answers');
    field.append(make('legend', 'Choose one answer', 'hx-exam-sr'));
    field.setAttribute('aria-describedby', stem.id);
    const clear = make('button', 'Clear answer', 'hx-soft'); clear.type = 'button'; clear.disabled = active.answers[i] === null;
    const nodes = [];
    for (const [j, choice] of item.opts.entries()) {
      const label = make('label', undefined, 'hx-choice');
      const r = make('input'); r.type = 'radio'; r.name = 'choice'; r.value = j; r.checked = active.answers[i] === j; nodes.push(r);
      label.append(r, make('span', `${ABC[j]}.`, 'hx-exam-letter'), notation('span', choice)); field.append(label);
      r.addEventListener('change', () => {
        if (!tick()) return;
        active.answers[i] = j; save(); clear.disabled = false; updateControls();
      });
    }
    clear.addEventListener('click', () => {
      if (!tick()) return;
      active.answers[i] = null; save(); nodes.forEach(r => { r.checked = false; }); updateControls(); clear.disabled = true; nodes[0].focus();
    });
    const tools = make('div', undefined, 'hx-jumps hx-exam-item-actions');
    const flag = make('button', 'Flag for later', 'hx-soft'); flag.type = 'button';
    const flagLabel = () => { flag.setAttribute('aria-pressed', active.flags[i]); flag.textContent = active.flags[i] ? '⚑ Flagged' : 'Flag for later'; };
    flagLabel(); flag.addEventListener('click', () => { if (!tick()) return; active.flags[i] = !active.flags[i]; flagLabel(); save(); updateControls(); });
    tools.append(clear, flag); panel.append(field, tools);
    updateControls();
    if (moveFocus) focus(stem);
  }
  function goto(i) {
    if (!tick() || i < 0 || i >= N) return;
    active.index = i; save(); drawQuestion(true);
  }
  $('exam-prev').addEventListener('click', () => goto(active.index - 1));
  $('exam-next').addEventListener('click', () => goto(active.index + 1));
  $('exam-submit').addEventListener('click', () => {
    if (!tick()) return;
    const rem = N - answered();
    $('confirm-summary').textContent = rem ? `${rem} question${rem === 1 ? ' is' : 's are'} unanswered. Unanswered questions receive no credit.` : 'All questions have an answer. You cannot change answers after submission.';
    dlg.returnValue = '';
    dlg.showModal();
  });
  dlg.addEventListener('close', () => { if (dlg.returnValue === 'submit' && tick()) finish('manual'); });
  function begin(moveFocus) {
    switchTo('exam-active');
    if (!tick()) return;
    drawQuestion(moveFocus);
    clearInterval(interval);
    interval = window.setInterval(tick, 250);
  }
  for (const [id, mode] of [['exam-start','timed'], ['exam-untimed','untimed']]) $(id).addEventListener('click', () => { active = unused(mode); if (full) { active.seed = newSeed(); items = form(active.seed); } milestones = new Set(); paletteFilter = 'all'; save(); begin(true); });
  function finish(reason) {
    if (active?.phase !== 'active') return;
    active.phase = 'finished'; active.reason = reason; save(); clearInterval(interval);
    if (dlg.open) dlg.close();
    if (zoomDialog.open) zoomDialog.close();
    report(true);
  }
  function readSolutions(path) {
    if (solutions.has(path)) return Promise.resolve(solutions.get(path));
    if (!solutionPending.has(path)) solutionPending.set(path, fetch(path, { credentials: 'same-origin' }).then(r => {
      if (!r.ok) throw new Error(String(r.status)); return r.text();
    }).then(raw => {
      const doc = new DOMParser().parseFromString(raw, 'text/html');
      if (!doc.querySelector('.hx-qsolution')) throw new Error('No solutions');
      solutions.set(path, doc); return doc;
    }).finally(() => { solutionPending.delete(path); }));
    return solutionPending.get(path);
  }
  function makeWorked(body, item) {
    const id = item.worked || `q-${item.id.replace('.', '-')}`;
    const path = item.worked ? 'heat-exam-worked.html' : bank;
    body.append(make('h3', 'Worked solution (Arabic)', 'hx-exam-worked-label'));
    const w = make('div'); w.lang = 'ar'; w.dir = 'rtl'; body.append(w);
    const backup = make('div', undefined, 'hx-jumps'); backup.append(link('افتح الحل مباشرةً', `${path}#${id}`)); body.append(backup); backup.lang = 'ar'; backup.dir = 'rtl';
    let running = false, resolved = false;
    function load() {
      if (running || resolved) return;
      running = true; w.textContent = 'جارٍ تحميل الحل…';
      readSolutions(path).then(doc => {
        const original = doc.getElementById(id)?.querySelector('.hx-qsolution');
        if (!original) throw new Error('No worked solution for this question');
        const clone = document.importNode(original, true);
        for (const e of clone.querySelectorAll('script, iframe, object, embed, audio, video, img, form, button, input, style, link')) e.remove();
        for (const e of [clone, ...clone.querySelectorAll('*')]) for (const a of [...e.attributes]) {
          if (/^(on|id$|src|href$|style$|form)/i.test(a.name)) e.removeAttribute(a.name);
        }
        w.replaceChildren(clone); resolved = true;
      }).catch(() => {
        const retry = make('button', 'أعد تحميل الحل', 'hx-soft'); retry.type = 'button'; retry.addEventListener('click', load);
        w.replaceChildren(make('p', 'تعذّر تحميل الحل هنا. رابط بنك الأسئلة متاح أدناه.'), retry);
      }).finally(() => { running = false; });
    }
    return load;
  }
  function report(moveFocus) {
    switchTo('exam-results');
    const good = items.reduce((n,x,i) => n + (active.answers[i] === x.key ? 1 : 0), 0);
    const outcome = $('exam-results'), all = make('div', undefined, 'hx-quiz');
    const h = make('h2', active.reason === 'timeout' ? 'Time is up' : 'Attempt submitted'); h.id = 'exam-result-title'; h.tabIndex = -1;
    const skipped = N - answered(), wrong = answered() - good;
    all.append(h, make('p', `${good} / ${N} correct (${Math.round(100 * good / N)}%)`, 'hx-exam-score'), make('p', `${wrong} incorrect · ${skipped} unanswered`));
    if (active.reason === 'timeout') all.append(make('p', 'Your saved answers were submitted automatically when the time expired.'));
    const nav = make('div', undefined, 'hx-jumps'), retry = make('button', 'New attempt', 'hx-soft hx-assessment-primary'); retry.type = 'button';
    retry.addEventListener('click', () => { active = undefined; try { sessionStorage.removeItem(record); } catch (_) {} switchTo('exam-intro'); focus($('intro-title')); });
    $('intro-title').tabIndex = -1;
    nav.append(retry, link('Back to lecture', lectureLink), link('Arabic worked bank', bankLink)); all.append(nav);
    const review = make('section', undefined, 'hx-exam-review');
    review.append(make('h2', 'Review your answers'), make('p', 'Open a question to see your answer, the correct choice and the Arabic worked solution.'));
    const rf = make('div', undefined, 'hx-jumps hx-exam-review-filters');
    let reviewFilter = active.reviewFilter || 'all';
    const cards = []; const reviewButtons = [];
    const showFilter = () => {
      for (const [state,node] of cards) node.hidden = reviewFilter === 'unanswered' ? state !== 'Unanswered' : reviewFilter === 'missed' ? state === 'Correct' : false;
      for (const bt of reviewButtons) bt.setAttribute('aria-pressed', bt.dataset.value === reviewFilter);
      noResults.hidden = cards.some(([,node]) => !node.hidden);
      noResults.textContent = reviewFilter === 'unanswered' ? 'No unanswered items.' : 'No missed items.';
    };
    for (const [val,lab] of [['all','All questions'],['missed','Missed'],['unanswered','Unanswered']]) {
      const bt=make('button',lab,'hx-soft');bt.type='button';bt.dataset.value=val;rf.append(bt);reviewButtons.push(bt);
      bt.addEventListener('click', () => { reviewFilter=val; active.reviewFilter=val; active.reviewY=window.scrollY; save(); showFilter(); });
    }
    const noResults=make('p',undefined,'hx-micro'); review.append(rf,noResults);
    for (const [i, item] of items.entries()) {
      const answer = active.answers[i], state = answer === null ? 'Unanswered' : (answer === item.key ? 'Correct' : 'Incorrect');
      const details = make('details', undefined, 'hx-block');
      const head = make('summary'); head.append(make('span', `Question ${i + 1}`), make('span', state, `hx-tag ${state === 'Correct' ? 'hx-good' : state === 'Incorrect' ? 'hx-bad' : ''}`));
      const b = make('div'); b.append(notation('p', item.stem, 'hx-exam-stem')); addSupport(b, item);
      const choices = make('ol'); choices.type = 'A';
      item.opts.forEach((s,j) => choices.append(notation('li', s + (j === item.key ? ' (Correct)' : '') + (j === answer ? ' (Your answer)' : ''), j === item.key ? 'hx-good' : j === answer ? 'hx-bad' : '')));
      b.append(choices);
      b.append(notation('p', answer === null ? 'Your answer: unanswered.' : `Your answer: ${ABC[answer]}. ${item.opts[answer]}`, 'hx-exam-review-choice'));
      b.append(notation('p', `Correct choice: ${ABC[item.key]}. ${item.opts[item.key]}`, 'hx-exam-review-choice'));
      const showWorked = makeWorked(b, item);
      details.open = active.opened.includes(i);
      details.addEventListener('toggle', () => {
        if (details.open) { showWorked(); if (!active.opened.includes(i)) active.opened.push(i); }
        else active.opened = active.opened.filter(j => j !== i);
        save();
      });
      details.append(head, b); cards.push([state,details]); review.append(details);
    }
    outcome.replaceChildren(all, review); showFilter();
    if (moveFocus) focus(h);
    else if (active.reviewY) { const y=active.reviewY; setTimeout(() => window.scrollTo(0,y), 200); } 
  }
  window.addEventListener('scroll', () => { if (active?.phase === 'finished') { active.reviewY = window.scrollY; save(); } }, {passive:true});
  document.addEventListener('visibilitychange', () => { if (!document.hidden && active?.phase === 'active') tick(); });
  window.addEventListener('pageshow', () => { if (active?.phase === 'active') tick(); });
  if (active?.phase === 'active') begin(false);
  if (active?.phase === 'finished') report(false);
})();
