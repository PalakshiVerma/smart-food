# High-Level Design Document (HLD)
## Smart Food Ordering Dashboard

| Document Metadata | Detail |
| :--- | :--- |
| **Project Title** | Smart Food Ordering Dashboard |
| **Author** | Palakshi Verma |
| **Document Version** | 1.0.0 |
| **Architecture Pattern** | Modular Component-Based SPA Architecture |
| **Target Platform** | Web Browsers (Mobile, Tablet, Desktop) |

---

## 1. System Architecture Diagram

The high-level architecture follows a decoupled component-driven pattern, communicating with external APIs asynchronously and synchronizing application state with browser storage (`localStorage`).

```mermaid
graph TD
    Client[Browser Client / User] --> Navbar[Navbar Component]
    Client --> MainRouter[App State Router]
    
    subgraph Frontend Application Core [React 18 + Vite]
        MainRouter --> HomeView[Home Page / Discovery]
        MainRouter --> CartView[Cart Page]
        MainRouter --> CheckoutView[Checkout Page]
        MainRouter --> ConfView[Order Confirmation Page]
        MainRouter --> JSPlayground[JS Concepts Playground]

        HomeView --> CustomHook[useRecipes Custom Hook]
        CustomHook --> APIService[recipeApi.js Service]

        HomeView --> FilterPipeline[filterUtils.js Closure Pipeline]
        HomeView --> FoodGrid[FoodGrid Component]
        FoodGrid --> FoodCard[FoodCard Component]
        FoodGrid --> RecipeModal[FoodModal Component]

        CartView --> CartSummary[CartSummary Calculator]
        CheckoutView --> FormValidator[validators.js Module]
        JSPlayground --> JSConceptRunner[jsConcepts.js Module]
    end

    subgraph Data & Storage Layer
        APIService -->|HTTP GET async/await| ExternalAPI[DummyJSON Recipes API]
        MainRouter <-->|Sync State| LocalStorage[(Browser LocalStorage)]
    end
```

---

## 2. Component Hierarchy Architecture

```text
App (Root State Container: theme, cart, activeTab, selectedRecipe, completedOrder)
│
├── Navbar (Tabs, Theme Toggle, Cart Count Badge)
│
├── Home Page View (activeTab === 'home')
│   ├── Hero Section
│   ├── SearchBar (Controlled Search Input)
│   ├── FilterBar (Category Chips, Cuisine Select, Sort Select)
│   ├── Loader (Shimmer Cards Grid - rendered when loading === true)
│   ├── ErrorMessage (Error Fallback Card - rendered when error !== null)
│   ├── EmptyState (Rendered when filteredRecipes.length === 0)
│   └── FoodGrid (Renders array of FoodCard items)
│       └── FoodCard (Recipe Card with Quick View & Add to Cart)
│
├── FoodModal (Recipe Detail Popup - rendered when selectedRecipe !== null)
│   ├── Ingredients List
│   ├── Step-by-Step Instructions
│   └── Quantity Controls (+ / -) & Price Recalculation
│
├── Cart Page View (activeTab === 'cart')
│   ├── CartItem List (Row per item with quantity adjustment & remove action)
│   └── CartSummary (Subtotal, GST Tax, Delivery Fee, Free Delivery Progress Bar)
│
├── Checkout Page View (activeTab === 'checkout')
│   ├── Customer & Shipping Controlled Form
│   ├── Payment Options Selector (UPI, Card, COD)
│   └── Order Items Preview Sidebar
│
├── OrderConfirmation View (activeTab === 'order-confirmation')
│   ├── Order Status Tracker (Confirmed -> Preparing -> Out for Delivery)
│   ├── Receipt Summary Table
│   └── Delivery Address Breakdown
│
├── JSConceptsModal View (activeTab === 'js-concepts')
│   ├── Event Loop Execution Logger
│   ├── Closure Discount Calculator Sandbox
│   ├── Promises vs Callbacks Side-by-Side Comparison
│   └── Function Declaration vs Expression Hoisting Inspector
│
└── Toast (Global Notification Overlay)
```

---

## 3. Core Data Flow & Lifecycles

