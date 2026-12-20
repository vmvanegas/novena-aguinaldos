import './styles.css';
import pesebreSvg from './art/hero-pesebre.svg?raw';
import { DAYS, GOZOS, MORE_SONGS, ORDER, PRAYERS, SONGS, SOURCE, STEPS } from './data.js';

/* ==========================================================================
   Utilidades
   ========================================================================== */

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const icon = (name) =>
  `<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

const pad = (num) => String(num).padStart(2, '0');

const normalize = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const scrollBehavior = () => (reduceMotion ? 'auto' : 'smooth');

const scrollToEl = (el, block = 'start') => {
  if (!el) return;
  el.scrollIntoView({ behavior: scrollBehavior(), block });
};

const toastEl = $('#toast');
let toastTimer = 0;
function toast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
}

/* ==========================================================================
   Estado y persistencia
   ========================================================================== */

const STORAGE_KEY = 'novena-aguinaldos:v1';
const STEP_IDS = STEPS.map((step) => step.id);
const TOTAL_STEPS = STEPS.length;

const defaultState = () => ({ completed: {}, lastDay: null, fontScale: 1, current: {} });

function loadState() {
  const base = defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return base;

    if (parsed.completed && typeof parsed.completed === 'object') {
      for (const [day, ids] of Object.entries(parsed.completed)) {
        const dayNum = Number(day);
        if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > DAYS.length) continue;
        if (!Array.isArray(ids)) continue;
        const clean = [...new Set(ids.filter((id) => STEP_IDS.includes(id)))];
        if (clean.length) base.completed[dayNum] = clean;
      }
    }
    if (parsed.current && typeof parsed.current === 'object') {
      for (const [day, id] of Object.entries(parsed.current)) {
        const dayNum = Number(day);
        if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > DAYS.length) continue;
        if (STEP_IDS.includes(id)) base.current[dayNum] = id;
      }
    }
    const lastDay = Number(parsed.lastDay);
    base.lastDay = Number.isInteger(lastDay) && lastDay >= 1 && lastDay <= DAYS.length ? lastDay : null;
    const scale = Number(parsed.fontScale);
    base.fontScale = Number.isFinite(scale) ? clamp(scale, 0.85, 1.45) : 1;
  } catch {
    /* localStorage no disponible o datos corruptos: se usa el estado inicial */
  }
  return base;
}

const state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* modo privado / cuota llena: la app sigue funcionando en memoria */
  }
}

function completedFor(day) {
  return state.completed[day] || [];
}

function isNightComplete(day) {
  return completedFor(day).length >= TOTAL_STEPS;
}

/* ==========================================================================
   Fecha de hoy (temporada de novena: 16 a 24 de diciembre)
   ========================================================================== */

const today = new Date();
const isSeason = today.getMonth() === 11 && today.getDate() >= 16 && today.getDate() <= 24;
const todayDay = isSeason ? today.getDate() - 15 : null;

function initToday() {
  if (!isSeason) return;
  const day = DAYS[todayDay - 1];

  const chip = $('#todayChip');
  if (chip) {
    chip.innerHTML = `${icon('calendar')} Hoy es el día ${day.day} · ${day.longDate}`;
    chip.hidden = false;
  }

  const topToday = $('#topToday');
  if (topToday) {
    topToday.textContent = `Día ${day.day} de 9`;
    topToday.hidden = false;
  }
}

/* ==========================================================================
   Portada: ilustración y enlaces
   ========================================================================== */

function initHero() {
  const art = $('#heroArt');
  if (art) {
    art.innerHTML = pesebreSvg;
    const svg = art.querySelector('svg');
    if (svg) {
      svg.removeAttribute('role');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
    }
  }

  const startBtn = $('#heroStart');
  if (startBtn) {
    startBtn.addEventListener('click', (event) => {
      event.preventDefault();
      if (isSeason) selectDay(todayDay, { scroll: false });
      goToStep('cruz', { scrollToGuide: true });
    });
  }

  const topToday = $('#topToday');
  if (topToday) {
    topToday.addEventListener('click', () => {
      if (isSeason) selectDay(todayDay);
    });
  }
}

/* ==========================================================================
   El orden (tarjetas que llevan a cada paso)
   ========================================================================== */

function renderOrder() {
  const list = $('#orderList');
  if (!list) return;

  list.innerHTML = ORDER.map((item, index) => {
    const highlight = item.highlight ? ' order-card--highlight' : '';
    return `
      <li class="reveal" style="--delay:${index * 55}ms">
        <a class="order-card${highlight}" href="#novena" data-go-step="${item.step}" style="height:100%">
          <span class="order-card__top">
            <span class="order-card__num" aria-hidden="true">${pad(index + 1)}</span>
            <span class="order-card__badge">${item.badge}</span>
          </span>
          <span class="order-card__title">${item.title}</span>
          <span class="order-card__text">${item.text}</span>
          <span class="order-card__go">Ver paso ${icon('arrow-right')}</span>
        </a>
      </li>`;
  }).join('');

  list.addEventListener('click', (event) => {
    const card = event.target.closest('[data-go-step]');
    if (!card) return;
    event.preventDefault();
    goToStep(card.dataset.goStep);
  });
}

/* ==========================================================================
   Guía paso a paso
   ========================================================================== */

const guideEl = $('#novena');
const stepsEl = $('#steps');
const dayScroller = $('#dayScroller');
const dayCurrentEl = $('#dayCurrent');
const progressRing = $('#progressRing');
const progressPctEl = $('#progressPct');
const progressTitleEl = $('#progressTitle');
const progressSubEl = $('#progressSub');
const resetNightBtn = $('#resetNight');

let activeDay = isSeason ? todayDay : state.lastDay || 1;
let wizardMode = 'step';
let currentStepId = state.current[activeDay] || firstIncompleteStep(activeDay);

function firstIncompleteStep(day) {
  const done = completedFor(day);
  return (STEPS.find((step) => !done.includes(step.id)) || STEPS[0]).id;
}

/* ---------- Selector de día ---------- */

function renderDayPicker() {
  if (!dayScroller) return;
  dayScroller.innerHTML = DAYS.map(
    (day) => `
      <button class="day-btn" type="button" data-day="${day.day}" aria-pressed="false"
        aria-label="Día ${day.day}, ${day.longDate}">
        <span class="day-btn__num">${day.day}</span>
        <span class="day-btn__date">${day.date}</span>
      </button>`,
  ).join('');
}

function syncDayButtons() {
  if (!dayScroller) return;
  const buttons = $$('.day-btn', dayScroller);
  buttons.forEach((btn) => {
    const day = Number(btn.dataset.day);
    const active = day === activeDay;
    btn.classList.toggle('is-active', active);
    btn.classList.toggle('is-complete', isNightComplete(day));
    btn.setAttribute('aria-pressed', String(active));
  });

  const day = DAYS[activeDay - 1];
  if (dayCurrentEl) dayCurrentEl.textContent = `Día ${day.day} de 9 · ${day.longDate}`;
}

function scrollActiveDayIntoView({ smooth = true } = {}) {
  const activeBtn = dayScroller?.querySelector('.day-btn.is-active');
  if (!activeBtn) return;
  // Solo se desplaza el carrusel horizontal; nunca la página.
  const scrollerRect = dayScroller.getBoundingClientRect();
  const btnRect = activeBtn.getBoundingClientRect();
  const target = dayScroller.scrollLeft + (btnRect.left - scrollerRect.left) - (scrollerRect.width - btnRect.width) / 2;
  dayScroller.scrollTo({
    left: Math.max(0, target),
    behavior: smooth && !reduceMotion ? 'smooth' : 'auto',
  });
}

function selectDay(dayNumber, { scroll = true } = {}) {
  const next = clamp(Number(dayNumber) || 1, 1, DAYS.length);
  activeDay = next;
  state.lastDay = activeDay;
  currentStepId = state.current[activeDay] || firstIncompleteStep(activeDay);
  saveState();
  syncDayButtons();
  renderSteps();
  updateProgress();
  if (scroll) scrollActiveDayIntoView();
}

/* ---------- Contenido de cada paso ---------- */

function prayerTexts(paragraphs) {
  return paragraphs.map((paragraph) => `<p class="prayer-text">${paragraph}</p>`).join('');
}

function auxBlock({ summary, prayers = [], note = '' }) {
  const body = prayers
    .map(
      (prayer) => `
        <div class="aux-prayer">
          <strong>${prayer.title}</strong>
          <p>${prayer.text}</p>
        </div>`,
    )
    .join('');
  return `
    <details class="aux">
      <summary>${summary}</summary>
      <div class="aux__body">
        ${body}
        ${note ? `<p class="aux-note">${note}</p>` : ''}
      </div>
    </details>`;
}

function rubric(count, text) {
  return `<p class="rubric"><span class="rubric__count" aria-hidden="true">${count}</span><span>${text}</span></p>`;
}

function considerationContent() {
  const day = DAYS[activeDay - 1];
  const picker = DAYS.map(
    (item) => `
      <button class="day-pick" type="button" data-pick-day="${item.day}"
        aria-pressed="${item.day === activeDay}" aria-label="Día ${item.day}, ${item.longDate}">${item.day}</button>`,
  ).join('');

  return `
    <article class="day-article">
      <span class="day-article__date">Día ${day.day} de 9 · ${day.longDate}</span>
      <h4 class="day-article__title">${day.title}</h4>
      ${day.paragraphs.map((paragraph) => `<p class="day-article__text">${paragraph}</p>`).join('')}
    </article>
    <div class="day-inline" role="group" aria-label="Cambiar de día">
      <span class="day-inline__label">Cambiar de día</span>
      <div class="day-inline__buttons">${picker}</div>
    </div>`;
}

function gozosContent() {
  const stanzas = GOZOS.stanzas
    .map(
      (lines, index) => `
        <div class="gozo-mini__item">
          <span class="gozo-mini__num" aria-hidden="true">${pad(index + 1)}</span>
          <p class="gozo-mini__lines">${lines.join('<br>')}</p>
          <p class="gozo-mini__chorus">${GOZOS.chorus}</p>
        </div>`,
    )
    .join('');

  return `
    <p class="gozo-mini__lines"><strong>Aspiración:</strong> ${GOZOS.aspiration.join(' ')}</p>
    <div class="gozo-mini">${stanzas}</div>
    <div class="chips">
      <a class="chip-btn" href="#gozos">${icon('music')} Abrir los gozos en grande</a>
    </div>`;
}

function villancicosContent() {
  const chips = SONGS.map(
    (song) =>
      `<button class="chip-btn" type="button" data-song-open="${song.id}" aria-haspopup="dialog">${icon('music')} ${song.title}</button>`,
  ).join('');

  return `
    <p class="prayer-text">La oración ha terminado. Es momento de cantar: elige un villancico y compártelo con quienes te acompañan. Si están en familia, pueden turnarse para empezar cada canción.</p>
    <div class="chips">${chips}</div>
    <p class="aux-note">Los cuatro primeros villancicos son los de la Novena Colanta 2023; «Los peces en el río» y «Campana sobre campana» son clásicos de diciembre.</p>`;
}

function stepContent(id) {
  switch (id) {
    case 'cruz':
      return `
        ${prayerTexts([PRAYERS.senal.text])}
        ${auxBlock({
          summary: 'Oración opcional: acto de contrición',
          prayers: [{ title: PRAYERS.contricion.title, text: PRAYERS.contricion.text }],
          note: 'Complemento tradicional que no aparece en el folleto de Colanta; puedes rezarlo antes de la oración diaria.',
        })}`;
    case 'diaria':
      return `
        ${prayerTexts(PRAYERS.diaria.paragraphs)}
        ${rubric('×3', 'Se reza tres veces el Gloria al Padre.')}
        ${auxBlock({ summary: 'Ver el Gloria al Padre', prayers: [PRAYERS.gloria] })}`;
    case 'consideracion':
      return considerationContent();
    case 'virgen':
      return `
        ${prayerTexts([PRAYERS.virgen.text])}
        ${rubric('×3', 'Se reza tres veces el Ave María.')}
        ${auxBlock({
          summary: 'Ver el Ave María',
          prayers: [PRAYERS.aveMaria],
          note: 'Esta edición indica tres Avemarías; en algunas versiones se rezan nueve.',
        })}`;
    case 'jose':
      return `
        ${prayerTexts([PRAYERS.jose.text])}
        ${rubric('1', 'Se reza el Padre Nuestro, el Ave María y un Gloria al Padre.')}
        ${auxBlock({
          summary: 'Ver las tres oraciones',
          prayers: [PRAYERS.padreNuestro, PRAYERS.aveMaria, PRAYERS.gloria],
        })}`;
    case 'gozos':
      return gozosContent();
    case 'nino':
      return `
        ${prayerTexts([PRAYERS.nino.text])}
        ${rubric('×3', 'Se reza tres veces el Gloria al Padre.')}
        ${auxBlock({
          summary: 'Ver el Gloria al Padre',
          prayers: [PRAYERS.gloria],
          note: 'El folleto no imprime esta nota; rezar tres Glorias al terminar es costumbre tradicional.',
        })}`;
    case 'villancicos':
      return villancicosContent();
    default:
      return '';
  }
}

/* ---------- Render del asistente de pasos ---------- */

function stepArticle(step, index) {
  const done = completedFor(activeDay).includes(step.id);
  const isCurrent = step.id === currentStepId;

  return `
    <article class="step${isCurrent ? ' is-current' : ''}${done ? ' is-done' : ''}"
      data-step="${step.id}" id="paso-${step.id}">
      <header class="step__head">
        <span class="step__num" aria-hidden="true">${pad(index + 1)}</span>
        <span class="step__titles">
          <span class="step__kind">${step.kind}</span>
          <h3 class="step__title" tabindex="-1" data-step-title>${step.title}</h3>
          <span class="step__hint">${step.hint}</span>
        </span>
        <button class="step__done" type="button" aria-pressed="${done}"
          aria-label="${done ? 'Desmarcar' : 'Marcar'} «${step.title}» como completado"
          title="${done ? 'Completado: toca para desmarcar' : 'Marcar como completado'}">
          ${icon('check')}
        </button>
      </header>
      <div class="step__body">
        ${stepContent(step.id)}
      </div>
    </article>`;
}

function renderSteps() {
  if (!stepsEl) return;
  const done = completedFor(activeDay);
  const index = Math.max(0, STEP_IDS.indexOf(currentStepId));
  const isAll = wizardMode === 'all';
  const isLast = index === TOTAL_STEPS - 1;

  const dots = STEPS.map((step, i) => {
    const dotDone = done.includes(step.id);
    const isCurrent = step.id === currentStepId;
    return `<button class="wizard__dot${dotDone ? ' is-done' : ''}" type="button"
      data-wizard-dot="${step.id}" aria-label="Paso ${i + 1}: ${step.title}"
      ${isCurrent ? 'aria-current="step"' : ''}>${i + 1}</button>`;
  }).join('');

  const stage = isAll
    ? STEPS.map((step, i) => stepArticle(step, i)).join('')
    : stepArticle(STEPS[index], index);

  stepsEl.innerHTML = `
    <div class="wizard" data-mode="${isAll ? 'all' : 'step'}">
      <div class="wizard__toolbar">
        <span class="wizard__count">Paso <strong>${index + 1}</strong> de ${TOTAL_STEPS}</span>
        <button class="wizard__mode" type="button" data-wizard-mode aria-pressed="${isAll}">
          ${icon(isAll ? 'list' : 'book')}<span>${isAll ? 'Volver al paso a paso' : 'Ver toda la noche'}</span>
        </button>
      </div>

      <div class="wizard__dots" role="group" aria-label="Ir a un paso">${dots}</div>

      <div class="wizard__stage${isAll ? ' wizard__stage--all' : ''}" id="wizardStage">
        ${stage}
      </div>

      ${isAll
        ? `<div class="wizard__end">
            <button class="wizard__btn wizard__btn--ghost" type="button" data-wizard-mode>
              ${icon('arrow-up')}<span>Volver al paso a paso</span>
            </button>
          </div>`
        : `<div class="wizard__nav">
            <button class="wizard__btn wizard__btn--ghost" type="button" data-wizard-prev
              aria-label="Paso anterior" ${index === 0 ? 'disabled' : ''}>
              ${icon('arrow-left')}<span>Anterior</span>
            </button>
            <span class="wizard__nav-mid" aria-hidden="true">${index + 1}<i>/${TOTAL_STEPS}</i></span>
            <button class="wizard__btn wizard__btn--primary" type="button" data-wizard-next
              title="${isLast ? 'Completar la noche' : 'Marcar este paso y avanzar'}">
              <span>${isLast ? 'Terminar' : 'Siguiente'}</span>${icon('arrow-right')}
            </button>
          </div>`}
    </div>`;
}

function focusStepTitle(stepId) {
  const title = stepsEl?.querySelector(`.step[data-step="${stepId}"] [data-step-title]`);
  if (title) title.focus({ preventScroll: true });
}

function updateWizardChrome() {
  const wizard = stepsEl?.querySelector('.wizard');
  if (!wizard) return;

  const done = completedFor(activeDay);
  const index = Math.max(0, STEP_IDS.indexOf(currentStepId));

  const count = wizard.querySelector('.wizard__count strong');
  if (count) count.textContent = String(index + 1);

  wizard.querySelectorAll('[data-wizard-dot]').forEach((dot) => {
    const id = dot.dataset.wizardDot;
    dot.classList.toggle('is-done', done.includes(id));
    if (id === currentStepId) dot.setAttribute('aria-current', 'step');
    else dot.removeAttribute('aria-current');
  });

  wizard.querySelectorAll('.step').forEach((stepEl) => {
    stepEl.classList.toggle('is-current', stepEl.dataset.step === currentStepId);
  });

  const prev = wizard.querySelector('[data-wizard-prev]');
  if (prev) prev.disabled = index === 0;

  const nextLabel = wizard.querySelector('[data-wizard-next] span');
  if (nextLabel) nextLabel.textContent = index === TOTAL_STEPS - 1 ? 'Terminar' : 'Siguiente';
}

function setCurrentStep(stepId, { focus = true, scroll = true } = {}) {
  if (!STEP_IDS.includes(stepId)) return;
  currentStepId = stepId;
  state.current[activeDay] = stepId;
  saveState();

  if (wizardMode === 'all') {
    updateWizardChrome();
    const target = stepsEl?.querySelector(`#paso-${stepId}`);
    if (target && scroll) scrollToEl(target, 'start');
    if (focus) focusStepTitle(stepId);
    return;
  }

  renderSteps();
  window.requestAnimationFrame(() => {
    const stage = $('#wizardStage');
    stage?.classList.add('is-swapping');
    if (scroll) scrollToEl(stage, 'start');
    if (focus) focusStepTitle(stepId);
  });
}

