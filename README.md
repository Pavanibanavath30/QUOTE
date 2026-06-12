# QuoteFlow | Premium Quote Discovery

A sophisticated Quote Generator application that fetches inspiration from the ZenQuotes API and maintains a local history of your "discoveries" using a Node.js/SQLite backend.

## ✨ Features

- **Dynamic Quote Fetching**: Instant access to timeless wisdom via ZenQuotes API.
- **Persistent History**: Automatically saves fetched quotes to a local SQLite database.
- **Premium Design**: A stunning glassmorphism interface with fluid background animations and responsive layout.
- **Micro-interactions**: Smooth transitions and hover effects for a premium user experience.

## 🛠️ Tech Stack

- **Frontend**: Vite, Vanilla JavaScript, CSS3 (Glassmorphism, CSS Animations)
- **Backend**: Node.js, Express, SQLite
- **API**: ZenQuotes.io

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### Installation & Setup

1. **Clone the repository** (or download the source files).
2. **Setup the Backend**:
   ```bash
   cd server
   npm install
   node server.js
   ```
   The server will start at `http://localhost:3001`.

3. **Setup the Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   The application will be available at the URL provided by Vite (usually `http://localhost:5173`).

## 📁 Project Structure

```text
.
├── frontend/          # Vite-powered frontend
│   ├── index.html     # Main entry point
│   ├── src/           # Application source code
│   │   ├── main.js    # Frontend logic & API calls
│   │   └── style.css  # Custom design system
│   └── public/        # Static assets
├── server/            # Node.js backend
│   ├── server.js      # Express server & SQLite logic
│   └── quotes.db      # SQLite database (auto-generated)
└── README.md          # Project documentation
```

## 📝 License

This project is open-source and available for educational purposes.
