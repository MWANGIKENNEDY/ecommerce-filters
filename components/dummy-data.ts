export interface Product {
  id: string;
  name: string;
  category: "electronics" | "clothing" | "books";
  price: number;
  inStock: boolean;
  rating: number;
}

export const products: Product[] = [
  {
    id: "1",
    name: "MacBook Pro 16-inch",
    category: "electronics",
    price: 2499,
    inStock: true,
    rating: 4.8,
  },
  {
    id: "2",
    name: "iPhone 15 Pro",
    category: "electronics",
    price: 999,
    inStock: true,
    rating: 4.7,
  },
  {
    id: "3",
    name: "Wireless Headphones",
    category: "electronics",
    price: 299,
    inStock: false,
    rating: 4.5,
  },
  {
    id: "4",
    name: "Cotton T-Shirt",
    category: "clothing",
    price: 29,
    inStock: true,
    rating: 4.2,
  },
  {
    id: "5",
    name: "Denim Jeans",
    category: "clothing",
    price: 89,
    inStock: true,
    rating: 4.4,
  },
  {
    id: "6",
    name: "Winter Jacket",
    category: "clothing",
    price: 199,
    inStock: false,
    rating: 4.6,
  },
  {
    id: "7",
    name: "JavaScript: The Good Parts",
    category: "books",
    price: 35,
    inStock: true,
    rating: 4.3,
  },
  {
    id: "8",
    name: "Clean Code",
    category: "books",
    price: 42,
    inStock: true,
    rating: 4.9,
  },
  {
    id: "9",
    name: "Design Patterns",
    category: "books",
    price: 55,
    inStock: false,
    rating: 4.7,
  },
  {
    id: "10",
    name: "Gaming Laptop",
    category: "electronics",
    price: 1599,
    inStock: true,
    rating: 4.4,
  },
  {
    id: "11",
    name: "Sneakers",
    category: "clothing",
    price: 129,
    inStock: true,
    rating: 4.1,
  },
  {
    id: "12",
    name: "React Handbook",
    category: "books",
    price: 28,
    inStock: true,
    rating: 4.5,
  },
  {
    id: "13",
    name: "Bluetooth Speaker",
    category: "electronics",
    price: 79,
    inStock: false,
    rating: 4.0,
  },
  {
    id: "14",
    name: "Dress Shirt",
    category: "clothing",
    price: 65,
    inStock: true,
    rating: 4.3,
  },
  {
    id: "15",
    name: "TypeScript Deep Dive",
    category: "books",
    price: 38,
    inStock: true,
    rating: 4.6,
  },
];