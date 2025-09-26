// Home.jsx
import React, { useEffect, useState } from "react";

/* -------------------- 1.  Luxury products ------------------------- */
const productsData = [
  { id: 1, name: "MacBook Pro 16″", price: 249900, image: "https://media.cnn.com/api/v1/images/stellar/prod/230131124514-macbook-pro-14-16-m2-pro-max-apple-handson-1.jpg" },
  { id: 2, name: "iPhone 15 Pro", price: 134900, image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-1inch-naturaltitanium?wid=5120&hei=2880&fmt=webp&qlt=70&.v=1693013840572" },
  { id: 3, name: "Bose QuietComfort Ultra", price: 34900, image: "https://assets.bose.com/content/dam/cloudassets/Bose_DAM/Web/consumer_electronics/global/products/headphones/qc_ultra_headphones/product_silo_image/QC-Ultra-Headphones-Triple-Black.png" },
  { id: 4, name: "Balenciaga Runner", price: 79000, image: "https://cdn-images.farfetch-contents.com/18/04/66/23/18046623_39252409_1000.jpg" },
  { id: 5, name: "Rolex Submariner", price: 985000, image: "https://content.rolex.com/dam/watches/family-pages/submariner/all-models/submariner-watches-share.jpg" },
  { id: 6, name: "TUMI Alpha 3", price: 59500, image: "https://cdn.shopify.com/s/files/1/0020/5503/9383/products/023265974OL_1.jpg" },
  { id: 7, name: "Sony A7R V", price: 289990, image: "https://www.sony.co.in/image/5d02da5df552836db592c79fa9bc193a?fmt=png&wid=790&hei=790&trf=trim" },
  { id: 8, name: "Keychron Q3 QMK", price: 14900, image: "https://cdn.shopify.com/s/files/1/0059/0630/1017/products/keychron-q3-qmk-custom-mechanical-keyboard-60-percent-layout-1.jpg" },
  { id: 9, name: "Logitech MX Master 3S", price: 9950, image: "https://resource.logitech.com/w_800,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-3s/graphite/mx-master-3s-graphite-hero.png" },
  { id: 10, name: "LG UltraFine 4K", price: 69990, image: "https://www.lg.com/us/images/monitors/md07500318/gallery/32uq85r-1-1100-v1.jpg" },
];

const format = (n) => "₹" + n.toLocaleString("en-IN");

/* -------------------- 2.  Home component ---------------------------- */
export default function Home() {
  const featured = productsData.slice(0, 6);
  const [time, setTime] = useState({ h: 12, m: 0, s: 0 });

  useEffect(() => {
    const tik = setInterval(() => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      const diff = end - now;
      if (diff <= 0) return setTime({ h: 0, m: 0, s: 0 });
      const h = String(Math.floor(diff / 3.6e6)).padStart(2, "0");
      const m = String(Math.floor((diff % 3.6e6) / 6e4)).padStart(2, "0");
      const s = String(Math.floor((diff % 6e4) / 1e3)).padStart(2, "0");
      setTime({ h, m, s });
    }, 1000);
    return () => clearInterval(tik);
  }, []);

  const gold = "#C9A96E";
  const bgDark = "#1A120B"; // dark chocolate
  const bgCard = "#3C2A21"; // darker chocolate

  const styles = {
    page: { background: bgDark, color: "#F5F5F5", fontFamily: `"Inter",sans-serif` },
    nav: { position: "sticky", top: 0, background: `${bgDark}f2`, backdropFilter: "blur(8px)", borderBottom: `1px solid ${gold}40`, padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 100 },
    logo: { fontSize: "1.6rem", letterSpacing: "1px", color: gold },
    ctaTop: { background: gold, color: bgDark, border: "none", padding: "0.5rem 1.2rem", borderRadius: 4, cursor: "pointer", fontWeight: 600 },
    hero: { height: "90vh", minHeight: 600, background: `linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,.55)),url("https://images.unsplash.com/photo-1524634126442-357e0eac3c14?auto=format&fit=crop&w=1950&q=80") center/cover fixed`, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", flexDirection: "column" },
    h1: { fontSize: "4.5rem", margin: 0, letterSpacing: "2px", color: gold },
    sub: { fontSize: "1.4rem", marginTop: "1rem", fontStyle: "italic" },
    cta: { background: gold, color: bgDark, border: "none", padding: "0.9rem 2.5rem", borderRadius: 6, cursor: "pointer", fontWeight: 600, fontSize: "1rem", marginTop: "2.5rem" },
    banner: { display: "flex", justifyContent: "space-between", alignItems: "center", background: `${gold}10`, borderTop: `1px solid ${gold}30`, borderBottom: `1px solid ${gold}30`, padding: "0.75rem 2rem", fontSize: "0.95rem" },
    timer: { fontWeight: 600, color: gold },
    sec: { maxWidth: 1200, margin: "0 auto", padding: "6rem 1.5rem" },
    h2: { textAlign: "center", fontSize: "2.2rem", letterSpacing: "1px", marginBottom: "3rem", color: gold },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "2.5rem" },
    card: { background: bgCard, border: `1px solid ${gold}20`, borderRadius: 12, overflow: "hidden", transition: "transform .3s,box-shadow .3s", cursor: "pointer", willChange: "transform" },
    img: { width: "100%", aspectRatio: "1/1", objectFit: "cover" },
    body: { padding: "1.8rem", textAlign: "center" },
    name: { fontSize: "1.3rem", margin: "0 0 .5rem", color: gold },
    price: { fontSize: "1.15rem", fontWeight: 600, marginBottom: "1.5rem" },
    add: { width: "100%", background: gold, color: bgDark, border: "none", padding: "0.7rem", borderRadius: 6, cursor: "pointer", fontWeight: 600 },
    props: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "2rem", textAlign: "center" },
    prop: { padding: "1rem" },
    icon: { fontSize: "2.5rem", marginBottom: ".5rem" },
    catGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "2rem" },
    catCard: { background: bgCard, border: `1px solid ${gold}20`, borderRadius: 12, padding: "2.5rem 1rem", textAlign: "center" },
    catBtn: { marginTop: "1rem", background: gold, color: bgDark, border: "none", padding: "0.6rem 1.4rem", borderRadius: 6, cursor: "pointer", fontWeight: 600 },
    strip: { display: "flex", gap: "1rem", overflowX: "auto", paddingBottom: "1rem" },
    thumb: { height: 150, borderRadius: 8, aspectRatio: "1/1", objectFit: "cover" },
    footer: { background: `${gold}10`, borderTop: `1px solid ${gold}30`, padding: "4rem 1.5rem 2rem", fontSize: "0.9rem" },
    fWrap: { maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "2rem" },
    link: { display: "block", color: "#aaa", margin: "0.25rem 0", textDecoration: "none" },
    copy: { textAlign: "center", marginTop: "2rem", color: "#666", fontSize: "0.8rem" },
  };

  return (
    <>
      {/* 1. sticky nav ------------------------------------------------ */}
      <nav style={styles.nav}>
        <div style={styles.logo}>Minimal Luxury</div>
        <button style={styles.ctaTop}>Sign in</button>
      </nav>

      {/* 2. hero ------------------------------------------------------- */}
      <section style={styles.hero}>
        <h1 style={styles.h1}>Curated Luxuries</h1>
        <p style={styles.sub}>Timeless pieces for the modern connoisseur</p>
        <button style={styles.cta}>Explore Collection</button>
      </section>

      {/* 3. promo banner --------------------------------------------- */}
      <section style={styles.banner}>
        <div><b>Midnight Sale</b> — extra 10 % off with code <b>NIGHTLUX</b></div>
        <div style={styles.timer}>Ends in {time.h}:{time.m}:{time.s}</div>
      </section>

      {/* 4. featured ------------------------------------------------- */}
      <section style={styles.sec}>
        <h2 style={styles.h2}>Featured</h2>
        <div style={styles.grid}>
          {featured.map((p) => (
            <div key={p.id} style={styles.card}>
              <img src={p.image} alt={p.name} style={styles.img} />
              <div style={styles.body}>
                <h3 style={styles.name}>{p.name}</h3>
                <p style={styles.price}>{format(p.price)}</p>
                <button style={styles.add}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. value props ---------------------------------------------- */}
      <section style={{ ...styles.sec, background: bgCard }}>
        <h2 style={styles.h2}>Why Shop With Us</h2>
        <div style={styles.props}>
          <div style={styles.prop}><span style={styles.icon}>🚚</span><h4>Free Delivery</h4><p>On every order above ₹499</p></div>
          <div style={styles.prop}><span style={styles.icon}>↩️</span><h4>Easy Returns</h4><p>30-day hassle-free policy</p></div>
          <div style={styles.prop}><span style={styles.icon}>🔒</span><h4>Secure Payment</h4><p>UPI, cards, wallets & more</p></div>
          <div style={styles.prop}><span style={styles.icon}>📞</span><h4>24 / 7 Support</h4><p>Call, chat or email</p></div>
        </div>
      </section>

      {/* 6. category ------------------------------------------------- */}
      <section style={styles.sec}>
        <h2 style={styles.h2}>Shop by Category</h2>
        <div style={styles.catGrid}>
          {["Electronics", "Footwear", "Accessories", "Bags"].map((c) => (
            <div key={c} style={styles.catCard}>
              <h3>{c}</h3>
              <button style={styles.catBtn}>Browse</button>
            </div>
          ))}
        </div>
      </section>

      {/* 7. instagram strip ----------------------------------------- */}
      <section style={{ ...styles.sec, paddingTop: 0 }}>
        <h2 style={styles.h2}>As Seen on Instagram</h2>
        <div style={styles.strip}>
          {productsData.slice(3, 9).map((p) => (
            <img key={p.id} src={p.image} alt="" style={styles.thumb} />
          ))}
        </div>
      </section>

      {/* 8. footer --------------------------------------------------- */}
      <footer style={styles.footer}>
        <div style={styles.fWrap}>
          <div><b>Minimal Luxury</b><p style={{ margin: "0.5rem 0", color: "#aaa" }}>Premium products, honest prices.</p></div>
          <div><b>Quick links</b><a href="/" style={styles.link}>About</a><a href="/" style={styles.link}>Contact</a><a href="/" style={styles.link}>FAQs</a></div>
          <div><b>Follow us</b><div><a href="/" style={styles.link}>IG</a><a href="/" style={styles.link}>FB</a><a href="/" style={styles.link}>TW</a></div></div>
        </div>
        <div style={styles.copy}>© {new Date().getFullYear()} Minimal Luxury</div>
      </footer>
    </>
  );
}