function setWizardMode(mode) {
  wizardMode = mode;
  renderSteps();
  window.requestAnimationFrame(() => {
    if (mode === 'all') {
      const target = stepsEl?.querySelector(`#paso-${currentStepId}`) || $('#wizardStage');
      scrollToEl(target, 'start');
      return;
    }
    const stage = $('#wizardStage');
    stage?.classList.add('is-swapping');
    scrollToEl(stage, 'start');
    focusStepTitle(currentStepId);
  });
}

function goToStep(stepId, { focus = true } = {}) {
  if (!STEP_IDS.includes(stepId)) return;
  wizardMode = 'step';
  setCurrentStep(stepId, { focus });
}

/* ---------- Progreso ---------- */

function updateProgress() {
  const done = completedFor(activeDay);
  const count = done.length;
  const pct = Math.round((count / TOTAL_STEPS) * 100);

  if (progressRing) progressRing.style.setProperty('--progress', String(pct));
  if (progressPctEl) progressPctEl.textContent = `${pct}%`;

  if (progressTitleEl) progressTitleEl.textContent = `${count} de ${TOTAL_STEPS} pasos`;

  if (progressSubEl) {
    if (count === 0) {
      progressSubEl.textContent = 'Empieza por la señal de la cruz.';
    } else if (count >= TOTAL_STEPS) {
      progressSubEl.textContent = '¡Noche completada! Puedes repetirla cuando quieras.';
    } else {
      const next = STEPS.find((step) => !done.includes(step.id));
      progressSubEl.textContent = next ? `Sigue con: ${next.title}.` : '';
    }
  }

  if (resetNightBtn) resetNightBtn.hidden = count === 0;
  syncDayButtons();
}

