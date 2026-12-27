const GAS_URL = 'https://script.google.com/macros/s/AKfycby3LRzx1ZAWigFxruqQNTdciF6GkthOSEoqUsOgmZ3Y2VlCI6J_l46m9sF7vTrTrZr0/exec';
const TOKEN_KEY = 'authToken';

// auth.jsと同じフォルダを基準にする（下の階層のページからも使える）
const BASE_URL = new URL('.', document.currentScript.src);
const TOP_URL = new URL('index.html', BASE_URL).href;
const LOGIN_URL = new URL('login.html', BASE_URL).href;

async function api(body) {
  const r = await fetch(GAS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify(body)
  });
  return r.json();
}

// 保護したいページで呼ぶ。成功すると非公開データを返す
async function requireLogin() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    const result = await api({ token }); // 通信失敗時はトークンを残す
    if (result.ok) return result.data;
    localStorage.removeItem(TOKEN_KEY);
  }
  location.replace(LOGIN_URL);
  return new Promise(() => {}); // 移動するので後続は実行しない
}

async function logout() {
  const token = localStorage.getItem(TOKEN_KEY);
  localStorage.removeItem(TOKEN_KEY);
  try {
    await api({ logout: true, token });
  } finally {
    location.replace(TOP_URL);
  }
}