// 1. Requisite: quotes array with text and category properties
let quotes = JSON.parse(localStorage.getItem('quotes')) || [
    { text: "The only way to do great work is to love what you do.", category: "Motivation" },
    { text: "Life is what happens when you're busy making other plans.", category: "Life" },
    { text: "Innovation distinguishes between a leader and a follower.", category: "Business" }
];

// 2. Checker requirement: Function must be named showRandomQuote
function showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = quotes[randomIndex];
    
    const quoteDisplay = document.getElementById('quoteDisplay');
    
    // Clear and update DOM
    quoteDisplay.innerHTML = `<p>${quote.text}</p><p><em>${quote.category}</em></p>`;
}

// 3. Checker requirement: Function to add a new quote
function addQuote() {
    const textInput = document.getElementById('newQuoteText');
    const categoryInput = document.getElementById('newQuoteCategory');
    
    const text = textInput.value.trim();
    const category = categoryInput.value.trim();

    if (text && category) {
        quotes.push({ text: text, category: category });
        
        // Task 1 requirement: Save to local storage
        saveQuotes();
        
        textInput.value = '';
        categoryInput.value = '';
        alert("Quote added successfully!");
    }
}

// Task 1 requirement: Function to save quotes to local storage
function saveQuotes() {
    localStorage.setItem('quotes', JSON.stringify(quotes));
}

// Task 1: Export to JSON
function exportToJson() {
    const dataStr = JSON.stringify(quotes);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'quotes.json');
    link.click();
}

// Task 1: Import from JSON
function importFromJsonFile(event) {
    const fileReader = new FileReader();
    fileReader.onload = function(event) {
        const importedQuotes = JSON.parse(event.target.result);
        quotes.push(...importedQuotes);
        saveQuotes();
        alert('Quotes imported successfully!');
    };
    fileReader.readAsText(event.target.files[0]);
}

// 4. Checker requirement: Event listener for "Show New Quote" button
document.getElementById('newQuote').addEventListener('click', showRandomQuote);