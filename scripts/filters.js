// filters.js
// Journal archive filtering and search. Runs only on pages that
// render the journal grid.
(function () {
    "use strict";

    const VyroState = {
        currentFilter: "all",
        searchQuery: "",
    };

    window.addEventListener("DOMContentLoaded", () => {
        const searchInput = document.getElementById("journal-search");
        const filterBtns = document.querySelectorAll(".filter-btn");
        const cards = document.querySelectorAll(".journal-card");
        const zeroState = document.getElementById("search-zero-state");

        // Fail-safe exit when this page has no journal controls.
        if (!searchInput && filterBtns.length === 0) return;

        const evaluateFiltersAndQuery = () => {
            let matchesCount = 0;

            cards.forEach((card) => {
                const titleNode = card.querySelector("h3");
                const descNode = card.querySelector("p");

                const title = titleNode ? titleNode.textContent.toLowerCase() : "";
                const desc = descNode ? descNode.textContent.toLowerCase() : "";
                const category = card.getAttribute("data-category") || "";

                const matchesCategory =
                    VyroState.currentFilter === "all" || category === VyroState.currentFilter;
                const matchesSearch =
                    title.includes(VyroState.searchQuery) || desc.includes(VyroState.searchQuery);

                if (matchesCategory && matchesSearch) {
                    card.classList.remove("hidden");
                    setTimeout(() => card.classList.remove("scale-95", "opacity-0"), 50);
                    matchesCount++;
                } else {
                    card.classList.add("scale-95", "opacity-0");
                    setTimeout(() => card.classList.add("hidden"), 300);
                }
            });

            if (zeroState) {
                zeroState.classList.toggle("hidden", matchesCount !== 0);
            }
        };

        // Debounce keeps filtering cheap while typing.
        let searchDebounce = null;
        if (searchInput) {
            searchInput.addEventListener("input", (event) => {
                const value = event.target.value.toLowerCase().trim();
                clearTimeout(searchDebounce);
                searchDebounce = setTimeout(() => {
                    VyroState.searchQuery = value;
                    evaluateFiltersAndQuery();
                }, 150);
            });
        }

        filterBtns.forEach((btn) => {
            btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));

            btn.addEventListener("click", () => {
                filterBtns.forEach((b) => {
                    b.setAttribute("aria-pressed", "false");
                    b.classList.remove("active", "bg-agency-dark", "text-agency-bg");
                    b.classList.add("text-agency-dark/70", "bg-agency-bg", "border-agency-border");
                });

                btn.setAttribute("aria-pressed", "true");
                btn.classList.add("active", "bg-agency-dark", "text-agency-bg");
                btn.classList.remove("text-agency-dark/70", "bg-agency-bg", "border-agency-border");

                VyroState.currentFilter = btn.getAttribute("data-filter") || "all";
                evaluateFiltersAndQuery();
            });
        });
    });
})();
