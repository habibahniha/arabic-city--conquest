const TEAM_COLORS = ["#dc2626", "#2563eb", "#16a34a", "#d97706"];
const DEFAULT_NAMES = ["Tim Al-Quds", "Tim Al-Qahirah", "Tim Bagdad", "Tim Dimasyq"];

// RINGKASAN MATERI KOMPLEKS A - F
const MATERIALS = {
  A: {
    title: "Kompleks A: Mufradat (Kosakata Lingkungan Sekolah & Rumah)",
    summary: "Mufradat adalah perbendaharaan kosakata Bahasa Arab. Kuasai arti kata benda sehari-hari berikut sebelum membeli petak di Kompleks A:",
    items: [
      { ar: "مَكْتَبَةٌ (Maktabatun)", id: "Perpustakaan / Toko Buku" },
      { ar: "مُخْتَبَرٌ (Mukhtabarun)", id: "Laboratorium" },
      { ar: "مَقْصَفٌ (Maqshafun)", id: "Kantin Sekolah" },
      { ar: "مُسْتَشْفَى (Mustasyfa)", id: "Rumah Sakit" },
      { ar: "مَطَارٌ (Mathaarun)", id: "Bandara" },
      { ar: "حَدِيقَةٌ (Hadiiqatun)", id: "Taman / Kebun" }
    ]
  },
  B: {
    title: "Kompleks B: Nahwu (Kaidah Dasar Susunan Kalimat)",
    summary: "Ilmu Nahwu mempelajari perubahan harakat akhir kata sesuai kedudukannya dalam kalimat:",
    items: [
      { ar: "مُبْتَدَأٌ وَ خَبَرٌ (Mubtada & Khabar)", id: "Subjek & Predikat dalam jumlah ismiyyah — keduanya berharakat Rafa' (Dhammah). Contoh: الْعِلْمُ نُورٌ" },
      { ar: "فَاعِلٌ (Fa'il / Pelaku)", id: "Pelaku pekerjaan selalu Rafa' (Dhammah). Contoh: ذَهَبَ الطَّالِبُ" },
      { ar: "مَفْعُولٌ بِهِ (Maf'ul Bih / Objek)", id: "Objek pekerjaan selalu Nashab (Fathah). Contoh: قَرَأَ الطَّالِبُ الْكِتَابَ" },
      { ar: "حَرْفُ الْجَرِّ (Huruf Jar)", id: "Huruf seperti فِي, إِلَى, عَلَى, مِنْ membuat kata setelahnya berharakat Kasrah. Contoh: فِي الْفَصْلِ" }
    ]
  },
  C: {
    title: "Kompleks C: Shorof (Perubahan Bentuk Kata / Tashrif)",
    summary: "Ilmu Shorof membahas perubahan bentuk kata kerja (Fi'il) dan kata benda turunan:",
    items: [
      { ar: "فِعْلٌ مَاضٍ (Fi'il Madhi)", id: "Kata kerja bentuk lampau. Contoh: كَتَبَ (telah menulis), ذَهَبَ (telah pergi)" },
      { ar: "فِعْلٌ مُضَارِعٌ (Fi'il Mudhari')", id: "Kata kerja sedang/akan dilakukan. Contoh: يَكْتُبُ (sedang menulis), يَذْهَبُ (sedang pergi)" },
      { ar: "فِعْلُ الْأَمْرِ (Fi'il Amr)", id: "Kata kerja perintah. Contoh: اُكْتُبْ (tulislah!), اِجْلِسْ (duduklah!)" },
      { ar: "اِسْمُ الْفَاعِلِ (Isim Fa'il)", id: "Kata benda bermakna pelaku (pola فَاعِلٌ). Contoh: كَاتِبٌ (penulis), طَالِبٌ (penuntut ilmu)" }
    ]
  },
  D: {
    title: "Kompleks D: Qira'ah (Pemahaman Teks Bacaan)",
    summary: "Kunci memahami teks Qira'ah adalah mengenali kata kunci waktu, tempat, dan aktivitas utama:",
    items: [
      { ar: "فِي الصَّبَاحِ الْبَاكِرِ", id: "Pada pagi hari yang cerah / pagi-pagi sekali" },
      { ar: "يَتَنَاوَلُ الْفُطُورَ", id: "Menyantap sarapan pagi" },
      { ar: "يَسْتَعِيرُ الْكُتُبَ", id: "Meminjam buku-buku (biasanya di perpustakaan)" },
      { ar: "بِالْحَافِلَةِ / سَيْرًا عَلَى الْأَقْدَامِ", id: "Dengan bus / berjalan kaki" }
    ]
  },
  E: {
    title: "Kompleks E: Hiwar (Ungkapan Percakapan Sehari-hari)",
    summary: "Pelajari pasangan tanya-jawab yang lazim dipakai dalam percakapan Bahasa Arab:",
    items: [
      { ar: "كَيْفَ حَالُكَ؟ ← بِخَيْرٍ وَالْحَمْدُ لِلّٰهِ", id: "Apa kabarmu? ← Baik, alhamdulillah" },
      { ar: "مِنْ أَيْنَ أَنْتَ؟ ← أَنَا مِنْ إِنْدُونِيسِيَا", id: "Dari mana asalmu? ← Saya dari Indonesia" },
      { ar: "كَمِ السَّاعَةُ الْآنَ؟ ← السَّاعَةُ السَّابِعَةُ", id: "Jam berapa sekarang? ← Jam tujuh" },
      { ar: "شُكْرًا جَزِيلًا ← عَفْوًا", id: "Terima kasih banyak ← Sama-sama" }
    ]
  },
  F: {
    title: "Kompleks F: Tarjamah (Penerjemahan Arab – Indonesia)",
    summary: "Perhatikan struktur makna utuh (bukan sekadar kata per kata) saat menerjemahkan:",
    items: [
      { ar: "الْعَقْلُ السَّلِيمُ فِي الْجِسْمِ السَّلِيمِ", id: "Akal yang sehat terdapat pada jiwa/tubuh yang sehat" },
      { ar: "مَنْ جَدَّ وَجَدَ", id: "Barang siapa bersungguh-sungguh, ia akan berhasil" },
      { ar: "الْوَقْتُ أَثْمَنُ مِنَ الذَّهَبِ", id: "Waktu itu lebih berharga daripada emas" },
      { ar: "طَلَبُ الْعِلْمِ فَرِيضَةٌ", id: "Menuntut ilmu adalah sebuah kewajiban" }
    ]
  }
};

