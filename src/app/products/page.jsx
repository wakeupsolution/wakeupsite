"use client";

export default function ProductsPage() {

  const handleProducts = async () => {
    try {
      const result = await window.Ecommerce.getProducts();

      console.log("Products:", result);

    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <button onClick={handleProducts}>
      View Products
    </button>
  );
}