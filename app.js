import { groups, routes, selectedRoutes } from './routes.js';

const action = document.querySelector('#actionBtn');
const result = document.querySelector('#resultBox');
const groupPresentation = {
  短码: { className: 'short', icon: '🔵' },
  中码: { className: 'middle', icon: '🟢' },
  远码: { className: 'long', icon: '🔴' }
};

let timer;

function showRollingRoute() {
  const index = Math.floor(Math.random() * routes.length);
  result.textContent = routes[index];
}

action.addEventListener('click', () => {
  if (timer === undefined) {
    action.textContent = '停止抽签';
    action.classList.add('stop-state');
    showRollingRoute();
    timer = setInterval(showRollingRoute, 60);
    return;
  }

  clearInterval(timer);
  timer = undefined;
  action.textContent = '开始抽签';
  action.classList.remove('stop-state');

  const title = document.createElement('strong');
  title.style.fontSize = '24px';
  title.textContent = '✅ 抽中5条考核战术（按码距分组）';
  result.replaceChildren(title, document.createElement('br'));

  for (const [label, names] of Object.entries(groups)) {
    const { className, icon } = groupPresentation[label];
    const groupTitle = document.createElement('div');
    groupTitle.className = 'group-title ' + className;
    groupTitle.textContent = icon + ' ' + label + '距离：';
    const matches = selectedRoutes.filter(route => names.includes(route));
    result.append(groupTitle, matches.join('、'));
  }
});