/* ---------- Marcar pasos ---------- */

function updateDoneButton(stepEl, stepId, done) {
  const btn = $('.step__done', stepEl);
  if (!btn) return;
  const step = STEPS.find((item) => item.id === stepId);
  btn.setAttribute('aria-pressed', String(done));
  btn.setAttribute('aria-label', `${done ? 'Desmarcar' : 'Marcar'} «${step?.title || ''}» como completado`);
  btn.title = done ? 'Completado: toca para desmarcar' : 'Marcar como completado';
}

function toggleDone(stepId) {
  const stepEl = stepsEl?.querySelector(`.step[data-step="${stepId}"]`);
  if (!stepEl) return;

  const done = completedFor(activeDay);
  const wasDone = done.includes(stepId);
  const next = wasDone ? done.filter((id) => id !== stepId) : [...done, stepId];

  if (next.length) state.completed[activeDay] = next;
  else delete state.completed[activeDay];
  saveState();

  stepEl.classList.toggle('is-done', !wasDone);
  updateDoneButton(stepEl, stepId, !wasDone);
  updateWizardChrome();
  updateProgress();

  if (wasDone) {
    toast('Paso desmarcado');
    return;
  }

  const step = STEPS.find((item) => item.id === stepId);

  if (isNightComplete(activeDay)) {
    window.setTimeout(() => celebrateNight(activeDay), 220);
    return;
  }

  toast(`«${step?.title || 'Paso'}» completado`);
}

