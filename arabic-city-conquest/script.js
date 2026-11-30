// Data Kompleks & Warna
const COMPLEXES = {
  A: { name: "Mufradat", color: "#ef4444" },
  B: { name: "Nahwu", color: "#f97316" },
  C: { name: "Shorof", color: "#eab308" },
  D: { name: "Qira'ah", color: "#22c55e" },
  E: { name: "Hiwar", color: "#3b82f6" },
  F: { name: "Tarjamah", color: "#a855f7" }
};

// 24 Petak Papan (7x7 Perimeter: indeks 0..23 searah jarum jam dari pojok kanan bawah / kiri atas)
// Koordinat grid [row, col] 1-indexed pada grid 7x7:
const BOARD_COORDS = [
  [7, 7], [7, 6], [7, 5], [7, 4], [7, 3], [7, 2], // Bawah (kanan ke kiri): 0..5
  [7, 1], [6, 1], [5, 1], [4, 1], [3, 1], [2, 1], // Kiri (bawah ke atas): 6..11
  [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], // Atas (kiri ke kanan): 12..17
  [1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7]  // Kanan (atas ke bawah): 18..23
];

const TILES = [
  { id: 0, type: "start", ar: "الْبِدَايَة", name: "START (+200)", desc: "Titik Mulai" },
  {
    id: 1, type: "property", complex: "A", code: "A1", ar: "السَّبُّورَة", name: "Kompleks A1", price: 150, rent: 60,
    q: "مَا مَعْنَى كَلِمَةِ «سَبُّورَةٌ» فِي اللُّغَةِ الْإِنْدُونِيسِيَّةِ؟",
    options: ["Papan tulis", "Penghapus", "Penggaris", "Lemari buku"],
    answer: 0
  },
  {
    id: 2, type: "property", complex: "A", code: "A2", ar: "الْمَكْتَبَة", name: "Kompleks A2", price: 160, rent: 65,
    q: "نَحْنُ نَقْرَأُ الْكُتُبَ الْمُتَنَوِّعَةَ فِي ...",
    options: ["الْمَقْصَفِ (Kantin)", "الْمَكْتَبَةِ (Perpustakaan)", "الْمَلْعَبِ (Lapangan)", "السَّاحَةِ (Halaman)"],
    answer: 1
  },
  { id: 3, type: "furshah", ar: "فُرْصَةٌ", name: "Kesempatan" },
  {
    id: 4, type: "property", complex: "A", code: "A3", ar: "التِّلْمِيذ", name: "Kompleks A3", price: 180, rent: 75,
    q: "مَا مُرَادِفُ (sinonim) كَلِمَةِ «تِلْمِيذٌ»؟",
    options: ["أُسْتَاذٌ", "مُدِيرٌ", "طَالِبٌ", "عَامِلٌ"],
    answer: 2
  },
  {
    id: 5, type: "property", complex: "B", code: "B1", ar: "الْمُبْتَدَأ", name: "Kompleks B1", price: 200, rent: 80,
    q: "فِي جُمْلَةِ «الطَّالِبُ مُجْتَهِدٌ»، مَا إِعْرَابُ كَلِمَةِ «مُجْتَهِدٌ»؟",
    options: ["مُبْتَدَأٌ مَرْفُوعٌ", "خَبَرٌ مَرْفُوعٌ", "فَاعِلٌ مَرْفُوعٌ", "مَفْعُولٌ بِهِ مَنْصُوبٌ"],
    answer: 1
  },

  { id: 6, type: "rest", ar: "الِاسْتِرَاحَة", name: "Istirahat" },
  {
    id: 7, type: "property", complex: "B", code: "B2", ar: "الْفَاعِل", name: "Kompleks B2", price: 210, rent: 85,
    q: "يَكْتُبُ ... الدَّرْسَ عَلَى الْكُرَّاسَةِ. (اِخْتَرِ الْفَاعِلَ الصَّحِيحَ)",
    options: ["مُحَمَّدًا", "مُحَمَّدٍ", "مُحَمَّدٌ", "مُحَمَّدْ"],
    answer: 2
  },
  { id: 8, type: "shunduq", ar: "صُنْدُوقُ الْخَيْر", name: "Dana Umum" },
  {
    id: 9, type: "property", complex: "B", code: "B3", ar: "الْمَفْعُول", name: "Kompleks B3", price: 220, rent: 90,
    q: "قَرَأَتْ فَاطِمَةُ ... الْجَدِيدَ فِي الْغُرْفَةِ.",
    options: ["الْكِتَابُ", "الْكِتَابِ", "الْكِتَابَ", "كِتَابٌ"],
    answer: 2
  },
  {
    id: 10, type: "property", complex: "C", code: "C1", ar: "الْمُضَارِع", name: "Kompleks C1", price: 240, rent: 95,
    q: "مَا هُوَ الْفِعْلُ الْمُضَارِعُ مِنْ كَلِمَةِ «ذَهَبَ»؟",
    options: ["يَذْهَبُ", "اِذْهَبْ", "ذَاهِبٌ", "مَذْهُوبٌ"],
    answer: 0
  },
  {
    id: 11, type: "property", complex: "C", code: "C2", ar: "التَّصْرِيف", name: "Kompleks C2", price: 250, rent: 100,
    q: "هُمْ ... اللُّغَةَ الْعَرَبِيَّةَ فِي الْفَصْلِ كُلَّ يَوْمٍ.",
    options: ["يَدْرُسُ", "يَدْرُسَانِ", "يَدْرُسُونَ", "تَدْرُسْنَ"],
    answer: 2
  },

  { id: 12, type: "library", ar: "مَكْتَبَةُ الْجَامِعَة", name: "Bebas Parkir" },
  {
    id: 13, type: "property", complex: "C", code: "C3", ar: "اسْمُ الْفَاعِل", name: "Kompleks C3", price: 260, rent: 105,
    q: "مَا هُوَ اِسْمُ الْفَاعِلِ مِنْ فِعْلِ «كَتَبَ»؟",
    options: ["مَكْتُوبٌ", "كَاتِبٌ", "مَكْتَبٌ", "اُكْتُبْ"],
    answer: 1
  },
  { id: 14, type: "furshah", ar: "فُرْصَةٌ", name: "Kesempatan" },
  {
    id: 15, type: "property", complex: "D", code: "D1", ar: "الْقِرَاءَة ١", name: "Kompleks D1", price: 280, rent: 110,
    q: "«يَسْتَيْقِظُ أَحْمَدُ مِنَ النَّوْمِ فِي السَّاعَةِ الرَّابِعَةِ صَبَاحًا.» — مَتَى يَسْتَيْقِظُ أَحْمَدُ؟",
    options: ["فِي السَّاعَةِ الثَّالِثَةِ صَبَاحًا", "فِي السَّاعَةِ الرَّابِعَةِ صَبَاحًا", "فِي السَّاعَةِ الْخَامِسَةِ صَبَاحًا", "فِي السَّاعَةِ السَّادِسَةِ صَبَاحًا"],
    answer: 1
  },
  {
    id: 16, type: "property", complex: "D", code: "D2", ar: "الْقِرَاءَة ٢", name: "Kompleks D2", price: 290, rent: 115,
    q: "«فِي الْمَدْرَسَةِ حَدِيقَةٌ وَاسِعَةٌ، فِيهَا أَزْهَارٌ جَمِيلَةٌ.» — كَيْفَ الْحَدِيقَةُ فِي الْمَدْرَسَةِ؟",
    options: ["ضَيِّقَةٌ", "قَبِيحَةٌ", "وَاسِعَةٌ وَجَمِيلَةٌ", "صَغِيرَةٌ جِدًّا"],
    answer: 2
  },
  {
    id: 17, type: "property", complex: "D", code: "D3", ar: "الْقِرَاءَة ٣", name: "Kompleks D3", price: 300, rent: 120,
    q: "«تُحِبُّ عَائِشَةُ الرَّسْمَ، أَمَّا أَخُوهَا فَيُحِبُّ كُرَةَ الْقَدَمِ.» — مَا هِوَايَةُ أَخِي عَائِشَةَ؟",
    options: ["الرَّسْمُ", "الْقِرَاءَةُ", "كُرَةُ الْقَدَمِ", "السِّبَاحَةُ"],
    answer: 2
  },

  { id: 18, type: "exam", ar: "الِامْتِحَان", name: "Ujian (-100)" },
  {
    id: 19, type: "property", complex: "E", code: "E1", ar: "الْحِوَار ١", name: "Kompleks E1", price: 320, rent: 130,
    q: "خَالِدٌ: «السَّلَامُ عَلَيْكُمْ، كَيْفَ حَالُكَ يَا عُمَرُ؟» — عُمَرُ: «...»",
    options: ["أَنَا مِنْ بَانْدُونْج", "وَعَلَيْكُمُ السَّلَامُ، بِخَيْرٍ وَالْحَمْدُ لِلّٰهِ", "اِسْمِي عُمَرُ", "إِلَى اللِّقَاءِ"],
    answer: 1
  },
  { id: 20, type: "shunduq", ar: "صُنْدُوقُ الْخَيْر", name: "Dana Umum" },
  {
    id: 21, type: "property", complex: "E", code: "E2", ar: "الْحِوَار ٢", name: "Kompleks E2", price: 330, rent: 135,
    q: "زَيْنَبُ: «... تَسْكُنِينَ يَا مَرْيَمُ؟» — مَرْيَمُ: «أَسْكُنُ فِي شَارِعِ أَحْمَدَ يَانِي.»",
    options: ["مَتَى", "كَمْ", "أَيْنَ", "مَاذَا"],
    answer: 2
  },
  {
    id: 22, type: "property", complex: "E", code: "E3", ar: "الْحِوَار ٣", name: "Kompleks E3", price: 340, rent: 140,
    q: "الْمُدَرِّسُ: «هَلْ فَهِمْتُمُ الدَّرْسَ؟» — الطُّلَّابُ: «...»",
    options: ["نَعَمْ، فَهِمْنَا يَا أُسْتَاذُ", "لَا، أَنَا ذَاهِبٌ", "صَبَاحُ الْخَيْرِ", "شُكْرًا جَزِيلًا"],
    answer: 0
  },
  {
    id: 23, type: "property", complex: "F", code: "F1", ar: "التَّرْجَمَة ١", name: "Kompleks F1", price: 360, rent: 150,
    q: "مَا تَرْجَمَةُ هٰذِهِ الْجُمْلَةِ: «الْعِلْمُ نُورٌ وَالْجَهْلُ ظُلْمَةٌ»؟",
    options: [
      "Ilmu itu cahaya dan kebodohan itu kegelapan",
      "Ilmu itu harta dan kebodohan itu kemiskinan",
      "Belajar di waktu kecil bagai mengukir di atas batu",
      "Kebersihan itu sebagian dari iman"
    ],
    answer: 0
  }
];

