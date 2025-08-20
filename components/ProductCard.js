import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ product }) {
  return (
    <div
      className="rounded-2xl p-5 shadow-md bg-white flex flex-col text-center max-w-sm mx-auto h-full
      transition-all duration-300
      hover:shadow-xl hover:-translate-y-1
      focus-within:shadow-xl focus-within:-translate-y-1
      active:shadow-lg active:-translate-y-0.5"
    >
      {/* Product Image */}
      <div className="w-full h-56 relative mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="rounded-lg object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority
        />
      </div>

      {/* Product Name */}
      <h2 className="text-xl font-semibold mb-2 text-gray-800">
        {product.name}
      </h2>

      {/* Product Description */}
      <p className="text-gray-500 text-sm mb-3 flex-grow line-clamp-2">
        {product.description}
      </p>

      <Link href={`/product-details/${product.id}`}>
        <button className="mt-auto px-5 py-2 w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-xl shadow hover:from-blue-600 hover:to-blue-800 transition-all">
          Click to know more
        </button>
      </Link>
    </div>
  );
}
