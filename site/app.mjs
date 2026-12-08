import { decryptBundle } from './crypto.mjs';

const status = document.querySelector('#status');
const list = document.querySelector('#games');
const player = document.querySelector('#player');
const fragment = new URLSearchParams(location.hash.slice(1));
let key = fragment.get('key');
// Do not retain the capability URL in the address bar or application storage.
history.replaceState(null, '', location.pathname);
fragment.delete('key');

if (key) {
  status.textContent = '게임을 여는 중입니다…';
  try {
    const response = await fetch('./content.bin', { cache: 'no-store', credentials: 'omit' });
    if (response.status === 404) throw new Error('NOT_READY');
    if (!response.ok) throw new Error('FETCH_FAILED');
    const bundle = await decryptBundle(await response.arrayBuffer(), key);
    status.textContent = '플레이할 게임을 선택하세요.';
    for (const game of bundle.games) {
      const button = document.createElement('button');
      button.textContent = game.title;
      button.addEventListener('click', () => {
        player.title = game.title;
        player.srcdoc = game.html;
        player.hidden = false;
      });
      list.append(button);
    }
  } catch (error) {
    status.textContent = error.message === 'NOT_READY'
      ? '아직 배포된 게임이 없습니다.'
      : '게임을 열 수 없습니다. 전체 초대 링크와 네트워크 연결을 확인해 주세요.';
  } finally {
    key = null;
  }
}