// Sisipkan F2 & F3 ke petak strategis agar semua 18 soal (A1-F3) masuk ke papan 24 petak
// Kita ganti petak 6 (Rest) menjadi F2 dan petak 12 (Library) menjadi F3 agar genap 18 properti + 6 petak khusus!
TILES[6] = {
  id: 6, type: "property", complex: "F", code: "F2", ar: "التَّرْجَمَة ٢", name: "Kompleks F2", price: 380, rent: 160,
  q: "تَرْجِمْ إِلَى اللُّغَةِ الْعَرَبِيَّةِ: «Saya pergi ke kampus dengan teman saya.»",
  options: [
    "أَذْهَبُ إِلَى السُّوقِ مَعَ أُسْرَتِي",
    "أَذْهَبُ إِلَى الْجَامِعَةِ مَعَ صَدِيقِي",
    "أَرْجِعُ مِنَ الْجَامِعَةِ مَعَ صَدِيقِي",
    "أَدْرُسُ فِي الْجَامِعَةِ كُلَّ يَوْمٍ"
  ],
  answer: 1
};

TILES[12] = {
  id: 12, type: "property", complex: "F", code: "F3", ar: "التَّرْجَمَة ٣", name: "Kompleks F3", price: 400, rent: 175,
  q: "مَا تَرْجَمَةُ هٰذِهِ الْجُمْلَةِ: «مَنْ جَدَّ وَجَدَ»؟",
  options: [
    "Barang siapa bersabar akan beruntung",
    "Barang siapa bersungguh-sungguh pasti akan berhasil",
    "Barang siapa berjalan di jalannya akan sampai",
    "Waktu itu lebih berharga daripada emas"
  ],
  answer: 1
};

