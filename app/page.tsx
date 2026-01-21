import { Suspense } from "react";
import { ProductPage } from "@/components/product-page";

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductPage />
    </Suspense>
  );
}
