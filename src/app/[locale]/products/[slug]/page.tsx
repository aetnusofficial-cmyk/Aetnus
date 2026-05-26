import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductActions from "@/components/ProductActions";
import { products, getProductBySlug } from "@/data/products";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ slug: string; locale: string }>;
}

export async function generateStaticParams() {
  const locales = ['en', 'ja', 'de', 'es'];
  return products.flatMap((p) => 
    locales.map((locale) => ({ slug: p.slug, locale }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.heroDesc,
  };
}

const featureIcons: Record<string, JSX.Element> = {
  heat: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  ),
  diamond: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  layers: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  plug: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22v-5" />
      <path d="M9 8V2" />
      <path d="M15 8V2" />
      <path d="M18 8v5a6 6 0 0 1-12 0V8z" />
    </svg>
  ),
};

export default async function ProductPage({ params }: PageProps) {
  const { slug, locale } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const t = await getTranslations({ locale, namespace: "Product" });

  return (
    <>
      <Header />

      {/* ---- Hero ---- */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroImageWrap}>
              <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="40" y="60" width="220" height="180" rx="8" stroke="#E8833A" strokeWidth="2.5" />
                <path d="M70 100h160M70 140h160M70 180h100" stroke="#333" strokeWidth="1" strokeDasharray="6 4" />
                <circle cx="150" cy="150" r="40" stroke="#E8833A" strokeWidth="1.5" fill="none" />
                <circle cx="150" cy="150" r="15" stroke="#E8833A" strokeWidth="1" fill="none" opacity="0.4" />
                <path d="M150 240 Q150 280 100 290" stroke="#444" strokeWidth="4" fill="none" />
                <rect x="85" y="285" width="30" height="10" rx="2" fill="#E8833A" opacity="0.6" />
              </svg>
              <span className={styles.heroBadge}>{product.badge}</span>
            </div>

            <div className={styles.heroInfo}>
              <span className={styles.heroCategory}>{product.category}</span>
              <h1 className={styles.heroTitle}>{product.name}</h1>
              <p className={styles.heroDesc}>{product.heroDesc}</p>

              <div className={styles.compatibility}>
                {product.compatibility.map((c) => (
                  <span key={c} className={styles.compatTag}>{c}</span>
                ))}
              </div>

              <div className={styles.priceRow}>
                <span className={styles.price}>
                  ${product.price.toFixed(2)}
                  <span className={styles.priceCurrency}>USD</span>
                </span>
              </div>

              <ProductActions product={product} />
            </div>
          </div>
        </div>
      </section>

      {/* ---- Specs ---- */}
      <section className={`section ${styles.specs}`}>
        <div className="container">
          <div className="section-label">{t("specs_title")}</div>
          <h2 
            className="section-heading"
            dangerouslySetInnerHTML={{ __html: t.raw("specs_subtitle").replace(/<accent>/g, '<span class="text-accent">').replace(/<\/accent>/g, '</span>') }}
          />
          <div className={styles.specsGrid}>
            {product.specs.map((spec) => (
              <div key={spec.label} className={styles.specCard}>
                <span className={styles.specLabel}>{spec.label}</span>
                <span className={styles.specValue}>{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Features ---- */}
      <section className="section">
        <div className="container">
          <div className="section-label">{t("features_title")}</div>
          <h2 
            className="section-heading"
            dangerouslySetInnerHTML={{ __html: t.raw("features_subtitle").replace(/<accent>/g, '<span class="text-accent">').replace(/<\/accent>/g, '</span>') }}
          />
          <div className={styles.featuresGrid}>
            {product.features.map((feat) => (
              <div key={feat.title} className={styles.featureCard}>
                <div className={styles.featureIcon}>
                  {featureIcons[feat.icon]}
                </div>
                <h4 className={styles.featureTitle}>{feat.title}</h4>
                <p className={styles.featureDesc}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Description ---- */}
      <section className={`section ${styles.descSection}`}>
        <div className="container">
          <div className={styles.descContent}>
            <div className="section-label">{t("about_title")}</div>
            <h2 className="section-heading">{product.shortName}</h2>
            <p className={styles.descText}>{product.description}</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