const FURSHAH_CARDS = [
  { ar: "فُرْصَةٌ ذَهَبِيَّةٌ", title: "Beasiswa Bahasa Arab", desc: "Kamu memenangkan lomba pidato Bahasa Arab tingkat kampus!", amount: 200 },
  { ar: "تَقَدُّمٌ سَرِيعٌ", title: "Rajin Muthola'ah", desc: "Kamu hafal 50 mufradat baru minggu ini. Dapat hadiah apresiasi!", amount: 150 },
  { ar: "غَرَامَةٌ", title: "Lupa Membawa Mu'jam", desc: "Kamu lupa membawa kamus saat kelas tarjamah. Bayar denda!", amount: -100 },
  { ar: "مُسَاعَدَةُ الصَّدِيقِ", title: "Mengajar Teman", desc: "Kamu membantu teman memahami ilmu Nahwu. Dapat hadiah!", amount: 120 }
];

const SHUNDUQ_CARDS = [
  { ar: "صُنْدُوقُ الْخَيْرِ", title: "Hadiah Kitab Kuning", desc: "Dana kas kelas membagikan subsidi pembelian kitab!", amount: 150 },
  { ar: "صَدَقَةٌ جَارِيَةٌ", title: "Infaq Perpustakaan", desc: "Kamu menyumbang buku bacaan Arab untuk perpustakaan.", amount: -80 },
  { ar: "مُكَافَأَةٌ", title: "Nilai Mumtaz!", desc: "Nilai ujian Shorof kamu mendapatkan predikat Mumtaz!", amount: 180 },
  { ar: "تَصْلِيحُ الْفَصْلِ", title: "Iuran Kebersihan Kelas", desc: "Bayar iuran kas untuk dekorasi kaligrafi kelas.", amount: -70 }
];

