import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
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