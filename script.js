// Show or hide the programmer's tasks for each step
document.querySelectorAll('.flow button').forEach(button => {
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    button.nextElementSibling.hidden = open;
  });
});

// Explicit rules written by the programmer
const rules = [
  { name: 'Uses prize or money words', points: 2, test: t => /\b(winner|prize|lottery|cash)\b/i.test(t) },
  { name: 'Offers something free', points: 1, test: t => /\bfree\b/i.test(t) },
  { name: 'Pushes urgency', points: 1, test: t => /\b(urgent|now|act fast|limited time)\b/i.test(t) },
  { name: 'Contains a link', points: 1, test: t => /https?:\/\//i.test(t) },
  { name: 'Asks for a password or bank details', points: 3, test: t => /\b(password|bank details|verify your account)\b/i.test(t) },
  { name: 'Has repeated exclamation marks', points: 1, test: t => /!{2,}/.test(t) }
];
const THRESHOLD = 3;

const email = document.getElementById('email');
const result = document.getElementById('result');

function checkEmail() {
  if (!email.value.trim()) {
    result.textContent = 'Type or paste an email first.';
    return;
  }
  const matched = rules.filter(rule => rule.test(email.value));
  const score = matched.reduce((sum, rule) => sum + rule.points, 0);
  const isSpam = score >= THRESHOLD;

  const verdict = document.createElement('strong');
  verdict.className = isSpam ? 'spam' : 'ham';
  verdict.textContent = isSpam ? 'Spam' : 'Not spam';

  const detail = document.createElement('p');
  detail.textContent = `Score ${score}. An email is marked as spam at ${THRESHOLD} or more.`;

  const list = document.createElement('ul');
  matched.forEach(rule => {
    const item = document.createElement('li');
    item.textContent = `${rule.name} (+${rule.points})`;
    list.appendChild(item);
  });

  result.replaceChildren(verdict, detail, list);
}

function load(text) {
  email.value = text;
  checkEmail();
}

document.getElementById('check').addEventListener('click', checkEmail);
document.getElementById('spam-sample').addEventListener('click', () =>
  load('URGENT!! Verify your account and send your password to claim your cash prize.'));
document.getElementById('ham-sample').addEventListener('click', () =>
  load('Hi Sara, can we move our project meeting to Thursday at 2 pm?'));
