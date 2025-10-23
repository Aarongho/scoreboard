const nameInput = document.getElementById("nameInput");
const scoreInput = document.getElementById("scoreInput");
const addBtn = document.getElementById("addBtn");
const scoreTable = document.getElementById("scoreTable");

let players = JSON.parse(localStorage.getItem("scoreboard")) || [];

// 🔹 Simpan dan urutkan dari skor tertinggi
function savePlayers() {
  players.sort((a, b) => b.score - a.score);
  localStorage.setItem("scoreboard", JSON.stringify(players));
}

// 🔹 Render tabel
function renderTable() {
  // Urutkan dulu sebelum render
  players.sort((a, b) => b.score - a.score);

  scoreTable.innerHTML = "";
  players.forEach((player, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${player.name}</td>
      <td>${player.score}</td>
      <td><input type="number" value="${player.score}" data-index="${index}" class="update-input"></td>
      <td><button class="remove-btn" data-index="${index}">❌</button></td>
    `;
    scoreTable.appendChild(row);
  });

  // 🔹 Event update score
  document.querySelectorAll(".update-input").forEach((input) => {
    input.addEventListener("change", (e) => {
      const idx = e.target.dataset.index;
      players[idx].score = Number(e.target.value);
      savePlayers();
      renderTable();
    });
  });

  // 🔹 Event remove player
  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const idx = e.target.dataset.index;
      players.splice(idx, 1);
      savePlayers();
      renderTable();
    });
  });
}

// 🔹 Event tambah player baru
addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const score = Number(scoreInput.value);
  if (!name || isNaN(score)) return alert("Masukkan nama dan skor yang valid!");

  players.push({ name, score });
  nameInput.value = "";
  scoreInput.value = "";
  savePlayers();
  renderTable();
});

// 🔹 Render pertama kali saat halaman dibuka
renderTable();