const PLAYER_COLORS = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b"];
const DEFAULT_NAMES = ["Tim Merah", "Tim Biru", "Tim Hijau", "Tim Kuning"];
const DICE_FACES = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

let players = [];
let currentTurn = 0;
let owners = {}; // tileId -> playerIndex
let isBusy = false;

// Setup Screen Logic
const playerCountSelect = document.getElementById("player-count");
const playerNamesContainer = document.getElementById("player-names-container");

function renderNameInputs() {
  const count = parseInt(playerCountSelect.value, 10);
  playerNamesContainer.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const div = document.createElement("div");
    div.className = "player-input-row";
    div.innerHTML = `
      <span class="color-dot" style="background:${PLAYER_COLORS[i]}"></span>
      <input type="text" id="pname-${i}" value="${DEFAULT_NAMES[i]}" placeholder="Nama Pemain ${i + 1}" />
    `;
    playerNamesContainer.appendChild(div);
  }
}

playerCountSelect.addEventListener("change", renderNameInputs);
renderNameInputs();

document.getElementById("start-game-btn").addEventListener("click", () => {
  const count = parseInt(playerCountSelect.value, 10);
  const startMoney = parseInt(document.getElementById("start-money").value, 10);
  players = [];
  for (let i = 0; i < count; i++) {
    const val = document.getElementById(`pname-${i}`).value.trim() || DEFAULT_NAMES[i];
    players.push({
      id: i,
      name: val,
      color: PLAYER_COLORS[i],
      money: startMoney,
      pos: 0,
      bankrupt: false
    });
  }
  document.getElementById("setup-screen").classList.remove("active");
  document.getElementById("setup-screen").classList.add("hidden");
  document.getElementById("game-container").classList.remove("hidden");

  buildBoard();
  updateUI();
  addLog(`Permainan dimulai dengan ${count} tim!`);
});

// Build Board
function buildBoard() {
  const board = document.getElementById("board");
  // Remove old tiles if any
  board.querySelectorAll(".tile").forEach(el => el.remove());

  TILES.forEach((tile, idx) => {
    const [r, c] = BOARD_COORDS[idx];
    const div = document.createElement("div");
    div.className = "tile";
    div.id = `tile-${idx}`;
    div.style.gridRow = r;
    div.style.gridColumn = c;

    if (tile.type === "property") {
      const comp = COMPLEXES[tile.complex];
      div.innerHTML = `
        <div class="tile-band" style="background:${comp.color}">${tile.code} • ${comp.name}</div>
        <div class="tile-body">
          <div class="tile-ar">${tile.ar}</div>
          <div class="tile-price">${tile.price} D</div>
        </div>
        <div class="owner-bar" id="owner-bar-${idx}"></div>
        <div class="tokens-container" id="tokens-${idx}"></div>
      `;
    } else {
      let extraClass = "";
      if (tile.type === "start" || tile.type === "exam") extraClass = "corner";
      if (tile.type === "furshah") extraClass = "special-furshah";
      if (tile.type === "shunduq") extraClass = "special-shunduq";
      div.classList.add(extraClass);
      div.innerHTML = `
        <div class="tile-body">
          <div class="tile-ar">${tile.ar}</div>
          <div class="tile-name">${tile.name}</div>
        </div>
        <div class="tokens-container" id="tokens-${idx}"></div>
      `;
    }
    board.appendChild(div);
  });
}