// 24 PETAK PAPAN (7x7 perimeter)
const BOARD_TILES = [
  { id: 0, type: "start", ar: "اَلْبِدَايَةُ", name: "START", price: 0, group: "special" },
  { id: 1, type: "land", ar: "مَكْتَبَةٌ", name: "Maktabah", price: 120, rent: 60, group: "A", groupName: "Kompleks A • Mufradat" },
  { id: 2, type: "land", ar: "مُخْتَبَرٌ", name: "Mukhtabar", price: 140, rent: 70, group: "A", groupName: "Kompleks A • Mufradat" },
  { id: 3, type: "chance", ar: "فُرْصَةٌ", name: "Furshah", price: 0, group: "special" },
  { id: 4, type: "land", ar: "مَقْصَفٌ", name: "Maqshaf", price: 160, rent: 80, group: "A", groupName: "Kompleks A • Mufradat" },
  { id: 5, type: "land", ar: "مُبْتَدَأٌ", name: "Mubtada", price: 180, rent: 90, group: "B", groupName: "Kompleks B • Nahwu" },
  { id: 6, type: "rest", ar: "اِسْتِرَاحَةٌ", name: "Istirahat", price: 0, group: "special" },
  { id: 7, type: "land", ar: "فَاعِلٌ", name: "Fa'il", price: 200, rent: 100, group: "B", groupName: "Kompleks B • Nahwu" },
  { id: 8, type: "land", ar: "مَفْعُولٌ", name: "Maf'ul Bih", price: 220, rent: 110, group: "B", groupName: "Kompleks B • Nahwu" },
  { id: 9, type: "chest", ar: "صُنْدُوقُ الْخَيْرِ", name: "Dana Kebajikan", price: 0, group: "special" },
  { id: 10, type: "land", ar: "مَاضٍ", name: "Fi'il Madhi", price: 240, rent: 120, group: "C", groupName: "Kompleks C • Shorof" },
  { id: 11, type: "land", ar: "مُضَارِعٌ", name: "Fi'il Mudhari", price: 260, rent: 130, group: "C", groupName: "Kompleks C • Shorof" },
  { id: 12, type: "bonus", ar: "مِحْطَّةُ الْعِلْمِ", name: "Bonus +100", price: 0, group: "special" },
  { id: 13, type: "land", ar: "أَمْرٌ", name: "Fi'il Amr", price: 280, rent: 140, group: "C", groupName: "Kompleks C • Shorof" },
  { id: 14, type: "land", ar: "قِرَاءَةٌ ١", name: "Qira'ah 1", price: 300, rent: 150, group: "D", groupName: "Kompleks D • Qira'ah" },
  { id: 15, type: "chance", ar: "فُرْصَةٌ", name: "Furshah", price: 0, group: "special" },
  { id: 16, type: "land", ar: "قِرَاءَةٌ ٢", name: "Qira'ah 2", price: 320, rent: 160, group: "D", groupName: "Kompleks D • Qira'ah" },
  { id: 17, type: "land", ar: "قِرَاءَةٌ ٣", name: "Qira'ah 3", price: 340, rent: 170, group: "D", groupName: "Kompleks D • Qira'ah" },
  { id: 18, type: "tax", ar: "زَكَاةُ الْعِلْمِ", name: "Infak -100", price: 0, group: "special" },
  { id: 19, type: "land", ar: "حِوَارٌ ١", name: "Hiwar 1", price: 360, rent: 180, group: "E", groupName: "Kompleks E • Hiwar" },
  { id: 20, type: "land", ar: "حِوَارٌ ٢", name: "Hiwar 2", price: 380, rent: 190, group: "E", groupName: "Kompleks E • Hiwar" },
  { id: 21, type: "chest", ar: "صُنْدُوقُ الْخَيْرِ", name: "Dana Kebajikan", price: 0, group: "special" },
  { id: 22, type: "land", ar: "تَرْجَمَةٌ ١", name: "Tarjamah 1", price: 400, rent: 200, group: "F", groupName: "Kompleks F • Tarjamah" },
  { id: 23, type: "land", ar: "تَرْجَمَةٌ ٢", name: "Tarjamah 2", price: 450, rent: 225, group: "F", groupName: "Kompleks F • Tarjamah" }
];

