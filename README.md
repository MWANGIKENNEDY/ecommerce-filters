# URL-Based E-commerce Filters with Pagination & Price Range

A learning-focused e-commerce product listing page that demonstrates how to implement search, filters, sorting, price range, and pagination using URL search parameters instead of React state.

## 🚀 Tech Stack

- **Next.js** (App Router)
- **React + TypeScript**
- **Tailwind CSS**
- **shadcn/ui**
- **Framer Motion**
- **use-debounce** - Prevents excessive API calls

## 🧠 Why URL-Based State?

Using URL search params:
- Makes filters shareable
- Preserves state on refresh
- Enables browser navigation
- Matches real e-commerce behavior

**Example:**
```
/products?search=phone&category=electronics&minPrice=500&maxPrice=3000&page=2
```

## 🧩 Features

- **Search input** - Find products by name (300ms debounce)
- **Category filtering** (checkboxes) - Multiple selection
- **Stock filtering** (radio buttons) - All or in-stock only
- **Price range slider** - Min/max price filtering (500ms debounce)
- **Sorting** - Price (asc/desc) and rating
- **Pagination** - URL-controlled page navigation
- **Fully URL-driven state** - No useState for filters
- **Debounced inputs** - Prevents excessive URL updates

## 🏗 Project Structure

```
app/
└── page.tsx

components/
├── filters.tsx
├── price-slider.tsx
├── product-grid.tsx
├── product-card.tsx
├── pagination.tsx
└── dummy-data.ts
```

## 🔄 URL Parameters Used

| Param | Description |
|-------|-------------|
| `search` | Product name search |
| `category` | Multiple category filters |
| `stock` | Stock availability |
| `sort` | Sorting options |
| `minPrice` | Minimum price |
| `maxPrice` | Maximum price |
| `page` | Current page |

## 🔍 Filtering & Pagination Logic

```javascript
// Apply filters first
// Apply sorting
// Slice results based on page and page size
```

Pagination is applied after filtering and sorting.

## 🧪 Debouncing Behavior

- **Search input**: 300ms debounce with loading spinner
- **Price slider**: 500ms debounce with visual indicator
- **Other filters**: Immediate URL updates (checkboxes, radio buttons, dropdowns)
- **Visual feedback**: Loading states show when debouncing is active

## 🚫 What This Project Avoids

- `useState` for filters
- Backend APIs
- Databases
- Global state management
- Server actions

## 🎓 Learning Outcomes

You will learn:
- URL-driven UI state
- Pagination via URL params
- Price range filtering
- Real-world e-commerce patterns
- Clean filter pipelines

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.