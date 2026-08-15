# Low-Level Design Document (LLD)
## Smart Food Ordering Dashboard

| Document Metadata | Detail |
| :--- | :--- |
| **Project Title** | Smart Food Ordering Dashboard |
| **Author** | Palakshi Verma |
| **Document Version** | 1.0.0 |
| **Implementation Level** | Module, Component, Function & Data Schema Specification |

---

## 1. Directory & Module File Map

```text
smart-food/
├── index.html                      # Entry HTML container
├── vite.config.js                  # Vite configuration
├── package.json                    # Dependencies & scripts
├── README.md                       # Installation & setup guide
├── PRD.md                          # Product Requirement Document
├── HLD.md                          # High-Level Design Document
├── LLD.md                          # Low-Level Design Document
│
└── src/
    ├── main.jsx                    # Application entry point rendering <App />
    ├── App.jsx                     # Root component & central state orchestrator
    ├── index.css                   # Global CSS tokens, resets, utilities & components CSS
    │
    ├── components/                 # Reusable UI Components
    │   ├── Navbar.jsx              # Navigation header, tabs, theme toggle & cart badge
    │   ├── FoodCard.jsx            # Recipe card item in food grid
    │   ├── FoodGrid.jsx            # Responsive CSS grid container
    │   ├── SearchBar.jsx           # Controlled text input with clear button
    │   ├── FilterBar.jsx           # Category chips, cuisine dropdown, sort select
    │   ├── FoodModal.jsx           # Detailed recipe popup modal
    │   ├── CartItem.jsx            # Cart item row with quantity buttons
    │   ├── CartSummary.jsx         # Bill breakdown, tax, free delivery progress bar
    │   ├── EmptyState.jsx          # Zero-results fallback component
    │   ├── Loader.jsx              # Shimmer skeleton loader component
    │   ├── ErrorMessage.jsx        # API error fallback card with retry button
    │   ├── JSConceptsModal.jsx     # Interactive JS assessment concepts playground
    │   └── Toast.jsx               # Floating notification toast banner
    │
    ├── pages/                      # Page Level Views
    │   ├── Cart.jsx                # Full shopping cart page view
    │   ├── Checkout.jsx            # Controlled checkout form view
    │   └── OrderConfirmation.jsx   # Order receipt & tracker view
    │
    ├── services/                   # Data Access Services
    │   └── recipeApi.js            # External API HTTP client (async/await)
    │
    ├── hooks/                      # Custom React Hooks
    │   └── useRecipes.js           # Side-effect hook for recipe data fetching
    │
    └── utils/                      # Helper & Business Logic Utilities
        ├── priceCalculator.js      # Dynamic price calculation & currency formatting
        ├── filterUtils.js          # Closure-based higher-order filter pipeline
        ├── validators.js           # Regex form validation rules
        └── jsConcepts.js           # Executable JavaScript concept runners
```

---

## 2. Data Models & Schemas

### 2.1 Recipe Object Schema
```json
{
  "id": 1,
  "name": "Classic Margherita Pizza",
  "ingredients": ["Pizza dough", "Tomato sauce", "Fresh mozzarella", "Fresh basil"],
  "instructions": ["Preheat oven to 475°F", "Roll out dough", "Add sauce and cheese", "Bake for 12-15 min"],
  "prepTimeMinutes": 20,
  "cookTimeMinutes": 15,
  "servings": 4,
  "difficulty": "Easy",
  "cuisine": "Italian",
  "caloriesPerServing": 300,
  "tags": ["Pizza", "Italian"],
  "image": "https://dummyjson.com/public/recipes/margherita.webp",
  "rating": 4.9,
  "reviewCount": 98,
  "mealType": ["Lunch", "Dinner"]
}
```

### 2.2 Cart Item Object Schema (Extends Recipe)
```json
{
  "id": 1,
  "name": "Classic Margherita Pizza",
  "cuisine": "Italian",
  "image": "https://dummyjson.com/public/recipes/margherita.webp",
  "price": 299,
  "quantity": 2
}
```

### 2.3 Checkout Form Data Schema
```json
{
  "fullName": "Palakshi Verma",
  "email": "palakshiverma@gmail.com",
  "phone": "9876543210",
  "address": "Flat 402, Sunshine Apartments, MG Road",
  "city": "Bengaluru",
  "pinCode": "560001",
  "paymentMethod": "upi",
  "notes": "Leave at door"
}
```

### 2.4 Order Receipt Object Schema
```json
{
  "orderId": "ORD-784920",
  "items": [ /* Array of Cart Item Objects */ ],
  "customer": { /* Checkout Form Data Schema */ },
  "placedAt": "05:30 PM"
}
```

---

## 3. Detailed Component & Module Specifications

### 3.1 Component: `App.jsx`
- **Role**: Central state container and view router.
- **State Properties**:
  - `activeTab` (string): `'home' | 'cart' | 'checkout' | 'order-confirmation' | 'js-concepts'`
  - `cart` (Array): Saved cart items array, initialized from `localStorage.getItem('smart-food-cart')`.
  - `selectedRecipe` (Object|null): Currently opened modal recipe object.
  - `completedOrder` (Object|null): Placed order receipt data.
  - `search` (string): Search input value.
  - `category` (string): Selected category chip (`'All' | 'Breakfast' | 'Lunch' | 'Dinner' | 'Dessert' | 'Snack'`).
  - `cuisine` (string): Selected cuisine string.
  - `sortBy` (string): Selected sort option (`'rating-desc' | 'price-asc' | 'price-desc' | 'time-asc'`).
  - `theme` (string): `'light' | 'dark'`, synced with `document.documentElement.dataset.theme`.
  - `toastMessage` (string|null): Active notification toast text.