// BANK SOAL PER KOMPLEKS
const QUESTION_BANK = {
  A: [
    { q: "Apa arti kata 'مُخْتَبَرٌ' (Mukhtabarun)?", options: ["Kantin", "Laboratorium", "Perpustakaan", "Bandara"], ans: 1 },
    { q: "Bahasa Arab dari 'Perpustakaan' adalah...", options: ["مَقْصَفٌ", "حَدِيقَةٌ", "مَكْتَبَةٌ", "مُسْتَشْفَى"], ans: 2 },
    { q: "Apa arti dari kata 'مَقْصَفٌ'?", options: ["Kantin sekolah", "Ruang guru", "Taman bermain", "Asrama"], ans: 0 }
  ],
  B: [
    { q: "Dalam kalimat 'ذَهَبَ الطَّالِبُ', kedudukan kata 'الطَّالِبُ' adalah...", options: ["Maf'ul Bih", "Fa'il (Pelaku)", "Khabar", "Jar Majrur"], ans: 1 },
    { q: "Harakat akhir kata setelah huruf jar 'فِي' pada 'فِي الْفَصْلِ' adalah...", options: ["Dhammah", "Fathah", "Kasrah", "Sukun"], ans: 2 },
    { q: "Pada kalimat 'قَرَأَ أَحْمَدُ الْكِتَابَ', kata 'الْكِتَابَ' berharakat fathah karena berfungsi sebagai...", options: ["Mubtada", "Fa'il", "Maf'ul Bih (Objek)", "Na'at"], ans: 2 }
  ],
  C: [
    { q: "Bentuk Fi'il Amr (kata perintah) dari 'كَتَبَ - يَكْتُبُ' adalah...", options: ["كَاتِبٌ", "اُكْتُبْ", "مَكْتُوبٌ", "كِتَابَةٌ"], ans: 1 },
    { q: "Kata 'يَذْهَبُ' termasuk ke dalam jenis kata kerja...", options: ["Fi'il Madhi", "Fi'il Mudhari'", "Fi'il Amr", "Isim Fa'il"], ans: 1 },
    { q: "Kata 'كَاتِبٌ' (penulis) mengikuti wazan/pola...", options: ["فَاعِلٌ (Isim Fa'il)", "مَفْعُولٌ", "فَعَّالٌ", "مِفْعَالٌ"], ans: 0 }
  ],
  D: [
    { q: "Bacalah: 'يَذْهَبُ عُمَرُ إِلَى الْمَكْتَبَةِ لِيَسْتَعِيرَ الْكُتُبَ.' Apa tujuan Umar ke perpustakaan?", options: ["Membeli makanan", "Meminjam buku", "Menemui dokter", "Berolahraga"], ans: 1 },
    { q: "Apa makna ungkapan 'فِي الصَّبَاحِ الْبَاكِرِ' dalam teks bacaan?", options: ["Pada malam hari", "Pada siang terik", "Pada pagi-pagi sekali", "Pada sore hari"], ans: 2 }
  ],
  E: [
    { q: "Jawaban yang paling tepat untuk sapaan 'كَيْفَ حَالُكَ؟' adalah...", options: ["اِسْمِي حَسَنٌ", "بِخَيْرٍ وَالْحَمْدُ لِلّٰهِ", "أَنَا مِنْ جَاكَرْتَا", "السَّاعَةُ الْخَامِسَةُ"], ans: 1 },
    { q: "Jika seseorang berkata 'شُكْرًا جَزِيلًا', balasan yang tepat adalah...", options: ["عَفْوًا", "صَبَاحَ النُّورِ", "إِلَى اللِّقَاءِ", "أَهْلًا وَسَهْلًا"], ans: 0 }
  ],
  F: [
    { q: "Terjemahan yang tepat untuk peribahasa 'مَنْ جَدَّ وَجَدَ' adalah...", options: ["Waktu adalah emas", "Barang siapa bersungguh-sungguh, ia akan berhasil", "Kebersihan sebagian dari iman", "Tuntutlah ilmu sejak buaian"], ans: 1 },
    { q: "Apa arti kalimat 'الْوَقْتُ أَثْمَنُ مِنَ الذَّهَبِ'?", options: ["Buku adalah jendela dunia", "Ilmu lebih utama dari harta", "Waktu itu lebih berharga daripada emas", "Kesehatan itu mahal harganya"], ans: 2 }
  ]
};

