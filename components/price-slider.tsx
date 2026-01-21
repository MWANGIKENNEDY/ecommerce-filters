"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { useDebounce } from "use-debounce";
import { Slider } from "@/components/ui/slider";

const MIN_PRICE = 0;
const MAX_PRICE = 3000;

export function PriceSlider() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const minPrice = Number(searchParams.get("minPrice")) || MIN_PRICE;
  const maxPrice = Number(searchParams.get("maxPrice")) || MAX_PRICE;

  // Local state for price range with debouncing
  const [priceRange, setPriceRange] = useState([minPrice, maxPrice]);
  const [debouncedPriceRange] = useDebounce(priceRange, 500);

  // Check if price range is pending
  const isPricePending = JSON.stringify(priceRange) !== JSON.stringify(debouncedPriceRange);

  // Create a stable function to update URL
  const updateURL = useCallback((newParams: URLSearchParams) => {
    router.push(`?${newParams.toString()}`);
  }, [router]);

  // Update URL when debounced price range changes
  useEffect(() => {
    // Only update if the debounced values are different from current URL params
    if (debouncedPriceRange[0] !== minPrice || debouncedPriceRange[1] !== maxPrice) {
      const params = new URLSearchParams(searchParams.toString());
      
      // Reset to page 1 when filters change
      params.set("page", "1");
      
      if (debouncedPriceRange[0] !== MIN_PRICE) {
        params.set("minPrice", debouncedPriceRange[0].toString());
      } else {
        params.delete("minPrice");
      }
      
      if (debouncedPriceRange[1] !== MAX_PRICE) {
        params.set("maxPrice", debouncedPriceRange[1].toString());
      } else {
        params.delete("maxPrice");
      }

      updateURL(params);
    }
  }, [debouncedPriceRange, minPrice, maxPrice, updateURL]);

  // Sync local price state with URL when URL changes externally
  useEffect(() => {
    setPriceRange([minPrice, maxPrice]);
  }, [minPrice, maxPrice]);

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-sm">
        <span className={isPricePending ? "text-muted-foreground" : ""}>
          ${priceRange[0]}
        </span>
        <span className={isPricePending ? "text-muted-foreground" : ""}>
          ${priceRange[1]}
        </span>
      </div>
      <div className="relative">
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          max={MAX_PRICE}
          min={MIN_PRICE}
          step={10}
          className="w-full"
        />
        {isPricePending && (
          <div className="absolute -top-1 right-0 w-2 h-2 bg-primary rounded-full animate-pulse" />
        )}
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>${MIN_PRICE}</span>
        <span>${MAX_PRICE}</span>
      </div>
    </div>
  );
}