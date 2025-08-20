"use client";

import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { getProductById } from "../../data/products-data";
import ProductImages from "../../components/ProductImages";
import FeaturesCard from "../../components/FeaturesCard";
import PriceCard from "../../components/PriceCard";
import TraceabilityCard from "../../components/TraceabilityCard";
import ReviewCard from "@/components/ReviewCard";
import RatingCard from "@/components/RatingCard";
import LoadingSpinner from "@/ui/LoadingSpinner";

export default function ProductDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    async function fetchProduct() {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        console.error("Failed to fetch product:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <LoadingSpinner size={4} color="blue-500" text="Loading product..." />
      </div>
    );

  if (!product)
    return <p className="text-center mt-10 text-gray-500">Product not found.</p>;

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
        {product.title}
      </h1>

      {/* Product Images */}
      {product.images && product.images.length > 0 && (
        <ProductImages images={product.images} />
      )}

      {/* Description */}
      <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200">
        <p className="text-gray-700 text-base md:text-lg">{product.description}</p>
      </div>

      {/* Price, Traceability & Rating */}
      <div className="flex flex-col lg:flex-row gap-4 lg:items-start">
        <div className="flex-shrink-0">
          <PriceCard price={product.price} currency="$" />
        </div>

        {product.traceability && (
          <div className="flex-shrink-0">
            <TraceabilityCard traceability={product.traceability} />
          </div>
        )}

        {product.rating && (
          <div className="flex-shrink-0">
            <RatingCard rating={product.rating} />
          </div>
        )}
      </div>

      {/* Features - only expand to content */}
      {product.features && product.features.length > 0 && (
        <div className="inline-block">
          <FeaturesCard title="Features" features={product.features} />
        </div>
      )}

      {/* User Reviews - scrollable */}
      {product.reviews && product.reviews.length > 0 && (
        <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-200 space-y-4 max-h-96 overflow-y-auto">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">User Reviews</h2>
          {product.reviews.map((rev) => (
            <ReviewCard key={rev.id} review={rev} />
          ))}
        </div>
      )}
    </div>
  );
}
