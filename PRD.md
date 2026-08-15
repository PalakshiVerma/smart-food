# Product Requirement Document (PRD)
## Smart Food Ordering Dashboard

| Document Metadata | Detail |
| :--- | :--- |
| **Project Title** | Smart Food Ordering Dashboard |
| **Author** | Palakshi Verma |
| **Version** | 1.0.0 |
| **Status** | Approved & Implemented |
| **Target Stack** | React 18 + Vite + Modern JavaScript (ES6+) + Vanilla CSS |

---

## 1. Executive Summary & Objective

The **Smart Food Ordering Dashboard** is a responsive, feature-rich frontend web application that enables users to discover food recipes, search and filter menu items, inspect recipe details, manage a shopping cart, and complete a validated checkout form.

Beyond delivering an intuitive food-ordering user experience, the application serves as a comprehensive practical demonstration of essential JavaScript concepts (Async/Await, Promises vs Callbacks, Closures, Event Loop execution order, Hoisting) and React concepts (Side effects with `useEffect`, State management with `useState`, Controlled inputs, Form validation, Loading/Error UI states, LocalStorage sync).

---

## 2. Target Audience & User Personas

### Persona 1: The Hungry Customer (User)
- Wants to quickly browse delicious meals, filter by meal type (Breakfast, Lunch, Dinner, Dessert), search by ingredients/cuisine, check prices, customize quantities, and place orders seamlessly across mobile or desktop devices.

### Persona 2: Technical Assessor / Reviewer
- Evaluates the codebase against technical assessment rubrics, verifying clean component architecture, Git history across 10 Pull Requests, error handling, responsive styling, and interactive JavaScript concept execution.

---

## 3. Scope & Key Features

```text
Smart Food Ordering Dashboard
├── 1. Food Discovery & Menu
│   ├── External API recipe fetching (DummyJSON)
│   ├── Shimmer skeleton loading state
│   ├── Error fallback state with retry trigger
│   └── Food cards grid displaying rating, prep time, calories, and price
│
├── 2. Search, Filter & Sort Pipeline
│   ├── Real-time search by name, cuisine, or ingredients
│   ├── Category filter chips (All, Breakfast, Lunch, Dinner, Dessert, Snack)
│   ├── Cuisine selector & Sorting options (Rating, Price, Prep Time)
│   └── Empty result fallback UI with filter reset
│
├── 3. Recipe Details Popup Modal
│   ├── High-res food image, calories, and difficulty tags
│   ├── Bulleted ingredients checklist & step-by-step instructions
│   └── Quantity picker (+ / -) with live total price recalculation
│
├── 4. Shopping Cart & Billing
│   ├── Item quantity increment / decrement / removal
│   ├── Subtotal, 5% GST tax calculation
│   ├── Dynamic delivery fee (FREE on orders ≥ ₹499)
│   ├── Free delivery progress indicator bar
│   └── LocalStorage cart state persistence
│
├── 5. Controlled Checkout & Form Validation
│   ├── Controlled inputs for Full Name, Email, Phone, Address, City, PIN Code, Payment Method
│   ├── Real-time Regex validation rules:
│   │   ├── Full Name: Min 2 characters
│   │   ├── Email: Valid email format regex
│   │   ├── Phone: 10-digit Indian mobile number format [6-9]\d{9}
│   │   ├── Address: Min 5 characters
│   │   └── PIN Code: 6-digit Indian PIN format \d{6}
│   └── Field-specific inline error messaging preventing invalid submission
│
├── 6. Order Confirmation
│   ├── Generated unique Order ID (#ORD-XXXXXX)
│   ├── Estimated delivery countdown & visual 3-step order tracker
│   └── Itemized receipt & customer details breakdown
│
└── 7. JavaScript Assessment Playground
    ├── Interactive tab evaluating Event Loop execution order (Callstack -> Microtask -> Macrotask)
    ├── Closure discount calculator retaining lexical outer scope
    ├── Promises vs Callbacks vs Async/Await side-by-side comparison
    └── Function Declaration vs Expression Hoisting inspection sandbox
```

---

## 4. Detailed Functional Requirements (FRs)

