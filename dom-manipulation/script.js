Script.js

// -----------------------------
// Task 0 & Task 1: Quotes Array & Storage
// -----------------------------
var quotes = [
    { text: "The only way to do great work is to love what you do.", category: "Motivation" },
    { text: "Life is what happens when you're busy making other plans.", category: "Life" },
    { text: "Innovation distinguishes between a leader and a follower.", category: "Business" }
];

// Load quotes from localStorage
function loadQuotes() {
    var storedQuotes = localStorage.getItem("quotes");
    if (storedQuotes) {
        quotes = JSON.parse(storedQuotes);
    }
}

// Save quotes to localStorage
function saveQuotes() {
    localStorage.setItem("quotes", JSON.stringify(quotes));
}

// -----------------------------
// Task 0: Display Random Quote
// -----------------------------
function showRandomQuote() {
    if (quotes.length === 0) {
        document.getElementById("quoteDisplay").innerHTML = "<p>No quotes available</p>";
        return;
    }
    var randomIndex = Math.floor(Math.random() * quotes.length);
    var quote = quotes[randomIndex];
    document.getElementById("quoteDisplay").innerHTML =
        "<p>\"" + quote.text + "\"</p><p>" + quote.category + "</p>";
}

// -----------------------------
// Task 0 & Task 1: Add Quote
// -----------------------------
function addQuote() {
    var text = document.getElementById("newQuoteText").value.trim();
    var category = document.getElementById("newQuoteCategory").value.trim();

    if (text && category) {
        quotes.push({ text: text, category: category });
        saveQuotes();
        showRandomQuote();
        populateCategories();
        document.getElementById("newQuoteText").value = "";
        document.getElementById("newQuoteCategory").value = "";
    }
}

// -----------------------------
// Task 1: JSON Export/Import
// -----------------------------
function exportToJson() {
    var blob = new Blob([JSON.stringify(quotes)], { type: "application/json" });
    var url = URL.createObjectURL(blob);

    var a = document.createElement("a");
    a.href = url;
    a.download = "quotes.json";
    a.click();

    URL.revokeObjectURL(url);
}

function importFromJsonFile(event) {
    var fileReader = new FileReader();
    fileReader.onload = function(e) {
        try {
            var importedQuotes = JSON.parse(e.target.result);
            quotes.push(...importedQuotes);
            saveQuotes();
            showRandomQuote();
            populateCategories();
            alert("Quotes imported successfully!");
        } catch (error) {
            alert("Failed to import JSON.");
        }
    };
    fileReader.readAsText(event.target.files[0]);
}

// -----------------------------
// Task 2: Category Filter
// -----------------------------
function populateCategories() {
    var categoryFilter = document.getElementById("categoryFilter");
    var uniqueCategories = [...new Set(quotes.map(q => q.category))];

    // Clear existing options except "all"
    categoryFilter.innerHTML = '<option value="all">All Categories</option>';
    uniqueCategories.forEach(function(cat) {
        var option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        categoryFilter.appendChild(option);
    });

    // Restore last selected filter
    var lastFilter = localStorage.getItem("lastFilter") || "all";
    categoryFilter.value = lastFilter;
    filterQuotes();
}

function filterQuotes() {
    var selected = document.getElementById("categoryFilter").value;
    localStorage.setItem("lastFilter", selected);

    var filteredQuotes = selected === "all" ? quotes : quotes.filter(q => q.category === selected);

    if (filteredQuotes.length === 0) {
        document.getElementById("quoteDisplay").innerHTML = "<p>No quotes in this category</p>";
        return;
    }

    // Show a random quote from filtered quotes
    var randomIndex = Math.floor(Math.random() * filteredQuotes.length);
    var quote = filteredQuotes[randomIndex];

    document.getElementById("quoteDisplay").innerHTML =
        "<p>\"" + quote.text + "\"</p><p>" + quote.category + "</p>";
}

// -----------------------------
// Task 3: Simulate Server Sync
// -----------------------------
function syncWithServer() {
    // Simulate fetching server quotes
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3") // mock API
        .then(response => response.json())
        .then(data => {
            var serverQuotes = data.map(item => ({
                text: item.title,
                category: "Server"
            }));

            // Simple conflict resolution: only add new quotes not already in local
            serverQuotes.forEach(sq => {
                if (!quotes.some(q => q.text === sq.text && q.category === sq.category)) {
                    quotes.push(sq);
                }
            });

            saveQuotes();
            showRandomQuote();
            populateCategories();
            alert("Data synced with server successfully!");
        })
        .catch(() => {
            alert("Failed to sync with server.");
        });
}

// -----------------------------
// Initialize App
// -----------------------------
loadQuotes();
populateCategories();
showRandomQuote();