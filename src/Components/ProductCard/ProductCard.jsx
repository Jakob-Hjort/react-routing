import { Link } from "react-router-dom";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { id, title, price, description, images } = product;

  return (
    <article className="productCard">
      {/* Klik på billedet -> SingleProduct */}
      <Link className="productCard_link" to={`/products/${id}`}>
        <div className="productCard_imgWrap">
          <img
            className="productCard_img"
            src={images?.[0]}
            alt={title}
            loading="lazy"
          />
        </div>
      </Link>

      <div className="productCard_body">
        <div className="productCard_top">
          {/* Klik på titel -> SingleProduct */}
          <h3 className="productCard_title">
            <Link className="productCard_titleLink" to={`/products/${id}`}>
              {title}
            </Link>
          </h3>

          <span className="productCard_price">${price}</span>
        </div>

        <p className="productCard_desc">{description}</p>

        <div className="productCard_thumbs">
          {images?.slice(0, 4).map((img, idx) => (
            <img
              key={img + idx}
              className="productCard_thumb"
              src={img}
              alt={`${title} ${idx + 1}`}
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </article>
  );
}