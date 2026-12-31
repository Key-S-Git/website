/**
 * ロードされたら以下のHTMLをheaderタグ内に挿入
 * ※このファイルより前にauth.jsを読み込むこと
 */
window.addEventListener('DOMContentLoaded', () => {
    // ヘッダーのHTML
    const headerContent = `
        <a href="index.html#" class="header-icon-wrapper">
          <svg version="1.1" id="svg1" viewBox="0 0 10240 10240" xmlns="http://www.w3.org/2000/svg">
            <g id="layer-MC0">
              <path id="path1" d="M 0,0 H 7679.999 V 7679.999 H 0 Z" style="fill:#000000;fill-opacity:0;fill-rule:nonzero;stroke:none" transform="matrix(1.3333333,0,0,-1.3333333,0,10240)" />
              <path id="path2" d="M 0,0 -2303.727,2303.728 42.132,4649.586 C 638.95,4063.598 1009.152,3247.589 1009.152,2345.107 1009.152,1421.575 621.479,588.596 0,0 m -2220.271,-884.316 c -308.1,0 -606.117,43.155 -888.35,123.733 v 2821.251 l 280.917,-280.917 2228.393,-2228.393 c -476.416,-277.019 -1030.159,-435.674 -1620.96,-435.674 m -1065.616,4591.859 c -51.119,-24.555 -107.155,-43.939 -168.075,-58.148 -60.83,-14.154 -117.578,-21.257 -170.309,-21.285 v 131.257 c 74.021,16.11 127.4,38.538 160.192,67.287 32.84,28.762 49.26,67.726 49.26,116.866 0,51.412 -25.528,96.686 -76.553,135.85 -34.037,25.323 -98.708,56.784 -193.949,94.413 -104.633,41.437 -176.332,70.967 -215.033,88.644 -38.702,17.649 -75.922,38.368 -111.63,62.184 -159.943,102.826 -239.899,239.842 -239.899,411.019 0,87.479 19.981,168.279 59.943,242.343 39.962,74.064 95.682,133.747 167.129,179.05 99.496,62.923 222.818,97.824 369.966,104.758 v -132.497 c -52.537,-13.073 -92.562,-33.223 -120.076,-60.451 -27.545,-27.255 -41.286,-60.819 -41.286,-100.722 0,-38.368 11.472,-71.961 34.447,-100.723 22.944,-28.79 60.385,-56.216 112.292,-82.306 35.739,-17.678 116.546,-51.441 242.452,-101.319 76.552,-29.956 135.897,-57.012 178.002,-81.17 42.106,-24.186 81.847,-54.311 119.288,-90.349 100.378,-95.181 150.583,-208.38 150.583,-339.626 0,-99.017 -27.293,-189.566 -81.815,-271.673 -54.523,-82.135 -129.499,-146.593 -224.929,-193.402 m -733.408,0.398 c -11.913,3.865 -23.385,5.798 -34.416,5.798 -17.018,0 -29.751,-2.53 -38.26,-7.56 -8.509,-5.059 -22.093,-17.649 -40.782,-37.8 -15.317,-17.052 -31.894,-25.578 -49.732,-25.578 -47.62,0 -71.415,33.053 -71.415,99.216 v 418.892 c 0,21.543 6.775,39.817 20.39,54.823 13.615,15.006 30.603,22.878 51.025,23.674 18.689,0.768 33.343,-4.035 43.996,-14.381 10.621,-10.373 19.76,-28.619 27.419,-54.709 19.54,-66.021 47.778,-127.808 84.778,-185.359 36.968,-57.581 80.114,-106.322 129.436,-146.225 32.896,-27.184 69.088,-47.935 108.585,-62.243 v -143.452 c -51.798,7.625 -107.127,24.106 -165.976,49.467 -31.452,13.102 -53.135,21.572 -65.048,25.437 M -4122.878,-264.62 c -804.292,587.368 -1326.817,1537.524 -1326.817,2609.727 0,767.829 267.973,1473.065 715.488,2027.304 25.915,-405.42 267.54,-752.161 611.329,-926.718 z m 861.163,5450.035 c 17.019,-6.196 31.044,-9.265 42.106,-9.265 16.136,0 28.049,5.03 35.739,15.148 l 28.08,33.792 c 13.615,17.081 30.193,25.636 49.764,25.636 22.975,0 39.773,-7.532 50.426,-22.595 10.621,-15.063 15.947,-38.794 15.947,-71.193 v -380.354 c 0,-22.025 -7.028,-40.073 -21.053,-54.112 -14.056,-14.04 -32.115,-21.06 -54.239,-21.06 -17.019,0 -32.776,4.973 -47.243,14.949 -7.658,6.139 -13.835,13.614 -18.499,22.424 -4.696,8.81 -9.171,23.589 -13.395,44.279 -9.391,37.572 -25.559,76.281 -48.502,116.155 -22.976,39.874 -49.764,75.542 -80.398,107.004 -46.638,47.271 -102.417,82.308 -167.289,105.152 v 138.854 c 25.11,-3.154 48.107,-7.205 68.991,-12.15 37.441,-8.868 90.608,-26.432 159.565,-52.664 m 153.094,265.383 c 282.233,80.578 580.25,123.733 888.35,123.733 612.392,0 1184.969,-170.459 1672.881,-466.513 L -3108.621,2546.787 v 899.685 c 363.287,185.165 612.1,562.758 612.1,998.472 0,435.715 -248.813,813.308 -612.1,998.473 z m 888.35,544.309 c -2015.84,0 -3650,-1634.16 -3650,-3650 0,-2015.839 1634.16,-3650 3650,-3650 2015.839,0 3650,1634.161 3650,3650 0,2015.84 -1634.161,3650 -3650,3650" style="display:inline;fill-opacity:1;fill-rule:nonzero;stroke:none" transform="matrix(1.3333333,0,0,-1.3333333,8080.362,8246.8099)" />
            </g>
          </svg>
          <div class="header-title">Key-S</div>
        </a>
        <button type="button" id="login-button" class="login-button">
          <span class="login-label">ログイン</span>
          <nav class="login-menu">
            <a href="bookmarks.html">ブックマーク</a>
            <span id="logout">ログアウト</span>
          </nav>
        </button>
        <div class="hamburger">
            <span></span>
            <span></span>
            <span></span>
        </div>
        <nav class="nav">
          <ul>
              <li><a href="index.html"><h2>Top</h2></a></li>
              <li><a href="index.html#gunpla"><h2>Gunpla</h2></a></li>
              <li><a href="index.html#travelogues"><h2>Travelogues</h2></a></li>
              <li><a href="index.html#recipes"><h2>Recipes</h2></a></li>
              <li><a href="form.html"><h2>Contact</h2></a></li>
          </ul>
        </nav>
    `;

    // 挿入先となるヘッダータグを取得
    const header = document.querySelector('header');

    // ヘッダーのHTMLを挿入
    header.insertAdjacentHTML('beforeend', headerContent);

    const hamburger = header.querySelector('.hamburger');
    const nav = header.querySelector('.nav');

    // ハンバーガーメニューのボタンがクリックされたときの処理
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      nav.classList.toggle('active');
    });

    // index.html と "/" を同じページとして扱う
    const normalize = (path) => (path.endsWith('/') ? path + 'index.html' : path);

    // メニュー内のリンクがクリックされた時
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', (e) => {
        const url = new URL(link.href, location.href);

        // 現在のページへのリンクなら再読み込みせず、見出しがあれば移動する
        if (normalize(url.pathname) === normalize(location.pathname)) {
          e.preventDefault();
          if (url.hash) document.querySelector(url.hash)?.scrollIntoView();
        }

        // メニューは常に閉じる
        hamburger.classList.remove('active');
        nav.classList.remove('active');
      });
    });

    // ログインボタン
    const loginButton = header.querySelector('#login-button');
    const loginMenu = loginButton.querySelector('.login-menu');

    if (localStorage.getItem(TOKEN_KEY)) {
      loginButton.querySelector('.login-label').textContent = 'メニュー';
      loginButton.addEventListener('click', () => {
        loginButton.classList.toggle('active');
      });
      loginMenu.querySelector('#logout').addEventListener('click', (e) => {
        e.stopPropagation(); // 親ボタンに伝えない
        if (confirm("ログアウトしますか？")) {
          logout();
        }
      });
    } else {
      loginMenu.remove(); // 未ログインならメニューは不要
      loginButton.classList.add('login');
      loginButton.addEventListener('click', () => {
        location.href = LOGIN_URL;
      });
    }
});
