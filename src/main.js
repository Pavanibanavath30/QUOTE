import './style.css';

const BACKEND_URL = 'http://localhost:3001/api';

const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const fetchBtn = document.getElementById('fetch-btn');
const historyList = document.getElementById('history-list');

async function fetchQuote() {
  try {
    fetchBtn.disabled = true;
    fetchBtn.querySelector('span').textContent = 'Fetching...';

    const response = await fetch(`${BACKEND_URL}/quote`);
    const item = await response.json();

    // Update UI with animation
    quoteText.style.opacity = 0;
    quoteAuthor.style.opacity = 0;

    setTimeout(() => {
      quoteText.textContent = item.text;
      quoteAuthor.textContent = `— ${item.author}`;
      quoteText.style.opacity = 1;
      quoteAuthor.style.opacity = 1;
    }, 300);

    // Load history (it's already saved by backend)
    loadHistory();
  } catch (error) {
    console.error('Error fetching quote:', error);
    quoteText.textContent = "Wisdom is occasionally elusive. Please try again.";
    quoteAuthor.textContent = "— The System";
  } finally {
    fetchBtn.disabled = false;
    fetchBtn.querySelector('span').textContent = 'New Quote';
  }
}

async function saveToHistory(text, author) {
  try {
    await fetch(`${BACKEND_URL}/save`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, author })
    });
    loadHistory();
  } catch (error) {
    console.error('Error saving to history:', error);
  }
}

async function loadHistory() {
  try {
    const response = await fetch(`${BACKEND_URL}/history`);
    const history = await response.json();

    historyList.innerHTML = history.map((item, index) => `
            <div class="history-item" style="animation-delay: ${index * 0.1}s">
                <p>"${item.text}"</p>
                <div class="author">${item.author}</div>
            </div>
        `).join('');
  } catch (error) {
    console.error('Error loading history:', error);
  }
}

fetchBtn.addEventListener('click', fetchQuote);

// Initial load
loadHistory();

// Add fade transitions to quote text
quoteText.style.transition = 'opacity 0.3s ease';
quoteAuthor.style.transition = 'opacity 0.3s ease';
