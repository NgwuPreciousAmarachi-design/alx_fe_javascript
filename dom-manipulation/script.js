// Quotes array
let quotes = [
  { text: "Believe in yourself.", category: "Motivation" },
  { text: "Consistency beats talent.", category: "Success" },
  { text: "Learning never stops.", category: "Education" }
];

// Display a random quote
function showRandomQuote() {
  const quoteDisplay = document.getElementById("quoteDisplay");
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const quote = quotes[randomIndex];

  quoteDisplay.textContent = `"${quote.text}" - ${quote.category}`;
}

// Event listener for button
document.getElementById("newQuote").addEventListener("click", showRandomQuote);

// Add a new quote
function addQuote() {
  const quoteText = document.getElementById("newQuoteText").value;
  const quoteCategory = document.getElementById("newQuoteCategory").value;

  if (!quoteText || !quoteCategory) {
    alert("Please fill in all fields");
    return;
  }

  const newQuote = {
    text: quoteText,
    category: quoteCategory
  };

  // Add quote to array
  quotes.push(newQuote);

  // Update DOM immediately
  document.getElementById("quoteDisplay").textContent =
    `"${newQuote.text}" - ${newQuote.category}`;

  // Clear inputs
  document.getElementById("newQuoteText").value = "";
  document.getElementById("newQuoteCategory").value = "";
}