
import './style.css';

// ==========================================
// PRIMEQUEST - GAME EDUKASI BILANGAN PRIMA
// ==========================================

const makeQ = (q, options, answer, explain) => ({
  q, options, answer, explain
});

const levelData = [
  {
    id: 1,
    title: 'Gerbang Bilangan',
    place: 'Gerbang',
    icon: '🚪',
    topic: 'Bilangan Prima dan Komposit',
    lesson: 'Bilangan prima adalah bilangan lebih dari 1 yang memiliki tepat dua faktor positif, yaitu 1 dan dirinya sendiri. Bilangan komposit memiliki lebih dari dua faktor. Angka 1 bukan prima dan bukan komposit.',
    questions: [
      makeQ('Manakah bilangan prima?', ['9','11','15','21'],1,'11 hanya memiliki faktor 1 dan 11.'),
      makeQ('Bilangan 1 termasuk ...',['Prima','Komposit','Bukan prima dan bukan komposit','Bilangan genap prima'],2,'Bilangan 1 hanya memiliki satu faktor positif.'),
      makeQ('Bilangan komposit berikut adalah ...',['2','3','7','12'],3,'12 memiliki lebih dari dua faktor.'),
      makeQ('Bilangan prima genap satu-satunya adalah ...',['0','1','2','4'],2,'2 adalah satu-satunya bilangan prima genap.'),
      makeQ('Bilangan prima terkecil adalah ...',['0','1','2','3'],2,'Bilangan prima terkecil adalah 2.'),
      makeQ('Manakah bilangan yang bukan prima?',['13','17','19','21'],3,'21 dapat dibagi 3 dan 7.'),
      makeQ('Bilangan prima memiliki tepat ... faktor positif.',['Satu','Dua','Tiga','Empat'],1,'Bilangan prima mempunyai tepat dua faktor positif.'),
      makeQ('Bilangan 17 merupakan bilangan ...',['Prima','Komposit','Genap','Bukan bilangan asli'],0,'17 hanya memiliki faktor 1 dan 17.'),
      makeQ('Manakah kelompok bilangan prima?',['2, 3, 5, 7','1, 2, 3, 5','2, 4, 6, 8','3, 6, 9, 12'],0,'2, 3, 5, dan 7 semuanya prima.'),
      makeQ('Bilangan 25 termasuk ...',['Prima','Komposit','Bukan bilangan asli','Bilangan prima genap'],1,'25 memiliki faktor 1, 5, dan 25.')
    ]
  },
  {
    id: 2,
    title: 'Hutan Faktor',
    place: 'Hutan',
    icon: '🌲',
    topic: 'Faktor Bilangan',
    lesson: 'Faktor adalah bilangan yang dapat membagi bilangan lain tanpa sisa. Contohnya faktor dari 12 adalah 1, 2, 3, 4, 6, dan 12.',
    questions: [
      makeQ('Manakah faktor dari 18?',['5','7','6','11'],2,'18 ÷ 6 = 3 tanpa sisa.'),
      makeQ('Jumlah faktor positif dari 10 adalah ...',['2','3','4','5'],2,'Faktor 10 adalah 1, 2, 5, dan 10.'),
      makeQ('Daftar faktor 15 yang benar adalah ...',['1, 3, 5, 15','1, 2, 5, 15','1, 5, 10, 15','3, 5, 10'],0,'Faktor 15 adalah 1, 3, 5, dan 15.'),
      makeQ('Bilangan 24 dapat dibagi habis oleh ...',['5','7','9','8'],3,'24 ÷ 8 = 3.'),
      makeQ('Faktor terbesar dari 20 adalah ...',['5','10','15','20'],3,'Bilangan itu sendiri selalu menjadi faktor.'),
      makeQ('Manakah yang bukan faktor dari 12?',['2','3','5','6'],2,'12 tidak dapat dibagi 5 tanpa sisa.'),
      makeQ('Faktor positif dari 8 adalah ...',['1, 2, 4, 8','1, 3, 4, 8','2, 3, 4, 8','1, 2, 5, 8'],0,'Faktor 8 adalah 1, 2, 4, dan 8.'),
      makeQ('Jika 5 × 6 = 30, maka 6 merupakan ...',['Kelipatan 30','Faktor 30','Bilangan prima 30','Bukan faktor'],1,'6 membagi 30 tanpa sisa.'),
      makeQ('Faktor persekutuan dari 12 dan 18 adalah ...',['5','7','6','10'],2,'6 membagi 12 dan 18 tanpa sisa.'),
      makeQ('Banyak faktor positif dari 7 adalah ...',['1','2','3','4'],1,'Faktor 7 hanya 1 dan 7.')
    ]
  },
  {
    id: 3,
    title: 'Labirin Bilangan Prima',
    place: 'Labirin',
    icon: '🌀',
    topic: 'Saringan Eratosthenes',
    lesson: 'Saringan Eratosthenes digunakan untuk mencari bilangan prima. Mulailah dari 2, lalu coret kelipatan bilangan prima yang ditemukan selain dirinya sendiri. Lanjutkan sampai kuadrat bilangan prima melebihi batas pencarian.',
    questions: [
      makeQ('Bilangan prima sampai 20 adalah ...',['2, 3, 5, 7, 11, 13, 17, 19','2, 3, 5, 7, 9, 11, 13, 17','1, 2, 3, 5, 7, 11, 13, 19','2, 4, 6, 8, 10, 12'],0,'Bilangan prima sampai 20 adalah 2, 3, 5, 7, 11, 13, 17, dan 19.'),
      makeQ('Saat menyaring kelipatan 3, angka yang tidak dicoret adalah ...',['9','12','3','15'],2,'Bilangan 3 sendiri tidak dicoret.'),
      makeQ('Bilangan 25 dicoret karena ...',['Kelipatan 2','Kelipatan 3','Kelipatan 5','Kelipatan 7'],2,'25 = 5 × 5.'),
      makeQ('Mengapa penyaringan cukup sampai √n?',['Agar semua angka dicoret','Setiap komposit memiliki faktor tidak lebih dari √n','Karena √n selalu prima','Agar hanya genap tersisa'],1,'Setiap bilangan komposit memiliki faktor yang tidak lebih dari akar kuadratnya.'),
      makeQ('Bilangan pertama yang digunakan dalam saringan adalah ...',['1','2','3','0'],1,'Saringan dimulai dari 2.'),
      makeQ('Kelipatan 2 setelah angka 2 adalah ...',['3, 5, 7','4, 6, 8','5, 7, 9','2, 3, 4'],1,'Kelipatan 2 adalah 4, 6, 8, dan seterusnya.'),
      makeQ('Bilangan 9 dicoret karena ...',['9 = 2 × 4','9 = 3 × 3','9 = 5 + 4','9 adalah prima'],1,'9 merupakan kelipatan 3.'),
      makeQ('Bilangan prima setelah 7 adalah ...',['8','9','10','11'],3,'11 merupakan bilangan prima.'),
      makeQ('Bilangan 1 dalam saringan ...',['Termasuk prima','Termasuk komposit','Tidak termasuk prima','Kelipatan 2'],2,'Angka 1 bukan bilangan prima.'),
      makeQ('Jika batas saringan 30, bilangan prima terbesar adalah ...',['23','27','29','30'],2,'29 adalah bilangan prima terbesar yang tidak melebihi 30.')
    ]
  },
  {
    id: 4,
    title: 'Kuil Faktorisasi',
    place: 'Kuil',
    icon: '🏛️',
    topic: 'Faktorisasi Prima',
    lesson: 'Faktorisasi prima menyatakan suatu bilangan sebagai perkalian bilangan-bilangan prima. Contohnya 84 = 2 × 2 × 3 × 7 = 2² × 3 × 7.',
    questions: [
      makeQ('Faktorisasi prima dari 36 adalah ...',['2 × 18','3 × 12','2² × 3²','6 × 6'],2,'36 = 2 × 2 × 3 × 3.'),
      makeQ('Faktorisasi prima dari 20 adalah ...',['2² × 5','4 × 5','2 × 10','1 × 20'],0,'20 = 2 × 2 × 5.'),
      makeQ('Hasil 2 × 2 × 2 × 3 adalah ...',['12','18','24','36'],2,'2 × 2 × 2 × 3 = 24.'),
      makeQ('Faktorisasi prima dari 45 adalah ...',['3 × 15','5 × 9','3² × 5','2 × 3 × 5'],2,'45 = 3 × 3 × 5.'),
      makeQ('Faktorisasi prima dari 12 adalah ...',['2² × 3','2 × 6','3 × 4','2 × 2 × 2'],0,'12 = 2 × 2 × 3.'),
      makeQ('Faktorisasi prima dari 30 adalah ...',['2 × 3 × 5','2 × 15','3 × 10','5 × 6'],0,'30 = 2 × 3 × 5.'),
      makeQ('Nilai dari 2³ × 5 adalah ...',['20','30','40','50'],2,'2³ × 5 = 8 × 5 = 40.'),
      makeQ('Faktorisasi prima dari 50 adalah ...',['2 × 5²','2² × 5','5 × 10','2 × 25'],0,'50 = 2 × 5 × 5.'),
      makeQ('Faktor prima dari 42 adalah ...',['2, 3, 7','2, 4, 7','3, 6, 7','1, 2, 3'],0,'42 = 2 × 3 × 7.'),
      makeQ('Faktorisasi prima dari 100 adalah ...',['2² × 5²','2 × 50','4 × 25','10 × 10'],0,'100 = 2 × 2 × 5 × 5.')
    ]
  },
  {
    id: 5,
    title: 'Ujian Penjaga Prima',
    place: 'Menara',
    icon: '🛡️',
    topic: 'Uji Primalitas',
    lesson: 'Untuk menguji apakah bilangan n merupakan bilangan prima, cukup periksa pembagi bilangan prima dari 2 sampai √n. Jika tidak ada pembagi yang menghasilkan sisa 0, maka n adalah prima.',
    questions: [
      makeQ('29 adalah bilangan prima karena ...',['Bilangan ganjil','Tidak habis dibagi 2, 3, atau 5','Lebih kecil dari 30','Kelipatan 7'],1,'Tidak ada bilangan prima sampai √29 yang membagi 29.'),
      makeQ('Bilangan komposit berikut adalah ...',['31','37','41','39'],3,'39 habis dibagi 3.'),
      makeQ('Pembagi prima yang perlu diperiksa untuk 49 adalah ...',['2, 3','2, 3, 5, 7','2, 4, 6','Semua sampai 49'],1,'√49 = 7.'),
      makeQ('Jika tidak ditemukan pembagi hingga √n, maka n ...',['Komposit','Prima','Selalu genap','Selalu ganjil'],1,'Tidak memiliki faktor selain 1 dan dirinya sendiri.'),
      makeQ('Bilangan 51 merupakan komposit karena ...',['Habis dibagi 3','Habis dibagi 2','Bilangan prima','Tidak memiliki faktor'],0,'5 + 1 = 6, sehingga 51 habis dibagi 3.'),
      makeQ('Akar kuadrat dari 81 adalah ...',['7','8','9','10'],2,'9 × 9 = 81.'),
      makeQ('Bilangan prima di antara 20 dan 30 adalah ...',['21','23','25','27'],1,'23 merupakan bilangan prima.'),
      makeQ('Bilangan 91 bukan prima karena ...',['91 = 7 × 13','91 = 2 × 45','91 = 3 × 30','91 tidak punya faktor'],0,'91 dapat dibagi 7 dan 13.'),
      makeQ('Untuk menguji 37, cukup periksa pembagi prima sampai ...',['3','5','7','37'],1,'√37 sekitar 6,08 sehingga cukup memeriksa 2, 3, dan 5.'),
      makeQ('Bilangan berikut yang prima adalah ...',['33','35','43','49'],2,'43 tidak habis dibagi 2, 3, atau 5.')
    ]
  },
  {
    id: 6,
    title: 'Misi Terakhir',
    place: 'Puncak',
    icon: '🏔️',
    topic: 'Tantangan Gabungan',
    lesson: 'Gabungkan kemampuan mengenali bilangan prima, mencari faktor, menggunakan saringan Eratosthenes, memfaktorkan bilangan, dan menguji keprimaan untuk menyelesaikan misi terakhir.',
    questions: [
      makeQ('Manakah bilangan prima?',['51','57','53','55'],2,'53 tidak habis dibagi 2, 3, 5, atau 7.'),
      makeQ('Faktorisasi prima dari 72 adalah ...',['2³ × 3²','2 × 36','8 × 9','2² × 18'],0,'72 = 2 × 2 × 2 × 3 × 3.'),
      makeQ('Bilangan prima antara 10 dan 20 adalah ...',['10, 12, 14, 16, 18','11, 13, 17, 19','11, 15, 17, 19','13, 15, 17'],1,'11, 13, 17, dan 19 adalah bilangan prima.'),
      makeQ('Faktor prima dari 60 adalah ...',['2, 3, 5','1, 2, 3, 5, 60','2, 4, 6, 10','3, 4, 5'],0,'60 = 2² × 3 × 5.'),
      makeQ('Faktorisasi prima dari 90 adalah ...',['2 × 3² × 5','2 × 5²','3 × 30','9 × 10'],0,'90 = 2 × 3 × 3 × 5.'),
      makeQ('Bilangan prima terkecil yang lebih besar dari 20 adalah ...',['21','22','23','25'],2,'23 adalah bilangan prima.'),
      makeQ('Banyak faktor positif dari 16 adalah ...',['3','4','5','6'],2,'Faktor 16 adalah 1, 2, 4, 8, dan 16.'),
      makeQ('Hasil faktorisasi 2² × 3 × 7 adalah ...',['42','56','84','96'],2,'4 × 3 × 7 = 84.'),
      makeQ('Bilangan yang merupakan kelipatan 5 sekaligus komposit adalah ...',['7','11','15','13'],2,'15 = 3 × 5.'),
      makeQ('Bilangan prima antara 30 dan 40 adalah ...',['31, 37','33, 35','32, 34','35, 39'],0,'31 dan 37 merupakan bilangan prima.')
    ]
  }
];

