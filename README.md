# Smart Food Ordering Dashboard 🍕

A modern, responsive frontend web application built with **React 18**, **JavaScript (ES6+)**, and **Vite**, demonstrating core JavaScript, React, and frontend development assessment concepts.

---
#Deploy on 
https://smart-food-psi.vercel.app/
## 🚀 How to Start the Application

Follow these steps to run the application locally on your machine:

### 1. Prerequisites
Ensure you have **Node.js** (v16 or higher) and **npm** installed on your system.
- Check Node version: `node -v`
- Check npm version: `npm -v`

### 2. Clone the Repository
Open your terminal/command prompt and clone the repository:
```bash
git clone https://github.com/PalakshiVerma/smart-food.git
cd smart-food
```

### 3. Install Dependencies
Install all required project packages:
```bash
npm install
```

### 4. Start Development Server
Run the local development server:
```bash
npm run dev
```

After running `npm run dev`, open your browser and navigate to:
```text
http://localhost:5173
```

---

## 🛠️ Additional Commands

### Build for Production
To generate an optimized production bundle:
```bash
npm run build
```

### Preview Production Build
To test the generated production build locally:
```bash
npm run preview
```

---

## 📌 Features Breakdown

### 🍱 Food Discovery & Filters
- **Async API Fetching**: Recipes fetched dynamically from `dummyjson.com/recipes`.
- **Live Search**: Instant text search across recipe names, cuisines, and ingredient lists.
- **Category Filter Chips**: All, Breakfast, Lunch, Dinner, Dessert, Snack.
- **Sorting Options**: Highest Rating, Price (Low to High), Price (High to Low), Prep Time.
- **Empty State**: User-friendly fallback when search/filters yield zero results.

### 📜 Recipe Detail Modal
- High-res image display with rating, calories, and difficulty tags.
- Bulleted ingredients list and step-by-step cooking instructions.
- Quantity selector (+ / -) with automatic total price calculation.

### 🛒 Shopping Cart & Billing
- Add items from grid or detail modal.
- Increment, decrement, or remove cart items.
- Dynamic Subtotal, 5% GST calculation, and Delivery Fee logic (FREE delivery on orders ≥ ₹499).
- Free delivery progress indicator bar.
- Cart state synchronized with `localStorage`.

### 💳 Controlled Checkout & Validation
- **Controlled Inputs**: Every input field bound to React state.
- **Form Validation**:
  - Full Name (min 2 characters)
  - Email (valid email format regex)
  - Phone (10-digit Indian mobile number format `[6-9]\d{9}`)
  - Address (min 5 characters)
  - City (required)
  - PIN Code (6-digit Indian PIN format `\d{6}`)
- Real-time inline field error messages preventing invalid submission.

### 🎉 Order Confirmation
- Generated unique Order ID (`#ORD-XXXXXX`).
- Estimated delivery counter (30–40 min) with multi-step visual order tracker.
- Itemized receipt, customer details breakdown, and total paid.

### ⚡ JavaScript Assessment Playground
Embedded interactive tab demonstrating all 6 mandatory JavaScript concepts:
1. **Async / Await**: Native async API fetching with error fallback.
2. **Promises vs Callbacks**: Side-by-side execution comparison.
3. **Closures**: Custom discount rule generator retaining outer lexical variables.
4. **Event Loop**: Real-time logger tracing Call Stack vs Microtask Queue vs Macrotask Queue (`A -> D -> C -> B`).
5. **Hoisting**: Function declaration vs Function expression execution sandbox.

---

## 📊 Rubric Coverage Matrix

| Rubric Concept | Real Application Implementation | Location |
| :--- | :--- | :--- |
| **Async Data Fetching** | Dynamic recipe fetching via native `fetch` | [recipeApi.js](file:///c:/Users/Admin/Desktop/smart%20food/src/services/recipeApi.js) |
| **`async/await`** | `fetchRecipes()` & `fetchRecipeById()` service functions | [recipeApi.js](file:///c:/Users/Admin/Desktop/smart%20food/src/services/recipeApi.js) |
| **Promises vs Callbacks** | Async API calls + comparison runner | [jsConcepts.js](file:///c:/Users/Admin/Desktop/smart%20food/src/utils/jsConcepts.js) |
| **Closures** | Higher-order search/filter functions & discount generator | [filterUtils.js](file:///c:/Users/Admin/Desktop/smart%20food/src/utils/filterUtils.js) |
| **Event Loop** | Interactive logger tracing sync vs microtask vs macrotask order | [JSConceptsModal.jsx](file:///c:/Users/Admin/Desktop/smart%20food/src/components/JSConceptsModal.jsx) |
| **Hoisting** | Function declaration vs expression inspection sandbox | [jsConcepts.js](file:///c:/Users/Admin/Desktop/smart%20food/src/utils/jsConcepts.js) |
| **`useEffect`** | Data fetching on mount, theme application, localStorage sync | [useRecipes.js](file:///c:/Users/Admin/Desktop/smart%20food/src/hooks/useRecipes.js) |
| **`useState`** | Recipe list, cart state, active filters, form data, theme mode | [App.jsx](file:///c:/Users/Admin/Desktop/smart%20food/src/App.jsx) |
| **Controlled Inputs** | Search input and Checkout form inputs | [Checkout.jsx](file:///c:/Users/Admin/Desktop/smart%20food/src/pages/Checkout.jsx) |
| **Form Validation** | Regex validation rules for email, 10-digit phone, 6-digit PIN | [validators.js](file:///c:/Users/Admin/Desktop/smart%20food/src/utils/validators.js) |
| **Loading / Error UI** | Shimmer card loader and API error card with retry button | [Loader.jsx](file:///c:/Users/Admin/Desktop/smart%20food/src/components/Loader.jsx) |
| **Responsive Styling** | CSS Grid & Flexbox, media queries for Mobile, Tablet, Desktop | [index.css](file:///c:/Users/Admin/Desktop/smart%20food/src/index.css) |

---

## 🌲 Git Branching & 10 PR History

- `PR 1`: `feature/project-setup` — Vite React project initialization, base design tokens & Navbar.
- `PR 2`: `feature/api-fetching` — Recipe API service integration with async/await, Promises, loading & error states.
- `PR 3`: `feature/food-listing` — FoodGrid & FoodCard components with dynamic price calculator.
- `PR 4`: `feature/search-filter` — SearchBar, FilterBar, sorting, closure-based filter pipeline & EmptyState.
- `PR 5`: `feature/food-details` — FoodModal popup showing detailed ingredients and step-by-step instructions.
- `PR 6`: `feature/cart` — Cart drawer/page, quantity controls, billing breakdown & localStorage sync.
- `PR 7`: `feature/checkout` — Controlled Checkout form with customer address and payment method fields.
- `PR 8`: `feature/form-validation` — Form validation rules (email, phone, PIN) & Order Confirmation receipt.
- `PR 9`: `feature/js-concepts` — Interactive JS Concepts Playground for Event Loop, Closures, Hoisting & Promises.
- `PR 10`: `feature/final-polish` — Toast notifications, responsive media queries, dark mode & build verification.
