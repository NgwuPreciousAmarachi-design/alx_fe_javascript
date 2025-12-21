// Dynamic Quote Generator
// - Maintains an array of { text, category }
// - showRandomQuote(category) displays a random quote (global function as requested)
// - createAddQuoteForm() builds the UI to add new quotes (global function as requested)
// - addQuote() handles adding a quote to the array and persisting to localStorage

(() => {
  // Default quotes (used only the first time or if localStorage is empty)
  const defaultQuotes = [
    { text: "The only way to do great work is to love what you do. — Steve Jobs", category: "inspirational" },
    { text: "Be yourself; everyone else is already taken. — Oscar Wilde", category: "life" },
    { text: "If you want to lift yourself up, lift up someone else. — Booker T. Washington", category: "inspirational" },
    { text: "I refuse to answer that question on the grounds that I don't know the answer. — Douglas Adams", category: "humor" },
    { text: "Simplicity is the ultimate sophistication. — Leonardo da Vinci", category: "philosophy" }
  ];

  const STORAGE_KEY = "dynamicQuoteGenerator.quotes.v1";

  // App state
  let quotes = [];

  // DOM refs
  const quoteDisplay = document.getElementById("quoteDisplay");
  const categorySelect = document.getElementById("categorySelect");
  const newQuoteBtn = document.getElementById("newQuote");
  const allQuotesList = document.getElementById("allQuotesList");
  const addQuoteContainer = document.getElementById("addQuoteContainer");
  const showAllBtn = document.getElementById("showAll");

  // Utility: Save & load
  function saveQuotesToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes));
    } catch (e) {
      console.warn("Could not save quotes to localStorage:", e);
    }
  }

  function loadQuotesFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        quotes = [...defaultQuotes];
        saveQuotesToStorage();
      } else {
        quotes = JSON.parse(raw);
        if (!Array.isArray(quotes)) {
          quotes = [...defaultQuotes];
          saveQuotesToStorage();
        }
      }
    } catch (e) {
      quotes = [...defaultQuotes];
      saveQuotesToStorage();
    }
  }

  // Returns unique categories (sorted)
  function getCategories() {
    const set = new Set(quotes.map(q => (q.category || "uncategorized").toLowerCase()));
    return Array.from(set).sort();
  }

  // Populate category select (includes "All")
  function populateCategorySelect() {
    const cats = getCategories();
    categorySelect.innerHTML = "";

    const allOpt = document.createElement("option");
    allOpt.value = "";
    allOpt.textContent = "All categories";
    categorySelect.appendChild(allOpt);

    cats.forEach(c => {
      const o = document.createElement("option");
      o.value = c;
      o.textContent = c[0].toUpperCase() + c.slice(1);
      categorySelect.appendChild(o);
    });
  }

  // Show a random quote for the selected category (or across all if category is empty)
  // This is required by the task and made global intentionally.
  function showRandomQuote(category = null) {
    const selCategory = category === undefined || category === null
      ? (categorySelect.value || "")
      : (category || "");

    const filtered = quotes.filter(q => {
      if (!selCategory) return true;
      return (q.category || "").toLowerCase() === selCategory.toLowerCase();
    });

    if (filtered.length === 0) {
      quoteDisplay.innerHTML = `<div><em>No quotes found for that category.</em></div>`;
      return;
    }

    const idx = Math.floor(Math.random() * filtered.length);
    const quote = filtered[idx];

    // Render
    quoteDisplay.innerHTML = `
      <blockquote>"${escapeHtml(quote.text.trim())}"</blockquote>
      <div class="meta">Category: ${escapeHtml(quote.category || "uncategorized")}</div>
    `;
  }

  // Build add-quote UI dynamically (required by the task)
  // This is required by the task and made global intentionally.
  function createAddQuoteForm(container = addQuoteContainer) {
    container.innerHTML = "";

    const title = document.createElement("strong");
    title.textContent = "Add a new quote";
    container.appendChild(title);

    const hint = document.createElement("small");
    hint.className = "hint";
    hint.textContent = "Add a quote text and either pick an existing category or enter a new one.";
    container.appendChild(hint);

    const form = document.createElement("div");
    form.style.marginTop = "0.5rem";

    // Quote text
    const labelText = document.createElement("label");
    labelText.textContent = "Quote text";
    const inputText = document.createElement("input");
    inputText.type = "text";
    inputText.id = "newQuoteText";
    inputText.placeholder = "Enter a new quote";
    inputText.autocomplete = "off";
    labelText.appendChild(inputText);
    form.appendChild(labelText);

    // Category row: select + input
    const labelCategory = document.createElement("label");
    labelCategory.textContent = "Category (pick or type a new one)";
    const row = document.createElement("div");
    row.className = "row";

    const select = document.createElement("select");
    select.id = "newQuoteCategorySelect";
    // will populate later
    const inputCategory = document.createElement("input");
    inputCategory.type = "text";
    inputCategory.id = "newQuoteCategory";
    inputCategory.placeholder = "Or type a new category";

    row.appendChild(select);
    row.appendChild(inputCategory);
    labelCategory.appendChild(row);
    form.appendChild(labelCategory);

    // Buttons
    const buttonsRow = document.createElement("div");
    buttonsRow.style.marginTop = ".5rem";
    buttonsRow.style.display = "flex";
    buttonsRow.style.gap = ".5rem";

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "primary";
    addBtn.textContent = "Add Quote";
    addBtn.addEventListener("click", () => addQuote({
      textEl: inputText,
      selectEl: select,
      categoryEl: inputCategory
    }));

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.textContent = "Clear";
    clearBtn.addEventListener("click", () => {
      inputText.value = "";
      inputCategory.value = "";
      select.selectedIndex = 0;
    });

    buttonsRow.appendChild(addBtn);
    buttonsRow.appendChild(clearBtn);
    form.appendChild(buttonsRow);

    container.appendChild(form);

    // Populate select with categories
    function refreshSelect() {
      const cats = getCategories();
      select.innerHTML = "";
      const defaultOpt = document.createElement("option");
      defaultOpt.value = "";
      defaultOpt.textContent = "Choose existing category";
      select.appendChild(defaultOpt);
      cats.forEach(c => {
        const o = document.createElement("option");
        o.value = c;
        o.textContent = c[0].toUpperCase() + c.slice(1);
        select.appendChild(o);
      });
    }

    refreshSelect();

    // When user picks an existing category, clear typed input
    select.addEventListener("change", () => {
      if (select.value) inputCategory.value = "";
    });

    // When user types a category, deselect the select
    inputCategory.addEventListener("input", () => {
      if (inputCategory.value.trim() !== "") select.selectedIndex = 0;
    });

    // expose references for testing/debugging if needed
    return { inputText, select, inputCategory, addBtn, clearBtn };
  }

  // Adds a new quote to the array, updates UI, saves to localStorage
  // Accepts an optional param of elements (so the form created above can call it with DOM refs)
  function addQuote({ textEl, selectEl, categoryEl } = {}) {
    // If called without elements, try to find them by ID (backwards compatibility)
    const textInput = textEl || document.getElementById("newQuoteText");
    const selectInput = selectEl || document.getElementById("newQuoteCategorySelect");
    const categoryInput = categoryEl || document.getElementById("newQuoteCategory");

    if (!textInput) {
      alert("Quote text input not found.");
      return;
    }

    const text = (textInput.value || "").trim();
    let category = "";

    if (categoryInput && categoryInput.value.trim() !== "") {
      category = categoryInput.value.trim();
    } else if (selectInput && selectInput.value) {
      category = selectInput.value.trim();
    }

    if (!text) {
      alert("Please enter a quote text.");
      return;
    }
    if (!category) category = "uncategorized";

    // Add and persist
    quotes.push({ text, category: category.toLowerCase() });
    saveQuotesToStorage();

    // Update UI
    populateCategorySelect();
    // refresh the built form's select if present
    const builtSelect = document.getElementById("newQuoteCategorySelect");
    if (builtSelect) {
      // repopulate options and keep last selected as new category
      const existing = Array.from(builtSelect.options).some(o => o.value === category.toLowerCase());
      if (!existing) {
        const o = document.createElement("option");
        o.value = category.toLowerCase();
        o.textContent = category[0].toUpperCase() + category.slice(1);
        builtSelect.appendChild(o);
      }
    }

    // Clear inputs
    textInput.value = "";
    if (categoryInput) categoryInput.value = "";

    // Show the newly added quote immediately
    showRandomQuote(category.toLowerCase());
  }

  // Shows all quotes in a simple list (toggle)
  function toggleAllQuotes() {
    if (allQuotesList.style.display === "none" || allQuotesList.style.display === "") {
      // show
      allQuotesList.innerHTML = quotes.map((q, i) => {
        const t = escapeHtml(q.text);
        const c = escapeHtml(q.category || "uncategorized");
        return `<div style="padding:.5rem 0;border-bottom:1px solid #eee"><strong>#${i+1}</strong> — ${t}<div class="meta">Category: ${c}</div></div>`;
      }).join("");
      allQuotesList.style.display = "block";
    } else {
      allQuotesList.style.display = "none";
    }
  }

  // Simple HTML escape to avoid injection in rendering
  function escapeHtml(unsafe) {
    return (unsafe || "").replace(/[&<>"'`]/g, function(m) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
        '`': '&#96;'
      }[m];
    });
  }

  // Wire up UI & initialization
  function init() {
    loadQuotesFromStorage();
    populateCategorySelect();
    createAddQuoteForm();

    // Expose global functions required by the task
    window.showRandomQuote = showRandomQuote;
    window.createAddQuoteForm = createAddQuoteForm;
    window.addQuote = addQuote;

    // initial random quote
    showRandomQuote();

    newQuoteBtn.addEventListener("click", () => showRandomQuote());
    categorySelect.addEventListener("change", () => showRandomQuote());
    showAllBtn.addEventListener("click", toggleAllQuotes);
  }

  // Run after DOM ready (script is deferred but play safe)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();