function markCurrentDone() {
  const done = completedFor(activeDay);
  if (!done.includes(currentStepId)) toggleDone(currentStepId);
}

function goNext() {
  const index = STEP_IDS.indexOf(currentStepId);
  markCurrentDone();

  if (index < TOTAL_STEPS - 1) {
    setCurrentStep(STEP_IDS[index + 1]);
    return;
  }

  if (!isNightComplete(activeDay)) {
    const missing = TOTAL_STEPS - completedFor(activeDay).length;
    toast(`Faltan ${missing} ${missing === 1 ? 'paso' : 'pasos'} por completar.`);
  }
}

function goPrev() {
  const index = STEP_IDS.indexOf(currentStepId);
  if (index > 0) setCurrentStep(STEP_IDS[index - 1]);
}

function onStepsClick(event) {
  if (!stepsEl) return;

  const prevBtn = event.target.closest('[data-wizard-prev]');
  if (prevBtn) {
    goPrev();
    return;
  }

  const nextBtn = event.target.closest('[data-wizard-next]');
  if (nextBtn) {
    goNext();
    return;
  }

  const dotBtn = event.target.closest('[data-wizard-dot]');
  if (dotBtn) {
    setCurrentStep(dotBtn.dataset.wizardDot);
    return;
  }

  const modeBtn = event.target.closest('[data-wizard-mode]');
  if (modeBtn) {
    setWizardMode(wizardMode === 'all' ? 'step' : 'all');
    return;
  }

  const doneBtn = event.target.closest('.step__done');
  if (doneBtn) {
    const stepEl = doneBtn.closest('.step');
    if (stepEl) toggleDone(stepEl.dataset.step);
    return;
  }

  const pickDayBtn = event.target.closest('[data-pick-day]');
  if (pickDayBtn) {
    selectDay(Number(pickDayBtn.dataset.pickDay), { scroll: false });
    setCurrentStep('consideracion');
  }
}

