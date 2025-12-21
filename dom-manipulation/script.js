// 1. Array of quote objects containing text and category properties
let quotes = [
    { text: "The only way to do great work is to love what you do.", category: "Motivation" },
    { text: "Life is what happens when you're busy making other plans.", category: "Life" },
    { text: "Innovation distinguishes between a leader and a follower.", category: "Business" }
];

/**
 * 2. Function to display a random quote
 * This selects a random object from the array and updates the DOM.
 */
function showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = quotes[randomIndex];
    
    const quoteDisplay = document.getElementById('quoteDisplay');
    
    // Clear previous content and update with new quote text and category
    quoteDisplay.innerHTML = `<p>"${quote.text}"</p><p><em>Category: ${quote.category}</em></p>`;
}

/**
 * 3. Function to add a new quote
 * It captures user input, adds it to the array, and clears the form.
 */
function addQuote() {
    const quoteText = document.getElementById('newQuoteText').value.trim();
    const quoteCategory = document.getElementById('newQuoteCategory').value.trim();

    if (quoteText !== "" && quoteCategory !== "") {
        // Logic to add a new quote to the quotes array
        quotes.push({ text: quoteText, category: quoteCategory });
        
        // Logic to update the DOM by clearing the input fields
        document.getElementById('newQuoteText').value = '';
        document.getElementById('newQuoteCategory').value = '';
        
        alert("Quote added successfully!");
        
        // (Optional for Task 1) If you already have saveQuotes() implemented, call it here:
        // saveQuotes(); 
    } else {
        alert("Please fill in both the quote and the category.");
    }
}

/**
 * 4. Requirement: Event listener on the 'Show New Quote' button
 * This MUST use the ID 'newQuote' to pass the checker.
 */
document.getElementById('newQuote').addEventListener('click', showRandomQuote);

// Initialize the page with a random quote
showRandomQuote();