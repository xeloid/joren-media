/*import { useState } from "react";
import { Link } from "react-router";
import { ShoppingBag } from "lucide-react";
import { SectionLabel } from "../components/shared/SectionLabel";
import { ProductCard } from "../components/shared/ProductCard";
import { PRODUCTS } from "../data";

export function StorePage() {
  const [activeSizes, setActiveSizes] = useState<Record<number, string>>({});
  const [cart, setCart] = useState<number[]>([]);

  const addToCart = (id: number) => {
    setCart((c) => (c.includes(id) ? c : [...c, id]));
  };

  const prints = PRODUCTS.filter((p) => p.type === "print");
  const merch = PRODUCTS.filter((p) => p.type === "merch");

  return (
    <div className="page-container">
      <div className="page-inner">
        <div className="store__header">
          <div>
            <SectionLabel>Shop</SectionLabel>
            <h1 className="page-title">Store</h1>
          </div>
          {cart.length > 0 && (
            <button className="store__cart-btn">
              <ShoppingBag size={13} /> {cart.length} item{cart.length !== 1 ? "s" : ""}
            </button>
          )}
        </div>

        <p className="store__section-label">Fine Art Prints</p>
        <div className="store__prints-grid">
          {prints.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              selectedSize={activeSizes[p.id] ?? p.sizes[0]}
              onSizeChange={(s) => setActiveSizes((prev) => ({ ...prev, [p.id]: s }))}
              onAdd={() => addToCart(p.id)}
              inCart={cart.includes(p.id)}
            />
          ))}
        </div>

        <p className="store__section-label">Merchandise</p>
        <div className="store__merch-grid">
          {merch.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              selectedSize={activeSizes[p.id] ?? p.sizes[0]}
              onSizeChange={(s) => setActiveSizes((prev) => ({ ...prev, [p.id]: s }))}
              onAdd={() => addToCart(p.id)}
              inCart={cart.includes(p.id)}
            />
          ))}
        </div>

        <div className="store__note">
          <p className="store__note-body">
            All prints are produced on museum-quality archival paper with pigment
            inks rated for 200+ years. Framing options available. Shipping
            worldwide. For custom sizes or bulk orders,{" "}
            <Link to="/contact" className="store__note-link">
              contact directly
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}*/
