import { leave } from './ui/widgets.js';
import { stopSpeaking } from './speech.js';
import { homeScreen, subjectScreen, cuuChuongScreen, tableScreen } from './screens/home.js';
import { topicScreen, quizScreen } from './screens/topic.js';
import { TOPICS } from './topics/index.js';
import { learnScreen } from './screens/learn.js';
import { practiceScreen } from './screens/practice.js';
import { parentScreen } from './screens/parent.js';
import { gamesScreen } from './screens/games.js';
import { rewardsScreen } from './screens/rewards.js';
import { balloonScreen } from './games/balloon.js';
import { sprintScreen } from './games/sprint.js';
import { memoryScreen } from './games/memory.js';
import { bossScreen } from './games/boss.js';
import { raceScreen } from './games/race.js';
import { frogScreen } from './games/frog.js';
import { devScreen, isDev, initDev } from './screens/dev.js';

// Điều hướng bằng #hash: #/subject/toan3, #/topic/cuu-chuong, #/table/3, #/learn/3, #/practice/mix, #/games/3, #/balloon/3, #/rewards, #/parent
const routes = {
  '': homeScreen,
  subject: subjectScreen,
  topic: (p) => (p === 'cuu-chuong' ? cuuChuongScreen() : Object.hasOwn(TOPICS, p || '') ? topicScreen(p) : homeScreen()),
  quiz: (p) => (Object.hasOwn(TOPICS, (p || '').split('.')[0]) ? quizScreen(p) : homeScreen()),   // #/quiz/don-vi.dong-ho = 1 phần của chương
  table: tableScreen,
  learn: learnScreen,
  practice: practiceScreen,
  games: gamesScreen,
  rewards: rewardsScreen,
  balloon: balloonScreen,
  sprint: sprintScreen,
  memory: memoryScreen,
  boss: bossScreen,
  race: raceScreen,
  frog: frogScreen,
  parent: parentScreen,
  dev: (p) => (isDev() && Object.hasOwn(TOPICS, p || '') ? devScreen(p) : homeScreen()),
};

function render() {
  leave();
  stopSpeaking();
  const [name = '', param] = location.hash.replace(/^#\/?/, '').split('/');
  const screen = Object.prototype.hasOwnProperty.call(routes, name) ? routes[name] : homeScreen;
  document.getElementById('app').replaceChildren(screen(param));
  window.scrollTo(0, 0);
}

initDev();
addEventListener('hashchange', render);
render();

// Chạy offline khi đã thêm vào màn hình chính (bỏ qua khi phát triển ở localhost để không bị cache cũ).
if ('serviceWorker' in navigator && location.hostname !== 'localhost') {
  navigator.serviceWorker.register('sw.js').then((reg) => {
    // iPad giữ app chạy ngầm, không tải lại trang: mỗi lần quay lại app thì hỏi server có bản mới không.
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(() => {});

  // Bản mới đã sẵn sàng → tự tải lại khi bé đang ở trang chủ; đang chơi/làm bài thì chờ bé về trang chủ.
  // Lần đầu mở app (chưa có service worker điều khiển) thì không cần tải lại.
  const hadController = !!navigator.serviceWorker.controller;
  let updated = false;
  const reloadIfHome = () => {
    if (updated && !location.hash.replace(/^#\/?/, '').split('/')[0]) location.reload();
  };
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) return;
    updated = true;
    reloadIfHome();
  });
  addEventListener('hashchange', reloadIfHome);
}
