"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { useDebounce } from "use-debounce";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PriceSlider } from "./price-slider";
import { Search, Loader2 } from "lucide-react";

const categories = [
  { id: "electronics", label: "Electronics" },
  { id: "clothing", label: "Clothing" },
  { id: "books", label: "Books" },
];

const sortOptions = [
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating", label: "Rating" },
];

export function Filters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const search = searchParams.get("search") || "";
  const selectedCategories = searchParams.getAll("category");
  const stock = searchParams.get("stock") || "all";
  const sort = searchParams.get("sort") || "";

  // Local state for search input with debouncing
  const [searchInput, setSearchInput] = useState(search);
  const [debouncedSearchInput] = useDebounce(searchInput, 300);

  // Check if search is pending
  const isSearchPending = searchInput !== debouncedSearchInput;

  // Create a stable function to update URL
  const updateURL = useCallback((newParams: URLSearchParams) => {
    router.push(`?${newParams.toString()}`);
  }, [router]);

  // Update URL when debounced search changes
  useEffect(() => {
    // Only update if the debounced value is different from current URL search param
    if (debouncedSearchInput !== search) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", "1"); // Reset to page 1
      
      if (debouncedSearchInput) {
        params.set("search", debouncedSearchInput);
      } else {
        params.delete("search");
      }
      
      updateURL(params);
    }
  }, [debouncedSearchInput, search, updateURL]);

  // Sync local search state with URL when URL changes externally
  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  const updateCategory = (categoryId: string, checked: boolean) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", "1"); // Reset to page 1
    
    if (checked) {
      params.append("category", categoryId);
    } else {
      const categories = params.getAll("category").filter(c => c !== categoryId);
      params.delete("category");
      categories.forEach(c => params.append("category", c));
    }
    
    router.push(`?${params.toString()}`);
  };

  const updateStock = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", "1"); // Reset to page 1
    
    if (value === "all") {
      params.delete("stock");
    } else {
      params.set("stock", value);
    }
    
    router.push(`?${params.toString()}`);
  };

  const updateSort = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", "1"); // Reset to page 1
    
    if (value) {
      params.set("sort", value);
    } else {
      params.delete("sort");
    }
    
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="w-80 p-6 border-r bg-muted/30">
      <h2 className="text-lg font-semibold mb-6">Filters</h2>
      
      {/* Search */}
      <div className="space-y-2 mb-6">
        <Label htmlFor="search">Search</Label>
        <div className="relative">
          {isSearchPending ? (
            <Loader2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground animate-spin" />
          ) : (
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          )}
          <Input
            id="search"
            placeholder="Search products..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-3 mb-6">
        <Label>Categories</Label>
        {categories.map((category) => (
          <div key={category.id} className="flex items-center space-x-2">
            <Checkbox
              id={category.id}
              checked={selectedCategories.includes(category.id)}
              onCheckedChange={(checked) => 
                updateCategory(category.id, checked as boolean)
              }
            />
            <Label htmlFor={category.id} className="text-sm font-normal">
              {category.label}
            </Label>
          </div>
        ))}
      </div>

      {/* Stock Filter */}
      <div className="space-y-3 mb-6">
        <Label>Availability</Label>
        <RadioGroup value={stock} onValueChange={updateStock}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="all" id="all" />
            <Label htmlFor="all" className="text-sm font-normal">All</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="in-stock" id="in-stock" />
            <Label htmlFor="in-stock" className="text-sm font-normal">In stock only</Label>
          </div>
        </RadioGroup>
      </div>

      {/* Price Range */}
      <div className="space-y-3 mb-6">
        <Label>Price Range</Label>
        <PriceSlider />
      </div>

      {/* Sort */}
      <div className="space-y-2">
        <Label>Sort by</Label>
        <Select value={sort} onValueChange={updateSort}>
          <SelectTrigger>
            <SelectValue placeholder="Select sorting" />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}