function updateUI() {
  // Update Players Sidebar
  const panel = document.getElementById("players-panel");
  panel.innerHTML = "";
  players.forEach((p, idx) => {
    const ownedCodes = Object.entries(owners)
      .filter(([_, ownerIdx]) => ownerIdx === idx)
      .map(([tId]) => TILES[tId].code);

    const card = document.createElement("div");
    card.className = `player-card ${idx === currentTurn ? "active-turn" : ""} ${p.bankrupt ? "bankrupt" : ""}`;
    card.innerHTML = `
      <div class="player-top">
        <div class="player-name-wrap">
          <span class="color-dot" style="background:${p.color}"></span>
          <span>${p.name}</span>
        </div>
        <span class="player-money">${p.money} D</span>
      </div>
      <div class="player-props">Tanah: ${ownedCodes.length ? ownedCodes.join(", ") : "Belum ada"}</div>
    `;
    panel.appendChild(card);
  });

  // Turn indicator
  const curr = players[currentTurn];
  document.getElementById("turn-indicator").textContent = `Giliran: ${curr.name}`;
  document.getElementById("roll-dice-btn").disabled = isBusy;

  // Update Tokens & Owner Bars on Board
  TILES.forEach((tile, idx) => {
    const tokContainer = document.getElementById(`tokens-${idx}`);
    if (tokContainer) {
      tokContainer.innerHTML = "";
      players.forEach((p, pIdx) => {
        if (!p.bankrupt && p.pos === idx) {
          const tok = document.createElement("div");
          tok.className = "token";
          tok.style.background = p.color;
          tok.textContent = pIdx + 1;
          tok.title = p.name;
          tokContainer.appendChild(tok);
        }
      });
    }

    const ownerBar = document.getElementById(`owner-bar-${idx}`);
    if (ownerBar) {
      if (owners[idx] !== undefined) {
        ownerBar.style.background = players[owners[idx]].color;
      } else {
        ownerBar.style.background = "transparent";
      }
    }
  });
}

function addLog(msg) {
  const ul = document.getElementById("game-log");
  const li = document.createElement("li");
  li.textContent = msg;
  ul.prepend(li);
}

// Dice Roll & Step Movement
document.getElementById("roll-dice-btn").addEventListener("click", () => {
  if (isBusy) return;
  isBusy = true;
  updateUI();

  const dieEl = document.getElementById("die-1");
  dieEl.classList.add("rolling");

  let ticks = 0;
  const rollInterval = setInterval(() => {
    const rand = Math.floor(Math.random() * 6);
    dieEl.textContent = DICE_FACES[rand];
    ticks++;
    if (ticks >= 10) {
      clearInterval(rollInterval);
      dieEl.classList.remove("rolling");
      const finalRoll = Math.floor(Math.random() * 6) + 1;
      dieEl.textContent = DICE_FACES[finalRoll - 1];
      movePlayerSteps(finalRoll);
    }
  }, 60);
});

function movePlayerSteps(steps) {
  const player = players[currentTurn];
  addLog(`${player.name} melempar dadu: ${steps}`);
  let moved = 0;

  const stepTimer = setInterval(() => {
    player.pos = (player.pos + 1) % TILES.length;
    if (player.pos === 0) {
      player.money += 200;
      addLog(`${player.name} melewati START (+200 Dinar)!`);
    }
    updateUI();
    moved++;
    if (moved >= steps) {
      clearInterval(stepTimer);
      handleTileLanding(player, TILES[player.pos]);
    }
  }, 220);
}

function hasFullComplex(playerIdx, complexKey) {
  const complexTiles = TILES.filter(t => t.type === "property" && t.complex === complexKey);
  return complexTiles.every(t => owners[t.id] === playerIdx);
}