const ACTION_CARDS = {
  chance: [
    { text: "Selamat! Tim kamu memenangkan lomba pidato Bahasa Arab. Terima hadiah +150 Dinar!", delta: 150 },
    { text: "Kamu membantu teman menerjemahkan teks Qira'ah. Terima bonus +100 Dinar!", delta: 100 },
    { text: "Terlambat masuk kelas Bahasa Arab. Bayar denda -80 Dinar.", delta: -80 }
  ],
  chest: [
    { text: "Beasiswa prestasi akademik cair! Terima +200 Dinar.", delta: 200 },
    { text: "Beli kamus Al-Munawwir edisi terbaru. Bayar -100 Dinar.", delta: -100 },
    { text: "Menemukan dompet dan mengembalikannya dengan jujur. Terima penghargaan +120 Dinar!", delta: 120 }
  ]
};

let players = [];
let owners = {}; // tileId -> playerIndex
let currentTurn = 0;
let pendingTile = null;
let isBusy = false;

// INIT SETUP INPUTS
const playerCountEl = document.getElementById("player-count");
const teamInputsEl = document.getElementById("team-inputs");

function renderTeamInputs() {
  const count = parseInt(playerCountEl.value, 10);
  teamInputsEl.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const row = document.createElement("div");
    row.className = "team-input-row";
    row.innerHTML = `
      <span class="team-color-dot" style="background:${TEAM_COLORS[i]}"></span>
      <input type="text" id="team-name-${i}" value="${DEFAULT_NAMES[i]}" placeholder="Nama Tim ${i + 1}" />
    `;
    teamInputsEl.appendChild(row);
  }
}

