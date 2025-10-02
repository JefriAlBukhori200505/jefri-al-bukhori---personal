function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString('id-ID');
  document.getElementById("clock").textContent = time;
}
setInterval(updateClock, 1000);
updateClock();

const toggleBtn = document.getElementById("darkModeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

document.getElementById("searchInput").addEventListener("keyup", function() {
  const filter = this.value.toLowerCase();
  const rows = document.querySelectorAll("#jadwalTable tr");
  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    row.style.display = text.includes(filter) ? "" : "none";
  });
});

const toggleBioBtn = document.getElementById("toggleBiodata");
const tentangText = document.getElementById("tentangText");

toggleBioBtn.addEventListener("click", () => {
  if (tentangText.style.display === "none") {
    tentangText.style.display = "block";
    toggleBioBtn.textContent = "📌 Lihat Biodata Singkat";
  } else {
    tentangText.style.display = "none";
    toggleBioBtn.textContent = "📌 Lihat Biodata Lengkap";
  }
});
