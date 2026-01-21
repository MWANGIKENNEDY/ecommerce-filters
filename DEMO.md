# Demo URLs

Test these URLs to see the URL-based state management in action:

## Basic Search
```
http://localhost:3000/?search=laptop
```

## Category Filtering
```
http://localhost:3000/?category=electronics
http://localhost:3000/?category=electronics&category=books
```

## Price Range
```
http://localhost:3000/?minPrice=100&maxPrice=1000
```

## Combined Filters
```
http://localhost:3000/?search=phone&category=electronics&minPrice=500&maxPrice=2000&sort=price-asc&page=1
```

## Stock Filter
```
http://localhost:3000/?stock=in-stock
```

## Sorting
```
http://localhost:3000/?sort=price-desc
http://localhost:3000/?sort=rating
```

## Pagination
```
http://localhost:3000/?page=2
```

## Complex Example
```
http://localhost:3000/?search=book&category=books&category=electronics&minPrice=30&maxPrice=100&sort=rating&stock=in-stock&page=1
```

All these URLs will work immediately and preserve state on refresh!