const filters = document.querySelector(".filters");
const buttons = filters.querySelectorAll("button[data-filter]");
const publications = document.querySelectorAll(".paper[data-topic]");
const status = document.querySelector("#publication-status");

filters.addEventListener("click", (event) => {
  const selected = event.target.closest("button[data-filter]");
  if (!selected) return;

  const topic = selected.dataset.filter;
  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button === selected));
  });

  let visibleCount = 0;
  for (const publication of publications) {
    const visible = topic === "all" || publication.dataset.topic === topic;
    publication.hidden = !visible;
    if (visible) visibleCount += 1;
  }
  status.textContent = `Showing ${visibleCount} of ${publications.length} publications.`;
});

filters.hidden = false;
