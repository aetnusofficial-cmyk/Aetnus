"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/data/products";
import { useTranslations } from "next-intl";
import styles from "./ProductActions.module.css";

export default function ProductActions({ product }: { product: Product }) {
  const { addItem } = useCart();
  const t = useTranslations("Product");

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.shortName,
      price: product.price,
    });
  };

  const handleBuyNow = async () => {
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [{ id: product.id, name: product.shortName, price: product.price, quantity: 1 }],
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      console.error("Checkout error:", err);
    }
  };

  return (
    <div className={styles.ctas}>
      <button className={`btn btn-primary ${styles.addToCart}`} onClick={handleAddToCart}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        {t("add_to_cart")}
      </button>
      <button className={`btn btn-outline ${styles.buyNow}`} onClick={handleBuyNow}>
        {t("buy_now")}
      </button>
    </div>
  );
}