function handleTileLanding(player, tile) {
  if (tile.type === "property") {
    const ownerIdx = owners[tile.id];
    if (ownerIdx === undefined) {
      // Unowned -> Check if player has enough money
      if (player.money < tile.price) {
        showEventModal("💸", "لَا يَكْفِي الرَّصِيد", "Saldo Tidak Cukup", `Kamu berhenti di ${tile.name} (${tile.ar}), tetapi Dinar kamu tidak cukup untuk membelinya (${tile.price} D).`, 0);
      } else {
        openQuizModal(player, tile);
      }
    } else if (ownerIdx === player.id) {
      addLog(`${player.name} singgah di tanah miliknya sendiri (${tile.code}).`);
      nextTurn();
    } else {
      // Pay rent to opponent
      const owner = players[ownerIdx];
      const isMonopoly = hasFullComplex(ownerIdx, tile.complex);
      const rentAmount = isMonopoly ? tile.rent * 2 : tile.rent;
      player.money -= rentAmount;
      owner.money += rentAmount;
      addLog(`${player.name} membayar sewa ${rentAmount} D ke ${owner.name} (${tile.code}).`);

      const monopolyNote = isMonopoly ? " (Sewa 2x Lipat karena menguasai penuh Kompleks " + tile.complex + "!)" : "";
      showEventModal(
        "🏠",
        "دَفْعُ الْإِيجَارِ",
        `Bayar Sewa ke ${owner.name}`,
        `Kamu berhenti di ${tile.name} (${tile.ar}) milik ${owner.name}.${monopolyNote}`,
        -rentAmount
      );
    }
  } else if (tile.type === "furshah") {
    const card = FURSHAH_CARDS[Math.floor(Math.random() * FURSHAH_CARDS.length)];
    player.money += card.amount;
    addLog(`${player.name} mendapat kartu Furshah: ${card.title} (${card.amount >= 0 ? "+" : ""}${card.amount} D).`);
    showEventModal("✨", card.ar, `Furshah: ${card.title}`, card.desc, card.amount);
  } else if (tile.type === "shunduq") {
    const card = SHUNDUQ_CARDS[Math.floor(Math.random() * SHUNDUQ_CARDS.length)];
    player.money += card.amount;
    addLog(`${player.name} mendapat kartu Shunduqul Khair: ${card.title} (${card.amount >= 0 ? "+" : ""}${card.amount} D).`);
    showEventModal("🎁", card.ar, `Shunduqul Khair: ${card.title}`, card.desc, card.amount);
  } else if (tile.type === "exam") {
    player.money -= 100;
    addLog(`${player.name} terkena Ujian Dadakan (-100 Dinar).`);
    showEventModal("📝", "الِامْتِحَانُ الْمُفَاجِئ", "Ujian Dadakan!", "Kamu harus membayar biaya administrasi ujian sebesar 100 Dinar.", -100);
  } else {
    addLog(`${player.name} berhenti di ${tile.name}.`);
    nextTurn();
  }
}

// Quiz Modal
function openQuizModal(player, tile) {
  const modal = document.getElementById("quiz-modal");
  const comp = COMPLEXES[tile.complex];

  const badge = document.getElementById("quiz-complex-badge");
  badge.textContent = `Kompleks ${tile.complex} • ${comp.name}`;
  badge.style.background = comp.color;

  document.getElementById("quiz-price-badge").textContent = `Harga: ${tile.price} Dinar`;
  document.getElementById("quiz-tile-name").textContent = `${tile.name} — ${tile.ar}`;
  document.getElementById("quiz-question").textContent = tile.q;

  const feedback = document.getElementById("quiz-feedback");
  feedback.className = "quiz-feedback hidden";
  feedback.textContent = "";

  const skipBtn = document.getElementById("quiz-skip-btn");
  const contBtn = document.getElementById("quiz-continue-btn");
  skipBtn.classList.remove("hidden");
  contBtn.classList.add("hidden");

  const optionsGrid = document.getElementById("quiz-options");
  optionsGrid.innerHTML = "";

  tile.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = `${String.fromCharCode(65 + idx)}. ${optText}`;
    btn.addEventListener("click", () => {
      // Lock all options
      optionsGrid.querySelectorAll(".option-btn").forEach(b => (b.disabled = true));
      skipBtn.classList.add("hidden");
      contBtn.classList.remove("hidden");

      if (idx === tile.answer) {
        btn.classList.add("correct");
        player.money -= tile.price;
        owners[tile.id] = player.id;
        feedback.textContent = `صَحِيحٌ! (Benar!) ${player.name} berhasil membeli ${tile.code} seharga ${tile.price} Dinar.`;
        feedback.className = "quiz-feedback success";
        addLog(`${player.name} menjawab benar dan membeli ${tile.code} (${tile.ar})!`);
      } else {
        btn.classList.add("wrong");
        optionsGrid.children[tile.answer].classList.add("correct");
        feedback.textContent = `خَطَأٌ! (Kurang tepat). Jawaban benar: ${tile.options[tile.answer]}. Tanah gagal dibeli.`;
        feedback.className = "quiz-feedback fail";
        addLog(`${player.name} salah menjawab soal di ${tile.code}.`);
      }
      updateUI();
    });
    optionsGrid.appendChild(btn);
  });

  modal.classList.remove("hidden");
}

