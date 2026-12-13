// Zero-dependency progressive-enhancement Stage & Keyword Filter Bar
// for Tapetown Audio Tools & Directories (tools.tapetownstudio.com).

const chips = Array.from(document.querySelectorAll("[data-filter-chip]"));
const searchInput = document.getElementById("hub-search");
const clearBtn = document.getElementById("hub-clear");
const statusEl = document.getElementById("hub-status");
const emptyEl = document.getElementById("hub-empty");
const emptyResetBtn = document.getElementById("hub-empty-reset");
const cards = Array.from(document.querySelectorAll("[data-resource-card]"));
const groups = Array.from(document.querySelectorAll("[data-stage-group]"));

let activeStage = "all";

function cardMatchesStage(card, stage) {
  if (stage === "all") return true;
  const stages = (card.dataset.stages || "").split(/\s+/).filter(Boolean);
  return stages.includes(stage);
}

function cardMatchesQuery(card, terms) {
  if (!terms.length) return true;
  const hay = (card.dataset.search || card.textContent || "").toLowerCase();
  return terms.every((t) => hay.includes(t));
}

function applyFilters() {
  const rawQuery = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const terms = rawQuery ? rawQuery.split(/\s+/).filter(Boolean) : [];
  let visibleCount = 0;

  for (const card of cards) {
    const show = cardMatchesStage(card, activeStage) && cardMatchesQuery(card, terms);
    card.hidden = !show;
    if (show) visibleCount += 1;
  }

  for (const group of groups) {
    const groupCards = Array.from(group.querySelectorAll("[data-resource-card]"));
    const anyVisible = groupCards.some((c) => !c.hidden);
    group.hidden = !anyVisible;
  }

  if (statusEl) {
    const total = cards.length;
    if (activeStage === "all" && !terms.length) {
      statusEl.textContent = `Showing all ${total} resources (16 tools + 5 directories)`;
    } else {
      statusEl.textContent = `Showing ${visibleCount} of ${total} resources`;
    }
  }

  if (clearBtn) {
    clearBtn.hidden = activeStage === "all" && !terms.length;
  }

  if (emptyEl) {
    emptyEl.hidden = visibleCount > 0;
  }
}

function setStage(stage) {
  activeStage = stage;
  for (const chip of chips) {
    const isSelected = chip.dataset.filterChip === stage;
    chip.setAttribute("aria-pressed", isSelected ? "true" : "false");
  }
  applyFilters();
}

function resetAll() {
  if (searchInput) searchInput.value = "";
  setStage("all");
}

for (const chip of chips) {
  chip.addEventListener("click", () => {
    setStage(chip.dataset.filterChip || "all");
  });
}

if (searchInput) {
  searchInput.addEventListener("input", applyFilters);
}

if (clearBtn) {
  clearBtn.addEventListener("click", resetAll);
}

if (emptyResetBtn) {
  emptyResetBtn.addEventListener("click", () => {
    resetAll();
    if (searchInput) searchInput.focus();
  });
}

// Press "/" outside an input to focus the keyword filter
document.addEventListener("keydown", (event) => {
  if (event.key !== "/" || !searchInput) return;
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  event.preventDefault();
  searchInput.focus();
});

applyFilters();