function initWizardGestures() {
  if (!stepsEl) return;
  let start = null;

  stepsEl.addEventListener(
    'touchstart',
    (event) => {
      if (wizardMode !== 'step' || event.touches.length !== 1) {
        start = null;
        return;
      }
      const touch = event.touches[0];
      start = { x: touch.clientX, y: touch.clientY };
    },
    { passive: true },
  );

  stepsEl.addEventListener(
    'touchend',
    (event) => {
      if (!start || wizardMode !== 'step') {
        start = null;
        return;
      }
      const origin = start;
      start = null;

      if (event.target.closest('details, button, a, input, textarea, select, .day-inline__buttons')) return;

      const touch = event.changedTouches[0];
      const dx = touch.clientX - origin.x;
      const dy = touch.clientY - origin.y;

      if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (dx < 0) goNext();
      else goPrev();
    },
    { passive: true },
  );

  stepsEl.addEventListener('keydown', (event) => {
    if (wizardMode !== 'step') return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    if (document.querySelector('dialog[open]')) return;
    event.preventDefault();
    if (event.key === 'ArrowRight') goNext();
    else goPrev();
  });
}

function initGuide() {
  renderDayPicker();
  renderSteps();
  syncDayButtons();
  updateProgress();
  window.requestAnimationFrame(() => scrollActiveDayIntoView({ smooth: false }));
  window.addEventListener('load', () => scrollActiveDayIntoView({ smooth: false }), { once: true });

  if (dayScroller) {
    dayScroller.addEventListener('click', (event) => {
      const btn = event.target.closest('.day-btn');
      if (!btn) return;
      selectDay(Number(btn.dataset.day));
    });
  }

  if (stepsEl) {
    stepsEl.addEventListener('click', onStepsClick);
    initWizardGestures();
  }

  if (resetNightBtn) {
    resetNightBtn.addEventListener('click', () => {
      delete state.completed[activeDay];
      delete state.current[activeDay];
      currentStepId = STEP_IDS[0];
      saveState();
      renderSteps();
      updateProgress();
      toast('Progreso de esta noche reiniciado');
      window.requestAnimationFrame(() => focusStepTitle('cruz'));
    });
  }
}

/* ==========================================================================
   Gozos
   ========================================================================== */

