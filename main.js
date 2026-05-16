const SUBJECTS = ['国', '算', '理', '社', '音', '体', '図工', '図書', '外', '道', '書'];
const PERIODS = ['①', '②', '③', '④', '⑤', '⑥'];
const CARD_COUNT = 16;
const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

function nextWeekday(date) {
  const d = new Date(date);
  do {
    d.setDate(d.getDate() + 1);
  } while (d.getDay() === 0 || d.getDay() === 6);
  return d;
}

function startWeekday(date) {
  const d = new Date(date);
  while (d.getDay() === 0 || d.getDay() === 6) {
    d.setDate(d.getDate() + 1);
  }
  return d;
}

function formatDate(date) {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const w = WEEKDAYS[date.getDay()];
  return `${m}月${d}日（${w}）時間割`;
}

function createSubjectList() {
  const div = document.createElement('div');
  div.className = 'subjects';
  SUBJECTS.forEach(name => {
    const span = document.createElement('span');
    span.className = 'subject';
    span.textContent = name;
    span.addEventListener('click', () => span.classList.toggle('selected'));
    div.appendChild(span);
  });
  return div;
}

function createPeriodRow(period) {
  const row = document.createElement('div');
  row.className = 'period-row';

  const label = document.createElement('span');
  label.className = 'period-label';
  label.textContent = period;

  row.appendChild(label);
  row.appendChild(createSubjectList());
  return row;
}

function createCard(date) {
  const card = document.createElement('div');
  card.className = 'card';

  const header = document.createElement('div');
  header.className = 'card-header';
  header.contentEditable = true;
  header.textContent = formatDate(date);
  card.appendChild(header);

  const periods = document.createElement('div');
  periods.className = 'card-periods';
  PERIODS.forEach(p => periods.appendChild(createPeriodRow(p)));
  card.appendChild(periods);

  const mochimonoLabel = document.createElement('div');
  mochimonoLabel.className = 'mochimono-label';
  mochimonoLabel.textContent = '持ち物';
  card.appendChild(mochimonoLabel);

  const mochimono = document.createElement('div');
  mochimono.className = 'mochimono';
  mochimono.contentEditable = true;
  card.appendChild(mochimono);

  return card;
}

function toDateInputValue(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function renderPage() {
  const input = document.getElementById('start-date');
  const base = input.value ? new Date(input.value + 'T00:00:00') : new Date();
  const start = startWeekday(base);

  const page = document.querySelector('.page');
  page.innerHTML = '';
  const dates = generateWeekdays(CARD_COUNT, start);
  dates.forEach(date => page.appendChild(createCard(date)));
}

function generateWeekdays(count, from) {
  const dates = [];
  let d = startWeekday(from || new Date());
  for (let i = 0; i < count; i++) {
    dates.push(new Date(d));
    d = nextWeekday(d);
  }
  return dates;
}

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('start-date');
  input.value = toDateInputValue(startWeekday(new Date()));
  renderPage();
  input.addEventListener('change', renderPage);
});