### 3.1 Data Fetching & Hydration Flow
1. **Mount**: `App` mounts and invokes `useRecipes()` hook.
2. **Hook Side-Effect**: `useEffect` inside `useRecipes` executes `loadRecipes()`.
3. **Async Service**: `loadRecipes()` calls `fetchRecipes()` from `recipeApi.js` via `async/await`.
4. **API Request**: Native `fetch` issues an HTTP GET request to `dummyjson.com/recipes?limit=50`.
5. **State Update**: Upon resolution, recipe data is stored in `recipes` state; `loading` is set to `false`.
6. **Error Path**: If request fails, `error` state is populated, displaying `ErrorMessage` with retry capability.

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant App as App Component
    participant Hook as useRecipes Hook
    participant Service as recipeApi.js
    participant API as DummyJSON API

    User->>App: Opens Application
    App->>Hook: Invokes useRecipes()
    Hook->>Hook: useEffect executes
    Hook->>Service: calls fetchRecipes()
    Service->>API: HTTP GET /recipes?limit=50 (async/await)
    alt Success Response
        API-->>Service: Returns JSON { recipes: [...] }
        Service-->>Hook: Resolves recipe array
        Hook-->>App: Updates recipes state, loading=false
        App-->>User: Renders FoodGrid
    else Failure Response
        API-->>Service: Throws Network/HTTP Error
        Service-->>Hook: Rejects Promise
        Hook-->>App: Updates error state, loading=false
        App-->>User: Renders ErrorMessage Card (Retry button)
    end
```

---

### 3.2 Closure-Based Search & Filter Pipeline Flow
1. User types in `SearchBar` or clicks a category chip in `FilterBar`.
2. `App` state updates (`search`, `category`, `cuisine`, `sortBy`).
3. `useMemo` triggers `processRecipes(recipes, options)` in `filterUtils.js`.
4. `processRecipes` generates three higher-order closure filter functions:
   - `createSearchFilter(search)`
   - `createCategoryFilter(category)`
   - `createCuisineFilter(cuisine)`
5. Array method `.filter()` executes the combined closure functions against every recipe.
6. Sorted array is returned and passed to `FoodGrid`.

---

### 3.3 Cart Management & LocalStorage Persistence Flow
1. **Add Item**: Clicking "Add to Cart" triggers `handleAddToCart(item)`.
2. **State Immutability**: If item exists in `cart` array, its `quantity` is incremented; otherwise, a new item object is appended.
3. **LocalStorage Sync**: A dedicated `useEffect([cart])` serializes `cart` to JSON and writes to `localStorage.setItem('smart-food-cart', JSON.stringify(cart))`.
4. **Hydration**: On application startup, initial state initializer function reads `localStorage.getItem('smart-food-cart')` to restore cart items.

---

### 3.4 Checkout & Form Validation Workflow
1. User navigates to Checkout tab and inputs details.
2. Every input field updates `formData` state object via `onChange` handler.
3. User clicks "Confirm & Place Order".
4. `handleSubmit` invokes `validateCheckoutForm(formData)` in `validators.js`.
5. If invalid: `errors` state is populated, displaying red inline error messages next to failing fields.
6. If valid: Order ID `#ORD-XXXXXX` is generated, `completedOrder` object is created, `cart` is cleared, and view transitions to `OrderConfirmation`.

---

## 4. Tech Stack Justification & Trade-Offs

| Technology | Selection Rationale | Architectural Advantage |
| :--- | :--- | :--- |
| **React 18** | Component reusability, declarative UI, efficient DOM diffing | Clean state management with hooks (`useState`, `useEffect`, `useMemo`) |
| **Vite** | Lightning-fast HMR dev server & optimized Rollup production bundler | Instant server startup (<300ms) and sub-second production builds |
| **Vanilla CSS** | Maximum control over CSS Grid, Flexbox, media queries & CSS variables | Demonstrates fundamental CSS proficiency with zero framework overhead |
| **DummyJSON API** | Reliable REST external recipe dataset | Real-world async data fetching scenario with rich metadata |

---

## 5. Deployment & Branching Strategy

The repository follows a clean 10-Pull Request incremental development model merged into `main`:

```text
main branch (Production Ready)
 ├── PR 1: feature/project-setup ──────► Vite project scaffold & Navbar design tokens
 ├── PR 2: feature/api-fetching  ──────► Async API service, loading shimmer & error handling
 ├── PR 3: feature/food-listing  ──────► FoodGrid, FoodCard & price generation
 ├── PR 4: feature/search-filter ──────► SearchBar, FilterBar & closure filter pipeline
 ├── PR 5: feature/food-details  ──────► FoodModal recipe popup & ingredients checklist
 ├── PR 6: feature/cart         ──────► Cart drawer, quantity controls & bill calculator
 ├── PR 7: feature/checkout     ──────► Controlled checkout form
 ├── PR 8: feature/form-validation─────► Form validation rules & Order confirmation receipt
 ├── PR 9: feature/js-concepts  ──────► Interactive JS assessment playground
 └── PR 10: feature/final-polish ──────► Toast notifications, theme toggle & responsive audit
```
