# Smart Food Ordering Dashboard 🍕

A modern, responsive frontend web application built with **React**, **JavaScript (ES6+)**, and **Vite**, demonstrating core JavaScript, React, and frontend development concepts required in the assessment rubric.

## 🚀 Live Demo & Repository
- **GitHub Repository**: [https://github.com/PalakshiVerma/smart-food](https://github.com/PalakshiVerma/smart-food)

---

## 📌 Project Overview
The **Smart Food Ordering Dashboard** allows users to:
1. Browse delicious recipes fetched dynamically from an external API (`dummyjson.com/recipes`).
2. Search, filter by cuisine/meal type, and sort food items.
3. View recipe details (ingredients, cooking instructions, prep time, price).
4. Add items to a cart, manage quantities, and observe subtotal, delivery fee, tax, and total.
5. Fill out a controlled checkout form with real-time field validation.
6. Interact with a dedicated **JavaScript Concepts Playground** demonstrating Event Loop execution, Closures, Hoisting, Promises vs Callbacks, and Async/Await.

---

## 🛠️ Mandatory Concepts Covered

| Rubric Concept | Implementation Detail |
| :--- | :--- |
| **Async Data Fetching** | Dynamic fetching from external DummyJSON Recipes API using native `fetch` |
| **Async / Await** | Implemented cleanly inside `recipeApi.js` service methods |
| **Promises vs Callbacks** | Explicit comparison utility and playground demo |
| **Closures** | State retention in filter generators & cart calc functions |
| **Event Loop** | Interactive logger tracing callstack vs microtask vs macrotask order |
| **Hoisting** | Demonstration sandbox comparing function declarations vs expressions |
| **`useEffect`** | Data fetching on mount, debounce search synchronization, and localStorage sync |
| **`useState`** | Recipe list, cart management, active filters, form state, and UI theme |
| **Controlled Inputs** | Search input and multi-field Checkout form |
| **Form Validation** | Regex verification for Email, 10-digit Phone, 6-digit Indian PIN Code |
| **Loading / Error UI** | Shimmer skeleton loader and error fallback screen with retry button |
| **Responsive Styling** | CSS Grid, Flexbox, media queries for Desktop, Tablet, Mobile |

---

## ⚙️ Setup & Local Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/PalakshiVerma/smart-food.git
   cd smart-food
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start local development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 🌲 Git Branching & PR Strategy

Development follows a strict 10-Pull Request incremental workflow:
- `PR 1`: `feature/project-setup` — Project setup, design system & base navigation
- `PR 2`: `feature/api-fetching` — Recipe API service integration, loading & error states
- `PR 3`: `feature/food-listing` — Food grid, cards, rating, & price calculator
- `PR 4`: `feature/search-filter` — Search, cuisine filter chips & sorting
- `PR 5`: `feature/food-details` — Food modal popup with recipe details & ingredients
- `PR 6`: `feature/cart` — Cart drawer, quantity controls & bill breakdown
- `PR 7`: `feature/checkout` — Controlled checkout form
- `PR 8`: `feature/form-validation` — Form validation rules & order confirmation
- `PR 9`: `feature/js-concepts` — Interactive JS concept demonstrations
- `PR 10`: `feature/final-polish` — Responsive design polish, dark mode & deployment readiness
