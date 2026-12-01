(() => {
  const form = document.getElementById('surveyForm');
  const list = document.getElementById('questionList');
  const progressTrack = document.getElementById('progressTrack');
  const result = document.getElementById('result');
  const cards = Array.from(list.querySelectorAll('.question-card'));
  const sections = Array.from(list.querySelectorAll('.survey-section'));
  const sectionNames = sections.map(section => section.querySelector('h2')?.textContent || 'Random questions');
  const sectionForCard = new Map();

  sections.forEach((section, sectionIndex) => {
    section.querySelectorAll('.question-card').forEach(card => sectionForCard.set(card, sectionNames[sectionIndex]));
  });

  if (!cards.length) return;

  const originalSection = list.querySelector('.survey-section');
  const stage = document.createElement('section');
  stage.className = 'question-stage';
  stage.setAttribute('aria-live', 'polite');
  const sectionLabel = document.createElement('p');
  sectionLabel.className = 'slide-section-label';
  const counter = document.createElement('p');
  counter.className = 'slide-counter';
  const controls = document.createElement('nav');
  controls.className = 'slide-controls';
  controls.setAttribute('aria-label', 'Survey navigation');
  const backButton = document.createElement('button');
  backButton.type = 'button';
  backButton.className = 'nav-button back-button';
  backButton.textContent = '← Back';
  const nextButton = document.createElement('button');
  nextButton.type = 'button';
  nextButton.className = 'nav-button next-button';
  controls.append(backButton, nextButton);
  stage.append(sectionLabel, counter);
  list.replaceChildren(stage, controls);

  const overlay = document.createElement('div');
  overlay.className = 'loading-overlay';
  overlay.hidden = true;
  overlay.setAttribute('role', 'status');
  overlay.setAttribute('aria-live', 'assertive');
  overlay.innerHTML = '<div class="loading-box"><div class="loading-spinner" aria-hidden="true"></div><h2 class="loading-title">Loading questionable decisions…</h2><p class="loading-message"></p><button type="button" class="skip-loading">Skip the loading</button></div>';
  document.body.appendChild(overlay);

  const loadingTitle = overlay.querySelector('.loading-title');
  const loadingMessage = overlay.querySelector('.loading-message');
  let current = 0;
  let loadingTimer;
  const startedAt = Date.now();
  const loadingTitles = ['Buffering your questionable choices…', 'Asking a duck for directions…', 'Teaching the survey to count…', 'Consulting the council of spoons…', 'Searching for a less important question…'];
  const loadingMessages = ['Please remain emotionally available.', 'The tiny internet hamster is thinking.', 'This is definitely taking longer than it should.', 'A potato is checking your answer for vibes.', 'Your progress is safe. Probably.'];

    cards.forEach(card => card.querySelectorAll('input[type="radio"]').forEach(input => input.removeAttribute('required')));

  function answeredInputs() {
    return Array.from(form.querySelectorAll('input[type="radio"]:checked, input[type="range"][data-touched="true"]'));
  }

  function updateProgress() {
    const progress = current + 1;
    const percent = Math.round(progress / cards.length * 100);
    document.getElementById('progressText').textContent = `Question ${progress} of ${cards.length}`;
    document.getElementById('progressPercent').textContent = `${percent}%`;
    document.getElementById('progressFill').style.width = `${percent}%`;
    progressTrack.setAttribute('aria-valuenow', progress);
  }

  function maybeFlashbang() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || Math.random() >= 0.01) return;
    document.body.classList.add('flashbang');
    setTimeout(() => document.body.classList.remove('flashbang'), 220);
  }

  function renderSlide() {
    const card = cards[current];
    sectionLabel.textContent = sectionForCard.get(card) || 'Random questions';
    counter.textContent = `Question ${current + 1} of ${cards.length}`;
    card.querySelector('.question-number').setAttribute('aria-hidden', 'true');
    stage.querySelector('.question-card')?.remove();
    stage.appendChild(card);
    backButton.disabled = current === 0;
    nextButton.textContent = current === cards.length - 1 ? 'Finish the survey →' : 'Next question →';
        updateProgress();
    const slider = card.querySelector('.rating-slider');
    if (slider) updateSliderOutput(slider);
  }

  function updateSliderOutput(slider) {
    const labels = ['Nope', 'Maybe?', 'I guess', 'Probably', 'Absolutely'];
    const output = slider.parentElement.querySelector('output');
    if (output) output.textContent = `${slider.value} · ${labels[Number(slider.value) - 1]}`;
  }

  function showLoading(duration, title, message) {
    return new Promise(resolve => {
      loadingTitle.textContent = title;
      loadingMessage.textContent = message;
      overlay.hidden = false;
      document.body.classList.add('is-loading');
      const finish = () => {
        clearTimeout(loadingTimer);
        overlay.hidden = true;
        document.body.classList.remove('is-loading');
        resolve();
      };
      overlay.querySelector('.skip-loading').onclick = finish;
      loadingTimer = setTimeout(finish, duration);
    });
  }

  function finishSurvey() {
    const elapsedSeconds = Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = elapsedSeconds % 60;
        const answers = answeredInputs();
    const average = answers.reduce((sum, answer) => sum + Number(answer.value), 0) / answers.length;
    const mood = average < 2.5 ? 'A deeply suspicious potato' : average < 3.8 ? 'A moderately confused duck' : 'An enthusiastic spoon enthusiast';
    result.innerHTML = `<h2>You did it. All ${cards.length}!</h2><p>Your official result: ${mood} ✨</p><p>Your average answer was <strong>${average.toFixed(1)} out of 5</strong>. This result has absolutely no scientific value.</p><p class="time-wasted">You wasted ${minutes ? `${minutes} minute${minutes === 1 ? '' : 's'} and ` : ''}${seconds} second${seconds === 1 ? '' : 's'} on this survey. Incredible.</p>`;
    result.hidden = false;
    form.hidden = true;
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  async function completeCurrentQuestion() {
        const selected = cards[current].querySelector('input[type="radio"]:checked, input[type="range"][data-touched="true"]');
    if (!selected) {
      cards[current].classList.add('needs-answer');
      cards[current].querySelector('input')?.focus();
      return;
    }
        cards[current].classList.remove('needs-answer');
    maybeFlashbang();

        const answerGetsLost = Math.random() < 0.01;
    const buffering = Math.random() < 0.03;
    if (buffering) {
      const seconds = 3 + Math.floor(Math.random() * 18);
      await showLoading(seconds * 1000, loadingTitles[Math.floor(Math.random() * loadingTitles.length)], `${loadingMessages[Math.floor(Math.random() * loadingMessages.length)]} (${seconds}s)`);
    } else if (answerGetsLost) {
      await showLoading(900 + Math.random() * 1100, 'Oops. The answer wandered off.', 'A tiny bit of fake lag. Your answer may not survive.');
    }

    if (answerGetsLost) {
            if (selected.type === 'radio') {
        selected.checked = false;
      } else {
        selected.dataset.touched = 'false';
        selected.value = '3';
        updateSliderOutput(selected);
      }
      updateProgress();
      cards[current].classList.add('needs-answer');
      cards[current].querySelector('input')?.focus();
      return;
    }

    if (current === cards.length - 1) {
      finishSurvey();
    } else {
      current += 1;
      renderSlide();
      stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  backButton.addEventListener('click', () => {
    if (current > 0) {
      current -= 1;
      renderSlide();
      stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
  nextButton.addEventListener('click', completeCurrentQuestion);
  form.addEventListener('submit', event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    completeCurrentQuestion();
  }, true);
    form.addEventListener('input', event => {
    if (event.target.matches('.rating-slider')) {
      event.target.dataset.touched = 'true';
      updateSliderOutput(event.target);
      updateProgress();
      event.target.closest('.question-card').classList.remove('needs-answer');
    }
  });
  form.addEventListener('change', event => {
    if (event.target.matches('input[type="radio"]')) {
      cards[current].classList.remove('needs-answer');
      updateProgress();
    }
  });

  renderSlide();
})();