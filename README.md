# SPARK

SPARK is a React application that helps users find rhyming words, related words, and dictionary definitions. It is designed as a creative tool for writers, rappers, poets, and anyone who needs quick word inspiration.

---

## Features

- Search for a word and retrieve rhyming words.
- Toggle between rhymes and related (similar meaning) words.
- Refresh and shuffle current results without making a new API request.
- Load additional words in increments.
- Click any word to view its dictionary definition, part of speech, and example sentence (when available).
- Clear all results and reset the application state.
- Minimal and clean interface using custom Google Fonts.

---

## Technologies Used

- React (Vite)
- JavaScript (ES6)
- HTML/CSS
- Fetch API for external data requests
- Datamuse API
- Free Dictionary API

---

## APIs

### Datamuse API

Used for retrieving rhymes and related words.

Endpoints:
https://api.datamuse.com/words?rel_rhy=
https://api.datamuse.com/words?ml=

### Free Dictionary API

Used for fetching dictionary definitions.

Endpoint:
https://api.dictionaryapi.dev/api/v2/entries/en/

Dictionary requests are only made for valid English words.

---

## How to Run the Project

1. Clone the repository:
   git clone <repo-url>
2. Install dependencies:
   npm install
3. Start the development server:
   npm run dev

---

## Usage

1. Enter a word in the search bar.
2. Click "Inspire Me" to load rhyming words (default).
3. Use the toggle button to switch between rhymes and related words.
4. Click a word to view its definition.
5. Use "Show More +20" to load additional results.
6. Use "Refresh" to shuffle the current list.
7. Use "Clear" to reset the application and start fresh.

---

## Approach and Design Decisions

- Results are shuffled locally for variety without extra API calls.
- Rhyming and related words come from the Datamuse API.
- Definitions are fetched from the Free Dictionary API.
- The interface is intentionally minimal, using a dark theme and custom fonts for clarity and style.
- Components are divided into small, maintainable units for better structure and readability.

---

## Unsolved Problems / Future Improvements

- Add localStorage to save the last searched word or favorite words.
- Improve mobile responsiveness.
- Add transitions/animations for smoother UI.

---

## Live Site

https://sparkwordsapp.netlify.app/

---
