// Quotes data
let quotes = [
  { text: "Believe in yourself.", category: "Motivation" },
  { text: "Consistency beats talent.", category: "Success" },
  { text: "Learning never stops.", category: "Education" }
];

// Display a random quote
function showRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const quote = quotes[randomIndex];

  const quoteDisplay = document.getElementById("quoteDisplay");

  quoteDisplay.innerHTML = `
    <p>"${quote.text}"</p>
    <small>Category: ${quote.category}</small>
  `;
}

// Button click event
document.getElementById("newQuote")
  .addEventListener("click", showRandomQuote);

// Add a new quote dynamically
function addQuote() {
  const textInput = document.getElementById("newQuoteText");
  const categoryInput = document.getElementById("newQuoteCategory");

  if (textInput.value === "" || categoryInput.value === "") {
    alert("Please fill in both fields.");
    return;
  }

  quotes.push({
    text: textInput.value,
    category: categoryInput.value
  });

  textInput.value = "";
  categoryInput.value = "";

  alert("Quote added successfully!");
}