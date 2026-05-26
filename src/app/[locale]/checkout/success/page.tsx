import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Order Confirmed",
};

export default function CheckoutSuccess() {
  return (
    <>
      <Header />
      <section
        style={{
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "var(--header-height)",
        }}
      >
        <div style={{ textAlign: "center", maxWidth: 520, padding: "0 24px" }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: "rgba(232, 131, 58, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 32px",
            }}
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E8833A"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h1 style={{ marginBottom: 16 }}>
            Thank You for Your Order!
          </h1>
          <p
            style={{
              fontSize: "1.0625rem",
              color: "var(--gray-400)",
              lineHeight: 1.7,
              marginBottom: 32,
            }}
          >
            Your order has been confirmed. You will receive an email
            confirmation shortly with tracking details.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
            <Link href="/" className="btn btn-primary">
              Back to Home
            </Link>
            <Link href="/support" className="btn btn-outline">
              Need Help?
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
