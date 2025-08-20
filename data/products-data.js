// lib/products.js
export async function getProducts() {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();

  // Fetch comments for all products concurrently to improve performance
  const commentsPromises = data.products.map(
    (p) =>
      fetch(`https://dummyjson.com/comments/post/${p.id}`)
        .then((res) => res.json())
        .then((commentData) => commentData.comments || [])
        .catch(() => []) // Return an empty array on error
  );

  const allComments = await Promise.all(commentsPromises);

  const enhancedProducts = data.products.map((p, index) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    price: p.price,
    category: p.category,
    images: p.images,

    features: [
      `Feature A: This ${p.title} has a unique design.`,
      `Feature B: The quality of the ${p.category} is top-notch.`,
      `Feature C: It comes with a 1-year warranty.`,
    ],

    brand: p.brand,
    rating: p.rating,
    stock: p.stock,
    thumbnail: p.thumbnail,

    traceability: {
      farm: `Farm ${p.id}`,
      origin: ["USA", "Germany", "India", "China"][p.id % 4],
      batch: `2025-08-${p.id}`,
    },

    // Map the fetched comments to a reviews structure
    reviews: allComments[index].map((c) => ({
      id: c.id,
      user: c.user.fullName,
      comment: c.body,
      rating: ((c.id * 7) % 5) + 1, // Generate a dummy rating based on comment id
    })),
  }));

  return enhancedProducts;
}

export async function getProductById(id) {
  const products = await getProducts();
  console.log(products)
  return products.find((p) => p.id === parseInt(id));
}
