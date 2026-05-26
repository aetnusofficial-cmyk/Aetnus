"use client";

import { useState, useEffect } from "react";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { useCart } from "@/context/CartContext";
import { useTranslations, useLocale } from "next-intl";
import styles from "./Header.module.css";

const navLinks = [
  { key: "products", href: "/products" },
  { key: "technology", href: "/technology" },
  { key: "support", href: "/support" },
  { key: "about", href: "/about" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, setIsOpen } = useCart();
  const t = useTranslations("Header");
  const locale = useLocale();
  
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo}>
          Aet<span>n</span>us
        </Link>

        <nav className={`${styles.nav} ${mobileOpen ? styles.navOpen : ""}`}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href as any}
              className={styles.navLink}
              onClick={() => setMobileOpen(false)}
            >
              {t(link.key)}
            </Link>
          ))}
          <Link href="/products" className={`btn btn-primary ${styles.cta}`}>
            {t("shop_now")}
          </Link>
        </nav>

        <div className={styles.actions}>
          {/* Language Switcher */}
          <select 
            className={styles.langSelect}
            value={locale}
            onChange={(e) => {
              router.replace(pathname, { locale: e.target.value as any });
            }}
          >
            <option value="en">EN</option>
            <option value="ja">JP</option>
            <option value="de">DE</option>
            <option value="es">ES</option>
          </select>

          {/* Cart Icon */}
          <button className={styles.cartBtn} onClick={() => setIsOpen(true)} aria-label="Open cart">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {totalItems > 0 && (
              <span className={styles.cartBadge}>{totalItems}</span>
            )}
          </button>

          {/* Burger */}
          <button
            className={`${styles.burger} ${mobileOpen ? styles.burgerOpen : ""}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