playerCountEl.addEventListener("change", renderTeamInputs);
renderTeamInputs();

// MATERIAL MODAL LOGIC
function renderMaterialTab(key) {
  const mat = MATERIALS[key];
  const body = document.getElementById("material-body");
  body.innerHTML = `
    <h4>${mat.title}</h4>
    <p style="font-size:0.9rem;color:#475569;">${mat.summary}</p>
    <div class="material-grid">
      ${mat.items
        .map(
          (item) => `
        <div class="vocab-card">
          <span class="vocab-ar" dir="rtl">${item.ar}</span>
          <span class="vocab-id">${item.id}</span>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

document.getElementById("material-tabs").addEventListener("click", (e) => {
  if (!e.target.classList.contains("tab-btn")) return;
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  e.target.classList.add("active");
  renderMaterialTab(e.target.dataset.tab);
});

renderMaterialTab("A");

// MODAL OPEN/CLOSE HANDLERS
document.getElementById("btn-open-material-start").onclick = () => {
  document.getElementById("material-modal").classList.remove("hidden");
};
document.getElementById("btn-open-material-game").onclick = () => {
  document.getElementById("material-modal").classList.remove("hidden");
};
document.getElementById("btn-open-rules-start").onclick = () => {
  document.getElementById("rules-modal").classList.remove("hidden");
};

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.close).classList.add("hidden");
  });
});

// GRID COORDINATES FOR 24 PERIMETER TILES ON 7x7 BOARD
function getTileGridPos(index) {
  // Top row: 0..6 -> row 1, col 1..7
  if (index <= 6) return { row: 1, col: index + 1 };
  // Right col: 7..11 -> row 2..6, col 7
  if (index <= 11) return { row: index - 5, col: 7 };
  // Bottom row: 12..18 -> row 7, col 7..1
  if (index <= 18) return { row: 7, col: 19 - index };
  // Left col: 19..23 -> row 6..2, col 1
  return { row: 25 - index, col: 1 };
}

function renderBoard() {
  const board = document.getElementById("board");
  // Remove old tiles if any
  board.querySelectorAll(".tile").forEach((t) => t.remove());

  BOARD_TILES.forEach((tile) => {
    const pos = getTileGridPos(tile.id);
    const el = document.createElement("div");
    el.className = "tile";
    el.style.gridRow = pos.row;
    el.style.gridColumn = pos.col;
    el.id = `tile-${tile.id}`;

    const ownerIdx = owners[tile.id];
    const ownerColor = ownerIdx !== undefined ? TEAM_COLORS[ownerIdx] : "transparent";

    el.innerHTML = `
      <div class="tile-band c-${tile.group.toLowerCase()}"></div>
      <div class="tile-ar" dir="rtl">${tile.ar}</div>
      <div class="tile-name">${tile.name}</div>
      <div class="tile-price">${tile.price > 0 ? tile.price + " D" : ""}</div>
      <div class="tile-tokens" id="tokens-${tile.id}"></div>
      <div class="tile-owner-bar" style="background:${ownerColor}"></div>
    `;
    board.appendChild(el);
  });

  renderTokens();
}

function renderTokens() {
  BOARD_TILES.forEach((t) => {
    const holder = document.getElementById(`tokens-${t.id}`);
    if (holder) holder.innerHTML = "";
  });

  players.forEach((p) => {
    const holder = document.getElementById(`tokens-${p.pos}`);
    if (holder) {
      const dot = document.createElement("span");
      dot.className = "token";
      dot.style.background = p.color;
      dot.title = p.name;
      holder.appendChild(dot);
    }
  });
}

function renderScoreboard() {
  const sb = document.getElementById("scoreboard");
  sb.innerHTML = "";
  players.forEach((p, idx) => {
    const item = document.createElement("div");
    item.className = `score-item ${idx === currentTurn ? "active-turn" : ""}`;
    item.innerHTML = `
      <div class="score-left">
        <span class="team-color-dot" style="background:${p.color}"></span>
        <span>${p.name}</span>
      </div>
      <strong>${p.money} Dinar</strong>
    `;
    sb.appendChild(item);
  });
  document.getElementById("current-turn-name").textContent = players[currentTurn].name;
}

