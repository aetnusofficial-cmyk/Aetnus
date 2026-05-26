import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/data/products";

export const metadata = {
  title: "Products",
  description: "Explore the Aetnus product line — graphene 3D printing build surfaces engineered for precision.",
};

export default function ProductsPage() {
  return (
    <>
      <Header />
      <section
        style={{
          paddingTop: "calc(var(--header-height) + var(--space-3xl))",
          paddingBottom: "var(--space-3xl)",
        }}
      >
        <div className="container">
          <div className="section-label">All Products</div>
          <h1 className="section-heading" style={{ marginBottom: "var(--space-md)" }}>
            Graphene Build <span className="text-accent">Surfaces</span>
          </h1>
          <p className="section-subtext" style={{ marginBottom: "var(--space-2xl)" }}>
            Far-infrared heated beds with crystal diamond coating. Drop-in
            replacements — no firmware changes needed.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
              gap: "var(--space-lg)",
            }}
          >
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                style={{
                  background: "var(--gray-900)",
                  border: "1px solid var(--gray-800)",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  transition: "all 300ms cubic-bezier(0.16, 1, 0.3, 1)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "16/10",
                    background: "linear-gradient(135deg, var(--gray-800) 0%, var(--gray-900) 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                  }}
                >
                  <svg
                    viewBox="0 0 200 140"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ width: "60%", height: "60%", opacity: 0.8 }}
                  >
                    <rect x="30" y="30" width="140" height="80" rx="4" stroke="#E8833A" strokeWidth="2" />
                    <path d="M50 50h100M50 70h100M50 90h60" stroke="#333" strokeWidth="1" strokeDasharray="4 4" />
                    <circle cx="100" cy="70" r="20" stroke="#E8833A" strokeWidth="1.5" fill="none" />
                  </svg>
                  <span
                    style={{
                      position: "absolute",
                      top: "16px",
                      right: "16px",
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.625rem",
                      fontWeight: 700,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase" as const,
                      color: "var(--primary)",
                      background: "rgba(232, 131, 58, 0.12)",
                      border: "1px solid rgba(232, 131, 58, 0.25)",
                      padding: "4px 12px",
                      borderRadius: "9999px",
                    }}
                  >
                    {product.badge}
                  </span>
                </div>
                <div style={{ padding: "var(--space-lg)", flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.6875rem",
                      fontWeight: 700,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase" as const,
                      color: "var(--primary)",
                    }}
                  >
                    {product.category}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.25rem",
                      fontWeight: 800,
                      color: "var(--white)",
                    }}
                  >
                    {product.name}
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "var(--gray-500)", lineHeight: 1.6 }}>
                    {product.heroDesc}
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "var(--space-md) var(--space-lg)",
                    borderTop: "1px solid var(--gray-800)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.25rem",
                      fontWeight: 800,
                      color: "var(--white)",
                    }}
                  >
                    ${product.price.toFixed(2)}{" "}
                    <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--gray-500)" }}>
                      USD
                    </span>
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase" as const,
                      color: "var(--primary)",
                    }}
                  >
                    View Details →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
