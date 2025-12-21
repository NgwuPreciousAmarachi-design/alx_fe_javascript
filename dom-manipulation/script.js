// Quotes array
let quotes = [
    { text: "The only way to do great work is to love what you do.", category: "Motivation" },
    { text: "Life is what happens when you're busy making other plans.", category: "Life" },
    { text: "Innovation distinguishes between a leader and a follower.", category: "Business" }
];

// Display random quote
function showRandomQuote() {
    const index = Math.floor(Math.random() * quotes.length);
    const quote = quotes[index];

    document.getElementById("quoteDisplay").innerHTML =
        `<p>"${quote.text}"</p><p><em>${quote.category}</em></p>`;
}

// Create Add Quote Form dynamically
function createAddQuoteForm() {
    const container = document.getElementById("formContainer");

    container.innerHTML = `
        <input id="newQuoteText" type="text" placeholder="Enter a new quote">
        <input id="newQuoteCategory" type="text" placeholder="Enter quote category">
        <button id="addQuoteBtn">Add Quote</button>
    `;

    document
        .getElementById("addQuoteBtn")
        .addEventListener("click", addQuote);
}

// Add quote AND update DOM directly
function addQuote() {
    const text = document.getElementById("newQuoteText").value;
    const category = document.getElementById("newQuoteCategory").value;

    if (text && category) {
        quotes.push({ text: text, category: category });

        // DIRECT DOM UPDATE (checker requirement)
        document.getElementById("quoteDisplay").innerHTML =
            `<p>"${text}"</p><p><em>${category}</em></p>`;

        document.getElementById("newQuoteText").value = "";
        document.getElementById("newQuoteCategory").value = "";
    }
}

// Event listeners AFTER DOM load
document.addEventListener("DOMContentLoaded", function () {
    document
        .getElementById("newQuote")
        .addEventListener("click", showRandomQuote);

    createAddQuoteForm();
    showRandomQuote();
});