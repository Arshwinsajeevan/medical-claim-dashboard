# Medical Claim Review Dashboard

This project is a simple split-screen dashboard built to help claim reviewers compare a medical claim PDF with extracted structured data side-by-side.

The focus of this implementation is clean structure, readable code, and practical usability rather than over-design.

---

## Features

- Split-screen layout (PDF on left, structured data on right)
- Claim summary with discrepancy calculation
- Patient information section
- Detailed bills with item-level breakdown
- Highlighting of NME (Non-Medical Expense) items
- Audit issues (medical legibility + policy violations)
- Document segments with clickable page navigation
- Smooth scroll to selected PDF page
- PDF zoom controls for better readability

---

## Tech Stack

- React (Vite)
- Tailwind CSS
- react-pdf

---

## Setup Steps

1. Clone the repository

   git clone <your-repo-link>

2. Navigate into the project folder

   cd medical-claim-dashboard

3. Install dependencies

   npm install

4. Start the development server

   npm run dev

5. Open the local URL shown in the terminal (usually http://localhost:5173)

---

## Project Structure

- `public/final.pdf` – Claim document
- `src/data/data.json` – Extracted structured data
- `src/components/` – UI components
- `src/utils/` – Helper functions

---

## Notes

- No backend is used. All data is loaded from the provided JSON file.
- The UI is designed to be simple, readable, and suitable for internal reviewer workflows.
- Code is intentionally kept structured and easy to understand.

---