function renderGozos() {
  const grid = $('#gozosGrid');
  if (!grid) return;

  grid.innerHTML = GOZOS.stanzas
    .map(
      (lines, index) => `
        <article class="gozo-card reveal" style="--delay:${Math.min(index * 45, 360)}ms">
          <div class="gozo-card__top">
            <span class="gozo-card__num" aria-hidden="true">${pad(index + 1)}</span>
            <span class="gozo-card__tag">Estrofa ${index + 1} de ${GOZOS.stanzas.length}</span>
          </div>
          <p class="gozo-card__lines">${lines.join('<br>')}</p>
          <p class="gozo-card__chorus">${icon('music')}<span>${GOZOS.chorus}</span></p>
        </article>`,
    )
    .join('');

  const rezarBtn = $('#gozosRezarBtn');
  if (rezarBtn) rezarBtn.addEventListener('click', () => goToStep('gozos'));
}

/* ==========================================================================
   Villancicos: tarjetas, búsqueda y letra en grande
   ========================================================================== */

const songsGrid = $('#songsGrid');
const songSearch = $('#songSearch');
const songsCount = $('#songsCount');
const songsEmpty = $('#songsEmpty');

function songSearchText(song) {
  const blocks = song.blocks.flatMap((block) => [block.label, ...block.lines]).join(' ');
  return normalize([song.title, song.meta, song.origin, song.excerpt, blocks].join(' '));
}

function renderSongs() {
  if (!songsGrid) return;

  songsGrid.innerHTML = SONGS.map(
    (song) => `
      <article class="song-card" data-song="${song.id}" data-cover="${song.cover}">
        <button class="song-card__btn" type="button" data-song-open="${song.id}" aria-haspopup="dialog"
          aria-label="Ver la letra de ${song.title}">
          <span class="song-card__cover" data-cover="${song.cover}">
            <span class="song-card__icon">${icon(song.icon)}</span>
            <span class="song-card__num" aria-hidden="true">${song.number}</span>
          </span>
          <span class="song-card__body">
            <span class="song-card__meta">${song.meta}</span>
            <span class="song-card__title">${song.title}</span>
            <span class="song-card__excerpt">${song.excerpt}</span>
            <span class="song-card__cta">Ver letra ${icon('arrow-right')}</span>
          </span>
        </button>
      </article>`,
  ).join('');

  songsGrid.classList.add('is-ready');
  updateSongsCount(SONGS.length);
}

function updateSongsCount(visible) {
  if (!songsCount) return;
  songsCount.textContent = visible === SONGS.length ? `${SONGS.length} villancicos` : `Mostrando ${visible} de ${SONGS.length}`;
}

function applySongFilter() {
  if (!songsGrid) return;
  const query = normalize(songSearch?.value.trim() || '');
  let visible = 0;

  SONGS.forEach((song) => {
    const card = songsGrid.querySelector(`.song-card[data-song="${song.id}"]`);
    if (!card) return;
    const match = !query || songSearchText(song).includes(query);
    card.classList.toggle('is-hidden', !match);
    if (match) visible += 1;
  });

  songsGrid.hidden = visible === 0;
  if (songsEmpty) songsEmpty.hidden = visible !== 0;
  updateSongsCount(visible);
}

function renderMoreSongs() {
  const track = $('#moreSongsTrack');
  if (!track) return;
  const group = `<div class="marquee__group">${MORE_SONGS.map(
    (name) => `<span class="marquee__item">${name}</span>`,
  ).join('')}</div>`;
  track.innerHTML = group + group.replace('class="marquee__group"', 'class="marquee__group" aria-hidden="true"');
}

function initSongs() {
  renderSongs();
  renderMoreSongs();

  if (songSearch) {
    songSearch.addEventListener('input', applySongFilter);
    songSearch.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && songSearch.value) {
        event.stopPropagation();
        songSearch.value = '';
        applySongFilter();
      }
    });
  }

  const clearBtn = $('#clearSearch');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (songSearch) {
        songSearch.value = '';
        applySongFilter();
        songSearch.focus();
      }
    });
  }
}

/* ---------- Diálogo de letra ---------- */

const songDialog = $('#songDialog');
const songDialogTitle = $('#songDialogTitle');
const songDialogMeta = $('#songDialogMeta');
const songDialogBody = $('#songDialogBody');
const songPosition = $('#songPosition');
const fontDownBtn = $('#fontDown');
const fontUpBtn = $('#fontUp');

let currentSongIndex = 0;
let lastSongTrigger = null;

function buildLyrics(song) {
  return song.blocks
    .map((block) => {
      const lines = block.lines
        .map((line, index) => {
          const bis = block.repeat && index === block.lines.length - 1 ? ' <em class="lyric-bis">(bis)</em>' : '';
          return `<p>${line}${bis}</p>`;
        })
        .join('');
      return `
        <section class="lyric-block${block.chorus ? ' is-chorus' : ''}" aria-label="${block.label}">
          <span class="lyric-block__label">${block.label}</span>
          <div class="lyric-block__lines">${lines}</div>
        </section>`;
    })
    .join('');
}

function applyFontScale() {
  if (!songDialogBody) return;
  songDialogBody.style.setProperty('--sheet-scale', String(state.fontScale));
  if (fontDownBtn) fontDownBtn.disabled = state.fontScale <= 0.85 + 0.001;
  if (fontUpBtn) fontUpBtn.disabled = state.fontScale >= 1.45 - 0.001;
}

function fillSongDialog(index) {
  const total = SONGS.length;
  currentSongIndex = ((index % total) + total) % total;
  const song = SONGS[currentSongIndex];

  if (songDialogTitle) songDialogTitle.textContent = song.title;
  if (songDialogMeta) songDialogMeta.textContent = `${song.meta} · ${song.origin}`;
  if (songDialogBody) {
    songDialogBody.innerHTML = buildLyrics(song);
    songDialogBody.scrollTop = 0;
  }
  if (songPosition) songPosition.textContent = `${currentSongIndex + 1} / ${total}`;
  applyFontScale();
}

