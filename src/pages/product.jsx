import { useState } from "react";

/* ------------------------------------------------------------- */
/* 1. Real products – same structure, upgraded imagery & price   */
/* ------------------------------------------------------------- */
const productsData = [
  { id: 1, name: "MacBook Pro 16″", price: 249900, image: "https://media.cnn.com/api/v1/images/stellar/prod/230131124514-macbook-pro-14-16-m2-pro-max-apple-handson-1.jpg", description: "M3 Max chip, 16 GB RAM, 1 TB SSD", rating: 4.9 },
  { id: 2, name: "iPhone 15 Pro", price: 134900, image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-1inch-naturaltitanium?wid=5120&hei=2880&fmt=webp&qlt=70&.v=1693013840572", description: "Titanium finish, A17 Pro chip", rating: 4.8 },
  { id: 3, name: "Bose QuietComfort Ultra", price: 34900, image: "https://assets.bose.com/content/dam/cloudassets/Bose_DAM/Web/consumer_electronics/global/products/headphones/qc_ultra_headphones/product_silo_image/QC-Ultra-Headphones-Triple-Black.png", description: "Spatial audio, 24 h battery", rating: 4.7 },
  { id: 4, name: "Balenciaga Runner", price: 79000, image: "https://cdn-images.farfetch-contents.com/18/04/66/23/18046623_39252409_1000.jpg", description: "Mesh & nylon low-top sneakers", rating: 4.6 },
  { id: 5, name: "Rolex Submariner", price: 985000, image: "https://content.rolex.com/dam/watches/family-pages/submariner/all-models/submariner-watches-share.jpg", description: "Oystersteel case, Cerachrom bezel", rating: 5 },
  { id: 6, name: "TUMI Alpha 3", price: 59500, image: "https://cdn.shopify.com/s/files/1/0020/5503/9383/products/023265974OL_1.jpg", description: "Ballistic nylon brief pack", rating: 4.6 },
  { id: 7, name: "Sony A7R V", price: 289990, image: "https://www.sony.co.in/image/5d02da5df552836db592c79fa9bc193a?fmt=png&wid=790&hei=790&trf=trim", description: "61 MP full-frame mirrorless", rating: 4.9 },
  { id: 8, name: "Keychron Q3 QMK", price: 14900, image: "https://cdn.shopify.com/s/files/1/0059/0630/1017/products/keychron-q3-qmk-custom-mechanical-keyboard-60-percent-layout-1.jpg", description: "CNC aluminium, Gateron G Pro", rating: 4.7 },
  { id: 9, name: "Logitech MX Master 3S", price: 9950, image: "https://resource.logitech.com/w_800,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-3s/graphite/mx-master-3s-graphite-hero.png", description: "8 K DPI, silent scroll", rating: 4.8 },
  { id: 10, name: "LG UltraFine 4K", price: 69990, image: "https://www.lg.com/us/images/monitors/md07500318/gallery/32uq85r-1-1100-v1.jpg", description: "32″ Nano-IPS, 98 % DCI-P3", rating: 4.7 },
  { id: 11, name: "iPad Pro 12.9″", price: 129900, image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-12-select-wifi-spacegray-202104?wid=940&hei=1112&fmt=p-jpg&qlt=95&.v=1617126613000", description: "M2 chip, Liquid Retina XDR", rating: 4.8 },
  { id: 12, name: "Herman Miller Aeron", price: 139900, image: "https://www.hermanmiller.com/content/dam/hmicom/page_assets/products/aeron_chairs/m/2020_aeron_chairs_m_env1.jpg", description: "PostureFit SL, graphite frame", rating: 4.9 },
  { id: 13, name: "B&O Beosound A5", price: 89990, image: "https://images.bang-olufsen.com/is/image/bo/mydmwdzvbe5k/Beosound-A5-Nordic-Ice-1-1000x1000.jpg", description: "Portable luxury speaker, 27 h play", rating: 4.6 },
  { id: 14, name: "Samsung T7 Shield 1 TB", price: 12990, image: "https://images.samsung.com/is/image/samsung/p6pim/in/1388bba1-8dae-4d50-9b1f-5e9e4a1599d3/gallery/in-external-t7-shield-408771-408771-536120802?$650_519_PNG$", description: "IP65 rugged, 1050 MB/s", rating: 4.5 },
  { id: 15, name: "HP LaserJet Pro", price: 29990, image: "https://hpstore.pk/wp-content/uploads/2022/05/HP-LaserJet-Pro-M404dn-Printer.png", description: "Auto duplex, 38 ppm", rating: 4.4 },
];

/* ------------------------------------------------------------- */
/* 2. Helper – format price                                      */
/* ------------------------------------------------------------- */
const format = (n) => "₹" + n.toLocaleString("en-IN");

/* ------------------------------------------------------------- */
/* 3. Luxury component                                           */
/* ------------------------------------------------------------- */
export default function ProductRow() {
  const [cart, setCart] = useState([]);
  const [qty, setQty] = useState({});

  // FIX: changeQty function
  const changeQty = (id, delta) =>
    setQty((q) => ({ ...q, [id]: Math.max(1, (q[id] || 1) + delta) }));

  const addToCart = (p) => {
    const quantity = qty[p.id] || 1;
    setCart((prev) => {
      const exist = prev.find((i) => i.id === p.id);
      if (exist) return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + quantity } : i));
      return [...prev, { ...p, qty: quantity }];
    });
    setQty((q) => ({ ...q, [p.id]: 1 }));
  };

  /* Cart drawer controls */
  const remove = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const incCart = (id) => setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));
  const decCart = (id) => setCart((c) => c.map((i) => (i.id === id && i.qty > 1 ? { ...i, qty: i.qty - 1 } : i)));

  const gold = "#C9A96E";
  const dark = "#121212";

  /* ---------- styles ---------- */
  const s = {
    page: { background: dark, minHeight: "100vh", fontFamily: `"Inter",sans-serif`, color: "#E5E5E5", padding: "2rem" },
    header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3rem" },
    h1: { fontSize: "2.5rem", letterSpacing: "1px", color: gold },
    cartBtn: { background: gold, color: dark, border: "none", padding: "0.6rem 1.2rem", borderRadius: 4, cursor: "pointer", fontWeight: 600 },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: "2rem" },
    card: {
      background: "#1E1E1E",
      border: `1px solid ${gold}20`,
      borderRadius: 8,
      overflow: "hidden",
      transition: "0.3s",
      display: "flex",
      flexDirection: "column",
    },
    img: { width: "100%", aspectRatio: "1/1", objectFit: "cover" },
    body: { padding: "1.2rem", flex: 1, display: "flex", flexDirection: "column" },
    name: { fontSize: "1.25rem", margin: "0 0 0.3rem", color: gold },
    desc: { fontSize: "0.9rem", color: "#aaa", marginBottom: "0.6rem", flex: 1 },
    rating: { fontSize: "0.85rem", color: "#FFD700", marginBottom: "0.6rem" },
    price: { fontSize: "1.1rem", fontWeight: 600, marginBottom: "1rem" },
    qtyWrap: { display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" },
    qtyBtn: { background: "transparent", border: `1px solid ${gold}60`, color: gold, width: 28, height: 28, borderRadius: "50%", cursor: "pointer", fontSize: "1rem" },
    qty: { minWidth: 24, textAlign: "center" },
    addBtn: { width: "100%", background: gold, color: dark, border: "none", padding: "0.7rem", borderRadius: 4, cursor: "pointer", fontWeight: 600, letterSpacing: "0.5px" },
    drawer: { position: "fixed", right: 0, top: 0, width: 360, height: "100%", background: "#1A1A1A", borderLeft: `1px solid ${gold}30`, transform: cart.length ? "translateX(0)" : "translateX(100%)", transition: "0.4s", padding: "2rem", display: "flex", flexDirection: "column" },
    drawerTitle: { fontSize: "1.5rem", color: gold, marginBottom: "1.5rem" },
    scroll: { flex: 1, overflowY: "auto", paddingRight: "0.5rem" },
    item: { display: "flex", gap: "1rem", marginBottom: "1.2rem" },
    itemImg: { width: 70, height: 70, objectFit: "cover", borderRadius: 4 },
    itemInfo: { flex: 1 },
    itemName: { fontSize: "0.95rem", margin: "0 0 0.2rem" },
    itemPrice: { fontSize: "0.85rem", color: "#aaa" },
    itemQty: { display: "flex", alignItems: "center", gap: 6, marginTop: 4 },
    smBtn: { background: "transparent", border: `1px solid ${gold}60`, color: gold, width: 22, height: 22, borderRadius: "50%", cursor: "pointer", fontSize: "0.8rem" },
    total: { fontSize: "1.2rem", color: gold, margin: "1.2rem 0" },
    checkout: { width: "100%", background: gold, color: dark, border: "none", padding: "0.8rem", borderRadius: 4, cursor: "pointer", fontWeight: 600 },
    empty: { textAlign: "center", color: "#666", marginTop: "3rem" },
  };

  return (
    <>
      <div style={s.page}>
        <div style={s.header}>
          <h1 style={s.h1}>Curated Luxuries</h1>
          <button style={s.cartBtn}>🛒 {cart.reduce((t, i) => t + i.qty, 0)}</button>
        </div>

        <div style={s.grid}>
          {productsData.map((p) => (
            <div key={p.id} style={s.card}>
              <img src={p.image} alt={p.name} style={s.img} />
              <div style={s.body}>
                <h3 style={s.name}>{p.name}</h3>
                <p style={s.desc}>{p.description}</p>
                <p style={s.rating}>{"★".repeat(Math.floor(p.rating))}{"☆".repeat(5 - Math.floor(p.rating))} {p.rating}</p>
                <p style={s.price}>{format(p.price)}</p>
                <div style={s.qtyWrap}>
                  <button style={s.qtyBtn} onClick={() => changeQty(p.id, -1)}>−</button>
                  <span style={s.qty}>{qty[p.id] || 1}</span>
                  <button style={s.qtyBtn} onClick={() => changeQty(p.id, 1)}>+</button>
                </div>
                <button style={s.addBtn} onClick={() => addToCart(p)}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* -------- Lux Cart Drawer -------- */}
      <div style={s.drawer}>
        <h2 style={s.drawerTitle}>Your Selection</h2>
        <div style={s.scroll}>
          {cart.length === 0 && <p style={s.empty}>Cart is empty</p>}
          {cart.map((i) => (
            <div style={s.item} key={i.id}>
              <img src={i.image} alt={i.name} style={s.itemImg} />
              <div style={s.itemInfo}>
                <div style={s.itemName}>{i.name}</div>
                <div style={s.itemPrice}>{format(i.price)} ea.</div>
                <div style={s.itemQty}>
                  <button style={s.smBtn} onClick={() => decCart(i.id)}>−</button>
                  <span>{i.qty}</span>
                  <button style={s.smBtn} onClick={() => incCart(i.id)}>+</button>
                  <button style={{ ...s.smBtn, marginLeft: 8 }} onClick={() => remove(i.id)}>✕</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <>
            <div style={s.total}>Total: {format(cart.reduce((t, i) => t + i.price * i.qty, 0))}</div>
            <button style={s.checkout}>Secure Checkout</button>
          </>
        )}
      </div>
    </>
  );
}