function logMessage(html) {
  document.getElementById("game-log").innerHTML = html;
}

// START GAME
document.getElementById("btn-start-game").addEventListener("click", () => {
  const count = parseInt(playerCountEl.value, 10);
  const startMoney = parseInt(document.getElementById("starting-money").value, 10);
  players = [];
  owners = {};
  currentTurn = 0;

  for (let i = 0; i < count; i++) {
    const input = document.getElementById(`team-name-${i}`);
    players.push({
      name: input.value.trim() || DEFAULT_NAMES[i],
      color: TEAM_COLORS[i],
      money: startMoney,
      pos: 0
    });
  }

  document.getElementById("setup-screen").classList.remove("active");
  document.getElementById("game-screen").classList.add("active");
  renderBoard();
  renderScoreboard();
});

function nextTurn() {
  currentTurn = (currentTurn + 1) % players.length;
  isBusy = false;
  document.getElementById("btn-roll-dice").disabled = false;
  renderScoreboard();
}

// ROLL DICE
document.getElementById("btn-roll-dice").addEventListener("click", () => {
  if (isBusy) return;
  isBusy = true;
  document.getElementById("btn-roll-dice").disabled = true;

  const roll = Math.floor(Math.random() * 6) + 1;
  const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
  document.getElementById("dice-display").textContent = diceFaces[roll - 1];

  const player = players[currentTurn];
  const oldPos = player.pos;
  const newPos = (oldPos + roll) % BOARD_TILES.length;

  let bonusNote = "";
  if (oldPos + roll >= BOARD_TILES.length) {
    player.money += 200;
    bonusNote = " (Melewati START: <strong>+200 Dinar</strong>!)";
  }

  player.pos = newPos;
  renderTokens();
  renderScoreboard();

  const tile = BOARD_TILES[newPos];
  logMessage(`<strong>${player.name}</strong> melempar dadu <strong>${roll}</strong> dan mendarat di <strong>${tile.name}</strong>.${bonusNote}`);

  setTimeout(() => handleTileLanding(tile), 450);
});

function handleTileLanding(tile) {
  const player = players[currentTurn];

  if (tile.type === "start" || tile.type === "rest") {
    nextTurn();
    return;
  }

  if (tile.type === "bonus") {
    player.money += 100;
    logMessage(`<strong>${player.name}</strong> singgah di Mihathatul 'Ilmi dan mendapat <strong>+100 Dinar</strong>!`);
    nextTurn();
    return;
  }

  if (tile.type === "tax") {
    player.money = Math.max(0, player.money - 100);
    logMessage(`<strong>${player.name}</strong> menunaikan Zakat Ilmu sebesar <strong>-100 Dinar</strong>.`);
    nextTurn();
    return;
  }

  if (tile.type === "chance" || tile.type === "chest") {
    const deck = ACTION_CARDS[tile.type];
    const card = deck[Math.floor(Math.random() * deck.length)];
    player.money = Math.max(0, player.money + card.delta);
    document.getElementById("card-title").textContent =
      tile.type === "chance" ? "فُرْصَةٌ (Kartu Kesempatan)" : "صُنْدُوقُ الْخَيْرِ (Dana Kebajikan)";
    document.getElementById("card-text").textContent = card.text;
    document.getElementById("card-modal").classList.remove("hidden");
    renderScoreboard();
    return;
  }

  if (tile.type === "land") {
    const ownerIdx = owners[tile.id];
    if (ownerIdx === undefined) {
      openQuizForTile(tile);
    } else if (ownerIdx === currentTurn) {
      logMessage(`<strong>${player.name}</strong> singgah di tanah miliknya sendiri (<strong>${tile.name}</strong>).`);
      nextTurn();
    } else {
      // Check monopoly (all tiles in same group owned by ownerIdx)
      const groupTiles = BOARD_TILES.filter((t) => t.group === tile.group);
      const isMonopoly = groupTiles.every((t) => owners[t.id] === ownerIdx);
      const rent = isMonopoly ? tile.rent * 2 : tile.rent;

      player.money = Math.max(0, player.money - rent);
      players[ownerIdx].money += rent;
      logMessage(
        `<strong>${player.name}</strong> membayar sewa <strong>${rent} Dinar</strong>${
          isMonopoly ? " (Sewa 2x Monopoli Kompleks!)" : ""
        } kepada <strong>${players[ownerIdx].name}</strong>.`
      );
      nextTurn();
    }
  }
}