---

### 3.2 Service: `src/services/recipeApi.js`
- **`fetchRecipes(simulateError = false)`**
  - *Signature*: `async function fetchRecipes(simulateError: boolean): Promise<Array<Recipe>>`
  - *Description*: Issues native `fetch('https://dummyjson.com/recipes?limit=50')`. Converts response to JSON and returns `recipes` array. Throws `Error` if `simulateError` is true or if HTTP response is not ok (`!response.ok`).
- **`fetchRecipeById(id)`**
  - *Signature*: `async function fetchRecipeById(id: number|string): Promise<Recipe>`
  - *Description*: Issues native `fetch('https://dummyjson.com/recipes/${id}')`.

---

### 3.3 Custom Hook: `src/hooks/useRecipes.js`
- **State**:
  - `recipes` (Array): Stored recipe items.
  - `loading` (boolean): `true` during fetch operation, `false` otherwise.
  - `error` (string|null): Error message if API fetch fails.
- **Methods**:
  - `loadRecipes(simulateError)`: Wrapped in `useCallback`. Resets error state, sets loading to true, awaits `fetchRecipes()`, and handles exceptions.
- **Effect**:
  - `useEffect`: Triggers `loadRecipes()` once on initial hook mount.

---

### 3.4 Utility: `src/utils/filterUtils.js` (Closures)
- **`createCategoryFilter(category)`**
  - *Signature*: `(category: string) => (recipe: Object) => boolean`
  - *Closure Behavior*: Remembers target `category` string in outer scope. Returned predicate function checks if `recipe.mealType` contains target category.
- **`createCuisineFilter(cuisine)`**
  - *Signature*: `(cuisine: string) => (recipe: Object) => boolean`
  - *Closure Behavior*: Remembers target `cuisine` string. Checks equality against `recipe.cuisine`.
- **`createSearchFilter(query)`**
  - *Signature*: `(query: string) => (recipe: Object) => boolean`
  - *Closure Behavior*: Remembers cleaned lowercase search query. Tests `recipe.name`, `recipe.cuisine`, and `recipe.ingredients` array items.
- **`processRecipes(recipes, options)`**
  - *Signature*: `(recipes: Array, options: Object) => Array`
  - *Pipeline Algorithm*:
    1. Instantiates closure filters: `isSearchMatch`, `isCategoryMatch`, `isCuisineMatch`.
    2. Applies `.filter()` using combined predicate logic.
    3. Applies `.sort()` according to `options.sortBy`.

---

### 3.5 Utility: `src/utils/validators.js` (Form Validation)
- **`validateCheckoutForm(formData)`**
  - *Signature*: `(formData: Object) => { isValid: boolean, errors: Object }`
  - *Validation Rules Table*:

| Field Name | Validation Rule | Regex / Check | Error Message |
| :--- | :--- | :--- | :--- |
| `fullName` | Min length 2 chars | `trim().length >= 2` | Full Name is required (minimum 2 characters). |
| `email` | Valid email format | `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` | Please enter a valid email address. |
| `phone` | 10-digit Indian phone | `/^[6-9]\d{9}$/` | Phone number must be a valid 10-digit mobile number. |
| `address` | Min length 5 chars | `trim().length >= 5` | Street address is required (minimum 5 characters). |
| `city` | Required | `trim().length >= 2` | City name is required. |
| `pinCode` | 6-digit Indian PIN | `/^\d{6}$/` | PIN Code must contain exactly 6 digits. |

---

### 3.6 Utility: `src/utils/jsConcepts.js` (JavaScript Assessment Demos)
- **`runEventLoopDemo(logger)`**
  - *Algorithm*: Executes `logger('1. [Sync] console.log("A")')`, schedules `setTimeout` for 0ms (macrotask), attaches `Promise.resolve().then()` (microtask), and executes `logger('2. [Sync] console.log("D")')`. Output sequence logged is `A -> D -> C -> B`.
- **`createDiscountCalculator(discountRate)`**
  - *Algorithm*: Outer function stores `discountRate`. Returned closure accepts `amount` and calculates `original`, `savings`, and `finalPrice`.
- **`runHoistingDemo()`**
  - *Algorithm*: Demonstrates that `hoistedFunc()` (Function Declaration) can be safely invoked before its code definition, while `unhoistedFunc` (Function Expression) is undefined/uninitialized prior to declaration.

---

## 4. UI Design Tokens & CSS Specification

Theme tokens defined in `src/index.css`:

```css
:root {
  --font-primary: 'Inter', -apple-system, sans-serif;
  --bg-primary: #f8fafc;
  --bg-secondary: #ffffff;
  --bg-tertiary: #f1f5f9;
  --bg-glass: rgba(255, 255, 255, 0.85);
  
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --primary: #f97316;       /* Vibrant Orange */
  --primary-hover: #ea580c;
  --accent: #10b981;        /* Emerald Green */
  --danger: #ef4444;        /* Red Error */
  --border-color: #e2e8f0;
}

[data-theme="dark"] {
  --bg-primary: #0f172a;    /* Deep Slate Dark */
  --bg-secondary: #1e293b;
  --bg-tertiary: #334155;
  --bg-glass: rgba(30, 41, 59, 0.85);
  --text-primary: #f8fafc;
  --text-secondary: #cbd5e1;
  --border-color: #334155;
}
```

Responsive Breakpoint Rules:
- **Mobile (<768px)**: Single column layouts, stacked navbar, full-width modal, bottom floating toast.
- **Desktop (≥768px)**: Food grid multi-column, sticky 2-column Cart layout (`1fr 360px`), 2-column Checkout form.
