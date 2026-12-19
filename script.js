const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Search and filter the learning hub cards.
const topicSearch = document.getElementById('topicSearch');
const topicCards = [...document.querySelectorAll('.learning-card')];
const topicFilters = [...document.querySelectorAll('.topic-filter')];
const topicResults = document.getElementById('topicResults');
const noTopics = document.getElementById('noTopics');
let activeTopicFilter = 'all';
function filterLearningTopics(){
  const query = (topicSearch?.value || '').trim().toLowerCase();
  let visible = 0;
  topicCards.forEach(card => {
    const categoryMatch = activeTopicFilter === 'all' || card.dataset.category === activeTopicFilter;
    const searchable = `${card.dataset.search || ''} ${card.textContent}`.toLowerCase();
    const searchMatch = !query || searchable.includes(query);
    const show = categoryMatch && searchMatch;
    card.hidden = !show;
    if(show) visible++;
  });
  if(topicResults) topicResults.textContent = `Showing ${visible} of ${topicCards.length} learning topics`;
  if(noTopics) noTopics.hidden = visible !== 0;
}
topicSearch?.addEventListener('input', filterLearningTopics);
topicFilters.forEach(button => button.addEventListener('click', () => {
  activeTopicFilter = button.dataset.filter;
  topicFilters.forEach(item => {
    const selected = item === button;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  filterLearningTopics();
}));
filterLearningTopics();

const questions = [
  {q:'You receive an unexpected email asking you to sign in through a link to avoid account closure. What should you do?',a:['Click the link quickly','Open the official app or website separately','Reply with your password'],correct:1,why:'Correct. Avoid the email link and access the service through its known official app or website.'},
  {q:'What is ransomware designed to do?',a:['Improve computer performance','Encrypt or block access to data and demand payment','Create stronger passwords'],correct:1,why:'Correct. Ransomware can encrypt files or disrupt access and may demand payment.'},
  {q:'What is the safest approach to passwords?',a:['Reuse one password everywhere','Use a unique, long password for each account','Share passwords with colleagues'],correct:1,why:'Correct. Unique passwords reduce the risk that one exposed password unlocks multiple accounts.'},
  {q:'What does MFA add to a sign-in?',a:['An additional verification factor','A faster internet connection','A public profile'],correct:0,why:'Correct. MFA asks for another factor in addition to a password, such as a security key or authenticator approval.'},
  {q:'You receive an unexpected request to change a supplier bank account. What should you do?',a:['Make the change immediately','Verify the request using a trusted separate contact method','Forward it to everyone'],correct:1,why:'Correct. Verify sensitive payment changes through a known, independent contact channel.'}
];
let current = 0, score = 0, answered = false;
const questionCount = document.getElementById('questionCount');
const questionText = document.getElementById('questionText');
const answers = document.getElementById('answers');
const feedback = document.getElementById('feedback');
const nextButton = document.getElementById('nextQuestion');
const scoreText = document.getElementById('score');

function renderQuestion(){
  const item = questions[current];
  answered = false;
  questionCount.textContent = `Question ${current + 1} of ${questions.length}`;
  questionText.textContent = item.q;
  feedback.textContent = '';
  scoreText.textContent = '';
  nextButton.hidden = true;
  answers.innerHTML = '';
  item.a.forEach((answer,index) => {
    const button = document.createElement('button');
    button.className = 'answer';
    button.textContent = answer;
    button.addEventListener('click', () => chooseAnswer(index));
    answers.appendChild(button);
  });
}
function chooseAnswer(index){
  if(answered) return;
  answered = true;
  const item = questions[current];
  const buttons = [...answers.querySelectorAll('button')];
  buttons.forEach((button,i) => {
    button.disabled = true;
    if(i === item.correct) button.classList.add('correct');
    if(i === index && index !== item.correct) button.classList.add('wrong');
  });
  if(index === item.correct) score++;
  feedback.textContent = (index === item.correct ? 'Correct. ' : 'Not quite. ') + item.why;
  nextButton.hidden = false;
  nextButton.textContent = current === questions.length - 1 ? 'See my score' : 'Next question';
}
nextButton.addEventListener('click', () => {
  if(current < questions.length - 1){ current++; renderQuestion(); }
  else {
    questionCount.textContent = 'Quiz completed';
    questionText.textContent = `You scored ${score} out of ${questions.length}.`;
    answers.innerHTML = '';
    feedback.textContent = score === questions.length ? 'Excellent work. Keep practising safe habits.' : 'Review the topics above and try again to improve your score.';
    nextButton.textContent = 'Try again';
    nextButton.hidden = false;
    nextButton.onclick = () => { current = 0; score = 0; nextButton.onclick = null; renderQuestion(); };
  }
});
renderQuestion();
