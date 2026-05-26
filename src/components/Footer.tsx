import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import styles from "./Footer.module.css";

const productLinks = [
  { label: "Graphene Build Surface 235", href: "/products/graphene-build-surface-235" },
  { label: "Graphene Build Surface 257", href: "/products/graphene-build-surface-257" },
];

const supportLinks = [
  { label: "Installation Guide", href: "/support" },
  { label: "FAQ", href: "/support#faq" },
  { label: "Contact Us", href: "/support#contact" },
  { label: "Warranty Policy", href: "/support#warranty" },
];

const companyLinks = [
  { label: "About Aetnus", href: "/about" },
  { label: "Technology", href: "/technology" },
  { label: "Blog", href: "/blog" },
];

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className={styles.footer}>
      <div className="glow-line" />
      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              Aet<span>n</span>us
            </div>
            <p className={styles.tagline}>
              {t("tagline")}
            </p>
            <p className={styles.email}>aetnusofficial@gmail.com</p>
          </div>

          {/* Products */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>{t("col_products")}</h4>
            {productLinks.map((link) => (
              <Link key={link.href} href={link.href as any} className={styles.link}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Support */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>{t("col_support")}</h4>
            {supportLinks.map((link) => (
              <Link key={link.href} href={link.href as any} className={styles.link}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Company */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>{t("col_company")}</h4>
            {companyLinks.map((link) => (
              <Link key={link.href} href={link.href as any} className={styles.link}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Aetnus. {t("rights")}</p>
          <div className={styles.legal}>
            <Link href="/privacy" className={styles.link}>{t("privacy")}</Link>
            <Link href="/terms" className={styles.link}>{t("terms")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
