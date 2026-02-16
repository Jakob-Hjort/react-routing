import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./SingleProduct.css";

export default function SingleProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) throw new Error("Kunne ikke hente produkt");

        const data = await response.json();
        setProduct(data);

        // ✅ Sæt første billede som standard
        setSelectedImage(data.images?.[0]);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (isLoading) return <p>Loader...</p>;
  if (error) return <p>Fejl: {error}</p>;
  if (!product) return <p>Produkt ikke fundet</p>;

  return (
  <section className="single">
    <button className="backBtn" onClick={() => navigate("/products")}>
      ← Tilbage
    </button>

    <div className="single_layout">
      {/* STORT BILLEDE */}
      <div className="single_mainImageWrap">
        <img
          className="single_mainImage"
          src={selectedImage}
          alt={product.title}
        />
      </div>

      {/* INFO */}
      <div className="single_content">
        <h2>{product.title}</h2>
        <p>{product.description}</p>

        <div className="single_meta">
          <span className="single_price">${product.price}</span>

          {product.brand && <span className="single_pill">{product.brand}</span>}
          {product.category && (
            <span className="single_pill">{product.category}</span>
          )}

          {typeof product.rating === "number" && (
            <span className="single_pill">⭐ {product.rating}</span>
          )}
        </div>
      </div>
    </div>

    {/* THUMBNAILS */}
    <div className="single_thumbs">
      {product.images?.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`${product.title} ${index}`}
          className={`single_thumb ${selectedImage === img ? "active" : ""}`}
          onClick={() => setSelectedImage(img)}
        />
      ))}
    </div>
  </section>
);
}