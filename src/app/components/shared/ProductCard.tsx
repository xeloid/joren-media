/*import { ImageWithFallback } from "../figma/ImageWithFallback";
import { PRODUCTS } from "../../data";

interface ProductCardProps {
  product: (typeof PRODUCTS)[0];
  selectedSize: string;
  onSizeChange: (size: string) => void;
  onAdd: () => void;
  inCart: boolean;
}

export function ProductCard({
  product,
  selectedSize,
  onSizeChange,
  onAdd,
  inCart,
}: ProductCardProps) {
  return (
    <div className="product-card group">
      <div className="product-card__image-wrap">
        <ImageWithFallback
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        {inCart && (
          <div className="product-card__badge">Added</div>
        )}
      </div>

      <p className="product-card__collection">{product.collection}</p>
      <h3 className="product-card__title">{product.title}</h3>

      <div className="product-card__sizes">
        {product.sizes.map((s) => (
          <button
            key={s}
            onClick={() => onSizeChange(s)}
            className={`size-btn ${selectedSize === s ? "size-btn--active" : ""}`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="product-card__footer">
        <span className="product-card__price">From €{product.priceFrom}</span>
        <button
          onClick={onAdd}
          className={inCart ? "btn-in-cart" : "btn-add-to-cart"}
        >
          {inCart ? "In Cart" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
*/