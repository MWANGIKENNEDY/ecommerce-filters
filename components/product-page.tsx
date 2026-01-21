"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { products, Product } from "./dummy-data";
import { Filters } from "./filters";
import { ProductGrid } from "./product-grid";
import { Pagination } from "./pagination";

const PRODUCTS_PER_PAGE = 6;

export function ProductPage() {
  const searchParams = useSearchParams();

  // Extract search params values to avoid direct searchParams dependency
  const search = searchParams.get("search");
  const categories = searchParams.getAll("category");
  const stock = searchParams.get("stock");
  const minPrice = Number(searchParams.get("minPrice")) || 0;
  const maxPrice = Number(searchParams.get("maxPrice")) || 3000;
  const sort = searchParams.get("sort");
  const currentPage = Number(searchParams.get("page")) || 1;

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...products];

    // Apply search filter
    if (search) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Apply category filter
    if (categories.length > 0) {
      filtered = filtered.filter(product =>
        categories.includes(product.category)
      );
    }

    // Apply stock filter
    if (stock === "in-stock") {
      filtered = filtered.filter(product => product.inStock);
    }

    // Apply price range filter
    filtered = filtered.filter(product =>
      product.price >= minPrice && product.price <= maxPrice
    );

    // Apply sorting
    if (sort === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }, [search, categories, stock, minPrice, maxPrice, sort]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedProducts.length / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const paginatedProducts = filteredAndSortedProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <Filters />
        
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="text-3xl font-bold mb-2">Products</h1>
              <p className="text-muted-foreground">
                {filteredAndSortedProducts.length} products found
              </p>
            </div>

            {paginatedProducts.length > 0 ? (
              <>
                <ProductGrid products={paginatedProducts} />
                
                <div className="mt-8">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalProducts={filteredAndSortedProducts.length}
                    productsPerPage={PRODUCTS_PER_PAGE}
                  />
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">
                  No products found matching your criteria.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}