import { useEffect, useState } from "react";
import axios from "axios";
import { Star, Shield, ShoppingCart, ArrowRight } from "lucide-react";

const products = [
  {
    brand: "Rahimafrooz",
    title: "Rahimafrooz IPS 800VA Smart Series",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop",
    discount: 17,
    rating: 4,
    reviews: 142,
    price: "12,500",
    originalPrice: "15,000",
    warranty: "2 Year Warranty",
    inStock: true,
  },
  {
    brand: "Walton",
    title: "Walton Solar Panel 200W Monocrystalline",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop",
    discount: 14,
    rating: 4,
    reviews: 89,
    price: "18,000",
    originalPrice: "21,000",
    warranty: "2 Year Warranty",
    inStock: false,
  },
  {
    brand: "Rahimafrooz",
    title: "Rahimafrooz Tall Tubular Battery 200Ah",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=800&auto=format&fit=crop",
    discount: 12,
    rating: 4,
    reviews: 208,
    price: "22,000",
    originalPrice: "25,000",
    warranty: "18 Month Warranty",
    inStock: true,
  },
  {
    brand: "Huawei",
    title: "Huawei SUN2000 Hybrid Inverter 5KW",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop",
    discount: 13,
    rating: 4,
    reviews: 34,
    price: "65,000",
    originalPrice: "75,000",
    warranty: "12 Year Warranty",
    inStock: true,
  },
  {
    brand: "Luminous",
    title: "Luminous Eco Volt IPS 1250VA",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop",
    discount: 15,
    rating: 4,
    reviews: 67,
    price: "9,800",
    originalPrice: "11,500",
    warranty: "2 Year Warranty",
    inStock: true,
  },
  {
    brand: "Vision",
    title: "Vision Solar Battery 150Ah Deep Cycle",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=800&auto=format&fit=crop",
    discount: 13,
    rating: 4,
    reviews: 53,
    price: "16,500",
    originalPrice: "19,000",
    warranty: "2 Year Warranty",
    inStock: false,
  },
  {
    brand: "Microtek",
    title: "Microtek JUMBO 1200VA Pure Sinewave",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop",
    discount: 14,
    rating: 4,
    reviews: 91,
    price: "11,200",
    originalPrice: "13,000",
    warranty: "18 Month Warranty",
    inStock: true,
  },
  {
    brand: "Huawei",
    title: "Huawei 400W Bifacial Solar Panel",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop",
    discount: 14,
    rating: 4,
    reviews: 28,
    price: "32,000",
    originalPrice: "37,000",
    warranty: "12 Year Warranty",
    inStock: true,
  },
];

function StarRating({ rating, reviews }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "4px", margin: "8px 0" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          style={{
            width: "16px",
            height: "16px",
            color: i < rating ? "#f59e0b" : "#cbd5e1",
            fill: i < rating ? "#f59e0b" : "none",
          }}
        />
      ))}
      <span style={{ fontSize: "13px", color: "#94a3b8", marginLeft: "4px" }}>
        ({reviews})
      </span>
    </div>
  );
}

function ProductCard({ product }) {
  const brand = product.brand?.name || product.brand || "Unknown Brand";

const title = product.name || product.title;

const image = product.image
  ? `http://127.0.0.1:8003/uploads/products/${product.image}`
  : "https://via.placeholder.com/400x300?text=No+Image";

const price = product.price;

const originalPrice = product.discount_price || product.originalPrice || product.price;

const rating = 4;

const reviews = product.total_reviews || product.reviews || 0;

const warranty = "2 Years Warranty";

const inStock = Number(product.stock) > 0;

const discount =
  product.discount_price
    ? Math.round(
        ((Number(product.price) - Number(product.discount_price)) /
          Number(product.price)) *
          100
      )
    : product.discount || 0;
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: "16px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
      }}
    >
      <div style={{ position: "relative", width: "100%", aspectRatio: "4 / 3" }}>
        <img
          src={image}
          alt={title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        <span
          style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            backgroundColor: "#e11d48",
            color: "#ffffff",
            fontSize: "13px",
            fontWeight: 700,
            padding: "4px 10px",
            borderRadius: "8px",
          }}
        >
          -{discount}%
        </span>
      </div>

      <div style={{ padding: "20px", display: "flex", flexDirection: "column", flex: 1 }}>
        <a
          href="#"
          style={{ color: "#2563eb", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}
        >
          {brand}
        </a>
        <h3
          style={{
            fontSize: "16px",
            fontWeight: 600,
            color: "#0f172a",
            margin: "6px 0 0",
            lineHeight: 1.4,
          }}
        >
          {title}
        </h3>

        <StarRating rating={rating} reviews={reviews} />

        <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "10px" }}>
          <span style={{ fontSize: "20px", fontWeight: 700, color: "#0f172a" }}>
            &#2547;{price}
          </span>
          <span
            style={{
              fontSize: "14px",
              color: "#94a3b8",
              textDecoration: "line-through",
            }}
          >
            &#2547;{originalPrice}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "13px",
            marginBottom: "16px",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "#475569" }}>
            <Shield style={{ width: "14px", height: "14px", color: "#16a34a" }} />
            {warranty}
          </span>
          <span style={{ color: inStock ? "#16a34a" : "#dc2626", fontWeight: 600 }}>
            {inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        <button
          disabled={!inStock}
          style={{
            marginTop: "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            backgroundColor: inStock ? "#2563eb" : "#cbd5e1",
            color: "#ffffff",
            fontWeight: 600,
            fontSize: "15px",
            border: "none",
            borderRadius: "10px",
            padding: "12px",
            cursor: inStock ? "pointer" : "not-allowed",
          }}
        >
          <ShoppingCart style={{ width: "18px", height: "18px" }} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default function FeaturedProducts() {
 const [apiProducts, setApiProducts] = useState([]);

useEffect(() => {
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8003/api/products");
      setApiProducts(res.data.data);
    } catch (error) {
      console.error("Failed to load products:", error);
    }
  };

  fetchProducts();
}, []);
  return (
    <section style={{ backgroundColor: "#f8fafc", width: "100%" }}>
      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          paddingTop: "48px",
          paddingBottom: "48px",
          paddingLeft: "64px",
          paddingRight: "64px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "28px",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            <h2 style={{ fontSize: "28px", fontWeight: 700, color: "#0f172a", margin: 0 }}>
              Featured Products
            </h2>
            <p style={{ fontSize: "15px", color: "#64748b", margin: "6px 0 0" }}>
              Hand-picked for quality and value
            </p>
          </div>
          <a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              color: "#2563eb",
              fontWeight: 600,
              fontSize: "15px",
              textDecoration: "none",
            }}
          >
            View All
            <ArrowRight style={{ width: "16px", height: "16px" }} />
          </a>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "24px",
          }}
        >
          {(apiProducts.length > 0 ? apiProducts : products).map((product, index) => (
  <ProductCard
    key={product.id || index}
    product={product}
  />
))}
        </div>
      </div>
    </section>
  );
}