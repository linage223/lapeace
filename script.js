const sections = [
  { title: 'Important questions about objects', questions: [
    'Would you trust a suspiciously confident spoon?',
    'How many ducks could you recognize in a lineup?',
    'Do chairs look like they know secrets?',
    'Have you ever judged a banana by its curve?',
    'Would you wear a tiny hat if a pigeon asked nicely?',
    'Is soup just a wet meal, or is it a beverage?',
    'Do you think your socks have favorite feet?',
    'Would a door be offended if you used the window?',
    'How often do you think about the shape of a stapler?',
    'Would you accept a mysterious button with no instructions?'
  ]},
  { title: 'Extremely serious food stuff', questions: [
    'Would you eat a sandwich that had one extra corner?',
    'Do you think cereal gets lonely in the cupboard?',
    'Have you ever suspected a grape was up to something?',
    'Would you drink orange juice after brushing your teeth for science?',
    'Is a hot dog a sandwich wearing a sleeping bag?',
    'How many raisins is too many raisins in one place?',
    'Would you trust a cake that was shaped like a shoe?',
    'Do you eat the last chip or leave it there as a warning?',
    'Could you identify a potato if it wore sunglasses?',
    'Should spaghetti be allowed to make decisions?'
  ]},
  { title: 'Animals with questionable jobs', questions: [
    'Would a raccoon make a good accountant?',
    'Which bird seems most likely to know your password?',
    'Do worms have a favorite direction?',
    'Would you let a goose be in charge of your calendar?',
    'How many frogs would it take to run a small hotel?',
    'Have you ever seen a dog and thought, “That is a tiny horse”?',
    'Would a penguin look good in a necktie?',
    'Do fish get thirsty, or is that too obvious?',
    'Could a crab successfully operate a vending machine?',
    'Would you hire a squirrel to keep track of your loose change?'
  ]},
  { title: 'Questions nobody asked', questions: [
    'If your elbow had a name, what would it be?',
    'How many clouds would fit in your bathtub?',
    'Would you rather fight one horse-sized toaster or twelve toaster-sized horses?',
    'Could you win an argument against a very polite lamp?',
    'Do you think Tuesday knows it is not the weekend?',
    'Would you put googly eyes on a family heirloom?',
    'How suspicious is a staircase that only has three steps?',
    'Would you rather have a tiny trumpet or a huge kazoo?',
    'Can a hat be too emotionally supportive?',
    'Would you attend a meeting if the invite just said “be there, probably”?'
  ]},
  { title: 'Bizarre little decisions', questions: [
    'Would you take directions from a map drawn by a potato?',
    'If you found a button on the sidewalk, would you keep it?',
    'Would you name a houseplant after a famous soup?',
    'Could you spend a whole day walking like a crab?',
    'Would you rather have to whisper to furniture or shout at fruit?',
    'If a vending machine gave you a single noodle, would you say thanks?',
    'Would you bring a tiny ladder to a very small emergency?',
    'Do you prefer your mysteries slightly damp or extra crunchy?',
    'Would you trust a clock that only worked on weekends?',
    'How likely are you to wave back at a mannequin?'
  ]},
  { title: 'Fashion emergencies', questions: [
    'Would you wear a cape to buy one onion?',
    'Do shoes look better when they are facing the same direction?',
    'Would you put a bow tie on a mailbox?',
    'How many hats can one person wear before it becomes a hat tower?',
    'Would you wear socks with sandals to a very important potato meeting?',
    'Could a scarf be too long to have a personality?',
    'Do you think sunglasses make a cucumber look mysterious?',
    'Would you trust a jacket with only one pocket?',
    'Is a tiny backpack for a big backpack a good idea?',
    'Would you wear a raincoat indoors if the room felt suspicious?'
  ]},
  { title: 'Wildly unnecessary hypotheticals', questions: [
    'If your fridge could sing, would you let it pick the playlist?',
    'Would you rather sneeze confetti or hiccup a tiny bell sound?',
    'If your shadow went on vacation, would you notice right away?',
    'Could you successfully teach a potato to juggle?',
    'Would you live in a house shaped like a very large boot?',
    'If every spoon vanished, how long until you noticed?',
    'Would you accept a job as a professional cloud namer?',
    'If your name were replaced with “Beep,” would you answer to it?',
    'Would you rather have a pet rock or a rock that has a pet?',
    'Would you follow a trail of breadcrumbs if it led to a sandwich?'
  ]},
  { title: 'Very useful skills', questions: [
    'Can you tell when a cucumber is pretending to be a pickle?',
    'How good are you at opening a bag of chips quietly?',
    'Could you spot a fake mustache from across a room?',
    'Are you qualified to stack three muffins without panic?',
    'How confidently can you point at a random cloud?',
    'Could you explain a spoon to someone who has never seen one?',
    'Would you be able to locate a nearby frog in an emergency?',
    'Can you fold a napkin into something that looks vaguely like a bird?',
    'How fast can you say “crispy pickle bicycle” three times?',
    'Could you recognize your own handwriting on a suspicious note?'
  ]},
  { title: 'A few more for some reason', questions: [
    'Do you think a hallway is just a room that got stretched?',
    'Would you rather have a pocket full of tiny spoons or one enormous grape?',
    'How often do you accidentally make eye contact with a painting?',
    'Would you trust a fortune cookie written by a goldfish?',
    'Is a pillow just a very polite cloud?',
    'Could a sandwich be considered a kind of edible envelope?',
    'Would you use a compass that points toward the nearest bakery?',
    'Do you think a bicycle gets embarrassed when it falls over?',
    'Would you put a tiny door on a tree just to confuse squirrels?',
    'How many elbows should a very normal octopus have?'
  ]},
  { title: 'The final ten, unfortunately', questions: [
    'Would you rather be followed by one polite duck or three rude cupcakes?',
    'If a spoon challenged you to a duel, what would you do?',
    'Could you tell a real mustache from one drawn on a banana?',
    'Would you take a nap in a room full of gently ringing bells?',
    'Do you think your left shoe knows what your right shoe is doing?',
    'Would you rather own a tiny submarine or a very large hat?',
    'How likely are you to name a dust bunny and become emotionally attached?',
    'Would you attend a birthday party for a parking meter?',
    'Did you expect the survey to ask this many questions about ducks?',
    'Was answering these questions a reasonable use of your time?'
  ]}
];