document.getElementById("btn-close-card").addEventListener("click", () => {
  document.getElementById("card-modal").classList.add("hidden");
  nextTurn();
});

function openQuizForTile(tile) {
  pendingTile = tile;
  const pool = QUESTION_BANK[tile.group];
  const questionObj = pool[Math.floor(Math.random() * pool.length)];

  document.getElementById("quiz-badge").textContent = tile.groupName;
  document.getElementById("quiz-tile-title").textContent = `${tile.name} (${tile.ar}) — Harga: ${tile.price} Dinar`;
  document.getElementById("quiz-question").textContent = questionObj.q;

  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const footerEl = document.getElementById("quiz-footer");
  const buyBtn = document.getElementById("btn-buy-tile");

  optionsEl.innerHTML = "";
  feedbackEl.className = "quiz-feedback hidden";
  footerEl.classList.add("hidden");

  questionObj.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = `${String.fromCharCode(65 + idx)}. ${opt}`;
    btn.onclick = () => {
      document.querySelectorAll(".option-btn").forEach((b) => (b.disabled = true));
      const player = players[currentTurn];

      if (idx === questionObj.ans) {
        btn.classList.add("correct");
        feedbackEl.textContent = "✅ Jawaban Benar! Kamu berhak membeli petak tanah ini.";
        feedbackEl.className = "quiz-feedback ok";
        buyBtn.classList.remove("hidden");
        buyBtn.disabled = player.money < tile.price;
        buyBtn.textContent =
          player.money < tile.price ? `Dinar Tidak Cukup (${tile.price} D)` : `Beli Tanah (${tile.price} Dinar)`;
      } else {
        btn.classList.add("wrong");
        document.querySelectorAll(".option-btn")[questionObj.ans].classList.add("correct");
        feedbackEl.textContent = "❌ Jawaban kurang tepat. Kesempatan membeli tanah gugur.";
        feedbackEl.className = "quiz-feedback no";
        buyBtn.classList.add("hidden");
      }
      footerEl.classList.remove("hidden");
    };
    optionsEl.appendChild(btn);
  });

  document.getElementById("quiz-modal").classList.remove("hidden");
}

document.getElementById("btn-buy-tile").addEventListener("click", () => {
  if (!pendingTile) return;
  const player = players[currentTurn];
  if (player.money >= pendingTile.price) {
    player.money -= pendingTile.price;
    owners[pendingTile.id] = currentTurn;
    logMessage(`<strong>${player.name}</strong> berhasil membeli <strong>${pendingTile.name}</strong> seharga ${pendingTile.price} Dinar!`);
    renderBoard();
  }
  document.getElementById("quiz-modal").classList.add("hidden");
  pendingTile = null;
  nextTurn();
});

document.getElementById("btn-skip-tile").addEventListener("click", () => {
  document.getElementById("quiz-modal").classList.add("hidden");
  pendingTile = null;
  nextTurn();
});

// END GAME & WINNER EVALUATION
document.getElementById("btn-end-game").addEventListener("click", () => {
  const standings = players.map((p, idx) => {
    const assetValue = BOARD_TILES.reduce((sum, t) => {
      return owners[t.id] === idx ? sum + t.price : sum;
    }, 0);
    return {
      ...p,
      assetValue,
      total: p.money + assetValue
    };
  });

  standings.sort((a, b) => b.total - a.total);

  const winnerList = document.getElementById("winner-list");
  winnerList.innerHTML = standings
    .map(
      (s, rank) => `
      <div class="winner-row">
        <div>
          <strong>#${rank + 1} ${s.name}</strong>
          <div style="font-size:0.82rem;color:#64748b;">
            Kas: ${s.money} Dinar • Nilai Tanah: ${s.assetValue} Dinar
          </div>
        </div>
        <strong style="color:#0f3d3e;font-size:1.05rem;">${s.total} Dinar</strong>
      </div>
    `
    )
    .join("");

  document.getElementById("winner-modal").classList.remove("hidden");
});
