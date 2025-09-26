const Service = () => {
  const services = [
    {
      title: "Premium Support",
      description: "24/7 dedicated support team ready to assist you anytime. Our experts ensure your queries are resolved quickly and efficiently.",
      icon: "🛎️",
    },
    {
      title: "Fast & Secure Delivery",
      description: "Receive your products quickly with our reliable delivery partners. Track your orders in real-time and enjoy safe handling of packages.",
      icon: "🚚",
    },
    {
      title: "Quality Guarantee",
      description: "Only top-quality products from trusted brands. Every item undergoes strict quality checks to ensure you get the best.",
      icon: "✅",
    },
    {
      title: "Exclusive Deals",
      description: "Access exclusive deals and luxury products that are not available anywhere else. Enjoy VIP treatment with our premium offers.",
      icon: "💎",
    },
    {
      title: "Easy Returns",
      description: "Hassle-free returns within 30 days. We make sure your shopping experience is worry-free and convenient.",
      icon: "↩️",
    },
    {
      title: "Customized Recommendations",
      description: "Get products tailored to your taste. Our system recommends items based on your preferences and shopping history.",
      icon: "🎯",
    },
  ];

  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#fdfdfd", color: "#222" }}>
      
      {/* Hero Section */}
      <div style={{
        backgroundColor: "#fafafa",
        padding: "6rem 2rem",
        textAlign: "center",
        borderBottom: "1px solid #eee"
      }}>
        <h1 style={{ fontSize: "3rem", marginBottom: "1rem", color: "#111" }}>Our Premium Services</h1>
        <p style={{ fontSize: "1.2rem", maxWidth: "700px", margin: "0 auto", color: "#555" }}>
          Experience a luxury shopping journey like never before. From exclusive deals to quality assurance, we ensure top-tier services for our valued customers.
        </p>
      </div>

      {/* Services Grid */}
      <section style={{ padding: "4rem 2rem", backgroundColor: "#fff" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2rem",
        }}>
          {services.map((service, index) => (
            <div key={index} style={{
              backgroundColor: "#fdfdfd",
              padding: "2rem",
              borderRadius: "12px",
              boxShadow: "0 12px 25px rgba(0,0,0,0.08)",
              textAlign: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
              cursor: "pointer",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.08)";
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>{service.icon}</div>
              <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem", color: "#111" }}>{service.title}</h3>
              <p style={{ color: "#555", fontSize: "0.95rem", lineHeight: 1.5 }}>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section style={{ padding: "4rem 2rem", backgroundColor: "#f8f8f8", textAlign: "center" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "1rem", color: "#222" }}>Why Choose Us?</h2>
        <p style={{ fontSize: "1.1rem", maxWidth: "800px", margin: "0 auto 2rem auto", color: "#555" }}>
          We are committed to providing a luxurious and seamless shopping experience. From premium support to easy returns, our services are designed with you in mind.
        </p>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "2rem"
        }}>
          <div style={{ minWidth: "220px", backgroundColor: "#fff", padding: "1.5rem", borderRadius: "10px", boxShadow: "0 10px 20px rgba(0,0,0,0.08)" }}>
            <h4 style={{ marginBottom: "0.5rem", color: "#111" }}>Luxury Experience</h4>
            <p style={{ color: "#555", fontSize: "0.95rem" }}>High-end services and exclusive products curated for premium customers.</p>
          </div>
          <div style={{ minWidth: "220px", backgroundColor: "#fff", padding: "1.5rem", borderRadius: "10px", boxShadow: "0 10px 20px rgba(0,0,0,0.08)" }}>
            <h4 style={{ marginBottom: "0.5rem", color: "#111" }}>Trusted Quality</h4>
            <p style={{ color: "#555", fontSize: "0.95rem" }}>All products are checked and verified to maintain the highest standards.</p>
          </div>
          <div style={{ minWidth: "220px", backgroundColor: "#fff", padding: "1.5rem", borderRadius: "10px", boxShadow: "0 10px 20px rgba(0,0,0,0.08)" }}>
            <h4 style={{ marginBottom: "0.5rem", color: "#111" }}>Exclusive Deals</h4>
            <p style={{ color: "#555", fontSize: "0.95rem" }}>Enjoy VIP offers and deals available only to our premium users.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "3rem 2rem", backgroundColor: "#222", color: "#fdfdfd", textAlign: "center" }}>
        <p>&copy; 2025 My Luxury Shop. All rights reserved.</p>
        <p>Designed to provide a premium and seamless shopping experience.</p>
      </footer>
    </div>
  );
};

export default Service;
