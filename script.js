let count = 0;
let savedCounts = [];

const countEl = document.getElementById("count");
const savedCountsEl = document.getElementById("saved-counts");

document.getElementById("increment-btn").addEventListener("click", function() {
  count++;
  countEl.textContent = count;
});

document.getElementById("save-btn").addEventListener("click", function() {
  savedCounts.push(count);
  savedCountsEl.textContent = "Previous Saves: " + savedCounts.join(", ");
  count = 0; // reset counter after saving
  countEl.textContent = count;
});