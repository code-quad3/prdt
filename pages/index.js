"use client";

import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard"; // adjust path
import { getProducts } from "../data/products-data"; // import your local module
import LoadingSpinner from "@/ui/LoadingSpinner";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
        setFiltered(data);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  useEffect(() => {
    if (!search.trim()) {
      setFiltered(products);
    } else {
      setFiltered(
        products.filter((p) =>
          p.title.toLowerCase().includes(search.toLowerCase())
        )
      );
    }
  }, [search, products]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <LoadingSpinner size={4}  text="Loading products..." />
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto p-4">
      {/* Sticky Search Bar */}
      <div className="sticky top-0 z-50 mb-6 bg-white py-3">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-xl p-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.length ? (
          filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={{
                id: product.id,
                name: product.title,
                description: product.description,
                price: product.price,
                image: product.thumbnail || product.images?.[0],
              }}
            />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
}
