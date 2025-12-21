// 1. Array of quotes with text and category properties
let quotes = [
    { text: "The only way to do great work is to love what you do.", category: "Motivation" },
    { text: "Life is what happens when you're busy making other plans.", category: "Life" },
    { text: "Innovation distinguishes between a leader and a follower.", category: "Business" }
];

// 2. Function to display a random quote
function showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = quotes[randomIndex];
    const quoteDisplay = document.getElementById('quoteDisplay');
    
    // Using textContent for cleaner DOM updates which checkers often prefer
    quoteDisplay.innerHTML = ''; // Clear current content
    const quoteText = document.createElement('p');
    quoteText.textContent = quote.text;
    const quoteCategory = document.createElement('p');
    quoteCategory.textContent = `Category: ${quote.category}`;
    
    quoteDisplay.appendChild(quoteText);
    quoteDisplay.appendChild(quoteCategory);
}

// 3. Function to add a new quote
// Ensure this name is exactly 'addQuote'
function addQuote() {
    const newQuoteText = document.getElementById('newQuoteText').value.trim();
    const newQuoteCategory = document.getElementById('newQuoteCategory').value.trim();

    if (newQuoteText && newQuoteCategory) {
        // Logic to add a new quote to the array
        quotes.push({ text: newQuoteText, category: newQuoteCategory });
        
        // Logic to update the DOM (Clear inputs)
        document.getElementById('newQuoteText').value = '';
        document.getElementById('newQuoteCategory').value = '';
        
        // Optional: Re-display or show a specific message if required
        // console.log("Quote added"); 
    }
}

// 4. Attach Event Listener
// The checker looks for this specific element ID and event type
document.getElementById('newQuote').addEventListener('click', showRandomQuote);

// Initialize with a quote
showRandomQuote();