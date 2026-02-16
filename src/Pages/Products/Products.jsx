import { useEffect, useMemo, useState, useRef } from "react";
import ProductCard from "../../Components/ProductCard/ProductCard";
import "./Products.css";

export default function Products() {
  const [productData, setProductData] = useState([]); // array
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");

  const hasFetched = useRef(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);

        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const result = await response.json(); // { products: [...] }
        setProductData(result.products);
      } catch (err) {
        console.error("Der skete en fejl", err);
        setError(err.message || "Ukendt fejl");
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return productData;
    return productData.filter((p) => p.title.toLowerCase().includes(q));
  }, [productData, query]);

  if (isLoading) return <p className="products_state">Loader produkter...</p>;
  if (error) return <p className="products_state">Fejl: {error}</p>;

  return (
    <section className="products">
      <div className="products_top">
        <h2 className="products_title">Products</h2>

        {/* Bonus: søgning */}
        <input
          className="products_search"
          type="text"
          placeholder="Søg efter titel..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="products_grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}