// ==========================================

// ==========================================
// PRIMEQUEST RPG - STATE DAN PENYIMPANAN
// ==========================================

const defaultState = {
  unlocked: 1,
  scores: {},
  completed: [],
  total: 0,
  xp: 0,
  coins: 0,
  badges: []
};

let state = loadState();
let current = 'home';
let activeLevel = 1;
let questionIndex = 0;
let chosen = null;
let answered = false;
let missionScore = 0;
let missionCorrect = 0;
let sieveLimit = 30;
let sieveStep = 0;
let factorNumber = 60;
let playerName = localStorage.getItem('primequest-player') || 'Penjelajah';

const guardians = [
  { name: 'Eldrin', role: 'Penjaga Gerbang', avatar: '🧙', greeting: 'Selamat datang, Penjelajah! Gerbang ini hanya terbuka bagi mereka yang memahami rahasia bilangan.' },
  { name: 'Sylva', role: 'Peri Hutan Faktor', avatar: '🧝', greeting: 'Hutan ini dipenuhi angka tersembunyi. Temukan faktor-faktornya untuk membuka jalan!' },
  { name: 'Orion', role: 'Penjaga Labirin', avatar: '🧙‍♂️', greeting: 'Labirin ini penuh angka pengalih. Gunakan Saringan Eratosthenes untuk menemukan jalan yang benar!' },
  { name: 'Aurelia', role: 'Penjaga Kuil', avatar: '👸', greeting: 'Di dalam kuil ini tersimpan rahasia faktorisasi. Pecahkan susunan angka untuk melanjutkan perjalanan!' },
  { name: 'Drakon', role: 'Penjaga Menara', avatar: '🐉', greeting: 'Buktikan bahwa kamu mampu menguji keprimaan bilangan. Tidak semua angka adalah bilangan prima!' },
  { name: 'Aether', role: 'Penjaga Puncak', avatar: '🦉', greeting: 'Inilah ujian terakhir. Satukan semua pengetahuanmu dan buktikan bahwa kamu layak menjadi Penjelajah Prima!' }
];

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem('primequest-save') || '{}');
    return {
      ...defaultState,
      ...saved,
      scores: saved.scores || {},
      completed: saved.completed || [],
      badges: saved.badges || []
    };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem('primequest-save', JSON.stringify(state));
}

