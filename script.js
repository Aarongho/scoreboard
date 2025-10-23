const nameInput = document.getElementById("nameInput");
const scoreInput = document.getElementById("scoreInput");
const addBtn = document.getElementById("addBtn");
const scoreTable = document.getElementById("scoreTable");
const themeToggle = document.getElementById("themeToggle");

let players = JSON.parse(localStorage.getItem("scoreboard")) || [];

// === Dark Mode ===
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️ Light Mode";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// === Save and sort players ===
function savePlayers() {
  players.sort((a, b) => b.score - a.score);
  localStorage.setItem("scoreboard", JSON.stringify(players));
}

// === Render table ===
function renderTable() {
  players.sort((a, b) => b.score - a.score);
  scoreTable.innerHTML = "";
  players.forEach((player, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${player.name}</td>
      <td>${player.score}</td>
      <td><input type="number" value="${player.score}" data-index="${index}" class="update-input"></td>
      <td><button class="remove-btn" data-index="${index}">❌</button></td>
    `;
    scoreTable.appendChild(row);
  });

  document.querySelectorAll(".update-input").forEach((input) => {
    input.addEventListener("change", (e) => {
      const idx = e.target.dataset.index;
      players[idx].score = Number(e.target.value);
      savePlayers();
      renderTable();
    });
  });

  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const idx = e.target.dataset.index;
      players.splice(idx, 1);
      savePlayers();
      renderTable();
    });
  });
}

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

renderTable();
