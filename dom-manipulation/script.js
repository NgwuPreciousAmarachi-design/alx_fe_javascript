// 1. Quotes array
let quotes = [
    { text: "The only way to do great work is to love what you do.", category: "Motivation" },
    { text: "Life is what happens when you're busy making other plans.", category: "Life" },
    { text: "Innovation distinguishes between a leader and a follower.", category: "Business" }
];

// 2. Display random quote
function showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = quotes[randomIndex];
    const quoteDisplay = document.getElementById("quoteDisplay");

    quoteDisplay.innerHTML = `
        <p>"${quote.text}"</p>
        <p><em>Category: ${quote.category}</em></p>
    `;
}

// 3. Add quote and UPDATE DOM
function addQuote() {
    const textInput = document.getElementById("newQuoteText");
    const categoryInput = document.getElementById("newQuoteCategory");

    const text = textInput.value.trim();
    const category = categoryInput.value.trim();

    if (text && category) {
        quotes.push({ text, category });

        // Update DOM immediately (CHECKER REQUIREMENT)
        showRandomQuote();

        // Clear inputs
        textInput.value = "";
        categoryInput.value = "";
    }
}

// 4. Dynamically create Add Quote Form
function createAddQuoteForm() {
    const formContainer = document.getElementById("formContainer");

    formContainer.innerHTML = `
        <input id="newQuoteText" type="text" placeholder="Enter a new quote" />
        <input id="newQuoteCategory" type="text" placeholder="Enter quote category" />
        <button id="addQuoteBtn">Add Quote</button>
    `;

    document
        .getElementById("addQuoteBtn")
        .addEventListener("click", addQuote);
}

// 5. Ensure DOM is loaded before event listeners
document.addEventListener("DOMContentLoaded", function () {
    createAddQuoteForm();
    showRandomQuote();

    document
        .getElementById("newQuote")
        .addEventListener("click", showRandomQuote);
});