const STORAGE_KEYS = {
  habits: 'wellixen:habits',
  lead: 'wellixen:lead',
  latestPlan: 'wellixen:latest-plan',
};

export const HABITS = [
  '물 2컵으로 아침 시작하기',
  '점심 전 10분 산책하기',
  '잠들기 30분 전 화면 끄기',
  '호흡 4-7-8 루틴 3회 반복하기',
];

const PLAN_LIBRARY = {
  sleep: {
    title: '수면 회복 집중 플랜',
    summary: '오늘은 취침 전 자극을 줄이고 회복 시간을 확보하는 데 집중하세요.',
    actions: ['카페인은 오후 2시 이후 피하기', '잠들기 전 10분 스트레칭', '내일 첫 일정을 15분 늦게 잡기'],
  },
  stress: {
    title: '스트레스 완화 플랜',
    summary: '긴장도를 낮추는 짧은 호흡과 업무 경계 설정이 우선입니다.',
    actions: ['25분 집중 후 5분 휴식 타이머', '걱정 목록 3개를 종이에 적고 닫기', '저녁 알림은 무음으로 전환'],
  },
  movement: {
    title: '활동량 리부트 플랜',
    summary: '무리한 운동보다 생활 속 움직임을 작게 늘리는 전략이 적합합니다.',
    actions: ['엘리베이터 대신 한 층 계단 이용', '회의 후 5분 걷기', '저녁 식사 후 12분 가벼운 산책'],
  },
};

export function calculateWellnessScore({ energy, sleep, stress }) {
  const energyScore = Number(energy) * 14;
  const sleepScore = { low: 8, medium: 20, high: 28 }[sleep] ?? 20;
  const stressScore = { high: 6, medium: 16, low: 26 }[stress] ?? 16;
  return Math.max(0, Math.min(100, energyScore + sleepScore + stressScore));
}

export function chooseFocus({ goal, sleep, stress, energy }) {
  if (sleep === 'low') return 'sleep';
  if (stress === 'high') return 'stress';
  if (Number(energy) <= 2) return 'movement';
  return PLAN_LIBRARY[goal] ? goal : 'sleep';
}

export function createPlan(input) {
  const focus = chooseFocus(input);
  const score = calculateWellnessScore(input);
  const plan = PLAN_LIBRARY[focus];
  const name = input.name?.trim() || '오늘의 사용자';

  return {
    name,
    focus,
    score,
    title: plan.title,
    summary: plan.summary,
    actions: plan.actions,
    intensity: score >= 75 ? '유지' : score >= 50 ? '관리' : '회복 우선',
  };
}

export function habitProgress(completedMap, habits = HABITS) {
  const done = habits.filter((habit) => completedMap[habit]).length;
  return Math.round((done / habits.length) * 100);
}

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function renderPlan(plan) {
  const resultView = document.querySelector('#result-view');
  const heroScore = document.querySelector('#hero-score');
  heroScore.textContent = String(plan.score);
  resultView.innerHTML = `
    <div class="score-card">
      <span>밸런스 점수</span>
      <strong>${plan.score}</strong>
      <em>${plan.intensity}</em>
    </div>
    <h3>${plan.name}님을 위한 ${plan.title}</h3>
    <p>${plan.summary}</p>
    <ul class="action-list">
      ${plan.actions.map((action) => `<li>${action}</li>`).join('')}
    </ul>
  `;
}

function renderHabits() {
  const habitList = document.querySelector('#habit-list');
  const completed = readJson(STORAGE_KEYS.habits, {});
  const progress = habitProgress(completed);

  habitList.innerHTML = `
    <div class="progress-card">
      <strong>${progress}%</strong>
      <span>완료</span>
    </div>
    ${HABITS.map((habit) => `
      <label class="habit-item">
        <input type="checkbox" value="${habit}" ${completed[habit] ? 'checked' : ''} />
        <span>${habit}</span>
      </label>
    `).join('')}
  `;

  habitList.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    checkbox.addEventListener('change', (event) => {
      completed[event.target.value] = event.target.checked;
      writeJson(STORAGE_KEYS.habits, completed);
      renderHabits();
    });
  });
}

function initApp() {
  const defaultPlan = createPlan({ name: '', energy: 3, sleep: 'medium', stress: 'medium', goal: 'sleep' });
  renderPlan(readJson(STORAGE_KEYS.latestPlan, defaultPlan));
  renderHabits();

  document.querySelector('#intake-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const plan = createPlan(Object.fromEntries(formData));
    writeJson(STORAGE_KEYS.latestPlan, plan);
    renderPlan(plan);
  });

  document.querySelector('#lead-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get('email');
    writeJson(STORAGE_KEYS.lead, { email, createdAt: new Date().toISOString() });
    document.querySelector('#lead-message').textContent = '등록되었습니다. MVP 피드백 인터뷰 안내를 보내드릴게요.';
    event.currentTarget.reset();
  });
}

if (typeof document !== 'undefined') {
  initApp();
}
