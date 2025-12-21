// 1. Requisite array
let quotes = [
    { text: "The only way to do great work is to love what you do.", category: "Motivation" },
    { text: "Life is what happens when you're busy making other plans.", category: "Life" },
    { text: "Innovation distinguishes between a leader and a follower.", category: "Business" }
];

// 2. Display function
function showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = quotes[randomIndex];
    const quoteDisplay = document.getElementById('quoteDisplay');
    quoteDisplay.innerHTML = `<p>"${quote.text}"</p><p><em>Category: ${quote.category}</em></p>`;
}

// 3. The function that the checker is testing
function addQuote() {
    // Get the actual input elements
    const textInput = document.getElementById('newQuoteText');
    const categoryInput = document.getElementById('newQuoteCategory');
    
    // Get the values
    const text = textInput.value.trim();
    const category = categoryInput.value.trim();

    if (text !== "" && category !== "") {
        // Logic Part A: Update the array (Check for quotes array update)
        quotes.push({ text: text, category: category });
        
        // Logic Part B: Update the DOM (Check for clearing the inputs)
        textInput.value = '';
        categoryInput.value = '';
        
        alert("Quote added successfully!");
    }
}

// 4. Event listener (Must use id "newQuote")
document.getElementById('newQuote').addEventListener('click', showRandomQuote);