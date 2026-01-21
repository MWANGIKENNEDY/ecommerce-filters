# Debouncing Implementation

## Overview
Added `use-debounce` library to prevent excessive URL updates and improve performance, especially for search input and price range slider.

## Implementation Details

### Search Input Debouncing
- **Delay**: 300ms
- **Visual Feedback**: Loading spinner replaces search icon while debouncing
- **Behavior**: User can type freely, URL updates only after 300ms of inactivity

```typescript
const [searchInput, setSearchInput] = useState(search);
const [debouncedSearchInput] = useDebounce(searchInput, 300);
const isSearchPending = searchInput !== debouncedSearchInput;
```

### Price Range Slider Debouncing
- **Delay**: 500ms (longer due to continuous slider movement)
- **Visual Feedback**: Pulsing dot indicator and muted text while debouncing
- **Behavior**: Slider moves smoothly, URL updates only after 500ms of inactivity

```typescript
const [priceRange, setPriceRange] = useState([minPrice, maxPrice]);
const [debouncedPriceRange] = useDebounce(priceRange, 500);
const isPricePending = JSON.stringify(priceRange) !== JSON.stringify(debouncedPriceRange);
```

### Non-Debounced Filters
These filters update the URL immediately as they represent discrete choices:
- Category checkboxes
- Stock radio buttons
- Sort dropdown
- Pagination buttons

## Benefits

1. **Performance**: Reduces URL updates from potentially hundreds to just necessary ones
2. **User Experience**: Smooth interactions without lag
3. **Server-Friendly**: In a real app, this would prevent excessive API calls
4. **Visual Feedback**: Users know when their input is being processed

## Technical Notes

- Local state is synchronized with URL parameters
- Debounced values trigger URL updates via useEffect
- Visual indicators provide immediate feedback
- State remains consistent between local and URL sources

## Testing

Try these scenarios to see debouncing in action:
1. Type quickly in the search box - see the spinner
2. Drag the price slider rapidly - see the pulsing indicator
3. Compare with immediate updates on checkboxes and radio buttons