document.getElementById("quiz-skip-btn").addEventListener("click", () => {
  document.getElementById("quiz-modal").classList.add("hidden");
  addLog(`${players[currentTurn].name} memilih tidak membeli tanah.`);
  nextTurn();
});

document.getElementById("quiz-continue-btn").addEventListener("click", () => {
  document.getElementById("quiz-modal").classList.add("hidden");
  nextTurn();
});

// Event Modal
function showEventModal(icon, arTitle, idTitle, desc, amount) {
  document.getElementById("event-icon").textContent = icon;
  document.getElementById("event-title-ar").textContent = arTitle;
  document.getElementById("event-title-id").textContent = idTitle;
  document.getElementById("event-desc").textContent = desc;

  const amtEl = document.getElementById("event-amount");
  if (amount > 0) {
    amtEl.textContent = `+${amount} Dinar`;
    amtEl.className = "event-amount";
  } else if (amount < 0) {
    amtEl.textContent = `${amount} Dinar`;
    amtEl.className = "event-amount negative";
  } else {
    amtEl.textContent = "";
  }

  updateUI();
  document.getElementById("event-modal").classList.remove("hidden");
}

document.getElementById("event-ok-btn").addEventListener("click", () => {
  document.getElementById("event-modal").classList.add("hidden");
  nextTurn();
});

// Turn Management
function nextTurn() {
  // Check bankruptcy
  players.forEach(p => {
    if (p.money < 0 && !p.bankrupt) {
      p.bankrupt = true;
      addLog(`⚠️ ${p.name} kehabisan Dinar dan dinyatakan bangkrut!`);
    }
  });

  const activePlayers = players.filter(p => !p.bankrupt);
  if (activePlayers.length <= 1) {
    showWinner();
    return;
  }

  do {
    currentTurn = (currentTurn + 1) % players.length;
  } while (players[currentTurn].bankrupt);

  isBusy = false;
  updateUI();
}

// Rules & End Game
document.getElementById("btn-rules").addEventListener("click", () => {
  document.getElementById("rules-modal").classList.remove("hidden");
});
document.getElementById("close-rules-btn").addEventListener("click", () => {
  document.getElementById("rules-modal").classList.add("hidden");
});

document.getElementById("end-game-btn").addEventListener("click", showWinner);

function showWinner() {
  const modal = document.getElementById("winner-modal");
  const lb = document.getElementById("leaderboard");

  const ranked = players.map((p, idx) => {
    const propValue = Object.entries(owners)
      .filter(([_, ownerIdx]) => ownerIdx === idx)
      .reduce((sum, [tId]) => sum + TILES[tId].price, 0);
    return {
      ...p,
      propValue,
      totalWealth: p.money + propValue
    };
  }).sort((a, b) => b.totalWealth - a.totalWealth);

  lb.innerHTML = ranked.map((p, rank) => `
    <div class="lb-row">
      <div class="player-name-wrap">
        <strong>#${rank + 1}</strong>
        <span class="color-dot" style="background:${p.color}"></span>
        <span>${p.name}</span>
      </div>
      <div style="text-align:right">
        <strong style="color:#34d399">${p.totalWealth} Dinar</strong>
        <div style="font-size:0.75rem;color:#94a3b8">Kas: ${p.money} D | Aset: ${p.propValue} D</div>
      </div>
    </div>
  `).join("");

  modal.classList.remove("hidden");
}
