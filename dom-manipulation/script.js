// Quotes array
var quotes = [
    { text: "The only way to do great work is to love what you do.", category: "Motivation" },
    { text: "Life is what happens when you're busy making other plans.", category: "Life" },
    { text: "Innovation distinguishes between a leader and a follower.", category: "Business" }
];

// Show random quote
function showRandomQuote() {
    var randomIndex = Math.floor(Math.random() * quotes.length);
    var quote = quotes[randomIndex];

    document.getElementById("quoteDisplay").innerHTML =
        "<p>" + quote.text + "</p><p>" + quote.category + "</p>";
}

// Add quote AND update DOM
function addQuote() {
    var text = document.getElementById("newQuoteText").value;
    var category = document.getElementById("newQuoteCategory").value;

    quotes.push({ text: text, category: category });

    document.getElementById("quoteDisplay").innerHTML =
        "<p>" + text + "</p><p>" + category + "</p>";

    document.getElementById("newQuoteText").value = "";
    document.getElementById("newQuoteCategory").value = "";
}

// Initial display
showRandomQuote();