import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function Home() {
  const t = useTranslations("Home");

  return (
    <>
      <Header />

      {/* ============ HERO ============ */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <div className={`${styles.heroLabel} animate-fade-in-up`}>
            <span className={styles.heroDot} />
            {t("hero_label")}
          </div>
          <h1
            className={`${styles.heroTitle} animate-fade-in-up delay-1`}
            dangerouslySetInnerHTML={{ __html: t.raw("hero_title").replace(/<accent>/g, '<span class="text-accent">').replace(/<\/accent>/g, '</span>') }}
          />
          <p className={`${styles.heroDesc} animate-fade-in-up delay-2`}>
            {t("hero_desc")}
          </p>
          <div className={`${styles.heroCtas} animate-fade-in-up delay-3`}>
            <Link href="/products" className="btn btn-primary">
              {t("hero_cta_primary")}
            </Link>
            <Link href="/technology" className="btn btn-outline">
              {t("hero_cta_secondary")}
            </Link>
          </div>
        </div>
        <div className={styles.heroScroll}>
          <span>Scroll</span>
          <div className={styles.scrollLine} />
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className={styles.stats}>
        <div className="glow-line" />
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>{t("stat_1_val")}</div>
              <div className={styles.statLabel}>{t("stat_1_label")}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>{t("stat_2_val")}</div>
              <div className={styles.statLabel}>{t("stat_2_label")}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>{t("stat_3_val")}</div>
              <div className={styles.statLabel}>{t("stat_3_label")}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>{t("stat_4_val")}</div>
              <div className={styles.statLabel}>{t("stat_4_label")}</div>
            </div>
          </div>
        </div>
        <div className="glow-line" />
      </section>

      {/* ============ PRODUCTS ============ */}
      <section className={`section ${styles.products}`}>
        <div className="container">
          <div className="section-label">Product Lines</div>
          <h2 className="section-heading">
            Two Categories. <span className="text-accent">One Standard.</span>
          </h2>
          <p className="section-subtext">
            From the workshop to the boardroom — every Aetnus product is built
            to solve a real problem with uncompromising quality.
          </p>

          <div className={styles.productsGrid}>
            {/* Graphene 235 */}
            <Link href="/products/graphene-build-surface-235" className={styles.productCard}>
              <div className={styles.productImage}>
                <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="30" y="30" width="140" height="80" rx="4" stroke="#E8833A" strokeWidth="2" />
                  <path d="M50 50h100M50 70h100M50 90h60" stroke="#333" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="100" cy="70" r="20" stroke="#E8833A" strokeWidth="1.5" fill="none" />
                </svg>
                <span className={styles.productBadge}>Best Seller</span>
              </div>
              <div className={styles.productBody}>
                <span className={styles.productCategory}>3D Printing</span>
                <h3 className={styles.productName}>Graphene Build Surface — 235×235</h3>
                <p className={styles.productDesc}>
                  Far-infrared heated bed with crystal diamond coating. Compatible with Creality K1 / K1C / K1 Max.
                </p>
              </div>
              <div className={styles.productFooter}>
                <div className={styles.productPrice}>$49.99 <span>USD</span></div>
                <span className={styles.productLink}>
                  View Details →
                </span>
              </div>
            </Link>

            {/* Graphene 257 */}
            <Link href="/products/graphene-build-surface-257" className={styles.productCard}>
              <div className={styles.productImage}>
                <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="25" y="25" width="150" height="90" rx="4" stroke="#E8833A" strokeWidth="2" />
                  <path d="M45 50h110M45 70h110M45 90h70" stroke="#333" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="100" cy="70" r="22" stroke="#E8833A" strokeWidth="1.5" fill="none" />
                </svg>
                <span className={styles.productBadge}>New</span>
              </div>
              <div className={styles.productBody}>
                <span className={styles.productCategory}>3D Printing</span>
                <h3 className={styles.productName}>Graphene Build Surface — 257×257</h3>
                <p className={styles.productDesc}>
                  Engineered for Bambu Lab P1S / P1P / X1C. Pre-soldered harness, drop-in replacement.
                </p>
              </div>
              <div className={styles.productFooter}>
                <div className={styles.productPrice}>$59.99 <span>USD</span></div>
                <span className={styles.productLink}>
                  View Details →
                </span>
              </div>
            </Link>

            {/* V70 */}
            <Link href="/products/v70-detector" className={styles.productCard}>
              <div className={styles.productImage}>
                <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="70" y="15" width="60" height="110" rx="8" stroke="#E8833A" strokeWidth="2" />
                  <circle cx="100" cy="45" r="8" stroke="#E8833A" strokeWidth="1.5" fill="none" />
                  <rect x="85" y="65" width="30" height="4" rx="2" fill="#333" />
                  <rect x="85" y="75" width="30" height="4" rx="2" fill="#333" />
                  <circle cx="100" cy="100" r="6" stroke="#333" strokeWidth="1.5" fill="none" />
                </svg>
              </div>
              <div className={styles.productBody}>
                <span className={styles.productCategory}>Security</span>
                <h3 className={styles.productName}>V70 — 5-in-1 Detector</h3>
                <p className={styles.productDesc}>
                  Dual-IR sensor technology. Detect hidden cameras, GPS trackers, RF bugs, and laser surveillance.
                </p>
              </div>
              <div className={styles.productFooter}>
                <div className={styles.productPrice}>$39.99 <span>USD</span></div>
                <span className={styles.productLink}>
                  View Details →
                </span>
              </div>
            </Link>

            {/* V90 */}
            <Link href="/products/v90-detector" className={styles.productCard}>
              <div className={styles.productImage}>
                <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="60" y="15" width="80" height="110" rx="8" stroke="#E8833A" strokeWidth="2" />
                  <circle cx="100" cy="42" r="12" stroke="#E8833A" strokeWidth="1.5" fill="none" />
                  <circle cx="100" cy="42" r="5" fill="#E8833A" opacity="0.3" />
                  <rect x="78" y="68" width="44" height="20" rx="4" stroke="#333" strokeWidth="1.5" fill="none" />
                  <circle cx="100" cy="105" r="8" stroke="#333" strokeWidth="1.5" fill="none" />
                </svg>
                <span className={styles.productBadge}>Pro</span>
              </div>
              <div className={styles.productBody}>
                <span className={styles.productCategory}>Security</span>
                <h3 className={styles.productName}>V90 — Pro Detector</h3>
                <p className={styles.productDesc}>
                  Professional-grade counter-surveillance device with enhanced sensitivity and extended detection range.
                </p>
              </div>
              <div className={styles.productFooter}>
                <div className={styles.productPrice}>$59.99 <span>USD</span></div>
                <span className={styles.productLink}>
                  View Details →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ TECHNOLOGY ============ */}
      <section className="section">
        <div className="container">
          <div className="section-label">Core Technology</div>
          <h2 className="section-heading">
            Why <span className="text-accent">Aetnus</span>?
          </h2>
          <p className="section-subtext">
            Every product is built on proprietary technology developed through
            rigorous R&D and real-world testing.
          </p>

          <div className={styles.techGrid}>
            <div className={styles.techCard}>
              <div className={styles.techIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
              </div>
              <h4 className={styles.techTitle}>Far-Infrared Heating</h4>
              <p className={styles.techDesc}>
                Graphene-based far-infrared radiation delivers uniform heat distribution
                across the entire build surface. 63 seconds to 60°C.
              </p>
            </div>

            <div className={styles.techCard}>
              <div className={styles.techIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h4 className={styles.techTitle}>Crystal Diamond Coating</h4>
              <p className={styles.techDesc}>
                Proprietary nano-coating ensures flawless adhesion during printing
                and effortless release after cooling. 2000+ hours tested.
              </p>
            </div>

            <div className={styles.techCard}>
              <div className={styles.techIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <h4 className={styles.techTitle}>Dual-IR Detection</h4>
              <p className={styles.techDesc}>
                Patented dual infrared sensor system eliminates false positives
                and provides precise pinpointing of surveillance devices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA BANNER ============ */}
      <section className={styles.ctaBanner}>
        <div className={`container ${styles.ctaContent}`}>
          <h2 className={styles.ctaHeading}>
            Ready to <span className="text-accent">Upgrade</span>?
          </h2>
          <p className={styles.ctaDesc}>
            Join thousands of makers and professionals who trust Aetnus
            for precision-engineered technology.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/products" className="btn btn-primary">
              Shop Now
            </Link>
            <Link href="/support" className="btn btn-outline">
              Get Support
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
