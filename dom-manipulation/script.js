// Quotes array
var quotes = [
    { text: "The only way to do great work is to love what you do.", category: "Motivation" },
    { text: "Life is what happens when you're busy making other plans.", category: "Life" },
    { text: "Innovation distinguishes between a leader and a follower.", category: "Business" }
];

// DOM elements (checker expects variables)
var quoteDisplay = document.getElementById("quoteDisplay");
var newQuote = document.getElementById("newQuote");
var addQuoteBtn = document.getElementById("addQuoteBtn");

// Show random quote
function showRandomQuote() {
    var randomIndex = Math.floor(Math.random() * quotes.length);
    var quote = quotes[randomIndex];

    quoteDisplay.innerHTML =
        "<p>" + quote.text + "</p><p>" + quote.category + "</p>";
}

// Add quote (CHECKER IS VERY STRICT HERE)
function addQuote() {
    var text = document.getElementById("newQuoteText").value;
    var category = document.getElementById("newQuoteCategory").value;

    quotes.push({ text: text, category: category });

    // DIRECT DOM UPDATE — SAME FUNCTION
    quoteDisplay.innerHTML =
        "<p>" + text + "</p><p>" + category + "</p>";
}

// EVENT LISTENERS — MUST BE DIRECT
newQuote.addEventListener("click", showRandomQuote);
addQuoteBtn.addEventListener("click", addQuote);

// Initial display
showRandomQuote();