function openSong(songId, trigger = null) {
  if (!songDialog) return;
  const index = SONGS.findIndex((song) => song.id === songId);
  if (index < 0) return;

  lastSongTrigger = trigger || document.activeElement;
  fillSongDialog(index);

  if (typeof songDialog.showModal === 'function') {
    if (!songDialog.open) songDialog.showModal();
    document.body.classList.add('is-locked');
  } else {
    songDialog.setAttribute('open', '');
  }

  window.requestAnimationFrame(() => {
    $('#songDialogClose')?.focus({ preventScroll: true });
  });
}

function closeSongDialog() {
  if (!songDialog || !songDialog.open) return;
  songDialog.close();
}

function initSongDialog() {
  if (!songDialog) return;

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-song-open]');
    if (!trigger) return;
    event.preventDefault();
    openSong(trigger.dataset.songOpen, trigger);
  });

  $('#songDialogClose')?.addEventListener('click', closeSongDialog);
  $('#songPrev')?.addEventListener('click', () => fillSongDialog(currentSongIndex - 1));
  $('#songNext')?.addEventListener('click', () => fillSongDialog(currentSongIndex + 1));

  fontDownBtn?.addEventListener('click', () => {
    state.fontScale = clamp(Math.round((state.fontScale - 0.1) * 100) / 100, 0.85, 1.45);
    saveState();
    applyFontScale();
  });
  fontUpBtn?.addEventListener('click', () => {
    state.fontScale = clamp(Math.round((state.fontScale + 0.1) * 100) / 100, 0.85, 1.45);
    saveState();
    applyFontScale();
  });

  songDialog.addEventListener('click', (event) => {
    if (event.target === songDialog) closeSongDialog();
  });

  songDialog.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('is-locked');
    if (lastSongTrigger && lastSongTrigger.isConnected) lastSongTrigger.focus({ preventScroll: true });
    lastSongTrigger = null;
  });

  songDialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') fillSongDialog(currentSongIndex - 1);
    if (event.key === 'ArrowRight') fillSongDialog(currentSongIndex + 1);
  });
}

/* ==========================================================================
   Celebración de noche completada
   ========================================================================== */

const celebrateDialog = $('#celebrateDialog');
const CONFETTI_COLORS = ['#e7b455', '#f3d38f', '#c4553a', '#64c9a0', '#f6a08d', '#fffbf3'];

function buildConfetti() {
  const layer = $('#celebrateConfetti');
  if (!layer) return;
  layer.innerHTML = '';

  for (let i = 0; i < 38; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    const size = 6 + Math.random() * 5;
    piece.style.left = `${4 + Math.random() * 92}%`;
    piece.style.width = `${size}px`;
    piece.style.height = `${size * (1.3 + Math.random() * 0.9)}px`;
    piece.style.background = color;
    piece.style.borderRadius = i % 3 === 0 ? '50%' : '2px';
    piece.style.setProperty('--drift', `${Math.round(-80 + Math.random() * 160)}px`);
    piece.style.setProperty('--spin', `${Math.round((Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 540))}deg`);
    piece.style.setProperty('--dur', `${(2.2 + Math.random() * 1.2).toFixed(2)}s`);
    piece.style.setProperty('--delay', `${(Math.random() * 0.45).toFixed(2)}s`);
    layer.appendChild(piece);
  }
}

function celebrateNight(dayNumber) {
  if (!celebrateDialog) return;
  const day = DAYS[dayNumber - 1];

  const eyebrow = $('#celebrateEyebrow');
  const title = $('#celebrateTitle');
  const text = $('#celebrateText');
  const progress = $('#celebrateProgress');
  const nextBtn = $('#celebrateNext');
  const secondaryBtn = $('#celebrateSecondary');

  if (eyebrow) eyebrow.textContent = `Noche completada · ${day.longDate}`;
  if (title) title.textContent = `¡Día ${day.day} completado!`;

  if (text) {
    if (day.day < DAYS.length) {
      const tomorrow = DAYS[day.day];
      text.textContent = `Has rezado la novena de hoy. Mañana, ${tomorrow.longDate}, te espera la consideración «${tomorrow.title}».`;
    } else {
      text.textContent = 'Has llegado a la noche del pesebre. Que el Niño Jesús nazca en tu casa y en tu corazón. ¡Feliz Navidad!';
    }
  }

  if (progress) {
    progress.innerHTML = DAYS.map((item) => {
      const classes = ['celebrate__dot'];
      if (isNightComplete(item.day)) classes.push('is-done');
      if (item.day === activeDay) classes.push('is-current');
      return `<span class="${classes.join(' ')}"></span>`;
    }).join('');
    progress.setAttribute('role', 'img');
    progress.setAttribute(
      'aria-label',
      `Noches completadas: ${DAYS.filter((item) => isNightComplete(item.day)).length} de ${DAYS.length}`,
    );
  }

  if (nextBtn) {
    nextBtn.innerHTML =
      day.day < DAYS.length
        ? `Siguiente noche · Día ${day.day + 1} ${icon('arrow-right')}`
        : `Ver los villancicos ${icon('arrow-right')}`;
  }

  if (secondaryBtn) secondaryBtn.textContent = 'Ver villancicos';

  buildConfetti();

  if (typeof celebrateDialog.showModal === 'function') {
    if (!celebrateDialog.open) celebrateDialog.showModal();
    document.body.classList.add('is-locked');
  } else {
    celebrateDialog.setAttribute('open', '');
  }
}