const choices = ['Nope', 'Maybe?', 'I guess', 'Probably', 'Absolutely'];
const questionList = document.getElementById('questionList');
const surveyForm = document.getElementById('surveyForm');
const totalQuestions = sections.reduce((total, section) => total + section.questions.length, 0);

sections.forEach((section, sectionIndex) => {
  const sectionElement = document.createElement('section');
  sectionElement.className = 'survey-section';
  const heading = document.createElement('div');
  heading.className = 'section-heading';
  heading.innerHTML = `<span class="section-number">${String(sectionIndex + 1).padStart(2, '0')}</span><div><h2>${section.title}</h2><p>Choose the answer that feels most like you.</p></div>`;
  sectionElement.appendChild(heading);

  section.questions.forEach((question, questionIndex) => {
    const number = sections.slice(0, sectionIndex).reduce((sum, item) => sum + item.questions.length, 0) + questionIndex + 1;
    const fieldset = document.createElement('fieldset');
    fieldset.className = 'question-card';
    fieldset.style.border = '';
    const useSlider = number % 5 === 0;
    const answerControl = useSlider
      ? `<div class="slider-answer"><div class="slider-value"><span>Your answer</span><output for="q${number}">3 · I guess</output></div><input class="rating-slider" id="q${number}" type="range" name="q${number}" min="1" max="5" step="1" value="3" data-touched="false" aria-label="Rate from Nope to Absolutely"><div class="slider-labels"><span>Nope</span><span>Absolutely</span></div></div>`
      : `<div class="options">${choices.map((choice, choiceIndex) => `<label class="option"><input type="radio" name="q${number}" value="${choiceIndex + 1}" required><span>${choice}</span></label>`).join('')}</div>`;
    fieldset.innerHTML = `<legend class="question-title"><span class="question-number">${String(number).padStart(2, '0')}</span>${question}</legend>${answerControl}`;
    sectionElement.appendChild(fieldset);
  });
  questionList.appendChild(sectionElement);
});

function updateProgress() {
  const answered = new Set(Array.from(surveyForm.querySelectorAll('input:checked')).map(input => input.name)).size;
  const percent = Math.round((answered / totalQuestions) * 100);
  document.getElementById('progressText').textContent = `${answered} of ${totalQuestions} answered`;
  document.getElementById('progressPercent').textContent = `${percent}%`;
  document.getElementById('progressFill').style.width = `${percent}%`;
  document.getElementById('progressTrack').setAttribute('aria-valuenow', answered);
}

surveyForm.addEventListener('change', updateProgress);
surveyForm.addEventListener('submit', event => {
  event.preventDefault();
  const answers = Array.from(surveyForm.querySelectorAll('input:checked'));
  const average = answers.reduce((sum, answer) => sum + Number(answer.value), 0) / answers.length;
  const mood = average < 2.5 ? 'A deeply suspicious potato' : average < 3.8 ? 'A moderately confused duck' : 'An enthusiastic spoon enthusiast';
  const result = document.getElementById('result');
  result.innerHTML = `<h2>You did it. All 100!</h2><p>Your official result: ${mood} ✨</p><p>Your average answer was <strong>${average.toFixed(1)} out of 5</strong>. This result has absolutely no scientific value.</p>`;
  result.hidden = false;
  result.scrollIntoView({ behavior: 'smooth', block: 'center' });
});