### FR-1: Async Recipe Fetching & State Handling
- **FR-1.1**: The application MUST fetch recipe data asynchronously from `https://dummyjson.com/recipes` on initial render.
- **FR-1.2**: While data is being retrieved, a shimmer skeleton grid loader MUST be displayed.
- **FR-1.3**: If the network request fails, an error card component MUST be rendered displaying an error message and a "Try Again" button to re-trigger the API fetch.

### FR-2: Recipe Pricing Metric
- **FR-2.1**: Since external APIs may omit INR prices, the frontend MUST dynamically compute consistent INR (₹) prices based on recipe metrics (prep time, ingredient count, ID seed).
- **FR-2.2**: All price displays MUST be formatted consistently in INR currency format (e.g. `₹249`).

### FR-3: Search & Filter Engine
- **FR-3.1**: The user MUST be able to perform instant, case-insensitive text search matching recipe titles, cuisines, or ingredients.
- **FR-3.2**: The user MUST be able to filter recipes by meal categories (Breakfast, Lunch, Dinner, Dessert, Snack).
- **FR-3.3**: The user MUST be able to sort items by Rating (descending), Price (low to high / high to low), and Prep Time (shortest first).
- **FR-3.4**: When zero items match search/filters, an Empty State screen MUST be displayed with a "Clear All Filters" button.

### FR-4: Shopping Cart & LocalStorage Sync
- **FR-4.1**: Users MUST be able to add food items to cart from either food cards or the detail modal.
- **FR-4.2**: Duplicate item additions MUST increment item quantity rather than duplicating cart rows.
- **FR-4.3**: Cart state MUST automatically calculate Subtotal, GST Tax (5%), Delivery Fee (₹40, or FREE if subtotal ≥ ₹499), and Grand Total.
- **FR-4.4**: Cart state MUST persist across browser refreshes via `localStorage`.

### FR-5: Form Validation
- **FR-5.1**: Every checkout field MUST be bound strictly to React `useState` (controlled inputs).
- **FR-5.2**: The form MUST validate inputs upon submission and highlight invalid fields with specific error messages.
- **FR-5.3**: Submission MUST be blocked until all fields satisfy validation criteria.

---

## 5. Non-Functional Requirements (NFRs)

- **NFR-1: Performance**: Production bundle build size must remain lightweight (<250KB gzipped) and initial render load under 1.5 seconds.
- **NFR-2: Responsiveness**: Mobile-first responsive layout adjusting seamlessly across 320px+ (Mobile), 768px+ (Tablet), and 1024px+ (Desktop).
- **NFR-3: Aesthetics**: Premium visual design utilizing dark/light mode CSS variables, smooth transitions, glassmorphism headers, and zero default browser controls.
- **NFR-4: Accessibility**: Semantic HTML5 tags (`header`, `main`, `footer`, `nav`, `section`), proper ARIA labels, and keyboard-accessible buttons.

---

## 6. Rubric Traceability Matrix

| Assessment Requirement | Technical Implementation | File Path |
| :--- | :--- | :--- |
| **Async Data Fetching** | Native `fetch` with `async/await` | [recipeApi.js](file:///c:/Users/Admin/Desktop/smart%20food/src/services/recipeApi.js) |
| **Side Effects (`useEffect`)** | Component mount fetching & LocalStorage sync | [useRecipes.js](file:///c:/Users/Admin/Desktop/smart%20food/src/hooks/useRecipes.js) |
| **State (`useState`)** | App tab routing, cart, filters, modal, theme | [App.jsx](file:///c:/Users/Admin/Desktop/smart%20food/src/App.jsx) |
| **Controlled Inputs** | Form state binding | [Checkout.jsx](file:///c:/Users/Admin/Desktop/smart%20food/src/pages/Checkout.jsx) |
| **Form Validation** | Regex validation & error states | [validators.js](file:///c:/Users/Admin/Desktop/smart%20food/src/utils/validators.js) |
| **Closures** | Higher-order filter pipeline generators | [filterUtils.js](file:///c:/Users/Admin/Desktop/smart%20food/src/utils/filterUtils.js) |
| **Event Loop Demo** | Interactive logger tracing Callstack vs Microtask vs Macrotask | [JSConceptsModal.jsx](file:///c:/Users/Admin/Desktop/smart%20food/src/components/JSConceptsModal.jsx) |
| **Hoisting Sandbox** | Declaration vs Expression hoisting inspection | [jsConcepts.js](file:///c:/Users/Admin/Desktop/smart%20food/src/utils/jsConcepts.js) |