function closeCelebrate() {
  if (celebrateDialog?.open) celebrateDialog.close();
}

function initCelebrate() {
  if (!celebrateDialog) return;

  $('#celebrateClose')?.addEventListener('click', closeCelebrate);

  $('#celebrateNext')?.addEventListener('click', () => {
    const wasLast = activeDay >= DAYS.length;
    closeCelebrate();

    if (wasLast) {
      scrollToEl($('#villancicos'), 'start');
      return;
    }

    selectDay(activeDay + 1, { scroll: false });
    window.requestAnimationFrame(() => {
      const stage = $('#wizardStage');
      scrollToEl(stage || guideEl, 'start');
      focusStepTitle(currentStepId);
    });
  });

  $('#celebrateSecondary')?.addEventListener('click', () => {
    closeCelebrate();
    window.requestAnimationFrame(() => scrollToEl($('#villancicos'), 'start'));
  });

  celebrateDialog.addEventListener('click', (event) => {
    if (event.target === celebrateDialog) closeCelebrate();
  });

  celebrateDialog.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('is-locked');
    const fallback =
      dayScroller?.querySelector('.day-btn.is-active') || $('#guideTitle');
    if (fallback) {
      if (!fallback.hasAttribute('tabindex') && fallback === $('#guideTitle')) fallback.setAttribute('tabindex', '-1');
      fallback.focus({ preventScroll: true });
    }
  });
}

/* ==========================================================================
   Revelado al hacer scroll
   ========================================================================== */

let revealObserver = null;

function initReveals() {
  const items = $$('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window) || reduceMotion) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
  );

  items.forEach((item) => revealObserver.observe(item));
}

/* ==========================================================================
   Barra superior, progreso de lectura y navegación inferior
   ========================================================================== */

function initScrollUi() {
  const topbar = $('#topbar');
  const scrollBar = $('#scrollBar');
  const dockItems = $$('.dock__item');
  const spySections = ['inicio', 'novena', 'gozos', 'villancicos']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let ticking = false;

  const update = () => {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    if (topbar) topbar.classList.toggle('is-scrolled', scrollY > 24);

    if (scrollBar) {
      const pct = maxScroll > 0 ? clamp((scrollY / maxScroll) * 100, 0, 100) : 0;
      scrollBar.style.width = `${pct}%`;
    }

    const probe = scrollY + window.innerHeight * 0.38;
    let currentId = spySections[0]?.id;
    spySections.forEach((section) => {
      if (section.offsetTop <= probe) currentId = section.id;
    });

    if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      currentId = spySections[spySections.length - 1]?.id || currentId;
    }

    dockItems.forEach((item) => {
      const isActive = item.dataset.section === currentId;
      item.classList.toggle('is-active', isActive);
      if (isActive) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });
  };

  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  update();
}

/* ==========================================================================
   PWA: instalación, conexión y service worker
   ========================================================================== */

let deferredInstallPrompt = null;

function initPwa() {
  const installButtons = [$('#installBtn'), $('#installBtn2')].filter(Boolean);
  const offlinePill = $('#offlinePill');

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installButtons.forEach((btn) => {
      btn.hidden = false;
    });
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    installButtons.forEach((btn) => {
      btn.hidden = true;
    });
    toast('¡Aplicación instalada! Ya puedes abrirla sin conexión.');
  });

  installButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      try {
        await deferredInstallPrompt.userChoice;
      } catch {
        /* el usuario cerró el diálogo de instalación */
      }
      deferredInstallPrompt = null;
      installButtons.forEach((item) => {
        item.hidden = true;
      });
    });
  });

  const updateOnline = () => {
    if (offlinePill) offlinePill.hidden = navigator.onLine;
  };

  window.addEventListener('offline', () => {
    updateOnline();
    toast('Sin conexión: la novena sigue disponible.');
  });
  window.addEventListener('online', () => {
    updateOnline();
    toast('De nuevo en línea.');
  });
  updateOnline();

  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    window.addEventListener('load', () => {
      const swUrl = new URL('sw.js', document.baseURI).href;
      navigator.serviceWorker.register(swUrl, { scope: new URL('./', document.baseURI).href }).catch(() => {
        /* si el service worker falla, la web sigue funcionando en línea */
      });
    });
  }
}

/* ==========================================================================
   Pie de página y fuente
   ========================================================================== */

function initFooter() {
  const sourceLink = $('#sourceLink');
  if (sourceLink) sourceLink.href = SOURCE.url;

  const resetAll = $('#resetAll');
  if (resetAll) {
    resetAll.addEventListener('click', () => {
      state.completed = {};
      state.current = {};
      state.lastDay = null;
      currentStepId = STEP_IDS[0];
      saveState();
      renderSteps();
      updateProgress();
      toast('Progreso borrado en este dispositivo');
    });
  }
}

/* ==========================================================================
   Arranque
   ========================================================================== */

initToday();
initHero();
renderOrder();
initGuide();
renderGozos();
initSongs();
initSongDialog();
initCelebrate();
initFooter();
initReveals();
initScrollUi();
initPwa();