function level() {
  return levelData[activeLevel - 1];
}

function guardian() {
  return guardians[activeLevel - 1];
}

function primesUpTo(n) {
  const isPrime = Array(n + 1).fill(true);
  isPrime[0] = false;
  isPrime[1] = false;

  for (let p = 2; p * p <= n; p++) {
    if (isPrime[p]) {
      for (let k = p * p; k <= n; k += p) {
        isPrime[k] = false;
      }
    }
  }

  return Array.from({ length: Math.max(0, n - 1) }, (_, i) => i + 2)
    .filter(value => isPrime[value]);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function playerRank() {
  if (state.xp >= 500) return 'Legenda Prima';
  if (state.xp >= 300) return 'Penjelajah Ahli';
  if (state.xp >= 150) return 'Petualang Hebat';
  if (state.xp >= 50) return 'Penjelajah Muda';
  return 'Pemula';
}

function badgeForLevel(id) {
  const names = [
    'Penakluk Gerbang',
    'Sahabat Faktor',
    'Ahli Saringan',
    'Master Faktorisasi',
    'Penjaga Prima',
    'Legenda PrimeQuest'
  ];
  return names[id - 1];
}

// ==========================================
// RENDER UTAMA
// ==========================================

function render() {
  const app = document.querySelector('#app');

  app.innerHTML = `
    <div class="game-shell">
      <header class="game-topbar">
        <button class="game-brand" data-action="home">
          <span class="brand-crystal">✦</span>
          <span>
            <strong>PRIMEQUEST</strong>
            <small>THE PRIME LANDS</small>
          </span>
        </button>

        <div class="player-hud">
          <div class="hud-player">
            <span class="hud-avatar">🧙</span>
            <span>
              <strong>${escapeHTML(playerName)}</strong>
              <small>${playerRank()}</small>
            </span>
          </div>
          <span class="hud-stat">⭐ ${state.xp} XP</span>
          <span class="hud-stat">🪙 ${state.coins}</span>
        </div>
      </header>

      <main id="screen" class="game-screen"></main>

      <footer class="game-footer">
        ✦ PRIMEQUEST • LEARN, EXPLORE, AND CONQUER ✦
      </footer>
    </div>
  `;

  const screen = document.querySelector('#screen');

  const views = {
    home: homeView,
    instructions: instructionsView,
    map: mapView,
    story: storyView,
    lesson: lessonView,
    mission: missionView,
    result: resultView,
    sieve: sieveView,
    factor: factorView
  };

  screen.innerHTML = (views[current] || homeView)();
  bindEvents();
}

// ==========================================
// KOMPONEN KARAKTER DAN DIALOG
// ==========================================

function characterDialog(name, role, avatar, message) {
  return `
    <div class="character-dialog">
      <div class="character-portrait">${avatar}</div>
      <div class="dialog-content">
        <div class="dialog-name">${name} <span>${role}</span></div>
        <p>${message}</p>
      </div>
    </div>
  `;
}

// ==========================================
// BERANDA GAME
// ==========================================

function homeView() {
  return `
    <section class="rpg-home">
      <div class="home-stars">✦　✧　✦　　 ✧　✦</div>

      <div class="home-story">
        <div class="game-tag">✧ A FANTASY MATHEMATICAL ADVENTURE ✧</div>
        <h1>THE LEGEND OF<br><span>PRIMEQUEST</span></h1>
        <p>
          Enam wilayah misterius. Puluhan teka-teki angka.
          Satu petualangan untuk menemukan rahasia Bilangan Prima.
        </p>

        <div class="home-player-card">
          <div class="home-character">🧙</div>
          <div>
            <small>SELAMAT DATANG, PENJELAJAH</small>
            <h3>${escapeHTML(playerName)}</h3>
            <span>${playerRank()}</span>
          </div>
        </div>

        <div class="home-actions">
          <button class="game-button gold-button" data-action="start">
            ⚔ MULAI PETUALANGAN
          </button>
          <button class="game-button dark-button" data-action="instructions">
            📜 CARA BERMAIN
          </button>
        </div>

        <div class="home-achievements">
          <span>🗺️ 6 Wilayah</span>
          <span>⚔️ 60 Tantangan</span>
          <span>🏆 ${state.completed.length}/6 Ditaklukkan</span>
        </div>
      </div>

      <div class="home-world">
        <div class="world-moon"></div>
        <div class="world-cloud cloud-a">☁</div>
        <div class="world-cloud cloud-b">☁</div>
        <div class="world-mountain mountain-a"></div>
        <div class="world-mountain mountain-b"></div>
        <div class="world-castle">🏰</div>
        <div class="world-island">🌴</div>
        <div class="world-crystal">💎</div>
        <div class="world-title">THE LOST KINGDOM</div>
      </div>
    </section>

    <section class="home-quest-panel">
      <div>
        <small>MAIN QUEST</small>
        <h2>Temukan Enam Kristal Prima</h2>
        <p>Selesaikan misi di setiap wilayah untuk mengumpulkan kekuatan dan membuka jalan menuju puncak.</p>
      </div>
      <div class="quest-progress">
        <strong>${state.completed.length}/6</strong>
        <span>Wilayah selesai</span>
      </div>
    </section>
  `;
}

// ==========================================
// PETUNJUK
// ==========================================

function instructionsView() {
  return `
    <section class="rpg-page-heading">
      <div class="game-tag">PLAYER GUIDE</div>
      <h1>📜 Panduan Petualang</h1>
      <p>Pelajari cara menjelajahi dunia PrimeQuest.</p>
    </section>

    <div class="rpg-guide-grid">
      <article class="rpg-guide-card">
        <span>🗺️</span>
        <h3>Jelajahi Dunia</h3>
        <p>Pilih pulau yang sudah terbuka pada peta petualangan.</p>
      </article>
      <article class="rpg-guide-card">
        <span>📖</span>
        <h3>Pelajari Pengetahuan</h3>
        <p>Baca gulungan materi untuk memperoleh bekal sebelum bertarung.</p>
      </article>
      <article class="rpg-guide-card">
        <span>⚔️</span>
        <h3>Selesaikan Tantangan</h3>
        <p>Jawab sepuluh tantangan untuk menaklukkan setiap wilayah.</p>
      </article>
      <article class="rpg-guide-card">
        <span>🏆</span>
        <h3>Kumpulkan Hadiah</h3>
        <p>Dapatkan XP, koin, dan lencana dari setiap misi yang berhasil.</p>
      </article>
    </div>

    <div class="center-actions">
      <button class="game-button gold-button" data-action="start">🗺️ BUKA PETA</button>
      <button class="game-button dark-button" data-action="home">KEMBALI</button>
    </div>
  `;
}

// ==========================================
// PETA DUNIA
// ==========================================

function mapView() {
  const positions = [
    { x: 12, y: 66 },
    { x: 29, y: 37 },
    { x: 47, y: 66 },
    { x: 65, y: 36 },
    { x: 82, y: 62 },
    { x: 88, y: 17 }
  ];

  return `
    <section class="rpg-page-heading map-heading">
      <div class="game-tag">✧ WORLD EXPLORATION ✧</div>
      <h1>🌍 Dunia PrimeQuest</h1>
      <p>Pilih wilayah dan lanjutkan perjalananmu.</p>
    </section>

    <div class="world-status-bar">
      <span>🧭 ${escapeHTML(playerName)}</span>
      <span>⭐ ${state.xp} XP</span>
      <span>🪙 ${state.coins} Koin</span>
      <span>🏆 ${state.completed.length}/6 Wilayah</span>
    </div>

    <section class="island-map rpg-island-map">
      <div class="map-sun"></div>
      <div class="map-cloud cloud-one">☁</div>
      <div class="map-cloud cloud-two">☁</div>
      <div class="map-cloud cloud-three">☁</div>
      <div class="map-compass">N<br>✦</div>
      <svg class="map-route" viewBox="0 0 1000 420"
     preserveAspectRatio="none"
     aria-hidden="true">
  <defs>
    <marker id="route-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#fff0bd"/>
    </marker>
  </defs>

  <g fill="none"
     stroke="#fff0bd"
     stroke-width="5"
     stroke-dasharray="10 9"
     stroke-linecap="round"
     marker-end="url(#route-arrow)">

    <path d="M120 277 Q190 190 290 155"/>
    <path d="M290 155 Q380 190 470 277"/>
    <path d="M470 277 Q560 190 650 151"/>
    <path d="M650 151 Q750 180 820 260"/>
    <path d="M820 260 Q900 180 880 71"/>
  </g>
</svg>

      ${levelData.map((l, index) => {
        const unlocked = l.id <= state.unlocked;
        const done = state.completed.includes(l.id);
        const pos = positions[index];

        return `
          <button
            class="island-node island-${l.id} ${unlocked ? 'unlocked' : 'locked'} ${done ? 'completed' : ''}"
            data-level="${l.id}"
            style="--island-x:${pos.x}%;--island-y:${pos.y}%"
            ${unlocked ? '' : 'disabled'}
          >
            <span class="island-number">${done ? '✓' : l.id}</span>
            <span class="island-art">${unlocked ? l.icon : '🔒'}</span>
            <span class="island-name">${l.title}</span>
            <span class="island-status">${done ? '✦ SELESAI' : unlocked ? 'JELAJAHI ➜' : 'TERKUNCI'}</span>
          </button>
        `;
      }).join('')}

      <div class="map-ship">⛵</div>
      <div class="map-water-label">LAUTAN PENGETAHUAN</div>
      <div class="map-treasure">💎</div>
      <div class="map-player-marker">🧙</div>
    </section>

    <div class="map-legend">
      <span><i class="legend-open"></i> Terbuka</span>
      <span><i class="legend-done"></i> Selesai</span>
      <span><i class="legend-lock"></i> Terkunci</span>
    </div>

    <section class="rpg-tool-panel">
      <h3>🎒 Peralatan Penjelajah</h3>
      <button class="game-button blue-button" data-action="sieve">🌀 Saringan Eratosthenes</button>
      <button class="game-button blue-button" data-action="factor">🌳 Pohon Faktor</button>
      <button class="game-button dark-button" data-action="home">← Beranda</button>
    </section>
  `;
}

// ==========================================
// CERITA SEBELUM MEMASUKI LEVEL
// ==========================================

function storyView() {
  const l = level();
  const g = guardian();

  return `
    <section class="story-scene">
      <div class="story-background">
        <div class="story-stars">✦　✧　✦　✧　✦</div>
        <div class="story-location">${l.icon}</div>
        <div class="story-location-name">${l.place.toUpperCase()}</div>
      </div>

      ${characterDialog(g.name, g.role, g.avatar, g.greeting)}

      <div class="story-quest-box">
        <div class="game-tag">NEW QUEST UNLOCKED</div>
        <h1>${l.title}</h1>
        <p>${l.topic}</p>
        <div class="quest-reward-preview">
          <span>⭐ Hadiah hingga ${l.questions.length * 10} XP</span>
          <span>🪙 Koin petualangan</span>
        </div>
      </div>

      <div class="center-actions">
        <button class="game-button gold-button" data-action="lesson">
          📖 PELAJARI MISI
        </button>
        <button class="game-button dark-button" data-action="map">
          KEMBALI KE PETA
        </button>
      </div>
    </section>
  `;
}

// ==========================================
// MATERI SEBAGAI BUKU PENGETAHUAN
// ==========================================

function lessonView() {
  const l = level();
  const g = guardian();

  return `
    <section class="rpg-page-heading">
      <div class="game-tag">ANCIENT KNOWLEDGE • LEVEL ${l.id}</div>
      <h1>${l.icon} ${l.title}</h1>
      <p>Pelajari pengetahuan untuk menyelesaikan misi.</p>
    </section>

    ${characterDialog(g.name, g.role, g.avatar, 'Sebelum melanjutkan, pelajari gulungan pengetahuan ini. Pengetahuan adalah senjata terbaik seorang petualang!')}

    <article class="ancient-book">
      <div class="book-ribbon">📜 GULUNGAN PENGETAHUAN</div>
      <div class="book-decoration">✦</div>
      <h2>${l.topic}</h2>
      <p>${l.lesson}</p>
      <div class="book-tip">
        <strong>💡 CATATAN PENJELAJAH</strong>
        <p>Pahami konsep ini. Kamu dapat kembali membaca materi kapan saja.</p>
      </div>
    </article>

    <div class="center-actions">
      <button class="game-button dark-button" data-action="map">← PETA DUNIA</button>
      <button class="game-button gold-button" data-action="mission">⚔ MULAI TANTANGAN</button>
    </div>
  `;
}

// ==========================================
// TANTANGAN / PERTARUNGAN
// ==========================================

function missionView() {
  const l = level();
  const q = l.questions[questionIndex];
  const g = guardian();

  return `
    <section class="battle-scene">
      <div class="battle-header">
        <span class="battle-location">${l.icon} ${l.title}</span>
        <span class="battle-xp">⭐ ${state.xp + missionScore} XP</span>
      </div>

      <div class="battle-arena">
        <div class="battle-guardian">
          <div class="guardian-avatar">${g.avatar}</div>
          <div>
            <strong>${g.name}</strong>
            <small>${g.role}</small>
          </div>
        </div>
        <div class="battle-message">
          <span>⚔️ TANTANGAN ${questionIndex + 1}/${l.questions.length}</span>
          <p>${questionIndex === 0 ? 'Buktikan kemampuanmu untuk melewati wilayah ini!' : 'Lanjutkan perjuanganmu, Penjelajah!'}</p>
        </div>
      </div>

      <div class="battle-progress">
        <div class="battle-progress-label">
          <span>PROGRES MISI</span>
          <strong>${questionIndex + 1} / ${l.questions.length}</strong>
        </div>
        <div class="mission-progress">
          <div style="width:${(questionIndex + 1) / l.questions.length * 100}%"></div>
        </div>
      </div>

      <article class="battle-question">
        <div class="game-tag">⚡ PUZZLE CHALLENGE</div>
        <h2>${q.q}</h2>

        <div class="answer-list rpg-answer-list">
          ${q.options.map((opt, i) => `
            <button
              class="answer-option ${chosen === i ? 'selected' : ''} ${answered && i === q.answer ? 'correct' : ''} ${answered && chosen === i && i !== q.answer ? 'wrong' : ''}"
              data-answer="${i}"
              ${answered ? 'disabled' : ''}
            >
              <span class="option-letter">${String.fromCharCode(65 + i)}</span>
              ${opt}
            </button>
          `).join('')}
        </div>

        ${answered ? `
          <div class="feedback ${chosen === q.answer ? 'good' : 'oops'} rpg-feedback">
            <strong>${chosen === q.answer ? '✨ SERANGAN BERHASIL! +10 XP' : '🛡️ BELUM BERHASIL!'}</strong>
            <p>${q.explain}</p>
          </div>
        ` : ''}

        <div class="question-actions">
          ${answered && chosen === q.answer
            ? `<button class="game-button gold-button" data-action="next">${questionIndex === l.questions.length - 1 ? '🏆 SELESAIKAN MISI' : 'LANJUTKAN ➜'}</button>`
            : answered
              ? `<button class="game-button blue-button" data-action="retry">↻ COBA LAGI</button>`
              : `<button class="game-button gold-button" data-action="check" ${chosen === null ? 'disabled' : ''}>⚔ PERIKSA JAWABAN</button>`
          }
        </div>
      </article>
    </section>
  `;
}

// ==========================================
// HADIAH DAN HASIL MISI
// ==========================================

function resultView() {
  const l = level();
  const score = state.scores[l.id] || 0;
  const badge = badgeForLevel(l.id);

  return `
    <section class="victory-scene">
      <div class="victory-sparkles">✦ ✧ ✦ ✧ ✦</div>
      <div class="victory-trophy">🏆</div>
      <div class="game-tag">QUEST COMPLETED</div>
      <h1>WILAYAH DITAKLUKKAN!</h1>
      <h2>${l.title}</h2>
      <p>Penjelajah berhasil menyelesaikan tantangan di wilayah ini.</p>

      <div class="reward-chest">🎁</div>

      <div class="reward-panel">
        <div><strong>+${score}</strong><span>XP Misi</span></div>
        <div><strong>+${missionCorrect * 5}</strong><span>Koin</span></div>
        <div><strong>${missionCorrect}/10</strong><span>Jawaban Benar</span></div>
      </div>

      <div class="earned-badge">
        <span>🏅</span>
        <div>
          <small>LENCANA DIPEROLEH</small>
          <strong>${badge}</strong>
        </div>
      </div>

      <div class="result-actions">
        <button class="game-button gold-button" data-action="map">🗺️ KEMBALI KE PETA</button>
        <button class="game-button dark-button" data-action="home">BERANDA</button>
      </div>

      <p class="completion-note">
        ${state.unlocked > l.id ? '✨ Wilayah berikutnya telah terbuka!' : 'Kamu telah menyelesaikan seluruh wilayah yang tersedia!'}
      </p>
    </section>
  `;
}

// ==========================================
// SIMULASI SARINGAN ERATOSTHENES
// ==========================================

function sieveView() {
  const numbers = Array.from({ length: sieveLimit - 1 }, (_, i) => i + 2);
  const primeSteps = primesUpTo(Math.floor(Math.sqrt(sieveLimit)));
  const crossed = new Set();

  primeSteps.slice(0, sieveStep).forEach(p => {
    for (let k = p * p; k <= sieveLimit; k += p) {
      crossed.add(k);
    }
  });

  const finalPrimes = primesUpTo(sieveLimit);
  const activePrime = primeSteps[sieveStep - 1];

  return `
    <section class="rpg-page-heading">
      <div class="game-tag">MAGIC LABORATORY</div>
      <h1>🌀 Saringan Eratosthenes</h1>
      <p>Gunakan alat ajaib untuk menemukan bilangan prima.</p>
    </section>

    <article class="ancient-book tool-book">
      <label for="sieveLimit">Batas bilangan (10–60)</label>
      <div class="sieve-control">
        <input type="number" id="sieveLimit" min="10" max="60" value="${sieveLimit}">
        <button class="game-button blue-button" data-action="sieve-update">TERAPKAN</button>
      </div>

      <div class="map-legend">
        <span><i class="legend-open"></i> Belum dicoret</span>
        <span><i class="legend-done"></i> Bilangan prima</span>
        <span><i class="legend-lock"></i> Komposit tersaring</span>
      </div>

      <div class="number-grid">
        ${numbers.map(n => {
          const prime = finalPrimes.includes(n);
          const eliminated = crossed.has(n);
          return `
            <span class="number-cell ${prime ? (sieveStep === primeSteps.length ? 'prime' : '') : eliminated ? 'eliminated' : ''}">
              ${n}
            </span>
          `;
        }).join('')}
      </div>

      <div class="sieve-result">
        <strong>🔎 Tahap penyaringan</strong>
        <p>${sieveStep === 0
          ? 'Mulai penyaringan untuk menemukan kelipatan bilangan prima.'
          : `Sekarang kita telah menyaring kelipatan ${activePrime}.`
        }</p>
        <strong>Bilangan prima sampai ${sieveLimit}:</strong>
        <p>${sieveStep === primeSteps.length ? finalPrimes.join(', ') : 'Selesaikan seluruh tahap untuk melihat hasil akhir.'}</p>
        <small>Tahap ${sieveStep} dari ${primeSteps.length}</small>
      </div>

      <div class="center-actions">
        <button class="game-button gold-button" data-action="sieve-step" ${sieveStep >= primeSteps.length ? 'disabled' : ''}>⚡ LANGKAH BERIKUTNYA</button>
        <button class="game-button blue-button" data-action="sieve-reset">↻ ULANGI</button>
      </div>
    </article>

    <div class="center-actions">
      <button class="game-button dark-button" data-action="map">← KEMBALI KE PETA</button>
    </div>
  `;
}

// ==========================================
// POHON FAKTOR
// ==========================================

function factorTreeView(n) {
  if (n <= 1 || !Number.isInteger(n)) {
    return '<p>Masukkan bilangan bulat lebih besar dari 1.</p>';
  }

  if (primesUpTo(n).includes(n)) {
    return `<div class="factor-leaf">🌟 ${n}<small>Bilangan Prima</small></div>`;
  }

  let divisor = 2;
  while (n % divisor !== 0) divisor++;

  return `
    <div class="factor-branch">
      <div class="factor-parent">${n}</div>
      <div class="factor-children">
        ${factorTreeView(divisor)}
        ${factorTreeView(n / divisor)}
      </div>
    </div>
  `;
}

function factorView() {
  const factors = [];
  let remaining = factorNumber;

  for (let p = 2; p <= remaining; p++) {
    while (remaining % p === 0) {
      factors.push(p);
      remaining /= p;
    }
  }

  return `
    <section class="rpg-page-heading">
      <div class="game-tag">ANCIENT TREE OF FACTORS</div>
      <h1>🌳 Pohon Faktor</h1>
      <p>Temukan susunan faktor prima dari sebuah bilangan.</p>
    </section>

    <article class="ancient-book tool-book">
      <label for="factorInput">Masukkan bilangan (2–500)</label>
      <div class="sieve-control">
        <input type="number" id="factorInput" min="2" max="500" value="${factorNumber}">
        <button class="game-button blue-button" data-action="factor-update">BUAT POHON</button>
      </div>

      <div class="factor-tree">
        ${factorTreeView(factorNumber)}
      </div>

      <div class="sieve-result">
        <strong>✨ Faktorisasi prima:</strong>
        <p>${factorNumber} = ${factors.join(' × ')}</p>
      </div>
    </article>

    <div class="center-actions">
      <button class="game-button dark-button" data-action="map">← KEMBALI KE PETA</button>
    </div>
  `;
}

// ==========================================
// EVENT LISTENER
// ==========================================

function bindEvents() {
  document.querySelectorAll('[data-action]').forEach(el => {
    el.addEventListener('click', () => action(el.dataset.action));
  });

  document.querySelectorAll('[data-level]').forEach(el => {
    el.addEventListener('click', () => {
      activeLevel = Number(el.dataset.level);
      current = 'story';
      render();
    });
  });

  document.querySelectorAll('[data-answer]').forEach(el => {
    el.addEventListener('click', () => {
      if (!answered) {
        chosen = Number(el.dataset.answer);
        render();
      }
    });
  });
}

// ==========================================
// PENGATURAN AKSI
// ==========================================

function action(a) {
  if (a === 'home') {
    current = 'home';
  }

  else if (a === 'start' || a === 'map') {
    current = 'map';
  }

  else if (a === 'instructions') {
    current = 'instructions';
  }

  else if (a === 'lesson') {
    current = 'lesson';
  }

  else if (a === 'mission') {
    current = 'mission';
    questionIndex = 0;
    chosen = null;
    answered = false;
    missionScore = 0;
    missionCorrect = 0;
  }

  else if (a === 'check') {
    if (chosen === null) return;

    answered = true;

    if (chosen === level().questions[questionIndex].answer) {
      missionScore += 10;
      missionCorrect++;
    }
  }

  else if (a === 'retry') {
    answered = false;
    chosen = null;
  }

  else if (a === 'next') {
    const l = level();

    if (questionIndex < l.questions.length - 1) {
      questionIndex++;
      chosen = null;
      answered = false;
    } else {
      const oldScore = Number(state.scores[l.id] || 0);
      const newScore = missionScore;

      // Hanya menambahkan selisih skor terbaik agar replay tidak menggandakan total.
      if (newScore > oldScore) {
        state.total += newScore - oldScore;
        state.scores[l.id] = newScore;
      }

      // XP dan koin diberikan untuk jawaban benar pada sesi ini.
      state.xp += missionScore;
      state.coins += missionCorrect * 5;

      if (!state.completed.includes(l.id)) {
        state.completed.push(l.id);
      }

      state.unlocked = Math.max(state.unlocked, Math.min(6, l.id + 1));

      const badge = badgeForLevel(l.id);
      if (!state.badges.includes(badge)) {
        state.badges.push(badge);
      }

      saveState();
      current = 'result';
    }
  }

  else if (a === 'reset') {
    if (confirm('Yakin ingin menghapus seluruh progres PrimeQuest?')) {
      state = { ...defaultState, scores: {}, completed: [], badges: {} };
      state.badges = [];
      saveState();
      current = 'map';
    }
  }

  else if (a === 'sieve') {
    current = 'sieve';
  }

  else if (a === 'sieve-update') {
    const input = document.getElementById('sieveLimit');
    sieveLimit = Math.min(60, Math.max(10, Number(input?.value) || 30));
    sieveStep = 0;
    current = 'sieve';
  }

  else if (a === 'sieve-step') {
    const maxStep = primesUpTo(Math.floor(Math.sqrt(sieveLimit))).length;
    sieveStep = Math.min(maxStep, sieveStep + 1);
  }

  else if (a === 'sieve-reset') {
    sieveStep = 0;
  }

  else if (a === 'factor') {
    current = 'factor';
  }

  else if (a === 'factor-update') {
    const input = document.getElementById('factorInput');
    factorNumber = Math.min(500, Math.max(2, Math.floor(Number(input?.value) || 60)));
    current = 'factor';
  }

  render();
}

// ==========================================
// MULAI GAME
// ==========================================

render();
