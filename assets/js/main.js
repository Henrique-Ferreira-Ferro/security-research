document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const search = document.getElementById("writeup-search");
  const filter = document.getElementById("platform-filter");
  const cards = [...document.querySelectorAll(".searchable")];
  const empty = document.getElementById("empty-state");

  function filterCards() {
    if (!search || !filter) return;
    const term = search.value.trim().toLocaleLowerCase("pt-BR");
    const platform = filter.value;
    let visible = 0;
    cards.forEach(card => {
      const matchesText = card.textContent.toLocaleLowerCase("pt-BR").includes(term);
      const matchesPlatform = platform === "all" || card.dataset.platform === platform;
      const show = matchesText && matchesPlatform;
      card.hidden = !show;
      if (show) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  }
  if (search) search.addEventListener("input", filterCards);
  if (filter) filter.addEventListener("change", filterCards);
});
