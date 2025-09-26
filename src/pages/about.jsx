// About.jsx
import React from "react";

/* ------------------------------------------------------------------ */
/* Luxury About Page – inline styles only                             */
/* ------------------------------------------------------------------ */
const About = () => {
  const gold = "#C9A96E";
  const dark = "#0F0F0F";
  const lightText = "#E5E5E5";

  const s = {
    page: { background: dark, color: lightText, fontFamily: `"Playfair Display", serif` },
    hero: {
      height: "60vh",
      minHeight: 500,
      background: `linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.6)), url("https://images.unsplash.com/photo-1524634126442-357e0eac3c14?auto=format&fit=crop&w=1950&q=80") center/cover`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
    },
    h1: { fontSize: "4rem", margin: 0, letterSpacing: "2px", color: gold },
    sub: { fontSize: "1.3rem", marginTop: "1rem", fontStyle: "italic" },
    container: { maxWidth: 1000, margin: "0 auto", padding: "5rem 1.5rem" },
    row: { display: "flex", flexWrap: "wrap", alignItems: "center", marginBottom: "5rem", gap: "3rem" },
    col: { flex: 1, minWidth: 300 },
    h2: { fontSize: "2.5rem", margin: "0 0 1.5rem", color: gold },
    p: { lineHeight: 1.8, fontSize: "1.1rem", margin: "0 0 1rem" },
    img: { width: "100%", borderRadius: 4, boxShadow: `0 20px 40px rgba(0,0,0,.5)` },
    figure: { margin: 0, position: "relative" },
    figcaption: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      background: "rgba(0,0,0,.5)",
      color: gold,
      padding: "1rem",
      fontSize: "0.9rem",
      textAlign: "center",
    },
    numbers: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "2rem",
      textAlign: "center",
      margin: "5rem 0",
    },
    num: { fontSize: "3rem", color: gold, margin: 0 },
    label: { fontSize: "1rem", letterSpacing: "1px" },
    quote: {
      borderLeft: `3px solid ${gold}`,
      paddingLeft: "2rem",
      margin: "3rem 0",
      fontSize: "1.5rem",
      fontStyle: "italic",
    },
    sig: { textAlign: "right", marginTop: "1rem", fontSize: "1.1rem" },
    footerGold: { height: 2, background: gold, margin: "5rem 0 0" },
  };

  return (
    <div style={s.page}>
      {/* 1. HERO ------------------------------------------------------- */}
      <section style={s.hero}>
        <div>
          <h1 style={s.h1}>Our Story</h1>
          <p style={s.sub}>Timeless quality for the modern connoisseur</p>
        </div>
      </section>

      {/* 2. INTRO ------------------------------------------------------ */}
      <section style={s.container}>
        <div style={s.row}>
          <div style={s.col}>
            <h2 style={s.h2}>Crafted Excellence</h2>
            <p style={s.p}>
              Founded in 2015, Minimal Shop began as a private atelier supplying
              bespoke leather goods to a discerning clientele. Today we curate a
              tightly-edited collection of technology, accessories and lifestyle
              pieces that embody quiet luxury—refined materials, restrained
              silhouettes and impeccable craftsmanship.
            </p>
            <p style={s.p}>
              Every product you discover has passed through our atelier in
              Milan, where master artisans examine stitching, weight and balance
              before it earns the signature gold-foil stamp.
            </p>
          </div>
          <div style={s.col}>
            <figure style={s.figure}>
              <img
                style={s.img}
                src="https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=800&q=60"
                alt="Craftsman at work"
              />
              <figcaption>Hand-finishing every edge since 2015</figcaption>
            </figure>
          </div>
        </div>

        {/* 3. STATS ---------------------------------------------------- */}
        <div style={s.numbers}>
          <div>
            <p style={s.num}>09</p>
            <p style={s.label}>Years of heritage</p>
          </div>
          <div>
            <p style={s.num}>47</p>
            <p style={s.label}>Master artisans</p>
          </div>
          <div>
            <p style={s.num}>02</p>
            <p style={s.label}>Flagship ateliers</p>
          </div>
          <div>
            <p style={s.num}>∞</p>
            <p style={s.label}>Lifelong service</p>
          </div>
        </div>

        {/* 4. PHILOSOPHY ---------------------------------------------- */}
        <div style={s.row}>
          <div style={s.col}>
            <figure style={s.figure}>
              <img
                style={s.img}
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=60"
                alt="Leather pieces"
              />
            </figure>
          </div>
          <div style={s.col}>
            <h2 style={s.h2}>Quiet Luxury</h2>
            <p style={s.p}>
              We believe true luxury is experienced, not exhibited. Our design
              language is intentionally restrained—no visible logos, no seasonal
              trends—allowing materials to speak for themselves: full-grain
              Tuscan leather, brushed 316L steel, and sustainably sourced Italian
              wool.
            </p>
            <blockquote style={s.quote}>
              “Perfection is achieved not when there is nothing more to add,
              but when there is nothing left to take away.”
              <div style={s.sig}>— Antoine de Saint-Exupéry</div>
            </blockquote>
          </div>
        </div>

        {/* 5. SUSTAINABILITY ------------------------------------------ */}
        <div style={s.row}>
          <div style={s.col}>
            <h2 style={s.h2}>Responsible Craft</h2>
            <p style={s.p}>
              Every hide is a by-product of the European food industry, tanned
              in solar-powered facilities using vegetable dyes. Our packaging is
              100 % recycled carbon-neutral board, lined with unbleached cotton.
            </p>
            <p style={s.p}>
              For each piece sold we fund the removal of 1 kg of ocean plastic
              through our partnership with the Aegean Conservation Institute.
            </p>
          </div>
          <div style={s.col}>
            <img
              style={s.img}
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=60"
              alt="Sustainable materials"
            />
          </div>
        </div>
      </section>

      {/* 6. GOLD BAR FOOTER ------------------------------------------ */}
      <div style={s.footerGold} />
    </div>
  );
};

export default About;