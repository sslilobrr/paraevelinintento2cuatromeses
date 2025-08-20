// Fecha de inicio de relación
const startDate = new Date("2024-03-20T00:00:00");

function updateMinutes() {
  const now = new Date();
  const diffInMs = now - startDate;
  const diffInMinutes = Math.floor(diffInMs / 60000);
  document.getElementById("minutes").textContent = diffInMinutes.toLocaleString();
}

updateMinutes();
setInterval(updateMinutes, 60000);
